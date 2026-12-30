/**
 * 学び場フェニックス Firebase Firestore リアルタイム同期モジュール
 * - コレクション: juku_data / ドキュメント: main
 * - localStorage（phoenix_juku_shared_db_v2）と同一スキーマで双方向同期
 * - オフライン・SDK読み込み失敗・エラー時は localStorage のみで安全にフォールバック動作
 */
(function (global) {
  "use strict";

  const SHARED_DB_KEY = "phoenix_juku_shared_db_v2";
  const COLLECTION_NAME = "juku_data";
  const DOCUMENT_ID = "main";

  const firebaseConfig = {
    apiKey: "AIzaSyBktf2qvYfz3PSnuwKnx-mCYCOE85sHbxU",
    authDomain: "phoenix-juku-app.firebaseapp.com",
    projectId: "phoenix-juku-app",
    storageBucket: "phoenix-juku-app.firebasestorage.app",
    messagingSenderId: "1015413172496",
    appId: "1:1015413172496:web:9a6c82faaa1c0f1324dd95"
  };

  const CLIENT_ID =
    "cli_" +
    Math.random().toString(36).slice(2, 10) +
    "_" +
    Date.now().toString(36);

  let firestoreDb = null;
  let docRef = null;
  let unsubscribeFn = null;
  let currentStatus = "local"; // 'local' | 'connecting' | 'online' | 'offline'
  let statusListeners = [];
  const pendingWrites = new Set();

  function setStatus(nextStatus) {
    if (currentStatus === nextStatus) return;
    currentStatus = nextStatus;
    statusListeners.forEach(function (fn) {
      try {
        fn(currentStatus);
      } catch (e) {}
    });
  }

  function sanitizeForFirestore(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function stripSyncMeta(rawData) {
    if (!rawData || typeof rawData !== "object") return rawData;
    const copy = Object.assign({}, rawData);
    delete copy._syncMeta;
    return copy;
  }

  function trackWrite(promise) {
    pendingWrites.add(promise);
    const cleanup = function () {
      pendingWrites.delete(promise);
    };
    promise.then(cleanup, cleanup);
    return promise;
  }

  function ensureInitialized() {
    if (docRef) return true;
    try {
      if (
        typeof global.firebase === "undefined" ||
        !global.firebase ||
        typeof global.firebase.firestore !== "function"
      ) {
        setStatus("offline");
        return false;
      }
      if (!global.firebase.apps || global.firebase.apps.length === 0) {
        global.firebase.initializeApp(firebaseConfig);
      }
      firestoreDb = global.firebase.firestore();
      docRef = firestoreDb.collection(COLLECTION_NAME).doc(DOCUMENT_ID);
      return true;
    } catch (err) {
      console.warn("[PhoenixFirebaseSync] Initialization skipped (fallback to localStorage):", err);
      setStatus("offline");
      return false;
    }
  }

  /**
   * Firestore との双方向リアルタイム同期（onSnapshot）を開始する
   * @param {object} options
   * @param {function} options.getLocalData - 現在のローカルDB（初期データ含む）を返す関数
   * @param {function} [options.normalizeData] - 受信データへアプリ固有の正規化（externalApps維持等）を適用する関数
   * @param {function} [options.onRemoteUpdate] - 受信時のコールバック (cleanData, meta)
   * @param {function} [options.onStatusChange] - 接続状態変化時のコールバック (status)
   */
  function startSync(options) {
    const opts = options || {};
    if (typeof opts.onStatusChange === "function") {
      statusListeners.push(opts.onStatusChange);
    }

    if (!ensureInitialized()) {
      setStatus("offline");
      if (typeof opts.onStatusChange === "function") {
        try {
          opts.onStatusChange("offline");
        } catch (e) {}
      }
      return false;
    }

    if (unsubscribeFn) {
      try {
        unsubscribeFn();
      } catch (e) {}
      unsubscribeFn = null;
    }

    setStatus("connecting");
    let hasReceivedFirstSnapshot = false;
    let initialSeedAttempted = false;

    try {
      unsubscribeFn = docRef.onSnapshot(
        function (snap) {
          const isInitial = !hasReceivedFirstSnapshot;
          hasReceivedFirstSnapshot = true;

          if (snap.exists) {
            const raw = snap.data();
            if (raw && raw.students) {
              const syncMeta = raw._syncMeta || {};
              const isLocalEcho =
                syncMeta.clientId === CLIENT_ID ||
                Boolean(snap.metadata && snap.metadata.hasPendingWrites);

              let cleanData = stripSyncMeta(raw);
              if (typeof opts.normalizeData === "function") {
                cleanData = opts.normalizeData(cleanData);
              }

              try {
                global.localStorage.setItem(
                  SHARED_DB_KEY,
                  JSON.stringify(cleanData)
                );
              } catch (e) {}

              setStatus("online");

              if (typeof opts.onRemoteUpdate === "function") {
                try {
                  opts.onRemoteUpdate(cleanData, {
                    isInitial: isInitial,
                    isLocalEcho: isLocalEcho,
                    updatedAt: syncMeta.updatedAt || 0
                  });
                } catch (e) {
                  console.warn("[PhoenixFirebaseSync] onRemoteUpdate error:", e);
                }
              }
              return;
            }
          }

          // Firestore が空の場合は現在の初期データをアップロードする
          setStatus("online");
          if (!initialSeedAttempted && typeof opts.getLocalData === "function") {
            initialSeedAttempted = true;
            const localData = opts.getLocalData();
            if (localData && localData.students) {
              pushDatabase(localData);
            }
          }
        },
        function (err) {
          console.warn(
            "[PhoenixFirebaseSync] Snapshot listener error (continuing with localStorage):",
            err
          );
          setStatus("offline");
        }
      );
      return true;
    } catch (err) {
      console.warn(
        "[PhoenixFirebaseSync] Failed to attach onSnapshot (continuing with localStorage):",
        err
      );
      setStatus("offline");
      return false;
    }
  }

  /**
   * データベース全体を Firestore へ保存する（saveDatabase() から呼び出し）
   */
  function pushDatabase(data) {
    if (!data || typeof data !== "object") {
      return Promise.resolve(false);
    }
    if (!ensureInitialized()) {
      return Promise.resolve(false);
    }

    try {
      const payload = sanitizeForFirestore(stripSyncMeta(data));
      payload._syncMeta = {
        updatedAt: Date.now(),
        clientId: CLIENT_ID
      };

      const p = docRef
        .set(payload)
        .then(function () {
          setStatus("online");
          return true;
        })
        .catch(function (err) {
          console.warn("[PhoenixFirebaseSync] pushDatabase failed (saved locally):", err);
          setStatus("offline");
          return false;
        });

      return trackWrite(p);
    } catch (err) {
      console.warn("[PhoenixFirebaseSync] pushDatabase serialization error:", err);
      return Promise.resolve(false);
    }
  }

  /**
   * 学習アプリ用：起動時に Firestore から最新データを取得して localStorage キャッシュを更新する
   */
  function pullLatestToCache() {
    if (!ensureInitialized()) {
      return Promise.resolve(null);
    }
    try {
      return docRef
        .get()
        .then(function (snap) {
          if (!snap.exists) return null;
          const raw = snap.data();
          if (!raw || !raw.students) return null;
          const clean = stripSyncMeta(raw);
          // 既存の localStorage にある settings.externalApps は維持する
          try {
            const existingRaw = global.localStorage.getItem(SHARED_DB_KEY);
            if (existingRaw) {
              const existing = JSON.parse(existingRaw);
              if (
                existing &&
                existing.settings &&
                Array.isArray(existing.settings.externalApps)
              ) {
                if (!clean.settings) clean.settings = {};
                clean.settings.externalApps = existing.settings.externalApps;
              }
            }
            global.localStorage.setItem(SHARED_DB_KEY, JSON.stringify(clean));
          } catch (e) {}
          setStatus("online");
          return clean;
        })
        .catch(function (err) {
          console.warn("[PhoenixFirebaseSync] pullLatestToCache failed:", err);
          setStatus("offline");
          return null;
        });
    } catch (err) {
      return Promise.resolve(null);
    }
  }

  /**
   * 学習アプリ用：該当生徒の1分クエスト達成＆ポイント（＋studyLogs）のみを安全に部分更新する
   * （他生徒や講師の同時更新を上書きしないようドット記法 update を優先使用）
   */
  function syncStudentQuestUpdate(studentId, studentData, fullFallbackDb) {
    if (!studentId || !studentData) {
      return Promise.resolve(false);
    }
    if (!ensureInitialized()) {
      return Promise.resolve(false);
    }

    try {
      const patch = {};
      patch["students." + studentId + ".lastActiveDate"] = studentData.lastActiveDate;
      patch["students." + studentId + ".streakCount"] = Number(studentData.streakCount) || 0;
      patch["students." + studentId + ".points"] = Number(studentData.points) || 0;
      patch["students." + studentId + ".pointHistory"] = sanitizeForFirestore(
        Array.isArray(studentData.pointHistory) ? studentData.pointHistory : []
      );
      if (Array.isArray(studentData.studyLogs)) {
        patch["students." + studentId + ".studyLogs"] = sanitizeForFirestore(
          studentData.studyLogs
        );
      }
      patch["_syncMeta"] = {
        updatedAt: Date.now(),
        clientId: CLIENT_ID
      };

      const p = docRef
        .update(patch)
        .then(function () {
          setStatus("online");
          return true;
        })
        .catch(function (err) {
          // ドキュメント自体が未作成の場合のみ全体保存へフォールバック
          if (err && (err.code === "not-found" || /No document to update/i.test(String(err.message)))) {
            if (fullFallbackDb) {
              return pushDatabase(fullFallbackDb);
            }
          }
          console.warn("[PhoenixFirebaseSync] syncStudentQuestUpdate failed (saved locally):", err);
          setStatus("offline");
          return false;
        });

      return trackWrite(p);
    } catch (err) {
      console.warn("[PhoenixFirebaseSync] syncStudentQuestUpdate error:", err);
      return Promise.resolve(false);
    }
  }

  /**
   * 学習アプリ用：当日2回目以降のプレイなど、該当生徒の studyLogs のみを安全に部分更新する
   */
  function syncStudentStudyLogs(studentId, studyLogs, fullFallbackDb) {
    if (!studentId || !Array.isArray(studyLogs)) {
      return Promise.resolve(false);
    }
    if (!ensureInitialized()) {
      return Promise.resolve(false);
    }

    try {
      const patch = {};
      patch["students." + studentId + ".studyLogs"] = sanitizeForFirestore(studyLogs);
      patch["_syncMeta"] = {
        updatedAt: Date.now(),
        clientId: CLIENT_ID
      };

      const p = docRef
        .update(patch)
        .then(function () {
          setStatus("online");
          return true;
        })
        .catch(function (err) {
          if (err && (err.code === "not-found" || /No document to update/i.test(String(err.message)))) {
            if (fullFallbackDb) {
              return pushDatabase(fullFallbackDb);
            }
          }
          console.warn("[PhoenixFirebaseSync] syncStudentStudyLogs failed (saved locally):", err);
          setStatus("offline");
          return false;
        });

      return trackWrite(p);
    } catch (err) {
      console.warn("[PhoenixFirebaseSync] syncStudentStudyLogs error:", err);
      return Promise.resolve(false);
    }
  }

  /**
   * ページ遷移前に進行中の Firestore 書き込みを最大 timeoutMs ミリ秒待機する
   */
  function flushPendingSync(timeoutMs) {
    const ms = typeof timeoutMs === "number" ? timeoutMs : 1500;
    if (pendingWrites.size === 0) {
      return Promise.resolve();
    }
    const all = Promise.all(Array.from(pendingWrites));
    const timer = new Promise(function (resolve) {
      setTimeout(resolve, ms);
    });
    return Promise.race([all, timer]).catch(function () {});
  }

  function getStatus() {
    return currentStatus;
  }

  // テスト・デバッグ用に参照可能にする
  global.PhoenixFirebaseSync = {
    SHARED_DB_KEY: SHARED_DB_KEY,
    COLLECTION_NAME: COLLECTION_NAME,
    DOCUMENT_ID: DOCUMENT_ID,
    CLIENT_ID: CLIENT_ID,
    firebaseConfig: firebaseConfig,
    startSync: startSync,
    pushDatabase: pushDatabase,
    pullLatestToCache: pullLatestToCache,
    syncStudentQuestUpdate: syncStudentQuestUpdate,
    syncStudentStudyLogs: syncStudentStudyLogs,
    flushPendingSync: flushPendingSync,
    getStatus: getStatus
  };
})(window);
