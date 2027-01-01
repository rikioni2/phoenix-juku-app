/**
 * 学び場フェニックス 学習アプリ共通連携ブリッジ
 * - URLパラメータ（studentId, returnUrl）の安全な解析
 * - phoenix_juku_shared_db_v2 への「今日の1分クエスト達成」＆「行動ポイント +10pt（1日1回）」自動記録
 * - 7日連続達成ボーナス（+50pt）の親アプリ完全連動
 */
(function (global) {
  "use strict";

  const SHARED_DB_KEY = "phoenix_juku_shared_db_v2";
  const SESSION_STUDENT_KEY = "phoenix_current_student_id";
  const PENDING_CELEBRATION_KEY = "phoenix_pending_quest_celebration";
  const MAX_STUDY_LOGS = 100;

  function getTodayStr(offsetDays) {
    const d = new Date();
    if (offsetDays) d.setDate(d.getDate() + offsetDays);
    return (
      d.getFullYear() +
      "-" +
      String(d.getMonth() + 1).padStart(2, "0") +
      "-" +
      String(d.getDate()).padStart(2, "0")
    );
  }

  function getNowTimestampStr() {
    const d = new Date();
    return (
      getTodayStr(0) +
      " " +
      String(d.getHours()).padStart(2, "0") +
      ":" +
      String(d.getMinutes()).padStart(2, "0")
    );
  }

  function buildStudyLogEntry(appNameFallback, sessionInfo) {
    if (!sessionInfo || typeof sessionInfo !== "object") return null;
    const today = getTodayStr(0);
    const total = Math.max(0, Number(sessionInfo.total) || 0);
    const correct = Math.max(0, Math.min(total || Number(sessionInfo.correct) || 0, Number(sessionInfo.correct) || 0));
    const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0;
    const appKey =
      sessionInfo.app === "calc" ||
      sessionInfo.app === "kanji" ||
      sessionInfo.app === "english"
        ? sessionInfo.app
        : "calc";
    const resolvedAppName =
      sessionInfo.appName ||
      appNameFallback ||
      (appKey === "calc" ? "計算道場" : appKey === "kanji" ? "ことば・漢字道場" : "英単語");

    const entry = {
      id: "sl_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
      timestamp: getNowTimestampStr(),
      date: today,
      app: appKey,
      appName: String(resolvedAppName),
      stage: String(sessionInfo.stage || resolvedAppName),
      correct: correct,
      total: total,
      accuracy: accuracy
    };
    if (
      sessionInfo.avgSec !== undefined &&
      sessionInfo.avgSec !== null &&
      sessionInfo.avgSec !== "" &&
      Number.isFinite(Number(sessionInfo.avgSec))
    ) {
      entry.avgSec = Math.round(Math.max(0, Number(sessionInfo.avgSec)) * 10) / 10;
    }
    return entry;
  }

  function getDaysDiff(dateStr1, dateStr2) {
    if (!dateStr1 || !dateStr2) return 999;
    return Math.round(
      (new Date(dateStr2 + "T00:00:00") - new Date(dateStr1 + "T00:00:00")) /
        (1000 * 60 * 60 * 24)
    );
  }

  function isSafeReturnUrl(urlStr) {
    if (!urlStr || typeof urlStr !== "string") return false;
    const trimmed = urlStr.trim();
    if (!trimmed) return false;
    if (/^https?:\/\//i.test(trimmed)) return true;
    // 相対パス（../, ./, /）を許可。プロトコル相対（//）はオープンリダイレクト防止のため除外
    if (
      (trimmed.startsWith("../") ||
        trimmed === ".." ||
        trimmed.startsWith("./") ||
        trimmed.startsWith("/")) &&
      !trimmed.startsWith("//")
    ) {
      return true;
    }
    return false;
  }

  function isRelativeOrSameOrigin(urlStr) {
    if (!urlStr) return false;
    if (!/^https?:\/\//i.test(urlStr)) return true;
    try {
      const target = new URL(urlStr, global.location.href);
      return target.origin === global.location.origin;
    } catch (e) {
      return false;
    }
  }

  function appendQueryParam(urlStr, key, val) {
    if (!val) return urlStr;
    const hashIdx = urlStr.indexOf("#");
    const hash = hashIdx >= 0 ? urlStr.slice(hashIdx) : "";
    const withoutHash = hashIdx >= 0 ? urlStr.slice(0, hashIdx) : urlStr;
    const qIdx = withoutHash.indexOf("?");
    const basePath = qIdx >= 0 ? withoutHash.slice(0, qIdx) : withoutHash;
    const params = new URLSearchParams(
      qIdx >= 0 ? withoutHash.slice(qIdx + 1) : ""
    );
    params.set(key, val);
    return basePath + "?" + params.toString() + hash;
  }

  function getStudentId() {
    try {
      const params = new URLSearchParams(global.location.search);
      const fromUrl = (params.get("studentId") || "").trim();
      if (fromUrl) {
        try {
          global.sessionStorage.setItem(SESSION_STUDENT_KEY, fromUrl);
        } catch (e) {}
        return fromUrl;
      }
    } catch (e) {}

    try {
      const fromSession = (
        global.sessionStorage.getItem(SESSION_STUDENT_KEY) || ""
      ).trim();
      if (fromSession) return fromSession;
    } catch (e) {}

    return null;
  }

  function getReturnUrl(fallback) {
    const safeFallback = fallback || "../";
    try {
      const params = new URLSearchParams(global.location.search);
      const paramUrl = params.get("returnUrl");
      if (isSafeReturnUrl(paramUrl)) {
        return paramUrl.trim();
      }
    } catch (e) {}
    return safeFallback;
  }

  function buildReturnUrl(fallback) {
    const baseUrl = getReturnUrl(fallback || "../");
    const sid = getStudentId();
    if (!sid || !isRelativeOrSameOrigin(baseUrl)) {
      return baseUrl;
    }
    return appendQueryParam(baseUrl, "studentId", sid);
  }

  /**
   * 該当生徒の「今日の1分クエスト達成」＆「行動ポイント +10pt（1日1回まで）」および
   * 毎回の学習履歴ログ（studyLogs、最新100件保持）を記録・Firestore同期する
   * @param {string} appName - 履歴に表示する学習アプリ名（例: "計算道場"）
   * @param {object} [sessionInfo] - { app: "calc"|"kanji"|"english", appName, stage, correct, total }
   * @returns {object} 記録結果 { status: 'awarded'|'already_done'|'no_student'|'not_found'|'error', studyLog?, ... }
   */
  function recordDailyQuestClear(appName, sessionInfo) {
    const studentId = getStudentId();
    if (!studentId) {
      return { status: "no_student" };
    }

    try {
      const raw = global.localStorage.getItem(SHARED_DB_KEY);
      if (!raw) {
        return { status: "not_found", studentId: studentId };
      }

      const db = JSON.parse(raw);
      if (!db || !db.students || !db.students[studentId]) {
        return { status: "not_found", studentId: studentId };
      }

      const student = db.students[studentId];
      const today = getTodayStr(0);

      // 毎回の学習履歴ログ（studyLogs）を先頭追加・最新100件まで保持
      const logEntry = buildStudyLogEntry(appName, sessionInfo);
      if (logEntry) {
        if (!Array.isArray(student.studyLogs)) {
          student.studyLogs = [];
        }
        student.studyLogs.unshift(logEntry);
        if (student.studyLogs.length > MAX_STUDY_LOGS) {
          student.studyLogs = student.studyLogs.slice(0, MAX_STUDY_LOGS);
        }
      }

      // すでに今日の1分クエストを達成済み（1日1回まで）：ポイント加算せず、studyLogs だけ保存＆同期
      if (student.lastActiveDate === today) {
        if (logEntry) {
          global.localStorage.setItem(SHARED_DB_KEY, JSON.stringify(db));
          if (
            global.PhoenixFirebaseSync &&
            typeof global.PhoenixFirebaseSync.syncStudentStudyLogs === "function"
          ) {
            global.PhoenixFirebaseSync.syncStudentStudyLogs(
              studentId,
              student.studyLogs,
              db
            );
          }
        }
        return {
          status: "already_done",
          studentId: studentId,
          studentName: student.name || "",
          streakCount: Number(student.streakCount) || 0,
          totalPoints: Number(student.points) || 0,
          studyLog: logEntry
        };
      }

      // 未達成：連続日数更新・ポイント付与・履歴記録（親アプリ completeDailyQuest と完全同一仕様）
      const daysDiff = getDaysDiff(student.lastActiveDate, today);
      student.streakCount =
        daysDiff === 1 ? (Number(student.streakCount) || 0) + 1 : 1;
      student.lastActiveDate = today;

      let earned = 10;
      let bonusEarned = 0;
      student.points = (Number(student.points) || 0) + 10;

      if (!Array.isArray(student.pointHistory)) {
        student.pointHistory = [];
      }

      const nowTs = Date.now();
      const label = appName
        ? "今日の1分クエスト達成（" + appName + "）"
        : "連続ログイン " + student.streakCount + "日目達成";

      student.pointHistory.unshift({
        id: "ph_q_" + nowTs,
        date: today,
        label: label,
        delta: 10
      });

      // 7日連続ボーナス（+50pt）連動
      if (student.streakCount % 7 === 0) {
        bonusEarned = 50;
        earned += 50;
        student.points += 50;
        student.pointHistory.unshift({
          id: "ph_b_" + nowTs,
          date: today,
          label: "祝！" + student.streakCount + "日連続ボーナス",
          delta: 50
        });
      }

      global.localStorage.setItem(SHARED_DB_KEY, JSON.stringify(db));

      // Firestore へ該当生徒のクエスト達成＆ポイント＆studyLogs のみを安全に部分同期
      if (
        global.PhoenixFirebaseSync &&
        typeof global.PhoenixFirebaseSync.syncStudentQuestUpdate === "function"
      ) {
        global.PhoenixFirebaseSync.syncStudentQuestUpdate(
          studentId,
          student,
          db
        );
      }

      // 親アプリへ戻った際の祝福演出用フラグを保存
      try {
        global.sessionStorage.setItem(
          PENDING_CELEBRATION_KEY,
          JSON.stringify({
            studentId: studentId,
            appName: appName || "",
            earned: earned,
            bonusEarned: bonusEarned,
            streakCount: student.streakCount,
            date: today
          })
        );
      } catch (e) {}

      return {
        status: "awarded",
        studentId: studentId,
        studentName: student.name || "",
        appName: appName || "",
        earned: earned,
        bonusEarned: bonusEarned,
        streakCount: student.streakCount,
        totalPoints: student.points,
        studyLog: logEntry
      };
    } catch (e) {
      return { status: "error", studentId: studentId, error: String(e) };
    }
  }

  function getStudentQuestSummary() {
    const studentId = getStudentId();
    const today = getTodayStr(0);
    if (!studentId) return null;
    try {
      const raw = global.localStorage.getItem(SHARED_DB_KEY);
      if (!raw) return null;
      const db = JSON.parse(raw);
      const student = db && db.students ? db.students[studentId] : null;
      if (!student) return null;
      const logs = Array.isArray(student.studyLogs) ? student.studyLogs : [];
      const todayLogs = logs.filter(function (l) {
        return l && l.date === today;
      });
      const lastLog = todayLogs.length > 0 ? todayLogs[0] : null;
      let lastShortTime = "";
      if (lastLog && lastLog.timestamp) {
        // "YYYY-MM-DD HH:MM" -> "MM/DD HH:MM"
        const m = String(lastLog.timestamp).match(/\d{4}-(\d{2})-(\d{2})\s+(\d{2}:\d{2})/);
        if (m) lastShortTime = m[1] + "/" + m[2] + " " + m[3];
      }
      return {
        studentId: studentId,
        studentName: student.name || "",
        streakCount: Number(student.streakCount) || 0,
        todayDone: student.lastActiveDate === today || todayLogs.length > 0,
        todayClearCount: todayLogs.length,
        lastClearTime: lastShortTime
      };
    } catch (e) {
      return null;
    }
  }

  function getAppStudyLogs(appKey) {
    const studentId = getStudentId();
    if (!studentId || !appKey) return [];
    try {
      const raw = global.localStorage.getItem(SHARED_DB_KEY);
      if (!raw) return [];
      const db = JSON.parse(raw);
      const student = db && db.students ? db.students[studentId] : null;
      if (!student || !Array.isArray(student.studyLogs)) return [];
      return student.studyLogs
        .filter(function (l) {
          return l && l.app === appKey;
        })
        .map(function (l) {
          let shortTs = "";
          if (l.timestamp) {
            const m = String(l.timestamp).match(/\d{4}-(\d{2})-(\d{2})\s+(\d{2}:\d{2})/);
            shortTs = m ? m[1] + "/" + m[2] + " " + m[3] : String(l.timestamp);
          } else if (l.date) {
            shortTs = String(l.date).slice(5).replace("-", "/");
          }
          const item = {
            id: l.id || "",
            date: l.date || "",
            timestamp: shortTs,
            stage: l.stage || l.appName || "",
            correct: Number(l.correct) || 0,
            total: Number(l.total) || 0,
            accuracy: Number(l.accuracy) || 0
          };
          if (typeof l.avgSec === "number" && Number.isFinite(l.avgSec)) {
            item.avgSec = l.avgSec;
          }
          return item;
        });
    } catch (e) {
      return [];
    }
  }

  function formatQuestMessage(result) {
    if (!result) return "";
    if (result.status === "awarded") {
      if (result.bonusEarned > 0) {
        return (
          "🔥 今日の1分クエスト達成！+" +
          result.earned +
          "pt（" +
          result.streakCount +
          "日連続ボーナス込！）"
        );
      }
      return (
        "🔥 今日の1分クエスト達成！行動ポイント +10pt 獲得！（" +
        result.streakCount +
        "日連続）"
      );
    }
    if (result.status === "already_done") {
      return "✓ 今日の1分クエスト達成済み（+10pt 獲得済）";
    }
    return "";
  }

  function navigateToReturnUrl(fallback) {
    const targetUrl = buildReturnUrl(fallback || "../");
    if (
      global.PhoenixFirebaseSync &&
      typeof global.PhoenixFirebaseSync.flushPendingSync === "function"
    ) {
      global.PhoenixFirebaseSync.flushPendingSync(1500).then(
        function () {
          global.location.href = targetUrl;
        },
        function () {
          global.location.href = targetUrl;
        }
      );
      return;
    }
    global.location.href = targetUrl;
  }

  // 起動時に Firestore の最新データをバックグラウンドでキャッシュ同期
  if (
    global.PhoenixFirebaseSync &&
    typeof global.PhoenixFirebaseSync.pullLatestToCache === "function"
  ) {
    try {
      global.PhoenixFirebaseSync.pullLatestToCache();
    } catch (e) {}
  }

  global.PhoenixQuestBridge = {
    SHARED_DB_KEY: SHARED_DB_KEY,
    SESSION_STUDENT_KEY: SESSION_STUDENT_KEY,
    PENDING_CELEBRATION_KEY: PENDING_CELEBRATION_KEY,
    getTodayStr: getTodayStr,
    getDaysDiff: getDaysDiff,
    getStudentId: getStudentId,
    getReturnUrl: getReturnUrl,
    buildReturnUrl: buildReturnUrl,
    navigateToReturnUrl: navigateToReturnUrl,
    recordDailyQuestClear: recordDailyQuestClear,
    getStudentQuestSummary: getStudentQuestSummary,
    getAppStudyLogs: getAppStudyLogs,
    formatQuestMessage: formatQuestMessage
  };
})(window);
