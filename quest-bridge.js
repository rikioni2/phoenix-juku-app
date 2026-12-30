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
   * 該当生徒の「今日の1分クエスト達成」と「行動ポイント +10pt（1日1回まで）」を記録する
   * @param {string} appName - 履歴に表示する学習アプリ名（例: "計算道場"）
   * @returns {object} 記録結果 { status: 'awarded'|'already_done'|'no_student'|'not_found'|'error', ... }
   */
  function recordDailyQuestClear(appName) {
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

      // すでに今日の1分クエストを達成済み（1日1回まで）
      if (student.lastActiveDate === today) {
        return {
          status: "already_done",
          studentId: studentId,
          studentName: student.name || "",
          streakCount: Number(student.streakCount) || 0,
          totalPoints: Number(student.points) || 0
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

      // Firestore へ該当生徒のクエスト達成＆ポイントのみ安全に部分同期（オフライン時は自動スキップ）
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
        totalPoints: student.points
      };
    } catch (e) {
      return { status: "error", studentId: studentId, error: String(e) };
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
    formatQuestMessage: formatQuestMessage
  };
})(window);
