/**
 * 学びの塾フェニックス「計算アプリ」問題自動生成エンジン (math_engine.js)
 * 全5カテゴリー・34ステージ / 5問構成・均等出題・ミス問再出題対応 / 外部ライブラリ不要
 * window.MathEngine としてグローバル公開
 */
(function (global) {
  "use strict";

  // =========================================================
  // 1. カテゴリー & 全34ステージ定義（小学→中1→中2→中3→特訓）
  // =========================================================
  const CATEGORIES = [
    { id: "shogaku", label: "小学", subtitle: "計算の工夫・基礎徹底" },
    { id: "chu1", label: "中1", subtitle: "符号・文字式・1次方程式" },
    { id: "chu2", label: "中2", subtitle: "式変形・連立・1次関数・角度" },
    { id: "chu3", label: "中3", subtitle: "展開・因数分解・平方根・2次方程式" },
    { id: "tokkun", label: "特訓", subtitle: "暗算・即答パーツ強化（上級）" }
  ];

  // targetTime は 1プレイ5問 基準の目標秒数
  const STAGES = [
    // 【小学】8ステージ
    { id: "shogaku_01", num: "01", category: "shogaku", title: "補数とさくらんぼ暗算", desc: "98+47 や 1000-346 をキリのいい数で攻略", inputType: "number", targetTime: 35, modes: 3 },
    { id: "shogaku_02", num: "02", category: "shogaku", title: "かけ算の塊づくり", desc: "25×4=100 や 125×8=1000 を見つけ出す", inputType: "number", targetTime: 35, modes: 4 },
    { id: "shogaku_03", num: "03", category: "shogaku", title: "分配法則の工夫", desc: "共通の数でくくる・99や101を分けて計算", inputType: "number", targetTime: 40, modes: 3 },
    { id: "shogaku_04", num: "04", category: "shogaku", title: "3.14のかけ算フラッシュ", desc: "円の計算で必須の 3.14×2〜9, 16, 25 を4択で即答", inputType: "choice", targetTime: 30, modes: 1 },
    { id: "shogaku_05", num: "05", category: "shogaku", title: "よく出る分数⇔小数変換", desc: "1/4=0.25 や 3/8=0.375 を分数⇔小数で4択即答", inputType: "choice", targetTime: 30, modes: 2 },
    { id: "shogaku_06", num: "06", category: "shogaku", title: "約分スプリント", desc: "最大公約数を見抜いて既約分数に直す", inputType: "fraction", targetTime: 35, modes: 1 },
    { id: "shogaku_07", num: "07", category: "shogaku", title: "分数のたし算・ひき算", desc: "通分と約分をミスなく素早くこなす", inputType: "fraction", targetTime: 50, modes: 2 },
    { id: "shogaku_08", num: "08", category: "shogaku", title: "単位変換フラッシュ", desc: "長さ・重さ・時間・かさの変換を反射で解く", inputType: "number", targetTime: 35, modes: 6 },

    // 【中1】7ステージ
    { id: "chu1_01", num: "01", category: "chu1", title: "正負のたし算・ひき算", desc: "マイナスの引き算と符号ルールを完全定着", inputType: "number", targetTime: 35, modes: 2 },
    { id: "chu1_02", num: "02", category: "chu1", title: "正負のかけ算・わり算・累乗", desc: "マイナス同士の積と累乗の符号に注意", inputType: "number", targetTime: 35, modes: 3 },
    { id: "chu1_03", num: "03", category: "chu1", title: "四則混合の計算", desc: "累乗→乗除→加減の優先順位を正確に処理", inputType: "number", targetTime: 45, modes: 3 },
    { id: "chu1_04", num: "04", category: "chu1", title: "文字式の加減", desc: "同類項を符号ごとまとめて素早く整理", inputType: "choice", targetTime: 40, modes: 1 },
    { id: "chu1_05", num: "05", category: "chu1", title: "1次式の乗除・分配法則", desc: "負の数の分配で後ろの項の符号を落とさない", inputType: "choice", targetTime: 40, modes: 1 },
    { id: "chu1_06", num: "06", category: "chu1", title: "1次方程式の基本", desc: "移項して x の値をスピーディに求める", inputType: "number", targetTime: 45, modes: 2 },
    { id: "chu1_07", num: "07", category: "chu1", title: "符号と累乗の瞬時判定", desc: "(-3)² と -3²・(-1)ⁿ の符号ミスを4択で瞬殺", inputType: "choice", targetTime: 30, modes: 4 },

    // 【中2】5ステージ
    { id: "chu2_01", num: "01", category: "chu2", title: "式の加法・減法（2文字）", desc: "x と y の式。引き算のカッコ外しを徹底", inputType: "choice", targetTime: 40, modes: 2 },
    { id: "chu2_02", num: "02", category: "chu2", title: "単項式の乗除", desc: "係数と文字の指数を分けてミスなく計算", inputType: "choice", targetTime: 40, modes: 3 },
    { id: "chu2_03", num: "03", category: "chu2", title: "連立方程式の消去ステップ", desc: "加減法で片方の文字を一瞬で消して解く", inputType: "number", targetTime: 50, modes: 2 },
    { id: "chu2_04", num: "04", category: "chu2", title: "1次関数の傾き・切片", desc: "2点や増加量から傾き a・切片 b を即答", inputType: "number", targetTime: 45, modes: 3 },
    { id: "chu2_05", num: "05", category: "chu2", title: "角度スプリント", desc: "平行線・外角定理・多角形の内角を暗算", inputType: "number", targetTime: 35, modes: 4 },

    // 【中3】7ステージ
    { id: "chu3_01", num: "01", category: "chu3", title: "乗法公式（展開）", desc: "4つの乗法公式を使い分けて一瞬で展開", inputType: "choice", targetTime: 40, modes: 3 },
    { id: "chu3_02", num: "02", category: "chu3", title: "因数分解（和と積のペア）", desc: "足して◯・掛けて△になる2数を瞬時に発見", inputType: "choice", targetTime: 40, modes: 3 },
    { id: "chu3_03", num: "03", category: "chu3", title: "平方根の変形（a√b）", desc: "ルートの中から平方数を取り出して簡単化", inputType: "sqrt", targetTime: 40, modes: 1 },
    { id: "chu3_04", num: "04", category: "chu3", title: "平方根の加減乗除・有理化", desc: "a√b への変形・掛け算・分母の有理化", inputType: "sqrt", targetTime: 50, modes: 3 },
    { id: "chu3_05", num: "05", category: "chu3", title: "2次方程式の解", desc: "因数分解型・共通因数型・平方根型を攻略", inputType: "choice", targetTime: 50, modes: 3 },
    { id: "chu3_06", num: "06", category: "chu3", title: "特別な直角三角形の比", desc: "1:1:√2 と 1:2:√3 から辺の長さを即答", inputType: "sqrt", targetTime: 45, modes: 4 },
    { id: "chu3_07", num: "07", category: "chu3", title: "和と積の2数ペア瞬殺", desc: "「足して◯・掛けて△」になる2数を4択で即答", inputType: "choice", targetTime: 30, modes: 3 },

    // 【特訓】7ステージ（中3のあとに配置）
    { id: "tokkun_01", num: "01", category: "tokkun", title: "15×15かけ算 ①", desc: "11〜15 × 2〜9 を頭の中で分解して即答", inputType: "number", targetTime: 35, modes: 1 },
    { id: "tokkun_02", num: "02", category: "tokkun", title: "15×15かけ算 ②", desc: "11〜15 × 11〜15 をおみやげ算で瞬殺", inputType: "number", targetTime: 40, modes: 1 },
    { id: "tokkun_03", num: "03", category: "tokkun", title: "平方数マスター", desc: "11²〜19²・25² を反射レベルで暗記", inputType: "number", targetTime: 25, modes: 1 },
    { id: "tokkun_04", num: "04", category: "tokkun", title: "素数・素因数分解フラッシュ", desc: "ひっかけ合成数を見抜き、素因数分解を即答", inputType: "choice", targetTime: 35, modes: 2 },
    { id: "tokkun_05", num: "05", category: "tokkun", title: "割合・百分率・歩合の即答", desc: "◯%引き・◯割引き・百分率を暗算で処理", inputType: "number", targetTime: 40, modes: 3 },
    { id: "tokkun_06", num: "06", category: "tokkun", title: "速さ・単位変換フラッシュ", desc: "時速⇔秒速（3.6の法則）と分速変換", inputType: "number", targetTime: 40, modes: 3 },
    { id: "tokkun_07", num: "07", category: "tokkun", title: "計算ミス撲滅ミックス", desc: "-3²・逆数・移項など定番の罠を撃破", inputType: "choice", targetTime: 40, modes: 5 }
  ];

  // =========================================================
  // 2. 数学・フォーマット・乱数ユーティリティ
  // =========================================================
  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function gcd(a, b) {
    a = Math.abs(a);
    b = Math.abs(b);
    while (b !== 0) {
      const t = b;
      b = a % b;
      a = t;
    }
    return a || 1;
  }

  function lcm(a, b) {
    return Math.abs(a * b) / gcd(a, b);
  }

  function cleanDecimal(num) {
    return String(Math.round(num * 100000) / 100000);
  }

  function fracHtml(num, den) {
    return `<span class="math-frac"><span class="frac-num">${num}</span><span class="frac-den">${den}</span></span>`;
  }

  function sqrtHtml(rad, coef = 1) {
    const r = `<span class="math-sqrt"><span class="sqrt-sym">√</span><span class="sqrt-rad">${rad}</span></span>`;
    if (coef === 1) return r;
    if (coef === -1) return `-${r}`;
    return `${coef}${r}`;
  }

  function powHtml(base, exp) {
    return `${base}<sup>${exp}</sup>`;
  }

  function signedParen(n) {
    return n < 0 ? `(${n})` : `${n}`;
  }

  function fmtLinear(a, b, v = "x") {
    let s = "";
    if (a !== 0) {
      if (a === 1) s += v;
      else if (a === -1) s += `-${v}`;
      else s += `${a}${v}`;
    }
    if (b !== 0) {
      if (s === "") s += `${b}`;
      else s += b > 0 ? ` + ${b}` : ` - ${Math.abs(b)}`;
    }
    return s || "0";
  }

  function fmtTwoVar(a, b, v1 = "x", v2 = "y") {
    let s = "";
    if (a !== 0) {
      if (a === 1) s += v1;
      else if (a === -1) s += `-${v1}`;
      else s += `${a}${v1}`;
    }
    if (b !== 0) {
      const absB = Math.abs(b) === 1 ? "" : Math.abs(b);
      if (s === "") {
        s += b < 0 ? `-${absB}${v2}` : `${absB}${v2}`;
      } else {
        s += b > 0 ? ` + ${absB}${v2}` : ` - ${absB}${v2}`;
      }
    }
    return s || "0";
  }

  function fmtQuadratic(b, c, v = "x") {
    let s = `${v}<sup>2</sup>`;
    if (b !== 0) {
      const absB = Math.abs(b) === 1 ? "" : Math.abs(b);
      s += b > 0 ? ` + ${absB}${v}` : ` - ${absB}${v}`;
    }
    if (c !== 0) {
      s += c > 0 ? ` + ${c}` : ` - ${Math.abs(c)}`;
    }
    return s;
  }

  function fmtMonomial(coef, px, py) {
    if (coef === 0) return "0";
    let s = "";
    const hasVar = px > 0 || py > 0;
    if (!hasVar) return String(coef);
    if (coef === -1) s += "-";
    else if (coef !== 1) s += String(coef);
    if (px === 1) s += "x";
    else if (px > 1) s += `x<sup>${px}</sup>`;
    if (py === 1) s += "y";
    else if (py > 1) s += `y<sup>${py}</sup>`;
    return s;
  }

  function normalizeChoiceKey(html) {
    return String(html ?? "").replace(/\s+/g, " ").trim();
  }

  function buildChoices(correctHtml, wrongHtmlList, fallbackPool = []) {
    const correctStr = String(correctHtml);
    const seen = new Set([normalizeChoiceKey(correctStr)]);
    const wrongs = [];
    for (const w of wrongHtmlList.concat(fallbackPool)) {
      if (w === undefined || w === null || w === "") continue;
      const str = String(w);
      const key = normalizeChoiceKey(str);
      if (key && !seen.has(key)) {
        seen.add(key);
        wrongs.push(str);
        if (wrongs.length === 3) break;
      }
    }
    // 万一3個未満のときは数値系なら ±1〜±3・符号反転で安全補完
    if (wrongs.length < 3 && /^-?\d+(\.\d+)?$/.test(correctStr)) {
      const baseNum = Number(correctStr);
      const extraCandidates = [
        cleanDecimal(-baseNum),
        cleanDecimal(baseNum + 1),
        cleanDecimal(baseNum - 1),
        cleanDecimal(baseNum + 2),
        cleanDecimal(baseNum - 2),
        cleanDecimal(baseNum * 10)
      ];
      for (const c of extraCandidates) {
        const key = normalizeChoiceKey(c);
        if (!seen.has(key)) {
          seen.add(key);
          wrongs.push(c);
          if (wrongs.length === 3) break;
        }
      }
    }
    const items = [{ html: correctStr, isCorrect: true }].concat(
      wrongs.map((h) => ({ html: h, isCorrect: false }))
    );
    return shuffle(items).map((item, idx) => ({
      id: String(idx),
      html: item.html,
      isCorrect: item.isCorrect
    }));
  }

  function fmtPairChoice(u, v) {
    const [a, b] = u <= v ? [u, v] : [v, u];
    return `${a} と ${b}`;
  }

  function simplifySqrt(n) {
    let coef = 1;
    let rad = n;
    for (let i = 2; i * i <= rad; i++) {
      while (rad % (i * i) === 0) {
        coef *= i;
        rad /= i * i;
      }
    }
    return { coef, rad };
  }

  function sqrtToAnswerStr(coef, rad) {
    if (rad === 1) return String(coef);
    if (coef === 1) return `√${rad}`;
    if (coef === -1) return `-√${rad}`;
    return `${coef}√${rad}`;
  }

  function sqrtToDisplayHtml(coef, rad) {
    if (rad === 1) return String(coef);
    return sqrtHtml(rad, coef);
  }

  // =========================================================
  // 3. 全32ステージ問題ジェネレータ（forcedMode対応＆丁寧なhint付き）
  // =========================================================
  const GENERATORS = {
    // -------------------------------------------------------
    // 【小学】
    // -------------------------------------------------------
    shogaku_01(forcedMode) {
      const mode = forcedMode !== undefined ? forcedMode % 3 : randInt(0, 2);
      if (mode === 0) {
        const base = pick([100, 200]);
        const diff = randInt(1, 3);
        const a = base - diff;
        const b = randInt(24, 88);
        const ans = a + b;
        return {
          key: `s1_add_${a}_${b}`,
          promptHtml: `${a} + ${b}`,
          inputType: "number",
          answer: String(ans),
          answerDisplayHtml: String(ans),
          hint: `① ${a} をキリのいい ${base} として ${base}+${b} を計算する。② 多めに足した ${diff} をあとから引こう！`,
          explanation: `(${base} + ${b}) - ${diff} ＝ ${base + b} - ${diff} ＝ ${ans}`
        };
      } else if (mode === 1) {
        const a = pick([100, 1000]);
        const b = a === 100 ? randInt(13, 89) : randInt(123, 889);
        if (b % 10 === 0) return GENERATORS.shogaku_01(mode);
        const ans = a - b;
        const hint = a === 1000
          ? `1000からの引き算ワザ！百の位と十の位は「足して9」、一の位だけ「足して10」になる数字を左から並べよう。`
          : `100からの引き算ワザ！十の位は「足して9」、一の位は「足して10」になる数字を探そう。`;
        return {
          key: `s1_sub_${a}_${b}`,
          promptHtml: `${a} - ${b}`,
          inputType: "number",
          answer: String(ans),
          answerDisplayHtml: String(ans),
          hint,
          explanation: `${a} - ${b} ＝ ${ans}（補数テクでくり下がりなし！）`
        };
      } else {
        const a = randInt(21, 79);
        const b = 100 - a;
        const c = randInt(15, 85);
        const ans = 100 + c;
        return {
          key: `s1_tri_${a}_${c}`,
          promptHtml: `${a} + ${c} + ${b}`,
          inputType: "number",
          answer: String(ans),
          answerDisplayHtml: String(ans),
          hint: `順番どおりに足さなくてOK！足してちょうど「100」になるペア（${a}と${b}）を先にくっつけよう。`,
          explanation: `(${a} + ${b}) + ${c} ＝ 100 + ${c} ＝ ${ans}`
        };
      }
    },

    shogaku_02(forcedMode) {
      const mode = forcedMode !== undefined ? forcedMode % 4 : randInt(0, 3);
      if (mode === 0) {
        const k = randInt(2, 9);
        const b = 4 * k;
        const ans = 25 * b;
        return {
          key: `s2_25_${b}`,
          promptHtml: `25 × ${b}`,
          inputType: "number",
          answer: String(ans),
          answerDisplayHtml: String(ans),
          hint: `「25 × 4 ＝ 100」の塊を作ろう！${b} を「4 × ${k}」に分けて、先に 25×4＝100 を計算するよ。`,
          explanation: `25 × 4 × ${k} ＝ 100 × ${k} ＝ ${ans}`
        };
      } else if (mode === 1) {
        const k = randInt(2, 9);
        const ans = 125 * 8 * k;
        return {
          key: `s2_125_${k}`,
          promptHtml: `125 × ${k} × 8`,
          inputType: "number",
          answer: String(ans),
          answerDisplayHtml: String(ans),
          hint: `かけ算は順番を変えてOK！「125 × 8 ＝ 1000」を先に作って、あとから ${k} をかけよう。`,
          explanation: `(125 × 8) × ${k} ＝ 1000 × ${k} ＝ ${ans}`
        };
      } else if (mode === 2) {
        const k = randInt(2, 5);
        const b = 8 * k;
        const ans = 125 * b;
        return {
          key: `s2_125b_${b}`,
          promptHtml: `125 × ${b}`,
          inputType: "number",
          answer: String(ans),
          answerDisplayHtml: String(ans),
          hint: `${b} を「8 × ${k}」に分解して、「125 × 8 ＝ 1000」の塊を作ろう！`,
          explanation: `(125 × 8) × ${k} ＝ 1000 × ${k} ＝ ${ans}`
        };
      } else {
        const m = randInt(12, 48);
        const ans = 5 * m * 2;
        return {
          key: `s2_52_${m}`,
          promptHtml: `5 × ${m} × 2`,
          inputType: "number",
          answer: String(ans),
          answerDisplayHtml: String(ans),
          hint: `まず「5 × 2 ＝ 10」を先に計算しよう！10倍するだけなので一瞬で答えが出るよ。`,
          explanation: `(5 × 2) × ${m} ＝ 10 × ${m} ＝ ${ans}`
        };
      }
    },

    shogaku_03(forcedMode) {
      const mode = forcedMode !== undefined ? forcedMode % 3 : randInt(0, 2);
      if (mode === 0) {
        const a = randInt(13, 68);
        const b = randInt(2, 8);
        const c = 10 - b;
        const ans = a * 10;
        return {
          key: `s3_add_${a}_${b}`,
          promptHtml: `${a} × ${b} + ${a} × ${c}`,
          inputType: "number",
          answer: String(ans),
          answerDisplayHtml: String(ans),
          hint: `両方に同じ「${a}」がかかっているよ！先に ${b}+${c} を足して「${a} × (${b}+${c})」にまとめよう。`,
          explanation: `${a} × (${b} + ${c}) ＝ ${a} × 10 ＝ ${ans}`
        };
      } else if (mode === 1) {
        const isPlus = randInt(0, 1) === 1;
        const base = isPlus ? 101 : 99;
        const a = randInt(4, 19);
        const ans = base * a;
        return {
          key: `s3_99_${base}_${a}`,
          promptHtml: `${base} × ${a}`,
          inputType: "number",
          answer: String(ans),
          answerDisplayHtml: String(ans),
          hint: `${base} を「100 ${isPlus ? "+ 1" : "- 1"}」と見て、100×${a} から 1×${a} を${isPlus ? "足そう" : "引こう"}！`,
          explanation: `100×${a} ${isPlus ? "+" : "-"} 1×${a} ＝ ${100 * a} ${isPlus ? "+" : "-"} ${a} ＝ ${ans}`
        };
      } else {
        const a = randInt(12, 45);
        const c = randInt(3, 9);
        const b = c + 10;
        const ans = a * 10;
        return {
          key: `s3_sub_${a}_${c}`,
          promptHtml: `${a} × ${b} - ${a} × ${c}`,
          inputType: "number",
          answer: String(ans),
          answerDisplayHtml: String(ans),
          hint: `共通の「${a}」でくくろう！先に ${b}-${c} を計算して「${a} × (${b}-${c})」にするよ。`,
          explanation: `${a} × (${b} - ${c}) ＝ ${a} × 10 ＝ ${ans}`
        };
      }
    },

    // ご要望対応：3.14のかけ算フラッシュを4択化（近い倍数・桁ズレ・くり上がりミス誤答）
    shogaku_04() {
      const mults = [2, 3, 4, 5, 6, 7, 8, 9, 12, 15, 16, 25];
      const n = pick(mults);
      const val = 3.14 * n;
      const ans = cleanDecimal(val);
      const wMultUp = cleanDecimal(3.14 * (n + 1));
      const wMultDown = cleanDecimal(3.14 * Math.max(1, n - 1));
      const wCarry = cleanDecimal(val + (n % 2 === 0 ? 1 : -1));
      const wDigitShift = val >= 10 ? cleanDecimal(val / 10) : cleanDecimal(val * 10);
      const wTenthsUp = cleanDecimal(val + 0.1);
      const wTenthsDown = cleanDecimal(val - 0.1);
      const choices = buildChoices(
        ans,
        [wMultUp, wCarry, wDigitShift],
        [wMultDown, wTenthsUp, wTenthsDown, cleanDecimal(val + 2)]
      );
      return {
        key: `s4_${n}`,
        promptHtml: `3.14 × ${n}`,
        inputType: "choice",
        answer: ans,
        answerDisplayHtml: ans,
        choices,
        point: "3.14×nは「3×n」と「0.14×n」に分けて、小数点の位置と一の位をチェック！",
        hint: `整数部分「3 × ${n} ＝ ${3 * n}」と小数部分「0.14 × ${n}」に分けて足してみよう！（一番右の位もヒントになるよ）`,
        explanation: `3×${n}＝${3 * n}、0.14×${n}＝${cleanDecimal(0.14 * n)} → 合計 ${ans}`
      };
    },

    // 分数⇔小数の双方向即答4択（桁ズレ・約分忘れトラップ誤答つき）
    shogaku_05(forcedMode) {
      const pairs = [
        { n: 1, d: 2, dec: "0.5", h: "1 ÷ 2 ＝ 半分なので 0.5！", exp: "1/2 ＝ 0.5" },
        { n: 1, d: 4, dec: "0.25", h: "0.5 のさらに半分が 1/4 だよ。", exp: "1/4 ＝ 0.25（半分の半分）" },
        { n: 3, d: 4, dec: "0.75", h: "1/4（＝0.25）が 3つ分！ 0.25 × 3 を計算しよう。", exp: "3/4 ＝ 0.25×3 ＝ 0.75" },
        { n: 1, d: 5, dec: "0.2", h: "分母と分子を2倍すると 2/10 になるよ！", exp: "1/5 ＝ 2/10 ＝ 0.2" },
        { n: 2, d: 5, dec: "0.4", h: "1/5（＝0.2）の2倍、または分母分子を2倍して 4/10！", exp: "2/5 ＝ 4/10 ＝ 0.4" },
        { n: 3, d: 5, dec: "0.6", h: "1/5（＝0.2）の3倍、または分母分子を2倍して 6/10！", exp: "3/5 ＝ 6/10 ＝ 0.6" },
        { n: 4, d: 5, dec: "0.8", h: "1/5（＝0.2）の4倍、または分母分子を2倍して 8/10！", exp: "4/5 ＝ 8/10 ＝ 0.8" },
        { n: 1, d: 8, dec: "0.125", h: "0.25 のさらに半分！1/8 ＝ 0.125 は超頻出なので覚えておこう。", exp: "1/8 ＝ 0.125（超頻出・暗記推奨！）" },
        { n: 3, d: 8, dec: "0.375", h: "1/8 ＝ 0.125 を3倍しよう（0.125 × 3）。", exp: "3/8 ＝ 0.125×3 ＝ 0.375" },
        { n: 5, d: 8, dec: "0.625", h: "1/2（＝0.5）＋ 1/8（＝0.125）で考えるとカンタン！", exp: "5/8 ＝ 0.5 + 0.125 ＝ 0.625" },
        { n: 7, d: 8, dec: "0.875", h: "1 から 1/8（＝0.125）を引くと速いよ！", exp: "7/8 ＝ 1 - 0.125 ＝ 0.875" },
        { n: 1, d: 20, dec: "0.05", h: "分母と分子を5倍すると 5/100 になるよ！", exp: "1/20 ＝ 5/100 ＝ 0.05" },
        { n: 1, d: 25, dec: "0.04", h: "分母と分子を4倍すると 4/100 になるよ！", exp: "1/25 ＝ 4/100 ＝ 0.04" }
      ];
      const p = pick(pairs);
      const mode = forcedMode !== undefined ? forcedMode % 2 : randInt(0, 1);
      const decVal = Number(p.dec);

      if (mode === 0) {
        // 分数 → 小数（桁ズレ・補数・分子そのままミスを優先生成）
        const wShiftUp = cleanDecimal(decVal * 10);
        const wShiftDown = cleanDecimal(decVal / 10);
        const wComp = cleanDecimal(1 - decVal);
        const wNumTrap = cleanDecimal(p.n / 10);
        const wPlus = cleanDecimal(decVal + (decVal < 0.2 ? 0.05 : 0.1));
        const choices = buildChoices(
          p.dec,
          [wShiftDown, wComp, wNumTrap],
          [wShiftUp, wPlus, cleanDecimal(decVal + 0.2)]
        );
        return {
          key: `s5_f2d_${p.n}_${p.d}`,
          promptHtml: `<span class="prompt-sub">小数になおすと？</span><br>${fracHtml(p.n, p.d)}`,
          inputType: "choice",
          answer: p.dec,
          answerDisplayHtml: p.dec,
          choices,
          point: "1/4＝0.25・1/8＝0.125・1/5＝0.2 を基準に小数点の桁ズレに注意！",
          hint: p.h,
          explanation: p.exp
        };
      } else {
        // 小数 → 分数（約分忘れ・近い分子ズレ・分母取り違え誤答を優先生成）
        const correct = fracHtml(p.n, p.d);
        const unreduced = fracHtml(p.n * 2, p.d * 2);
        const nearNum = p.n + 1 < p.d ? fracHtml(p.n + 1, p.d) : fracHtml(Math.max(1, p.n - 1), p.d);
        const altDen = p.d === 2 ? 4 : p.d === 4 ? 8 : p.d === 5 ? 10 : p.d === 8 ? 4 : p.d === 20 ? 10 : 20;
        const wrongDen = fracHtml(p.n, altDen);
        const compFrac = p.d - p.n !== p.n ? fracHtml(p.d - p.n, p.d) : fracHtml(1, p.d * 2);
        const choices = buildChoices(
          correct,
          [unreduced, nearNum, wrongDen],
          [compFrac, fracHtml(p.n * 5, p.d * 5), fracHtml(p.n + 2 < p.d ? p.n + 2 : 1, p.d)]
        );
        return {
          key: `s5_d2f_${p.n}_${p.d}`,
          promptHtml: `<span class="prompt-sub">いちばん簡単な分数になおすと？</span><br>${p.dec}`,
          inputType: "choice",
          answer: correct,
          answerDisplayHtml: correct,
          choices,
          point: "小数→分数は必ず最後まで約分した形（既約分数）を選ぼう！",
          hint: `${p.dec} は分数に直すと「${p.n}/${p.d}」！約分されていないひっかけ選択肢に気をつけよう。`,
          explanation: `${p.dec} ＝ ${p.n}/${p.d}（約分しきった形が正解！）`
        };
      }
    },

    shogaku_06() {
      const bases = [
        [1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5],
        [1, 6], [5, 6], [2, 7], [3, 7], [3, 8], [5, 8], [4, 9], [5, 9]
      ];
      const [p, q] = pick(bases);
      const k = randInt(2, 9);
      const num = p * k;
      const den = q * k;
      return {
        key: `s6_${num}_${den}`,
        promptHtml: `<span class="prompt-sub">約分しよう</span><br>${fracHtml(num, den)}`,
        inputType: "fraction",
        answer: `${p}/${q}`,
        answerDisplayHtml: fracHtml(p, q),
        hint: `上下を同じ数（2・3・5など）で割れなくなるまで割ろう！今回は「${k}」で一気に割れるよ。`,
        explanation: `上下を最大公約数の ${k} で割ると ${p}/${q}`
      };
    },

    shogaku_07(forcedMode) {
      const dens = [2, 3, 4, 5, 6, 8, 9, 10, 12];
      let d1 = pick(dens);
      let d2 = pick(dens);
      while (d1 === d2) d2 = pick(dens);
      const n1 = randInt(1, d1 - 1);
      const n2 = randInt(1, d2 - 1);
      if (gcd(n1, d1) > 1 || gcd(n2, d2) > 1) return GENERATORS.shogaku_07(forcedMode);

      const isAdd = forcedMode !== undefined ? forcedMode % 2 === 0 : randInt(0, 1) === 1;
      const L = lcm(d1, d2);
      if (L > 36) return GENERATORS.shogaku_07(forcedMode);

      const m1 = n1 * (L / d1);
      const m2 = n2 * (L / d2);
      let resNum, op, aN = n1, aD = d1, bN = n2, bD = d2;
      if (isAdd) {
        op = "+";
        resNum = m1 + m2;
      } else {
        op = "-";
        if (m1 === m2) return GENERATORS.shogaku_07(forcedMode);
        if (m1 < m2) {
          [aN, aD, bN, bD] = [n2, d2, n1, d1];
          resNum = m2 - m1;
        } else {
          resNum = m1 - m2;
        }
      }
      const g = gcd(resNum, L);
      const fn = resNum / g;
      const fd = L / g;
      const ansStr = fd === 1 ? String(fn) : `${fn}/${fd}`;
      const ansHtml = fd === 1 ? String(fn) : fracHtml(fn, fd);
      const ma = aN * (L / aD);
      const mb = bN * (L / bD);
      const reduceNote = g > 1 ? ` → ${g}で約分して ${ansStr}` : "";

      return {
        key: `s7_${aN}_${aD}_${op}_${bN}_${bD}`,
        promptHtml: `${fracHtml(aN, aD)} ${op} ${fracHtml(bN, bD)}`,
        inputType: "fraction",
        answer: ansStr,
        answerDisplayHtml: ansHtml,
        hint: `① 分母を最小公倍数の「${L}」にそろえる（${ma}/${L} ${op} ${mb}/${L}）。② 分子どうしを計算して、最後に約分できるか確認しよう！`,
        explanation: `${ma}/${L} ${op} ${mb}/${L} ＝ ${resNum}/${L}${reduceNote}`
      };
    },

    shogaku_08(forcedMode) {
      const mode = forcedMode !== undefined ? forcedMode % 6 : randInt(0, 5);
      const makers = [
        () => {
          const v = pick([1.5, 2.4, 3.2, 0.8, 4.5, 1.25]);
          return { p: `${v} m ＝ 何 cm？`, a: cleanDecimal(v * 100), u: "cm", h: "1m ＝ 100cm。小数点を右に2つ動かす（×100）よ！", e: `${v} × 100 ＝ ${cleanDecimal(v * 100)}cm` };
        },
        () => {
          const v = pick([250, 340, 120, 450, 80, 1500]);
          return { p: `${v} cm ＝ 何 m？`, a: cleanDecimal(v / 100), u: "m", h: "100cm ＝ 1m。小数点を左に2つ動かす（÷100）よ！", e: `${v} ÷ 100 ＝ ${cleanDecimal(v / 100)}m` };
        },
        () => {
          const v = pick([1.2, 2.5, 0.4, 3.6, 0.75]);
          return { p: `${v} kg ＝ 何 g？`, a: cleanDecimal(v * 1000), u: "g", h: "1kg ＝ 1000g。小数点を右に3つ動かす（×1000）よ！", e: `${v} × 1000 ＝ ${cleanDecimal(v * 1000)}g` };
        },
        () => {
          const v = pick([0.5, 1.5, 2.5, 0.25, 0.75, 1.25, 2, 3]);
          return { p: `${v} 時間 ＝ 何 分？`, a: cleanDecimal(v * 60), u: "分", h: "1時間 ＝ 60分。元の数に 60 をかけよう！（0.5時間＝30分、0.25時間＝15分）", e: `${v} × 60 ＝ ${cleanDecimal(v * 60)}分` };
        },
        () => {
          const v = pick([15, 30, 45, 90, 120, 150]);
          return { p: `${v} 分 ＝ 何 時間？`, a: cleanDecimal(v / 60), u: "時間", h: "60分 ＝ 1時間。分を 60 で割ろう！（30分＝0.5時間、15分＝0.25時間）", e: `${v} ÷ 60 ＝ ${cleanDecimal(v / 60)}時間` };
        },
        () => {
          const v = pick([1.4, 2.5, 0.6, 3.8, 5]);
          return { p: `${v} L ＝ 何 dL？`, a: cleanDecimal(v * 10), u: "dL", h: "1L ＝ 10dL。小数点を右に1つ動かす（×10）よ！", e: `${v} × 10 ＝ ${cleanDecimal(v * 10)}dL` };
        }
      ];
      const q = makers[mode]();
      return {
        key: `s8_${q.p}`,
        promptHtml: `<span class="prompt-sub">${q.p}</span>`,
        inputType: "number",
        answer: q.a,
        answerDisplayHtml: `${q.a} ${q.u}`,
        hint: q.h,
        explanation: q.e
      };
    },

    // -------------------------------------------------------
    // 【中1】
    // -------------------------------------------------------
    chu1_01(forcedMode) {
      const a = randInt(-15, 15);
      const b = randInt(-15, 15);
      if (a === 0 || b === 0) return GENERATORS.chu1_01(forcedMode);
      const isAdd = forcedMode !== undefined ? forcedMode % 2 === 0 : randInt(0, 1) === 1;
      const ans = isAdd ? a + b : a - b;
      const prompt = isAdd ? `${a} + ${signedParen(b)}` : `${a} - ${signedParen(b)}`;
      const hint = !isAdd && b < 0
        ? `「- (-◯)」はプラスに変身！ ${a} + ${Math.abs(b)} として計算しよう。`
        : isAdd
        ? `同じ符号どうしなら足してその符号。ちがう符号どうしなら「大きい数 − 小さい数」をして、大きい方の符号をつけるよ！`
        : `引き算は後ろの符号を逆にして足し算にしよう（${a} + (${-b})）。`;
      const exp = !isAdd && b < 0
        ? `マイナスを引くのは足し算！ ${a} + ${Math.abs(b)} ＝ ${ans}`
        : `${prompt} ＝ ${ans}`;
      return {
        key: `c1_1_${a}_${isAdd}_${b}`,
        promptHtml: prompt,
        inputType: "number",
        answer: String(ans),
        answerDisplayHtml: String(ans),
        hint,
        explanation: exp
      };
    },

    chu1_02(forcedMode) {
      const mode = forcedMode !== undefined ? forcedMode % 3 : randInt(0, 2);
      if (mode === 0) {
        const a = randInt(-9, 9);
        const b = randInt(-9, 9);
        if (a === 0 || b === 0 || (a > 0 && b > 0)) return GENERATORS.chu1_02(mode);
        const ans = a * b;
        return {
          key: `c1_2m_${a}_${b}`,
          promptHtml: `${signedParen(a)} × ${signedParen(b)}`,
          inputType: "number",
          answer: String(ans),
          answerDisplayHtml: String(ans),
          hint: `① まず符号を決める（マイナスが2個なら＋、1個なら−）。② あとはふつうに九九でかけよう！`,
          explanation: `${signedParen(a)} × ${signedParen(b)} ＝ ${ans}`
        };
      } else if (mode === 1) {
        const b = pick([-9, -8, -7, -6, -5, -4, -3, -2, 2, 3, 4, 6]);
        const q = pick([-9, -8, -7, -6, -5, -4, -3, -2, 2, 3, 4, 5, 6]);
        if (b > 0 && q > 0) return GENERATORS.chu1_02(mode);
        const a = b * q;
        return {
          key: `c1_2d_${a}_${b}`,
          promptHtml: `${signedParen(a)} ÷ ${signedParen(b)}`,
          inputType: "number",
          answer: String(q),
          answerDisplayHtml: String(q),
          hint: `① マイナスが2個なら答えは＋、1個なら−。② 数字どうし（${Math.abs(a)} ÷ ${Math.abs(b)}）を割ろう！`,
          explanation: `${signedParen(a)} ÷ ${signedParen(b)} ＝ ${q}`
        };
      } else {
        const n = randInt(2, 5);
        const sub = randInt(0, 2);
        if (sub === 0) {
          const ans = -(n * n);
          return {
            key: `c1_2p0_${n}`,
            promptHtml: `-${n}<sup>2</sup>`,
            inputType: "number",
            answer: String(ans),
            answerDisplayHtml: String(ans),
            hint: `カッコがないときは「数字の ${n} だけ」を2回かけて、先頭のマイナスはそのまま残すよ！`,
            explanation: `-(${n}×${n}) ＝ ${ans}`
          };
        } else if (sub === 1) {
          const ans = n * n;
          return {
            key: `c1_2p1_${n}`,
            promptHtml: `(-${n})<sup>2</sup>`,
            inputType: "number",
            answer: String(ans),
            answerDisplayHtml: String(ans),
            hint: `カッコの外に2乗があるときは「(-${n}) × (-${n})」。マイナス×マイナスでプラスになるよ！`,
            explanation: `(-${n})×(-${n}) ＝ ${ans}`
          };
        } else {
          const m = randInt(2, 3);
          const ans = -(m * m * m);
          return {
            key: `c1_2p2_${m}`,
            promptHtml: `(-${m})<sup>3</sup>`,
            inputType: "number",
            answer: String(ans),
            answerDisplayHtml: String(ans),
            hint: `(-${m})を3回かけるよ。マイナスを奇数回かけると答えはマイナスになる！`,
            explanation: `(-${m})×(-${m})×(-${m}) ＝ ${ans}`
          };
        }
      }
    },

    chu1_03(forcedMode) {
      const mode = forcedMode !== undefined ? forcedMode % 3 : randInt(0, 2);
      if (mode === 0) {
        const a = randInt(-8, 12);
        const b = randInt(2, 6);
        const c = randInt(-6, -2);
        const ans = a - b * c;
        return {
          key: `c1_3a_${a}_${b}_${c}`,
          promptHtml: `${a} - ${b} × (${c})`,
          inputType: "number",
          answer: String(ans),
          answerDisplayHtml: String(ans),
          hint: `① 引き算より「かけ算」を先に計算！ -${b} × (${c}) ＝ +${-b * c}。② 最後に ${a} と足そう。`,
          explanation: `${a} + ${-b * c} ＝ ${ans}`
        };
      } else if (mode === 1) {
        const n = randInt(2, 4);
        const b = randInt(2, 5);
        const c = randInt(2, 5);
        const ans = n * n - b * c;
        return {
          key: `c1_3b_${n}_${b}_${c}`,
          promptHtml: `(-${n})<sup>2</sup> - ${b} × ${c}`,
          inputType: "number",
          answer: String(ans),
          answerDisplayHtml: String(ans),
          hint: `① 左の2乗（(-${n})² ＝ ${n * n}）と、右のかけ算（${b}×${c} ＝ ${b * c}）をそれぞれ先に計算。② 最後に引き算しよう！`,
          explanation: `${n * n} - ${b * c} ＝ ${ans}`
        };
      } else {
        const d = pick([-6, -4, -3, -2]);
        const q = randInt(-5, 5);
        if (q === 0) return GENERATORS.chu1_03(mode);
        const a = d * q;
        const b = randInt(-9, 9);
        if (b === 0) return GENERATORS.chu1_03(mode);
        const ans = q + b;
        return {
          key: `c1_3c_${a}_${d}_${b}`,
          promptHtml: `${signedParen(a)} ÷ (${d}) ${b > 0 ? "+ " + b : "- " + Math.abs(b)}`,
          inputType: "number",
          answer: String(ans),
          answerDisplayHtml: String(ans),
          hint: `① まずわり算「${signedParen(a)} ÷ (${d})」を計算しよう。② その答えに ${b > 0 ? b + "を足す" : Math.abs(b) + "を引く"}よ！`,
          explanation: `${q} ${b > 0 ? "+ " + b : "- " + Math.abs(b)} ＝ ${ans}`
        };
      }
    },

    chu1_04() {
      const a = randInt(-6, 8);
      const b = randInt(-8, 8);
      const c = randInt(-7, 7);
      const d = randInt(-8, 8);
      if (a === 0 || b === 0 || c === 0 || d === 0 || a + c === 0 || b + d === 0) {
        return GENERATORS.chu1_04();
      }
      const prompt = `${fmtLinear(a, b)} ${c > 0 ? "+ " + fmtLinear(c, 0) : "- " + fmtLinear(Math.abs(c), 0)} ${d > 0 ? "+ " + d : "- " + Math.abs(d)}`;
      const ra = a + c;
      const rb = b + d;
      const correct = fmtLinear(ra, rb);
      const choices = buildChoices(
        correct,
        [fmtLinear(a - c, rb), fmtLinear(ra, b - d), fmtLinear(-ra, rb)],
        [fmtLinear(ra, -rb), fmtLinear(ra + 1, rb), fmtLinear(ra, rb + 2)]
      );
      return {
        key: `c1_4_${a}_${b}_${c}_${d}`,
        promptHtml: prompt,
        inputType: "choice",
        answer: correct,
        answerDisplayHtml: correct,
        choices,
        hint: `① xがついた項どうし（${a}x と ${c > 0 ? "+" + c : c}x）をまとめる。② 数字だけ（${b} と ${d > 0 ? "+" + d : d}）をまとめよう！`,
        explanation: `(${a}${c > 0 ? "+" + c : c})x ＋ (${b}${d > 0 ? "+" + d : d}) ＝ ${correct}`
      };
    },

    chu1_05() {
      const k = pick([-5, -4, -3, -2, 2, 3, 4]);
      const a = randInt(-5, 6);
      const b = randInt(-6, 6);
      if (a === 0 || b === 0) return GENERATORS.chu1_05();
      const ra = k * a;
      const rb = k * b;
      const correct = fmtLinear(ra, rb);
      const choices = buildChoices(
        correct,
        [fmtLinear(ra, -rb), fmtLinear(ra, b), fmtLinear(-ra, rb)],
        [fmtLinear(ra, rb + k), fmtLinear(ra + a, rb)]
      );
      return {
        key: `c1_5_${k}_${a}_${b}`,
        promptHtml: `${k}(${fmtLinear(a, b)})`,
        inputType: "choice",
        answer: correct,
        answerDisplayHtml: correct,
        choices,
        hint: `外の「${k}」をカッコの中の前と後ろ、両方にかける（分配法則）よ！後ろの符号ミスに注意！`,
        explanation: `${k}×(${fmtLinear(a, 0)}) ＋ ${k}×(${b}) ＝ ${correct}`
      };
    },

    chu1_06(forcedMode) {
      const x = randInt(-7, 9);
      const mode = forcedMode !== undefined ? forcedMode % 2 : randInt(0, 1);
      if (mode === 0) {
        const a = randInt(2, 7);
        const b = randInt(-12, 12);
        if (b === 0) return GENERATORS.chu1_06(mode);
        const c = a * x + b;
        return {
          key: `c1_6a_${a}_${b}_${x}`,
          promptHtml: `${fmtLinear(a, b)} = ${c}`,
          inputType: "number",
          answer: String(x),
          answerDisplayHtml: `x = ${x}`,
          hint: `① ${b > 0 ? "+" + b : b} を符号を逆にして右辺に移項しよう（${a}x ＝ ${c} ${b > 0 ? "- " + b : "+ " + Math.abs(b)}）。② 最後に両辺を ${a} で割るよ！`,
          explanation: `${a}x ＝ ${c} ${b > 0 ? "- " + b : "+ " + Math.abs(b)} ＝ ${a * x} → x ＝ ${x}`
        };
      } else {
        const a = randInt(3, 8);
        const c = randInt(1, 6);
        if (a === c) return GENERATORS.chu1_06(mode);
        const b = randInt(-9, 9);
        if (b === 0) return GENERATORS.chu1_06(mode);
        const d = (a - c) * x + b;
        return {
          key: `c1_6b_${a}_${b}_${c}_${x}`,
          promptHtml: `${fmtLinear(a, b)} = ${fmtLinear(c, d)}`,
          inputType: "number",
          answer: String(x),
          answerDisplayHtml: `x = ${x}`,
          hint: `① xの項を左辺へ、数字を右辺へ符号を逆にして移項しよう。② ${a - c}x ＝ ${d - b} を解くよ！`,
          explanation: `${a - c}x ＝ ${d - b} → x ＝ ${x}`
        };
      }
    },

    // 新規【中1】符号と累乗の瞬時判定（(-3)² と -3²・(-1)ⁿ の違いを4択で特訓）
    chu1_07(forcedMode) {
      const mode = forcedMode !== undefined ? forcedMode % 4 : randInt(0, 3);
      if (mode === 0) {
        const a = randInt(2, 8);
        const isParen = randInt(0, 1) === 1;
        const ans = isParen ? a * a : -(a * a);
        const promptHtml = isParen ? `(-${a})<sup>2</sup>` : `-${a}<sup>2</sup>`;
        const choices = buildChoices(
          String(ans),
          [String(-ans), String(isParen ? a * 2 : -(a * 2)), String(isParen ? -(a * 2) : a * 2)],
          [String(ans + 1), String(ans - 1), String(ans + 2)]
        );
        return {
          key: `c1_7_sq_${a}_${isParen}`,
          promptHtml,
          inputType: "choice",
          answer: String(ans),
          answerDisplayHtml: String(ans),
          choices,
          point: isParen
            ? "カッコの外に2乗があるときは、マイナスも2回かけるのでプラス！"
            : "カッコがないときは数字だけ2乗！先頭のマイナスはそのまま残る！",
          hint: isParen
            ? `(-${a})² は「(-${a}) × (-${a})」のこと！マイナス×マイナスはプラスになるよ。`
            : `-${a}² は「−(${a} × ${a})」のこと！2乗は数字の ${a} だけに付いているよ。`,
          explanation: isParen
            ? `(-${a}) × (-${a}) ＝ ${ans}`
            : `-(${a} × ${a}) ＝ ${ans}`
        };
      } else if (mode === 1) {
        const a = pick([2, 3, 4]);
        const isParen = randInt(0, 1) === 1;
        const cube = a * a * a;
        const ans = -cube;
        const promptHtml = isParen ? `(-${a})<sup>3</sup>` : `-${a}<sup>3</sup>`;
        const choices = buildChoices(
          String(ans),
          [String(cube), String(-(a * 3)), String(a * 3)],
          [String(-(a * a)), String(a * a), String(ans - 1)]
        );
        return {
          key: `c1_7_cb_${a}_${isParen}`,
          promptHtml,
          inputType: "choice",
          answer: String(ans),
          answerDisplayHtml: String(ans),
          choices,
          point: isParen
            ? "マイナスの奇数乗（3乗など）はマイナスが奇数個なので必ずマイナス！"
            : "カッコなしの3乗は数字だけ3回かけて、先頭のマイナスを残す！",
          hint: isParen
            ? `(-${a})を3回かけるよ（×3ではなく ${a}×${a}×${a}）。マイナス3個なので答えはマイナス！`
            : `数字の ${a} だけ3回かけて（${a}×${a}×${a}＝${cube}）、先頭のマイナスをつけよう！`,
          explanation: isParen
            ? `(-${a})×(-${a})×(-${a}) ＝ ${ans}`
            : `-(${a}×${a}×${a}) ＝ ${ans}`
        };
      } else if (mode === 2) {
        const a = randInt(2, 6);
        const sq = a * a;
        const ans = -sq;
        const promptHtml = `-(-${a})<sup>2</sup>`;
        const choices = buildChoices(
          String(ans),
          [String(sq), String(a * 2), String(-(a * 2))],
          [String(ans - 1), String(sq + 1)]
        );
        return {
          key: `c1_7_neg_${a}`,
          promptHtml,
          inputType: "choice",
          answer: String(ans),
          answerDisplayHtml: String(ans),
          choices,
          point: "外のマイナスは後回し！先に (-a)² をプラスで計算してからマイナスをつける！",
          hint: `① まず (-${a})² ＝ +${sq} を先に計算する。② その前に「−」がついているので答えは -${sq}！`,
          explanation: `-(+${sq}) ＝ ${ans}（マイナス同士を先に打ち消さないこと！）`
        };
      } else {
        const n = pick([2, 3, 4, 5, 6, 7, 10, 11]);
        const isParen = randInt(0, 1) === 1;
        const isEven = n % 2 === 0;
        const ans = isParen ? (isEven ? 1 : -1) : -1;
        const promptHtml = isParen ? `(-1)<sup>${n}</sup>` : `-1<sup>${n}</sup>`;
        const choices = buildChoices(
          String(ans),
          [String(-ans), String(n), String(-n)],
          ["0", "2", "-2"]
        );
        return {
          key: `c1_7_one_${n}_${isParen}`,
          promptHtml,
          inputType: "choice",
          answer: String(ans),
          answerDisplayHtml: String(ans),
          choices,
          point: isParen
            ? "(-1)の偶数乗は＋1、奇数乗は−1！1は何回かけても1！"
            : "カッコなしの -1ⁿ は指数が偶数でも必ず −1！",
          hint: isParen
            ? `1は何回かけても1！あとは指数「${n}」が${isEven ? "偶数なのでプラス" : "奇数なのでマイナス"}になるよ。`
            : `カッコがないので 1 を${n}回かけてから先頭のマイナスをつけるよ（答えは必ず -1）！`,
          explanation: isParen
            ? `(-1)の${isEven ? "偶数" : "奇数"}乗なので ${ans}`
            : `-(1の${n}乗) ＝ -1`
        };
      }
    },

    // -------------------------------------------------------
    // 【中2】
    // -------------------------------------------------------
    chu2_01(forcedMode) {
      const a = randInt(-5, 6);
      const b = randInt(-5, 6);
      const c = randInt(-5, 6);
      const d = randInt(-5, 6);
      if (!a || !b || !c || !d) return GENERATORS.chu2_01(forcedMode);
      const isSub = forcedMode !== undefined ? forcedMode % 2 === 0 : randInt(0, 2) !== 0;
      const ra = isSub ? a - c : a + c;
      const rb = isSub ? b - d : b + d;
      if (ra === 0 || rb === 0) return GENERATORS.chu2_01(forcedMode);
      const op = isSub ? "-" : "+";
      const correct = fmtTwoVar(ra, rb);
      const wrong1 = fmtTwoVar(ra, isSub ? b + d : b - d);
      const wrong2 = fmtTwoVar(isSub ? a + c : a - c, rb);
      const wrong3 = fmtTwoVar(-ra, rb);
      const choices = buildChoices(correct, [wrong1, wrong2, wrong3], [fmtTwoVar(ra, -rb), fmtTwoVar(ra + 1, rb)]);
      return {
        key: `c2_1_${a}_${b}_${op}_${c}_${d}`,
        promptHtml: `(${fmtTwoVar(a, b)}) ${op} (${fmtTwoVar(c, d)})`,
        inputType: "choice",
        answer: correct,
        answerDisplayHtml: correct,
        choices,
        hint: isSub
          ? `① 後ろのカッコの前の「−」に注意！中の2つの符号を両方ひっくり返して外そう。② xどうし、yどうしをまとめるよ。`
          : `そのままカッコを外して、xの項どうし・yの項どうしをそれぞれ足し算しよう！`,
        explanation: isSub
          ? `${fmtTwoVar(a, b)} + (${fmtTwoVar(-c, -d)}) ＝ ${correct}`
          : `(${a}+${c})x + (${b}+${d})y ＝ ${correct}`
      };
    },

    chu2_02(forcedMode) {
      const mode = forcedMode !== undefined ? forcedMode % 3 : randInt(0, 2);
      if (mode === 0) {
        const a = pick([-3, -2, 2, 3]);
        const b = pick([-4, -3, -2, 2, 3, 4]);
        const coef = a * a * b;
        const correct = fmtMonomial(coef, 3, 1);
        const choices = buildChoices(
          correct,
          [fmtMonomial(-coef, 3, 1), fmtMonomial(a * 2 * b, 3, 1), fmtMonomial(coef, 2, 1)],
          [fmtMonomial(coef, 3, 2)]
        );
        return {
          key: `c2_2sq_${a}_${b}`,
          promptHtml: `(${fmtMonomial(a, 1, 0)})<sup>2</sup> × ${signedParen(b)}xy`,
          inputType: "choice",
          answer: correct,
          answerDisplayHtml: correct,
          choices,
          hint: `① まず2乗を先に計算（${a * a}x²）。② 数字どうし（${a * a}×${b}）と文字（x²×xy ＝ x³y）をそれぞれかけよう！`,
          explanation: `${a * a}x² × ${signedParen(b)}xy ＝ ${correct}`
        };
      } else if (mode === 1) {
        const a = pick([-3, -2, 2, 3]);
        const b = pick([-4, -3, -2, 2, 3, 4]);
        const coef = a * b;
        const correct = fmtMonomial(coef, 2, 2);
        const choices = buildChoices(
          correct,
          [fmtMonomial(-coef, 2, 2), fmtMonomial(coef, 2, 1), fmtMonomial(coef, 1, 2)],
          [fmtMonomial(a + b, 2, 2)]
        );
        return {
          key: `c2_2m_${a}_${b}`,
          promptHtml: `${signedParen(a)}xy × ${signedParen(b)}xy`,
          inputType: "choice",
          answer: correct,
          answerDisplayHtml: correct,
          choices,
          hint: `① 符号と数字どうし（${a}×${b}）をかける。② xが2個、yが2個なので「x²y²」をつけよう！`,
          explanation: `(${a}×${b}) × x² × y² ＝ ${correct}`
        };
      } else {
        const d = pick([-4, -3, -2, 2, 3, 4]);
        const q = pick([-5, -4, -3, -2, 2, 3, 4, 5]);
        const a = d * q;
        const correct = fmtMonomial(q, 1, 1);
        const choices = buildChoices(
          correct,
          [fmtMonomial(-q, 1, 1), fmtMonomial(q, 2, 1), fmtMonomial(q, 1, 0)],
          [fmtMonomial(q, 1, 2)]
        );
        return {
          key: `c2_2d_${a}_${d}`,
          promptHtml: `${fmtMonomial(a, 2, 2)} ÷ (${fmtMonomial(d, 1, 1)})`,
          inputType: "choice",
          answer: correct,
          answerDisplayHtml: correct,
          choices,
          hint: `① 数字どうし（${a} ÷ ${d}）を割る。② 文字（x²y² ÷ xy）は1個ずつ約分されて xy が残るよ！`,
          explanation: `(${a}÷${d}) × (x²y² ÷ xy) ＝ ${correct}`
        };
      }
    },

    chu2_03(forcedMode) {
      const x = randInt(-5, 6);
      const y = randInt(-5, 6);
      const a1 = randInt(1, 4);
      const a2 = randInt(1, 4);
      const b = randInt(1, 4);
      if (a1 === a2) return GENERATORS.chu2_03(forcedMode);
      const sameSign = forcedMode !== undefined ? forcedMode % 2 === 0 : randInt(0, 1) === 1;
      const b2 = sameSign ? b : -b;
      const c1 = a1 * x + b * y;
      const c2 = a2 * x + b2 * y;
      const eq1 = `${fmtTwoVar(a1, b)} = ${c1}`;
      const eq2 = `${fmtTwoVar(a2, b2)} = ${c2}`;
      const action = sameSign ? "① − ② で y を消去！" : "① ＋ ② で y を消去！";
      const diffA = sameSign ? a1 - a2 : a1 + a2;
      const diffC = sameSign ? c1 - c2 : c1 + c2;
      return {
        key: `c2_3_${a1}_${a2}_${b}_${sameSign}_${x}_${y}`,
        promptHtml: `<span class="prompt-sub">x の値を求めよ</span><div class="sys-eq"><div>① ${eq1}</div><div>② ${eq2}</div></div>`,
        inputType: "number",
        answer: String(x),
        answerDisplayHtml: `x = ${x}`,
        hint: `y の数字がそろっているよ！${sameSign ? "同じ符号なので「① − ②」" : "ちがう符号なので「① ＋ ②」"}をして y を消そう。`,
        explanation: `${action} ${diffA}x ＝ ${diffC} → x ＝ ${x}`
      };
    },

    chu2_04(forcedMode) {
      const mode = forcedMode !== undefined ? forcedMode % 3 : randInt(0, 2);
      if (mode === 0) {
        const a = pick([-4, -3, -2, -1, 1, 2, 3, 4, 5]);
        const b = randInt(-6, 6);
        const x1 = randInt(-2, 2);
        const dx = randInt(2, 4);
        const x2 = x1 + dx;
        const y1 = a * x1 + b;
        const y2 = a * x2 + b;
        return {
          key: `c2_4a_${x1}_${y1}_${x2}_${y2}`,
          promptHtml: `<span class="prompt-sub">2点 (${x1}, ${y1}), (${x2}, ${y2}) を通る直線の「傾き」は？</span>`,
          inputType: "number",
          answer: String(a),
          answerDisplayHtml: String(a),
          hint: `傾き ＝ (yの増加量) ÷ (xの増加量)！ xはいくつ増えた？ yはいくつ増えた？`,
          explanation: `(${y2} - ${signedParen(y1)}) ÷ (${x2} - ${signedParen(x1)}) ＝ ${y2 - y1} ÷ ${dx} ＝ ${a}`
        };
      } else if (mode === 1) {
        const a = pick([-3, -2, 2, 3, 4]);
        const b = randInt(-8, 8);
        const x1 = randInt(-3, 4);
        if (x1 === 0) return GENERATORS.chu2_04(mode);
        const y1 = a * x1 + b;
        return {
          key: `c2_4b_${a}_${x1}_${y1}`,
          promptHtml: `<span class="prompt-sub">傾き ${a} で、点 (${x1}, ${y1}) を通る直線の「切片」は？</span>`,
          inputType: "number",
          answer: String(b),
          answerDisplayHtml: String(b),
          hint: `「y ＝ ax + b」の式に、a＝${a}, x＝${x1}, y＝${y1} をあてはめて b を求めよう！`,
          explanation: `${y1} ＝ ${a}×${signedParen(x1)} + b → b ＝ ${y1} - ${signedParen(a * x1)} ＝ ${b}`
        };
      } else {
        const a = pick([-5, -4, -3, -2, 2, 3, 4, 5]);
        const b = randInt(-7, 7);
        const x1 = randInt(-2, 3);
        const dx = randInt(2, 5);
        const x2 = x1 + dx;
        const dy = a * dx;
        return {
          key: `c2_4c_${a}_${x1}_${x2}`,
          promptHtml: `<span class="prompt-sub">y = ${fmtLinear(a, b)} で、x が ${x1} から ${x2} まで増加するときの y の増加量は？</span>`,
          inputType: "number",
          answer: String(dy),
          answerDisplayHtml: String(dy),
          hint: `公式：yの増加量 ＝ 変化の割合(${a}) × xの増加量(${x2} - ${signedParen(x1)}) で一発！`,
          explanation: `${a} × (${x2} - ${signedParen(x1)}) ＝ ${a} × ${dx} ＝ ${dy}`
        };
      }
    },

    chu2_05(forcedMode) {
      const mode = forcedMode !== undefined ? forcedMode % 4 : randInt(0, 3);
      if (mode === 0) {
        const a = randInt(25, 85);
        const b = randInt(25, 75);
        const c = 180 - a - b;
        return {
          key: `c2_5a_${a}_${b}`,
          promptHtml: `<span class="prompt-sub">三角形の2つの内角が ${a}° と ${b}° のとき、残り1つの内角は何度？</span>`,
          inputType: "number",
          answer: String(c),
          answerDisplayHtml: `${c}°`,
          hint: `三角形の3つの角を足すと必ず「180°」。180 から (${a} + ${b}) を引こう！`,
          explanation: `180 - (${a} + ${b}) ＝ 180 - ${a + b} ＝ ${c}°`
        };
      } else if (mode === 1) {
        const a = randInt(32, 78);
        const b = randInt(28, 72);
        const ext = a + b;
        return {
          key: `c2_5b_${a}_${b}`,
          promptHtml: `<span class="prompt-sub">三角形の2つの内角が ${a}° と ${b}° のとき、残りの頂点の「外角」は何度？</span>`,
          inputType: "number",
          answer: String(ext),
          answerDisplayHtml: `${ext}°`,
          hint: `外角定理（スリッパの法則）！外角は「隣り合わない2つの内角の和」なので、そのまま足すだけだよ！`,
          explanation: `${a} + ${b} ＝ ${ext}°`
        };
      } else if (mode === 2) {
        const n = pick([5, 6, 7, 8, 9]);
        const sum = 180 * (n - 2);
        return {
          key: `c2_5c_${n}`,
          promptHtml: `<span class="prompt-sub">${n}角形の「内角の和」は何度？</span>`,
          inputType: "number",
          answer: String(sum),
          answerDisplayHtml: `${sum}°`,
          hint: `n角形の内角の和 ＝ 180° × (n - 2)。今回は「180 × (${n} - 2)」を計算しよう！`,
          explanation: `180 × (${n} - 2) ＝ 180 × ${n - 2} ＝ ${sum}°`
        };
      } else {
        const n = pick([5, 6, 8, 9, 10, 12]);
        const ext = 360 / n;
        const inner = 180 - ext;
        const askExt = randInt(0, 1) === 1;
        return {
          key: `c2_5d_${n}_${askExt}`,
          promptHtml: `<span class="prompt-sub">正${n}角形の「1つの${askExt ? "外角" : "内角"}」は何度？</span>`,
          inputType: "number",
          answer: String(askExt ? ext : inner),
          answerDisplayHtml: `${askExt ? ext : inner}°`,
          hint: askExt
            ? `多角形の外角の和はいつでも 360°！ 360 ÷ ${n} で1つの外角が出るよ。`
            : `まず1つの外角（360 ÷ ${n}）を求めて、180° から引くと1つの内角が一瞬で出るよ！`,
          explanation: askExt
            ? `360 ÷ ${n} ＝ ${ext}°`
            : `1つの外角は 360÷${n}＝${ext}° → 内角は 180 - ${ext} ＝ ${inner}°`
        };
      }
    },

    // -------------------------------------------------------
    // 【中3】
    // -------------------------------------------------------
    chu3_01(forcedMode) {
      const mode = forcedMode !== undefined ? forcedMode % 3 : randInt(0, 2);
      if (mode === 0) {
        const a = randInt(-7, 7);
        const b = randInt(-7, 7);
        if (!a || !b || a === b || a === -b) return GENERATORS.chu3_01(mode);
        const prompt = `(${fmtLinear(1, a)})(${fmtLinear(1, b)})`;
        const correct = fmtQuadratic(a + b, a * b);
        const choices = buildChoices(
          correct,
          [fmtQuadratic(a * b, a + b), fmtQuadratic(-(a + b), a * b), fmtQuadratic(a + b, -a * b)],
          [fmtQuadratic(a - b, a * b)]
        );
        return {
          key: `c3_1a_${a}_${b}`,
          promptHtml: prompt,
          inputType: "choice",
          answer: correct,
          answerDisplayHtml: correct,
          choices,
          hint: `① 真ん中（xの係数）は2つの数の「足し算（${a}+${signedParen(b)}）」。② 後ろの数字は「かけ算（${a}×${signedParen(b)}）」だよ！`,
          explanation: `和：${a}+(${b})＝${a + b}、積：${a}×(${b})＝${a * b} → ${correct}`
        };
      } else if (mode === 1) {
        const a = pick([-8, -7, -6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7, 8]);
        const prompt = `(${fmtLinear(1, a)})<sup>2</sup>`;
        const correct = fmtQuadratic(2 * a, a * a);
        const choices = buildChoices(
          correct,
          [fmtQuadratic(0, a * a), fmtQuadratic(a, a * a), fmtQuadratic(2 * a, -(a * a))],
          [fmtQuadratic(-2 * a, a * a)]
        );
        return {
          key: `c3_1b_${a}`,
          promptHtml: prompt,
          inputType: "choice",
          answer: correct,
          answerDisplayHtml: correct,
          choices,
          hint: `公式：(x + a)² ＝ x² + 2ax + a²。真ん中は「${a}の2倍」、後ろは「${a}の2乗（必ずプラス！）」だよ。`,
          explanation: `2×(${a})＝${2 * a}、(${a})²＝${a * a} → ${correct}`
        };
      } else {
        const a = randInt(2, 9);
        const prompt = `(x + ${a})(x - ${a})`;
        const correct = fmtQuadratic(0, -(a * a));
        const choices = buildChoices(
          correct,
          [fmtQuadratic(0, a * a), fmtQuadratic(-2 * a, -(a * a)), fmtQuadratic(0, -2 * a)],
          [fmtQuadratic(2 * a, -(a * a))]
        );
        return {
          key: `c3_1c_${a}`,
          promptHtml: prompt,
          inputType: "choice",
          answer: correct,
          answerDisplayHtml: correct,
          choices,
          hint: `足し算と引き算のペア（和と差の積）は真ん中が消える！公式「x² − ${a}²」で一発だよ。`,
          explanation: `x² - ${a}² ＝ ${correct}`
        };
      }
    },

    chu3_02(forcedMode) {
      const mode = forcedMode !== undefined ? forcedMode % 3 : randInt(0, 2);
      if (mode === 0) {
        let a = randInt(-8, 8);
        let b = randInt(-8, 8);
        if (!a || !b || a === b || a === -b) return GENERATORS.chu3_02(mode);
        if (a > b) [a, b] = [b, a];
        const prompt = fmtQuadratic(a + b, a * b);
        const correct = `(${fmtLinear(1, a)})(${fmtLinear(1, b)})`;
        const w1 = `(${fmtLinear(1, -a)})(${fmtLinear(1, -b)})`;
        const w2 = `(${fmtLinear(1, -a)})(${fmtLinear(1, b)})`;
        const w3 = `(${fmtLinear(1, a)})(${fmtLinear(1, -b)})`;
        const choices = buildChoices(correct, [w1, w2, w3], [`(${fmtLinear(1, a + 1)})(${fmtLinear(1, b - 1)})`]);
        return {
          key: `c3_2a_${a}_${b}`,
          promptHtml: `<span class="prompt-sub">因数分解せよ</span><br>${prompt}`,
          inputType: "choice",
          answer: correct,
          answerDisplayHtml: correct,
          choices,
          hint: `「掛けて ${a * b}、足して ${a + b}」になる2つの数字のペアを探そう！`,
          explanation: `${a} × (${b}) ＝ ${a * b}、${a} + (${b}) ＝ ${a + b}`
        };
      } else if (mode === 1) {
        const a = pick([-9, -8, -7, -6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7, 8, 9]);
        const prompt = fmtQuadratic(2 * a, a * a);
        const correct = `(${fmtLinear(1, a)})<sup>2</sup>`;
        const choices = buildChoices(
          correct,
          [`(${fmtLinear(1, -a)})<sup>2</sup>`, `(x + ${Math.abs(a)})(x - ${Math.abs(a)})`, `(${fmtLinear(1, a * 2)})<sup>2</sup>`]
        );
        return {
          key: `c3_2b_${a}`,
          promptHtml: `<span class="prompt-sub">因数分解せよ</span><br>${prompt}`,
          inputType: "choice",
          answer: correct,
          answerDisplayHtml: correct,
          choices,
          hint: `後ろの数が「${Math.abs(a)}の2乗」、真ん中が「その2倍」になっているよ！ (x ± ${Math.abs(a)})² の形になる！`,
          explanation: `${prompt} ＝ ${correct}`
        };
      } else {
        const a = randInt(2, 11);
        const prompt = fmtQuadratic(0, -(a * a));
        const correct = `(x + ${a})(x - ${a})`;
        const choices = buildChoices(
          correct,
          [`(x - ${a})<sup>2</sup>`, `(x + ${a})<sup>2</sup>`, `(x + ${a * a})(x - 1)`]
        );
        return {
          key: `c3_2c_${a}`,
          promptHtml: `<span class="prompt-sub">因数分解せよ</span><br>${prompt}`,
          inputType: "choice",
          answer: correct,
          answerDisplayHtml: correct,
          choices,
          hint: `「2乗 − 2乗」の形！ ${a * a} ＝ ${a}² なので、(x + ${a})(x - ${a}) に因数分解できるよ。`,
          explanation: `x² - ${a}² ＝ ${correct}`
        };
      }
    },

    chu3_03() {
      const coef = randInt(2, 6);
      const rad = pick([2, 3, 5, 6, 7]);
      const n = coef * coef * rad;
      if (n > 120) return GENERATORS.chu3_03();
      const ansStr = `${coef}√${rad}`;
      return {
        key: `c3_3_${n}`,
        promptHtml: `<span class="prompt-sub">a√b の形にせよ</span><br>${sqrtHtml(n)}`,
        inputType: "sqrt",
        answer: ansStr,
        answerDisplayHtml: sqrtHtml(rad, coef),
        hint: `${n} が「4, 9, 16, 25, 36（何かの2乗）」で割れるかチェックしよう！ ${n} ＝ ${coef * coef} × ${rad} だよ。`,
        explanation: `√${n} ＝ √(${coef * coef}×${rad}) ＝ ${coef}√${rad}`
      };
    },

    chu3_04(forcedMode) {
      const mode = forcedMode !== undefined ? forcedMode % 3 : randInt(0, 2);
      if (mode === 0) {
        const k = pick([2, 3, 5]);
        const a = randInt(2, 5);
        const b = randInt(1, 4);
        const isAdd = randInt(0, 1) === 1;
        if (!isAdd && a <= b) return GENERATORS.chu3_04(mode);
        const c = isAdd ? a + b : a - b;
        const n1 = a * a * k;
        const n2 = b * b * k;
        const op = isAdd ? "+" : "-";
        return {
          key: `c3_4a_${n1}_${op}_${n2}`,
          promptHtml: `${sqrtHtml(n1)} ${op} ${sqrtHtml(n2)}`,
          inputType: "sqrt",
          answer: sqrtToAnswerStr(c, k),
          answerDisplayHtml: sqrtToDisplayHtml(c, k),
          hint: `① まず両方とも a√b の形に直す（√の中がどちらも √${k} になるよ）。② 前の数字どうしを${isAdd ? "足そう" : "引こう"}！`,
          explanation: `${sqrtToAnswerStr(a, k)} ${op} ${sqrtToAnswerStr(b, k)} ＝ ${sqrtToAnswerStr(c, k)}`
        };
      } else if (mode === 1) {
        const pairs = [
          [6, 2], [6, 3], [8, 2], [12, 3], [10, 2], [10, 5], [14, 2], [15, 3], [15, 5], [18, 2], [6, 10], [6, 15]
        ];
        const [a, b] = pick(pairs);
        const { coef, rad } = simplifySqrt(a * b);
        return {
          key: `c3_4m_${a}_${b}`,
          promptHtml: `${sqrtHtml(a)} × ${sqrtHtml(b)}`,
          inputType: "sqrt",
          answer: sqrtToAnswerStr(coef, rad),
          answerDisplayHtml: sqrtToDisplayHtml(coef, rad),
          hint: `ルートの中どうしをかけて √${a * b} にしたあと、2乗の数を見つけて外に出そう！`,
          explanation: `√(${a}×${b}) ＝ √${a * b} ＝ ${sqrtToAnswerStr(coef, rad)}`
        };
      } else {
        const k = pick([2, 3, 5, 6, 7]);
        const c = randInt(1, 4);
        const m = c * k;
        return {
          key: `c3_4r_${m}_${k}`,
          promptHtml: `<span class="prompt-sub">分母を有理化せよ</span><br>${fracHtml(m, sqrtHtml(k))}`,
          inputType: "sqrt",
          answer: sqrtToAnswerStr(c, k),
          answerDisplayHtml: sqrtToDisplayHtml(c, k),
          hint: `① 分母と分子に同じ √${k} をかけると、分母がただの「${k}」になるよ。② 最後に ${m} ÷ ${k} を約分しよう！`,
          explanation: `${m}√${k} / ${k} ＝ ${sqrtToAnswerStr(c, k)}`
        };
      }
    },

    chu3_05(forcedMode) {
      const mode = forcedMode !== undefined ? forcedMode % 3 : randInt(0, 2);
      if (mode === 0) {
        let p = randInt(-7, 7);
        let q = randInt(-7, 7);
        if (!p || !q || p === q) return GENERATORS.chu3_05(mode);
        if (p > q) [p, q] = [q, p];
        const b = -(p + q);
        const c = p * q;
        const prompt = `${fmtQuadratic(b, c)} = 0`;
        const correct = `x = ${p}, ${q}`;
        const choices = buildChoices(
          correct,
          [`x = ${-q}, ${-p}`, `x = ${-p}, ${q}`, `x = ${p}, ${-q}`],
          [`x = 0, ${q}`]
        );
        return {
          key: `c3_5a_${p}_${q}`,
          promptHtml: `<span class="prompt-sub">2次方程式を解け</span><br>${prompt}`,
          inputType: "choice",
          answer: correct,
          answerDisplayHtml: correct,
          choices,
          hint: `① 左辺を因数分解しよう。② (x - a)(x - b) = 0 なら、カッコの中の符号を逆にした数が答えになるよ！`,
          explanation: `(${fmtLinear(1, -p)})(${fmtLinear(1, -q)}) = 0 → ${correct}`
        };
      } else if (mode === 1) {
        const a = pick([-9, -7, -6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7, 9]);
        const prompt = `${fmtQuadratic(a, 0)} = 0`;
        const sol = -a;
        const correct = `x = 0, ${sol}`;
        const choices = buildChoices(
          correct,
          [`x = ${sol}`, `x = 0, ${a}`, `x = ±${Math.abs(a)}`]
        );
        return {
          key: `c3_5b_${a}`,
          promptHtml: `<span class="prompt-sub">2次方程式を解け</span><br>${prompt}`,
          inputType: "choice",
          answer: correct,
          answerDisplayHtml: correct,
          choices,
          hint: `定数項がないときは共通の「x」でくくろう！ x(${fmtLinear(1, a)}) = 0 なので、答えの1つは必ず「0」だよ。`,
          explanation: `x(${fmtLinear(1, a)}) = 0 → ${correct}`
        };
      } else {
        const bank = [
          { k: 8, ans: `x = ±2√2`, w: [`x = 2√2`, `x = ±4`, `x = ±4√2`] },
          { k: 12, ans: `x = ±2√3`, w: [`x = 2√3`, `x = ±3√2`, `x = ±6`] },
          { k: 18, ans: `x = ±3√2`, w: [`x = 3√2`, `x = ±2√3`, `x = ±9`] },
          { k: 20, ans: `x = ±2√5`, w: [`x = 2√5`, `x = ±5√2`, `x = ±4√5`] },
          { k: 27, ans: `x = ±3√3`, w: [`x = 3√3`, `x = ±9`, `x = ±3`] },
          { k: 32, ans: `x = ±4√2`, w: [`x = 4√2`, `x = ±2√8`, `x = ±16`] },
          { k: 45, ans: `x = ±3√5`, w: [`x = 3√5`, `x = ±5√3`, `x = ±9`] },
          { k: 25, ans: `x = ±5`, w: [`x = 5`, `x = ±5√5`, `x = 0, 5`] },
          { k: 49, ans: `x = ±7`, w: [`x = 7`, `x = ±7√7`, `x = 0, 7`] }
        ];
        const q = pick(bank);
        const choices = buildChoices(q.ans, q.w);
        return {
          key: `c3_5c_${q.k}`,
          promptHtml: `<span class="prompt-sub">2次方程式を解け</span><br>x<sup>2</sup> = ${q.k}`,
          inputType: "choice",
          answer: q.ans,
          answerDisplayHtml: q.ans,
          choices,
          hint: `2乗を外すときは必ず「±（プラスマイナス）」をつけて √${q.k} にし、ルートの中を簡単にしよう！`,
          explanation: `x ＝ ±√${q.k} ＝ ${q.ans.replace("x = ", "")}`
        };
      }
    },

    chu3_06(forcedMode) {
      const mode = forcedMode !== undefined ? forcedMode % 4 : randInt(0, 3);
      if (mode === 0) {
        const a = randInt(2, 9);
        return {
          key: `c3_6a_${a}`,
          promptHtml: `<span class="prompt-sub">45°-45°-90° の直角二等辺三角形で、短い1辺が ${a} のとき、斜辺の長さは？</span>`,
          inputType: "sqrt",
          answer: `${a}√2`,
          answerDisplayHtml: sqrtHtml(2, a),
          hint: `45°-45°-90° の辺の比は「1 : 1 : √2」！斜辺は短い辺を √2 倍するだけだよ。`,
          explanation: `${a} × √2 ＝ ${a}√2`
        };
      } else if (mode === 1) {
        const a = randInt(2, 6);
        const hyp = 2 * a;
        return {
          key: `c3_6b_${hyp}`,
          promptHtml: `<span class="prompt-sub">45°-45°-90° の直角二等辺三角形で、斜辺が ${hyp} のとき、他の1辺の長さは？</span>`,
          inputType: "sqrt",
          answer: `${a}√2`,
          answerDisplayHtml: sqrtHtml(2, a),
          hint: `比は「1 : 1 : √2」。斜辺から短い辺を出すには「÷ √2」（または半分にして √2 をかける）と覚えておくと一瞬！`,
          explanation: `${hyp} ÷ √2 ＝ ${hyp}√2 / 2 ＝ ${a}√2`
        };
      } else if (mode === 2) {
        const a = randInt(2, 8);
        return {
          key: `c3_6c_${a}`,
          promptHtml: `<span class="prompt-sub">30°-60°-90° の直角三角形で、一番短い辺が ${a} のとき、2番目に長い辺は？</span>`,
          inputType: "sqrt",
          answer: `${a}√3`,
          answerDisplayHtml: sqrtHtml(3, a),
          hint: `30°-60°-90° の辺の比は「1（最短）: √3（2番目）: 2（斜辺）」。最短辺を √3 倍しよう！`,
          explanation: `${a} × √3 ＝ ${a}√3`
        };
      } else {
        const a = randInt(2, 8);
        const askMid = randInt(0, 1) === 1;
        return {
          key: `c3_6d_${a}_${askMid}`,
          promptHtml: `<span class="prompt-sub">30°-60°-90° の直角三角形で、斜辺が ${2 * a} のとき、${askMid ? "2番目に長い辺" : "一番短い辺"}は？</span>`,
          inputType: "sqrt",
          answer: askMid ? `${a}√3` : String(a),
          answerDisplayHtml: askMid ? sqrtHtml(3, a) : String(a),
          hint: askMid
            ? `比は「1 : √3 : 2」。① まず斜辺の半分で一番短い辺（${a}）を出す。② それを √3 倍しよう！`
            : `比は「1 : √3 : 2」。一番短い辺は斜辺のちょうど半分だよ！`,
          explanation: askMid
            ? `最短辺は ${2 * a}÷2＝${a} → それを√3倍して ${a}√3`
            : `斜辺の半分なので ${2 * a} ÷ 2 ＝ ${a}`
        };
      }
    },

    // 新規【中3】因数分解の「足して◯・掛けて△」2数探索特訓
    chu3_07(forcedMode) {
      const mode = forcedMode !== undefined ? forcedMode % 3 : randInt(0, 2);
      let p, q, point;

      if (mode === 0) {
        // 積 > 0, 和 < 0 → 両方マイナス（例：足して-5、掛けて6 → -3 と -2）
        const a = randInt(1, 7);
        const b = randInt(a + 1, 9);
        p = -b;
        q = -a;
        point = "掛けてプラス・足してマイナス → 2数ともマイナスになる！";
      } else if (mode === 1) {
        // 積 < 0 → 異符号ペア（例：足して-2、掛けて-15 → -5 と 3）
        const pos = randInt(1, 8);
        const negAbs = randInt(1, 9);
        if (pos === negAbs) return GENERATORS.chu3_07(mode);
        p = -negAbs;
        q = pos;
        point = "掛けてマイナス → 2数は異符号！絶対値が大きい方に『和』の符号がつく！";
      } else {
        // 積 > 0, 和 > 0 → 両方プラス（約数が多い合成数を優先して因数ペア判別力を鍛える）
        const pool = [
          [2, 3], [2, 4], [2, 5], [2, 6], [2, 7], [2, 8], [2, 9],
          [3, 4], [3, 5], [3, 6], [3, 7], [3, 8], [3, 9],
          [4, 5], [4, 6], [4, 7], [4, 8], [5, 6], [5, 7], [6, 7]
        ];
        const pair = pick(pool);
        p = pair[0];
        q = pair[1];
        point = "掛けてプラス・足してプラス → まず掛け算のペアを書き出して和を確認！";
      }

      const sum = p + q;
      const prod = p * q;
      const absP = Math.abs(prod);
      const correct = fmtPairChoice(p, q);

      // よくあるミス誤答リストを構築
      const wrongs = [];
      // ① 符号逆転ミス（両方逆・片方逆）
      if (mode === 0) {
        wrongs.push(fmtPairChoice(-p, -q));
        wrongs.push(fmtPairChoice(p, -q));
        wrongs.push(fmtPairChoice(-p, q));
      } else if (mode === 1) {
        wrongs.push(fmtPairChoice(-q, -p)); // 符号の入れ違い（最頻出ミス！）
        wrongs.push(sum < 0 ? fmtPairChoice(p, -q) : fmtPairChoice(-p, q));
      } else {
        wrongs.push(fmtPairChoice(-p, -q));
      }

      // ② 積は同じだが和が違う「別の因数ペア」を抽出（例：掛けて6の -6 と -1、掛けて24の 4 と 6）
      const altFactorPairs = [];
      for (let d = 1; d * d <= absP; d++) {
        if (absP % d === 0) {
          const e = absP / d;
          if (mode === 0) {
            altFactorPairs.push(fmtPairChoice(-e, -d));
          } else if (mode === 1) {
            altFactorPairs.push(fmtPairChoice(-e, d));
            altFactorPairs.push(fmtPairChoice(-d, e));
          } else {
            altFactorPairs.push(fmtPairChoice(d, e));
          }
        }
      }
      // mode 2（両方プラス）では別因数ペアを最優先にする
      const orderedWrongs = mode === 2
        ? altFactorPairs.concat(wrongs)
        : [wrongs[0]].concat(altFactorPairs, wrongs.slice(1));

      // ③ 和は同じだが積が違うペア・±1ズレをフォールバックに用意
      const fallbacks = [
        fmtPairChoice(p - 1, q + 1),
        fmtPairChoice(p + 1, q - 1),
        fmtPairChoice(p, q + 1),
        fmtPairChoice(p - 1, q),
        fmtPairChoice(p + 2, q - 1)
      ];

      const choices = buildChoices(correct, orderedWrongs, fallbacks);
      return {
        key: `c3_7_${p}_${q}`,
        promptHtml: `<span class="prompt-sub">足して <b>${sum}</b>、掛けて <b>${prod}</b> になる2数は？</span>`,
        inputType: "choice",
        answer: correct,
        answerDisplayHtml: correct,
        choices,
        point,
        hint: `まず「掛けて ${prod}」になるペアを思い浮かべ、足して ${sum} になる組み合わせと符号を選ぼう！`,
        explanation: `(${p}) ＋ (${q}) ＝ ${sum}、(${p}) × (${q}) ＝ ${prod} → ${correct}`
      };
    },

    // -------------------------------------------------------
    // 【特訓】（中3のあとに配置）
    // -------------------------------------------------------
    tokkun_01() {
      const a = randInt(11, 15);
      const b = randInt(2, 9);
      const ans = a * b;
      const ones = a - 10;
      return {
        key: `t1_${a}_${b}`,
        promptHtml: `${a} × ${b}`,
        inputType: "number",
        answer: String(ans),
        answerDisplayHtml: String(ans),
        hint: `${a} を「10」と「${ones}」に分けて、それぞれに ${b} をかけて足そう（10×${b} ＋ ${ones}×${b}）。`,
        explanation: `10×${b} ＋ ${ones}×${b} ＝ ${10 * b} ＋ ${ones * b} ＝ ${ans}`
      };
    },

    tokkun_02() {
      const a = randInt(11, 15);
      const b = randInt(11, 15);
      const ans = a * b;
      const a1 = a - 10;
      const b1 = b - 10;
      return {
        key: `t2_${a}_${b}`,
        promptHtml: `${a} × ${b}`,
        inputType: "number",
        answer: String(ans),
        answerDisplayHtml: String(ans),
        hint: `おみやげ算！① ${a} に右の一の位(${b1})を足して10倍 → ${(a + b1) * 10}。② 一の位どうし(${a1}×${b1})を足そう！`,
        explanation: `(${a}＋${b1})×10 ＋ ${a1}×${b1} ＝ ${(a + b1) * 10} ＋ ${a1 * b1} ＝ ${ans}`
      };
    },

    tokkun_03() {
      const pool = [11, 12, 13, 14, 15, 16, 17, 18, 19, 25];
      const n = pick(pool);
      const ans = n * n;
      const hint = n === 25
        ? `25²＝625 は超頻出！（十の位の 2 × 次の数 3 ＝ 6 の後ろに 25 をつけるワザ！）`
        : `${n} × ${n}。おみやげ算で (${n}＋${n - 10})×10 ＋ ${n - 10}² で出せるよ！`;
      const tip = n === 25
        ? `25²＝625（2×3＝6 の後ろに 25 をつける！）`
        : `${n}×${n} ＝ ${ans}（入試で頻出！セットで暗記しよう）`;
      return {
        key: `t3_${n}`,
        promptHtml: powHtml(n, 2),
        inputType: "number",
        answer: String(ans),
        answerDisplayHtml: String(ans),
        hint,
        explanation: tip
      };
    },

    tokkun_04(forcedMode) {
      const mode = forcedMode !== undefined ? forcedMode % 2 : randInt(0, 1);
      if (mode === 0) {
        const primes = [53, 59, 61, 67, 71, 73, 79, 83, 89, 97];
        const traps = [
          { n: 51, exp: "51＝3×17" },
          { n: 57, exp: "57＝3×19" },
          { n: 63, exp: "63＝7×9" },
          { n: 69, exp: "69＝3×23" },
          { n: 77, exp: "77＝7×11" },
          { n: 81, exp: "81＝9×9" },
          { n: 87, exp: "87＝3×29" },
          { n: 91, exp: "91＝7×13" },
          { n: 93, exp: "93＝3×31" }
        ];
        const correct = pick(primes);
        const pickedTraps = shuffle(traps).slice(0, 3);
        const choices = buildChoices(
          String(correct),
          pickedTraps.map((t) => String(t.n))
        );
        const trapDesc = pickedTraps.map((t) => t.exp).join("、");
        return {
          key: `t4_p_${correct}_${pickedTraps[0].n}`,
          promptHtml: `<span class="prompt-sub">次の中で「素数」はどれ？</span>`,
          inputType: "choice",
          answer: String(correct),
          answerDisplayHtml: String(correct),
          choices,
          hint: `各位の数字を足して3の倍数なら3で割れるよ（例：51→5+1=6）。91＝7×13 のひっかけにも注意！`,
          explanation: `${correct}は素数。その他は ${trapDesc} で割り切れるよ。`
        };
      } else {
        const bank = [
          { n: 24, ans: `2<sup>3</sup> × 3`, wrongs: [`2<sup>2</sup> × 6`, `2<sup>2</sup> × 3<sup>2</sup>`, `2 × 3<sup>2</sup>`], exp: `24 ＝ 8×3 ＝ 2³×3` },
          { n: 36, ans: `2<sup>2</sup> × 3<sup>2</sup>`, wrongs: [`2<sup>3</sup> × 3`, `4 × 3<sup>2</sup>`, `2 × 3<sup>3</sup>`], exp: `36 ＝ 4×9 ＝ 2²×3²` },
          { n: 48, ans: `2<sup>4</sup> × 3`, wrongs: [`2<sup>3</sup> × 3`, `2<sup>3</sup> × 6`, `2<sup>2</sup> × 3<sup>2</sup>`], exp: `48 ＝ 16×3 ＝ 2⁴×3` },
          { n: 54, ans: `2 × 3<sup>3</sup>`, wrongs: [`2<sup>2</sup> × 3<sup>2</sup>`, `2 × 3 × 9`, `3<sup>4</sup>`], exp: `54 ＝ 2×27 ＝ 2×3³` },
          { n: 60, ans: `2<sup>2</sup> × 3 × 5`, wrongs: [`2 × 3 × 10`, `2<sup>3</sup> × 3 × 5`, `4 × 3 × 5`], exp: `60 ＝ 4×15 ＝ 2²×3×5` },
          { n: 72, ans: `2<sup>3</sup> × 3<sup>2</sup>`, wrongs: [`2<sup>2</sup> × 3<sup>3</sup>`, `2<sup>4</sup> × 3`, `8 × 3<sup>2</sup>`], exp: `72 ＝ 8×9 ＝ 2³×3²` },
          { n: 84, ans: `2<sup>2</sup> × 3 × 7`, wrongs: [`2 × 3<sup>2</sup> × 7`, `4 × 3 × 7`, `2<sup>2</sup> × 21`], exp: `84 ＝ 4×21 ＝ 2²×3×7` },
          { n: 90, ans: `2 × 3<sup>2</sup> × 5`, wrongs: [`2<sup>2</sup> × 3 × 5`, `2 × 9 × 5`, `3<sup>2</sup> × 10`], exp: `90 ＝ 9×10 ＝ 2×3²×5` },
          { n: 96, ans: `2<sup>5</sup> × 3`, wrongs: [`2<sup>4</sup> × 3`, `2<sup>3</sup> × 3<sup>2</sup>`, `2<sup>4</sup> × 6`], exp: `96 ＝ 32×3 ＝ 2⁵×3` },
          { n: 108, ans: `2<sup>2</sup> × 3<sup>3</sup>`, wrongs: [`2<sup>3</sup> × 3<sup>2</sup>`, `2<sup>2</sup> × 27`, `2 × 3<sup>4</sup>`], exp: `108 ＝ 4×27 ＝ 2²×3³` },
          { n: 120, ans: `2<sup>3</sup> × 3 × 5`, wrongs: [`2<sup>2</sup> × 3 × 5`, `2<sup>3</sup> × 15`, `2<sup>2</sup> × 3<sup>2</sup> × 5`], exp: `120 ＝ 8×15 ＝ 2³×3×5` }
        ];
        const q = pick(bank);
        const choices = buildChoices(q.ans, q.wrongs);
        return {
          key: `t4_f_${q.n}`,
          promptHtml: `<span class="prompt-sub">${q.n} を素因数分解すると？</span>`,
          inputType: "choice",
          answer: q.ans,
          answerDisplayHtml: q.ans,
          choices,
          hint: `4・6・8・9・10 などは素数じゃないよ！すべて「素数（2, 3, 5, 7…）だけ」のかけ算になっている選択肢を選ぼう。`,
          explanation: q.exp
        };
      }
    },

    tokkun_05(forcedMode) {
      const mode = forcedMode !== undefined ? forcedMode % 3 : randInt(0, 2);
      if (mode === 0) {
        const base = pick([400, 500, 600, 800, 1000, 1200, 1500, 2000, 2400, 3000]);
        const off = pick([10, 20, 25, 30, 40]);
        const ans = (base * (100 - off)) / 100;
        return {
          key: `t5_off_${base}_${off}`,
          promptHtml: `<span class="prompt-sub">${base}円の ${off}%引き は何円？</span>`,
          inputType: "number",
          answer: String(ans),
          answerDisplayHtml: `${ans}円`,
          hint: `10%は「0を1つ消す（${base / 10}円）」。${off}%分を求めて引くか、残りの ${100 - off}% をかけよう！`,
          explanation: `${base} × ${(100 - off) / 100} ＝ ${ans}円（10%は${base / 10}円）`
        };
      } else if (mode === 1) {
        const base = pick([80, 120, 160, 200, 240, 300, 400, 500, 600, 800]);
        const p = pick([5, 10, 15, 20, 25, 30, 40, 75]);
        if ((base * p) % 100 !== 0) return GENERATORS.tokkun_05(mode);
        const ans = (base * p) / 100;
        return {
          key: `t5_pct_${base}_${p}`,
          promptHtml: `<span class="prompt-sub">${base} の ${p}% はいくつ？</span>`,
          inputType: "number",
          answer: String(ans),
          answerDisplayHtml: String(ans),
          hint: `まず「10% ＝ ${base / 10}」を出してから組み立てると暗算しやすいよ！（5%はその半分＝${base / 20}）`,
          explanation: `${base} × ${p / 100} ＝ ${ans}`
        };
      } else {
        const base = pick([500, 600, 800, 1000, 1200, 1500, 2000, 2500]);
        const w = pick([1, 2, 3, 4]);
        const ans = (base * (10 - w)) / 10;
        return {
          key: `t5_wari_${base}_${w}`,
          promptHtml: `<span class="prompt-sub">${base}円の ${w}割引き は何円？</span>`,
          inputType: "number",
          answer: String(ans),
          answerDisplayHtml: `${ans}円`,
          hint: `1割 ＝ 10%（${base / 10}円）。${w}割引きは残りの「${10 - w}割」なので ${base / 10} × ${10 - w} でOK！`,
          explanation: `${base} × 0.${10 - w} ＝ ${ans}円`
        };
      }
    },

    tokkun_06(forcedMode) {
      const mode = forcedMode !== undefined ? forcedMode % 3 : randInt(0, 2);
      if (mode === 0) {
        const kmh = pick([18, 36, 54, 72, 90, 108, 126, 144, 180]);
        const ms = kmh / 3.6;
        return {
          key: `t6_k2m_${kmh}`,
          promptHtml: `<span class="prompt-sub">時速 ${kmh}km ＝ 秒速何m？</span>`,
          inputType: "number",
          answer: String(ms),
          answerDisplayHtml: `秒速 ${ms}m`,
          hint: `魔法の基準「時速36km ＝ 秒速10m」！時速を「3.6で割る」と秒速が出るよ。`,
          explanation: `時速36km＝秒速10m が基準！ ${kmh} ÷ 3.6 ＝ 秒速${ms}m`
        };
      } else if (mode === 1) {
        const ms = pick([5, 10, 15, 20, 25, 30, 35, 40]);
        const kmh = ms * 3.6;
        return {
          key: `t6_m2k_${ms}`,
          promptHtml: `<span class="prompt-sub">秒速 ${ms}m ＝ 時速何km？</span>`,
          inputType: "number",
          answer: String(kmh),
          answerDisplayHtml: `時速 ${kmh}km`,
          hint: `魔法の基準「秒速10m ＝ 時速36km」！秒速に「3.6をかける」と時速が出るよ。`,
          explanation: `秒速10m＝時速36km が基準！ ${ms} × 3.6 ＝ 時速${kmh}km`
        };
      } else {
        const mmin = pick([50, 100, 150, 200, 250, 300, 400, 500, 600]);
        const kmh = (mmin * 60) / 1000;
        return {
          key: `t6_min2k_${mmin}`,
          promptHtml: `<span class="prompt-sub">分速 ${mmin}m ＝ 時速何km？</span>`,
          inputType: "number",
          answer: cleanDecimal(kmh),
          answerDisplayHtml: `時速 ${cleanDecimal(kmh)}km`,
          hint: `① 1時間は60分なので「×60」して1時間の距離(m)を出す。② 1000で割って km に直そう！`,
          explanation: `${mmin} × 60 ＝ ${mmin * 60}m ＝ ${cleanDecimal(kmh)}km`
        };
      }
    },

    tokkun_07(forcedMode) {
      const type = forcedMode !== undefined ? forcedMode % 5 : randInt(0, 4);
      if (type === 0) {
        const a = randInt(2, 6);
        const isParen = randInt(0, 1) === 1;
        const ans = isParen ? a * a : -(a * a);
        const prompt = isParen ? `(-${a})<sup>2</sup>` : `-${a}<sup>2</sup>`;
        const choices = buildChoices(
          String(ans),
          [String(-ans), String(a * 2), String(-a * 2)],
          [String(ans + 1), String(ans - 1)]
        );
        return {
          key: `t7_pow_${a}_${isParen}`,
          promptHtml: prompt,
          inputType: "choice",
          answer: String(ans),
          answerDisplayHtml: String(ans),
          choices,
          point: isParen
            ? "カッコの外に2乗があるときは、マイナスも2回かけるのでプラス！"
            : "カッコがないときは数字だけ2乗！先頭のマイナスはそのまま残る！",
          hint: isParen
            ? `カッコの外に2乗があるときは「(-${a})×(-${a})」でプラスになるよ！`
            : `カッコがないときは数字だけ2乗！先頭のマイナスはそのまま残るよ！`,
          explanation: isParen
            ? `(-${a})×(-${a}) ＝ ${ans}`
            : `-(${a}×${a}) ＝ ${ans}（マイナスは残る！）`
        };
      } else if (type === 1) {
        const b = pick([2, 3, 4, 6]);
        const q = randInt(2, 5);
        const a = b * q;
        const c = randInt(2, 4);
        const ans = (a / b) * c;
        const trap1 = a / (b * c);
        const wrong1 = Number.isInteger(trap1) ? String(trap1) : fracHtml(a, b * c);
        const choices = buildChoices(
          String(ans),
          [wrong1, String(ans + c), String(Math.abs(ans - b))],
          [String(ans + 1), String(Math.max(1, ans - 1))]
        );
        return {
          key: `t7_div_${a}_${b}_${c}`,
          promptHtml: `${a} ÷ ${b} × ${c}`,
          inputType: "choice",
          answer: String(ans),
          answerDisplayHtml: String(ans),
          choices,
          point: "かけ算とわり算だけの式は、後ろを先にせず必ず「左から順番に」計算！",
          hint: `後ろのかけ算を先にやってはダメ！わり算とかけ算だけの式は「必ず左から順番に」計算しよう。`,
          explanation: `左から計算：(${a}÷${b})×${c} ＝ ${q}×${c} ＝ ${ans}`
        };
      } else if (type === 2) {
        const a = randInt(5, 12);
        const b = randInt(2, 7);
        const c = randInt(2, 6);
        const ans = a - b + c;
        const choices = buildChoices(
          String(ans),
          [String(a - b - c), String(a + b - c), String(-(a - b + c))],
          [String(ans + 1), String(ans - 1), String(a + b + c)]
        );
        return {
          key: `t7_par_${a}_${b}_${c}`,
          promptHtml: `${a} - (${b} - ${c})`,
          inputType: "choice",
          answer: String(ans),
          answerDisplayHtml: String(ans),
          choices,
          point: "カッコの前に『−』があるときは、後ろの項の符号も逆（−(−)は＋）になる！",
          hint: `カッコの中（${b} - ${c}）を先に計算するか、カッコを外すときは後ろの「-${c}」を「+${c}」に変えよう！`,
          explanation: `${a} - ${b} + ${c} ＝ ${ans}（-(-${c}) は +${c} ！）`
        };
      } else if (type === 3) {
        const a = randInt(3, 9);
        const b = randInt(2, 8);
        const ans = a + b;
        const choices = buildChoices(
          `x = ${ans}`,
          [`x = ${b - a}`, `x = ${a - b}`, `x = -${ans}`],
          [`x = ${ans + 1}`, `x = ${ans - 1}`]
        );
        return {
          key: `t7_eq_${a}_${b}`,
          promptHtml: `<span class="prompt-sub">次の方程式の解は？</span><br>x - ${a} = ${b}`,
          inputType: "choice",
          answer: `x = ${ans}`,
          answerDisplayHtml: `x = ${ans}`,
          choices,
          point: "『＝』をまたいで移項するときは必ず符号を逆（−は＋へ）にする！",
          hint: `「=」を飛び越えて移項するときは符号を逆にする！ -${a} は右辺に行くと +${a} になるよ。`,
          explanation: `-${a} を右辺に移項すると +${a}。x ＝ ${b} + ${a} ＝ ${ans}`
        };
      } else {
        const a = pick([2, 3, 4, 6]);
        const b = pick([2, 3, 5]);
        const ans = a * b;
        const choices = buildChoices(
          String(ans),
          [fracHtml(a, b), String(a + b), String(a * b * 2)],
          [fracHtml(b, a), String(ans + 1)]
        );
        return {
          key: `t7_fracdiv_${a}_${b}`,
          promptHtml: `${a} ÷ ${fracHtml(1, b)}`,
          inputType: "choice",
          answer: String(ans),
          answerDisplayHtml: String(ans),
          choices,
          point: "分数のわり算は『逆数（上下ひっくり返す）のかけ算』に直してから計算！",
          hint: `分数のわり算は「逆数（上下ひっくり返す）のかけ算」に変身！ ${a} × ${b} を計算しよう。`,
          explanation: `${a} × ${b} ＝ ${ans}`
        };
      }
    }
  };

  // =========================================================
  // 3.5. 全ステージ対応の「誤答時1行ポイント」辞書
  // =========================================================
  const STAGE_DEFAULT_POINTS = {
    shogaku_01: "キリのいい数（100・1000）を作ってから、多めに足した分を調整しよう！",
    shogaku_02: "25×4＝100・125×8＝1000・5×2＝10 の塊を先に作ると暗算で解ける！",
    shogaku_03: "共通の数でくくるか、99＝100−1・101＝100＋1 に分けて計算しよう！",
    shogaku_04: "3.14×nは「3×n」と「0.14×n」に分けて、小数点の位置と一の位をチェック！",
    shogaku_05: "1/4＝0.25・1/8＝0.125 を基準に、小数点の桁ズレと約分忘れに注意！",
    shogaku_06: "分子と分母がもう割れなくなるまで、最大公約数で一気に約分しよう！",
    shogaku_07: "通分して計算したあと、答えがまだ約分できないか最後に必ずチェック！",
    shogaku_08: "1m＝100cm・1km＝1000m・1時間＝60分！0の数と60進法に注意！",
    chu1_01: "マイナスの引き算「−(−)」はプラスの足し算に変身するよ！",
    chu1_02: "マイナス×マイナスはプラス！マイナスの個数が偶数なら＋、奇数なら−！",
    chu1_03: "計算の順番は『累乗 → かけ算・わり算 → たし算・ひき算』！先にかけ算から計算しよう！",
    chu1_04: "xの項と数字だけの項は混ぜない！前の符号ごと動かしてまとめよう！",
    chu1_05: "負の数を分配するときは、カッコの中の後ろの項も符号が逆転するよ！",
    chu1_06: "『＝』をまたいで移項するときは必ず符号を逆にする！",
    chu1_07: "(-a)² はプラス、-a² はマイナス！カッコの有無と指数の偶奇を瞬時に見分けよう！",
    chu2_01: "カッコの前に『−』があるときは、中のすべての項の符号を逆にして外そう！",
    chu2_02: "係数（数字）の符号・計算と、文字の指数の足し算・引き算を分けて処理！",
    chu2_03: "係数が同じ符号なら『引き算』、違う符号なら『足し算』で文字を消去！",
    chu2_04: "傾き＝(yの増加量)÷(xの増加量)！符号の取り違えに気をつけよう！",
    chu2_05: "三角形の内角の和は180°、外角は『隣り合わない2つの内角の和』！",
    chu3_01: "(x+a)(x+b)は『真ん中が和・後ろが積』！(x+a)²の後ろは必ずプラス！",
    chu3_02: "『掛けて後ろ・足して真ん中』の2数ペアと符号の組み合わせを検算しよう！",
    chu3_03: "4・9・16・25・36 など『2乗の数』で割ってルートの外へ出そう！",
    chu3_04: "ルートの中を同じ数にそろえてから加減！有理化後の約分忘れにも注意！",
    chu3_05: "因数分解できたら符号を逆転！x²＝k の形は『±』を絶対に忘れない！",
    chu3_06: "45°は『1:1:√2』、30°・60°は『1:2:√3』の比を即当てはめよう！",
    chu3_07: "まず『掛けて積になるペア』を探し、和と符号が一致する組を確定しよう！",
    tokkun_01: "2けたの数を『10と一の位』に分けてそれぞれ掛けて足そう！",
    tokkun_02: "おみやげ算：(左の数＋右の一の位)×10 ＋ 一の位どうしの積！",
    tokkun_03: "11²〜19²・25² はテスト頻出！計算せず反射で出るまで反復しよう！",
    tokkun_04: "各位の和が3の倍数なら3で割れる！素因数分解は素数だけになるまで割ろう！",
    tokkun_05: "まず『10%＝0を1つ消す』を作ってから、割引・割合を組み立てよう！",
    tokkun_06: "『時速36km＝秒速10m』を基準に、3.6で割る／かけるを即判断！",
    tokkun_07: "符号・計算順序・移項・逆数など『定番の罠』を一呼吸おいてチェック！"
  };

  function getOneLinePoint(stageId, question) {
    if (question && question.point) return question.point;
    const id = stageId || (question && question.stageId);
    if (id && STAGE_DEFAULT_POINTS[id]) return STAGE_DEFAULT_POINTS[id];
    return "符号・計算の順番・約分忘れを最後にひと目でチェックしよう！";
  }

  // =========================================================
  // 4. 問題生成API（均等出題・重複排除・ミス問再出題対応）
  // =========================================================
  function generateQuestion(stageId, prevKey = null, forcedMode = undefined) {
    const gen = GENERATORS[stageId];
    if (!gen) {
      throw new Error(`Unknown stageId: ${stageId}`);
    }
    let q = gen(forcedMode);
    for (let i = 0; i < 15 && prevKey && q.key === prevKey; i++) {
      q = gen(forcedMode);
    }
    q.stageId = stageId;
    if (!q.point) {
      q.point = getOneLinePoint(stageId, q);
    }
    return q;
  }

  /**
   * 1プレイ分の問題セットを均等に生成する
   * @param {string} stageId
   * @param {number} count 出題数（デフォルト5問）
   * @param {Array} savedMistakes 過去に間違えて記憶された問題配列（最大2問まで復習として混ぜる）
   */
  function generatePlaySet(stageId, count = 5, savedMistakes = []) {
    const stage = getStageById(stageId);
    if (!stage) throw new Error(`Unknown stageId: ${stageId}`);

    const result = [];
    const usedKeys = new Set();

    // 1. 記憶されたミス問から最大2問（countが5なら最大2問）を復習出題としてピックアップ
    const maxReviews = Math.min(2, Math.floor(count / 2), savedMistakes.length);
    if (maxReviews > 0) {
      const pickedReviews = shuffle(savedMistakes).slice(0, maxReviews);
      for (const m of pickedReviews) {
        const cloned = JSON.parse(JSON.stringify(m));
        // 4択の場合は選択肢の順番を毎回シャッフルし直す
        if (cloned.choices && Array.isArray(cloned.choices)) {
          cloned.choices = shuffle(cloned.choices);
        }
        cloned.isReview = true;
        result.push(cloned);
        if (cloned.key) usedKeys.add(cloned.key);
      }
    }

    // 2. 残りの問題数を、ステージ内の全パターンから均等にラウンドロビン生成
    const remain = count - result.length;
    const modeCount = stage.modes || 1;
    let modeOrder = [];
    while (modeOrder.length < remain) {
      const cycle = [];
      for (let i = 0; i < modeCount; i++) cycle.push(i);
      modeOrder = modeOrder.concat(shuffle(cycle));
    }

    for (let i = 0; i < remain; i++) {
      const mIdx = modeOrder[i];
      let q = generateQuestion(stageId, null, mIdx);
      for (let retry = 0; retry < 25 && usedKeys.has(q.key); retry++) {
        q = generateQuestion(stageId, null, mIdx);
      }
      q.isReview = false;
      usedKeys.add(q.key);
      result.push(q);
    }

    // 復習問題と新規問題をバランスよく混ぜて返す
    return shuffle(result);
  }

  // =========================================================
  // 5. 解答判定API（約分忘れ・ルート簡単化忘れも検出）
  // =========================================================
  function parseFraction(str) {
    const s = String(str).trim();
    if (/^-?\d+$/.test(s)) {
      return { num: parseInt(s, 10), den: 1 };
    }
    const m = s.match(/^(-?\d+)\/(\d+)$/);
    if (!m) return null;
    const den = parseInt(m[2], 10);
    if (den === 0) return null;
    return { num: parseInt(m[1], 10), den };
  }

  function parseSqrt(str) {
    const s = String(str).trim();
    if (/^-?\d+$/.test(s)) {
      const v = parseInt(s, 10);
      return { coef: v, rad: 1, val: v, isSimplified: true };
    }
    const m = s.match(/^(-?\d*)√(\d+)$/);
    if (!m) return null;
    let coef = 1;
    if (m[1] === "-") coef = -1;
    else if (m[1] !== "") coef = parseInt(m[1], 10);
    const rad = parseInt(m[2], 10);
    if (rad <= 0) return null;
    const simp = simplifySqrt(rad);
    const isSimplified = simp.coef === 1 && rad > 1 && m[1] !== "1" && m[1] !== "-1";
    return {
      coef,
      rad,
      val: coef * Math.sqrt(rad),
      isSimplified
    };
  }

  function checkAnswer(question, userInput) {
    const input = String(userInput ?? "").trim();
    if (!input) {
      return { isCorrect: false, message: "答えを入力してね" };
    }

    if (question.inputType === "choice") {
      return { isCorrect: input === question.answer };
    }

    if (question.inputType === "number") {
      const uNum = Number(input);
      const aNum = Number(question.answer);
      if (Number.isNaN(uNum)) return { isCorrect: false };
      return { isCorrect: Math.abs(uNum - aNum) < 1e-6 };
    }

    if (question.inputType === "fraction") {
      const u = parseFraction(input);
      const a = parseFraction(question.answer);
      if (!u || !a) return { isCorrect: false };
      const sameValue = u.num * a.den === a.num * u.den;
      if (!sameValue) return { isCorrect: false };
      if (gcd(u.num, u.den) > 1 || (a.den === 1 && input.includes("/"))) {
        return {
          isCorrect: false,
          needsReduction: true,
          message: "惜しい！まだ約分できるよ！"
        };
      }
      return { isCorrect: true };
    }

    if (question.inputType === "sqrt") {
      const u = parseSqrt(input);
      const a = parseSqrt(question.answer);
      if (!u || !a) return { isCorrect: false };
      const sameValue = Math.abs(u.val - a.val) < 1e-6;
      if (!sameValue) return { isCorrect: false };
      if (!u.isSimplified) {
        return {
          isCorrect: false,
          needsSimplify: true,
          message: "惜しい！ルートの中をもっと簡単にできるよ！"
        };
      }
      return { isCorrect: true };
    }

    return { isCorrect: input === question.answer };
  }

  function getStageById(stageId) {
    return STAGES.find((s) => s.id === stageId) || null;
  }

  function getStagesByCategory(categoryId) {
    return STAGES.filter((s) => s.category === categoryId);
  }

  // グローバル公開
  global.MathEngine = {
    CATEGORIES,
    STAGES,
    generateQuestion,
    generatePlaySet,
    checkAnswer,
    getStageById,
    getStagesByCategory,
    getOneLinePoint
  };
})(window);