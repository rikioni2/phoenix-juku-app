const KANJI_DATA = [
  // ==========================================
  // 小学 01：小4 重要熟語 ①（学習・努力）（10語）
  // ==========================================
  { id: "k_el_001", category: "小学", unitOrder: 1, unit: "小4 重要熟語 ①（学習・努力）", level: "漢検7級", kanji: "努力", reading: "どりょく", distractors: ["ぬりょく", "どうりょく", "とりょく"], meaning: "目標に向かって一生けんめい励むこと。", example: "毎日の**努力**が大きな力になる。" },
  { id: "k_el_002", category: "小学", unitOrder: 1, unit: "小4 重要熟語 ①（学習・努力）", level: "漢検7級", kanji: "観察", reading: "かんさつ", distractors: ["けんさつ", "かんざつ", "がんさつ"], meaning: "物事の様子や変化をよく見ること。", example: "理科の授業でアサガオを**観察**する。" },
  { id: "k_el_003", category: "小学", unitOrder: 1, unit: "小4 重要熟語 ①（学習・努力）", level: "漢検7級", kanji: "実験", reading: "じっけん", distractors: ["じつけん", "しっけん", "じっげん"], meaning: "仮説やしくみを確かめるために実際に試すこと。", example: "水の性質を調べる**実験**を行った。" },
  { id: "k_el_004", category: "小学", unitOrder: 1, unit: "小4 重要熟語 ①（学習・努力）", level: "漢検7級", kanji: "記録", reading: "きろく", distractors: ["きろう", "ぎろく", "きりょく"], meaning: "事実や結果を文字や数字で書き残すこと。", example: "50メートル走の自己ベストを**記録**した。" },
  { id: "k_el_005", category: "小学", unitOrder: 1, unit: "小4 重要熟語 ①（学習・努力）", level: "漢検7級", kanji: "目標", reading: "もくひょう", distractors: ["もくびょう", "めひょう", "ぼくひょう"], meaning: "達成しようと目指すめあて。", example: "今月の**目標**をノートに書いた。" },
  { id: "k_el_006", category: "小学", unitOrder: 1, unit: "小4 重要熟語 ①（学習・努力）", level: "漢検7級", kanji: "達成", reading: "たっせい", distractors: ["だっせい", "たつせい", "たっしょう"], meaning: "目指していたことをやり遂げること。", example: "みんなで力を合わせて目標を**達成**した。" },
  { id: "k_el_007", category: "小学", unitOrder: 1, unit: "小4 重要熟語 ①（学習・努力）", level: "漢検7級", kanji: "継続", reading: "けいぞく", distractors: ["けいそく", "げいぞく", "けいしょく"], meaning: "途中でやめずに続けること。", example: "毎日10分の勉強を**継続**する。" },
  { id: "k_el_008", category: "小学", unitOrder: 1, unit: "小4 重要熟語 ①（学習・努力）", level: "漢検7級", kanji: "工夫", reading: "くふう", distractors: ["こうふう", "くぶう", "ぐふう"], meaning: "よりよくするためにいろいろ考え出すこと。", example: "計算を速くするための**工夫**を学んだ。" },
  { id: "k_el_009", category: "小学", unitOrder: 1, unit: "小4 重要熟語 ①（学習・努力）", level: "漢検7級", kanji: "結果", reading: "けっか", distractors: ["けつか", "げっか", "けっが"], meaning: "ある行動や出来事のあとに生じたこと。", example: "練習を続けた**結果**、テストで満点をとった。" },
  { id: "k_el_010", category: "小学", unitOrder: 1, unit: "小4 重要熟語 ①（学習・努力）", level: "漢検7級", kanji: "失敗", reading: "しっぱい", distractors: ["しつぱい", "しっばい", "じっぱい"], meaning: "やり損なってうまくいかないこと。", example: "**失敗**を恐れずに新しい問題に挑戦しよう。" },

  // ==========================================
  // 小学 02：小4 重要熟語 ②（自然・季節）（10語）
  // ==========================================
  { id: "k_el_011", category: "小学", unitOrder: 2, unit: "小4 重要熟語 ②（自然・季節）", level: "漢検7級", kanji: "季節", reading: "きせつ", distractors: ["ぎせつ", "きぜつ", "きっせつ"], meaning: "春夏秋冬など、1年を分けた時期。", example: "日本には美しい4つの**季節**がある。" },
  { id: "k_el_012", category: "小学", unitOrder: 2, unit: "小4 重要熟語 ②（自然・季節）", level: "漢検7級", kanji: "気温", reading: "きおん", distractors: ["ぎおん", "きおんう", "きうん"], meaning: "空気の暖かさや冷たさの度合い。", example: "明日は今日より**気温**が高くなる予報だ。" },
  { id: "k_el_013", category: "小学", unitOrder: 2, unit: "小4 重要熟語 ②（自然・季節）", level: "漢検7級", kanji: "周囲", reading: "しゅうい", distractors: ["しゅい", "じゅうい", "そうい"], meaning: "あるもののまわりの部分。", example: "池の**周囲**をみんなで散歩した。" },
  { id: "k_el_014", category: "小学", unitOrder: 2, unit: "小4 重要熟語 ②（自然・季節）", level: "漢検7級", kanji: "牧場", reading: "ぼくじょう", distractors: ["もくじょう", "ぼくば", "ほくじょう"], meaning: "牛や馬などの家畜を飼う広い場所。", example: "夏休みに高原の**牧場**で牛を見た。" },
  { id: "k_el_015", category: "小学", unitOrder: 2, unit: "小4 重要熟語 ②（自然・季節）", level: "漢検7級", kanji: "漁業", reading: "ぎょぎょう", distractors: ["りょうぎょう", "きょぎょう", "ぎょうぎょう"], meaning: "海や川で魚や貝をとる仕事。", example: "この港町では昔から**漁業**がさかんだ。" },
  { id: "k_el_016", category: "小学", unitOrder: 2, unit: "小4 重要熟語 ②（自然・季節）", level: "漢検7級", kanji: "森林", reading: "しんりん", distractors: ["もりばやし", "じんりん", "しんり"], meaning: "木がたくさん生い茂っている場所。", example: "**森林**はきれいな水と空気を作ってくれる。" },
  { id: "k_el_017", category: "小学", unitOrder: 2, unit: "小4 重要熟語 ②（自然・季節）", level: "漢検7級", kanji: "太陽", reading: "たいよう", distractors: ["だいよう", "たいよ", "たよう"], meaning: "昼間に空で明るく輝く星。", example: "**太陽**は東から昇り、西へ沈む。" },
  { id: "k_el_018", category: "小学", unitOrder: 2, unit: "小4 重要熟語 ②（自然・季節）", level: "漢検7級", kanji: "満月", reading: "まんげつ", distractors: ["まんがつ", "ばんげつ", "みちづき"], meaning: "丸く欠けていない状態の月。", example: "今夜は雲がなく、きれいな**満月**が見える。" },
  { id: "k_el_019", category: "小学", unitOrder: 2, unit: "小4 重要熟語 ②（自然・季節）", level: "漢検7級", kanji: "海岸", reading: "かいがん", distractors: ["かいきし", "がいがん", "かいあん"], meaning: "海と陸が接しているところ。", example: "波の音を聞きながら**海岸**を歩いた。" },
  { id: "k_el_020", category: "小学", unitOrder: 2, unit: "小4 重要熟語 ②（自然・季節）", level: "漢検7級", kanji: "地形", reading: "ちけい", distractors: ["じけい", "ちぎょう", "ちかたち"], meaning: "山や川、平野などの土地の起伏や形。", example: "地図帳で兵庫県の**地形**を調べた。" },

  // ==========================================
  // 小学 03：小4 重要熟語 ③（社会・生活）（10語）
  // ==========================================
  { id: "k_el_021", category: "小学", unitOrder: 3, unit: "小4 重要熟語 ③（社会・生活）", level: "漢検7級", kanji: "規則", reading: "きそく", distractors: ["きぞく", "ぎそく", "きっそく"], meaning: "みんなで守るべききまりやルール。", example: "図書館の**規則**を守って静かに本を読む。" },
  { id: "k_el_022", category: "小学", unitOrder: 3, unit: "小4 重要熟語 ③（社会・生活）", level: "漢検7級", kanji: "順番", reading: "じゅんばん", distractors: ["しゅんばん", "じゅんぱん", "じゅばん"], meaning: "物事が並んだり進んだりする順序。", example: "発表の**順番**をくじ引きで決めた。" },
  { id: "k_el_023", category: "小学", unitOrder: 3, unit: "小4 重要熟語 ③（社会・生活）", level: "漢検7級", kanji: "信号", reading: "しんごう", distractors: ["じんごう", "しんこう", "しんご"], meaning: "交通整理などのために色や音で送る合図。", example: "青の**信号**でも左右を確認して渡ろう。" },
  { id: "k_el_024", category: "小学", unitOrder: 3, unit: "小4 重要熟語 ③（社会・生活）", level: "漢検7級", kanji: "祝日", reading: "しゅくじつ", distractors: ["じゅくじつ", "いわいび", "しゅうじつ"], meaning: "国が定めたお祝いの休日。", example: "来週の月曜日は**祝日**なので学校が休みだ。" },
  { id: "k_el_025", category: "小学", unitOrder: 3, unit: "小4 重要熟語 ③（社会・生活）", level: "漢検7級", kanji: "栄養", reading: "えいよう", distractors: ["えいよ", "けいよう", "えいゆ"], meaning: "体をつくり動かすために食べ物からとる成分。", example: "野菜もしっかり食べて**栄養**をとろう。" },
  { id: "k_el_026", category: "小学", unitOrder: 3, unit: "小4 重要熟語 ③（社会・生活）", level: "漢検7級", kanji: "健康", reading: "けんこう", distractors: ["げんこう", "けんごう", "けんこ"], meaning: "病気やけががなく、体や心が元気なこと。", example: "早寝早起きは**健康**の基本だ。" },
  { id: "k_el_027", category: "小学", unitOrder: 3, unit: "小4 重要熟語 ③（社会・生活）", level: "漢検7級", kanji: "交通", reading: "こうつう", distractors: ["ごうつう", "こつう", "こうづう"], meaning: "人や乗り物が行き来すること。", example: "朝は駅前の**交通**量が多くなる。" },
  { id: "k_el_028", category: "小学", unitOrder: 3, unit: "小4 重要熟語 ③（社会・生活）", level: "漢検7級", kanji: "案内", reading: "あんない", distractors: ["あない", "あんい", "かんない"], meaning: "道や場所、やり方などを教えて導くこと。", example: "転校生に校舎の中を**案内**した。" },
  { id: "k_el_029", category: "小学", unitOrder: 3, unit: "小4 重要熟語 ③（社会・生活）", level: "漢検7級", kanji: "準備", reading: "じゅんび", distractors: ["しゅんび", "じゅんぴ", "じゅび"], meaning: "必要なものを前もって整えておくこと。", example: "寝る前に明日の学校の**準備**を済ませた。" },
  { id: "k_el_030", category: "小学", unitOrder: 3, unit: "小4 重要熟語 ③（社会・生活）", level: "漢検7級", kanji: "整理", reading: "せいり", distractors: ["ぜいり", "せり", "せいりん"], meaning: "散らかったものをきちんと整えること。", example: "机の上を**整理**してから勉強を始める。" },

  // ==========================================
  // 小学 04：小4 重要熟語 ④（気持ち・行動）（10語）
  // ==========================================
  { id: "k_el_031", category: "小学", unitOrder: 4, unit: "小4 重要熟語 ④（気持ち・行動）", level: "漢検7級", kanji: "感謝", reading: "かんしゃ", distractors: ["かんじゃ", "がんしゃ", "けんしゃ"], meaning: "ありがたいと思う気持ちを表すこと。", example: "支えてくれる家族に**感謝**の気持ちを伝えた。" },
  { id: "k_el_032", category: "小学", unitOrder: 4, unit: "小4 重要熟語 ④（気持ち・行動）", level: "漢検7級", kanji: "希望", reading: "きぼう", distractors: ["ぎぼう", "きもう", "きほう"], meaning: "将来こうなりたいと願うこと。", example: "新学期に向けて胸いっぱいの**希望**を抱く。" },
  { id: "k_el_033", category: "小学", unitOrder: 4, unit: "小4 重要熟語 ④（気持ち・行動）", level: "漢検7級", kanji: "勇気", reading: "ゆうき", distractors: ["ゆいき", "ゆぎ", "ようき"], meaning: "怖がらずに立ち向かう強い心。", example: "**勇気**を出してクラスの前で発表した。" },
  { id: "k_el_034", category: "小学", unitOrder: 4, unit: "小4 重要熟語 ④（気持ち・行動）", level: "漢検7級", kanji: "約束", reading: "やくそく", distractors: ["やくぞく", "やきそく", "やっくそく"], meaning: "人との間で決めたことを守ると誓うこと。", example: "友だちと放課後に遊ぶ**約束**をした。" },
  { id: "k_el_035", category: "小学", unitOrder: 4, unit: "小4 重要熟語 ④（気持ち・行動）", level: "漢検7級", kanji: "協力", reading: "きょうりょく", distractors: ["ごうりょく", "きょりょく", "こうりょく"], meaning: "同じ目的のために力を合わせること。", example: "班のみんなと**協力**してポスターを仕上げた。" },
  { id: "k_el_036", category: "小学", unitOrder: 4, unit: "小4 重要熟語 ④（気持ち・行動）", level: "漢検7級", kanji: "感動", reading: "かんどう", distractors: ["がんどう", "かんとう", "けんどう"], meaning: "深く心を動かされること。", example: "合唱部の美しい歌声に**感動**した。" },
  { id: "k_el_037", category: "小学", unitOrder: 4, unit: "小4 重要熟語 ④（気持ち・行動）", level: "漢検7級", kanji: "自信", reading: "じしん", distractors: ["ししん", "じじん", "ちしん"], meaning: "自分の力や考えを信じる気持ち。", example: "毎日練習したことで試合への**自信**がついた。" },
  { id: "k_el_038", category: "小学", unitOrder: 4, unit: "小4 重要熟語 ④（気持ち・行動）", level: "漢検7級", kanji: "親切", reading: "しんせつ", distractors: ["じんせつ", "しんぜつ", "しんせ"], meaning: "相手のために思いやりをもって接すること。", example: "道に迷った観光客に**親切**に教えた。" },
  { id: "k_el_039", category: "小学", unitOrder: 4, unit: "小4 重要熟語 ④（気持ち・行動）", level: "漢検7級", kanji: "納得", reading: "なっとく", distractors: ["なつとく", "などく", "のっとく"], meaning: "なるほどと十分に理解して受け入れること。", example: "先生のわかりやすい説明を聞いて**納得**した。" },
  { id: "k_el_040", category: "小学", unitOrder: 4, unit: "小4 重要熟語 ④（気持ち・行動）", level: "漢検7級", kanji: "応援", reading: "おうえん", distractors: ["おえん", "こうえん", "おういん"], meaning: "がんばっている人を励まし助けること。", example: "運動会で赤組の選手を大きな声で**応援**した。" },

  // ==========================================
  // 小学 05：小4 まちがえやすい読み・訓読み（10語）
  // ==========================================
  { id: "k_el_041", category: "小学", unitOrder: 5, unit: "小4 まちがえやすい読み・訓読み", level: "漢検7級", kanji: "競う", reading: "きそう", distractors: ["あらそう", "たたかう", "ぎそう"], meaning: "勝敗や優劣を争うこと。", example: "友だちと計算の速さを**競う**。" },
  { id: "k_el_042", category: "小学", unitOrder: 5, unit: "小4 まちがえやすい読み・訓読み", level: "漢検7級", kanji: "試す", reading: "ためす", distractors: ["はなす", "うつす", "さがす"], meaning: "うまくいくかどうか実際にやってみること。", example: "新しく覚えた解き方を問題で**試す**。" },
  { id: "k_el_043", category: "小学", unitOrder: 5, unit: "小4 まちがえやすい読み・訓読み", level: "漢検7級", kanji: "結ぶ", reading: "むすぶ", distractors: ["えらぶ", "はこぶ", "あそぶ"], meaning: "ひもなどをつなぎ合わせること。約束を交わすこと。", example: "走る前に靴ひもをしっかり**結ぶ**。" },
  { id: "k_el_044", category: "小学", unitOrder: 5, unit: "小4 まちがえやすい読み・訓読み", level: "漢検7級", kanji: "省く", reading: "はぶく", distractors: ["ひく", "のぞく", "みがく"], meaning: "不要なものを削って減らすこと。", example: "むだな手順を**省く**と作業が速くなる。" },
  { id: "k_el_045", category: "小学", unitOrder: 5, unit: "小4 まちがえやすい読み・訓読み", level: "漢検7級", kanji: "兆し", reading: "きざし", distractors: ["めざし", "あかし", "しるし"], meaning: "これから何かが起こりそうな気配。", example: "庭の梅のつぼみに春の**兆し**を見つけた。" },
  { id: "k_el_046", category: "小学", unitOrder: 5, unit: "小4 まちがえやすい読み・訓読み", level: "漢検7級", kanji: "囲む", reading: "かこむ", distractors: ["つつむ", "たむ", "くむ"], meaning: "ぐるりと周りを取り巻くこと。", example: "家族みんなで食卓を**囲む**時間が好きだ。" },
  { id: "k_el_047", category: "小学", unitOrder: 5, unit: "小4 まちがえやすい読み・訓読み", level: "漢検7級", kanji: "祝う", reading: "いわう", distractors: ["ねがう", "うたう", "まう"], meaning: "めでたいことを喜ぶこと。", example: "ケーキを買って妹の誕生日を**祝う**。" },
  { id: "k_el_048", category: "小学", unitOrder: 5, unit: "小4 まちがえやすい読み・訓読み", level: "漢検7級", kanji: "覚める", reading: "さめる", distractors: ["ねめる", "とめる", "やめる"], meaning: "眠りから起きて意識がはっきりすること。", example: "目覚ましが鳴る前に自然と目が**覚める**。" },
  { id: "k_el_049", category: "小学", unitOrder: 5, unit: "小4 まちがえやすい読み・訓読み", level: "漢検7級", kanji: "挙げる", reading: "あげる", distractors: ["なげる", "さげる", "しげる"], meaning: "手を上に伸ばすこと。例を取り出すこと。", example: "答えがわかったら元気よく手を**挙げる**。" },
  { id: "k_el_050", category: "小学", unitOrder: 5, unit: "小4 まちがえやすい読み・訓読み", level: "漢検7級", kanji: "輝く", reading: "かがやく", distractors: ["きらめく", "うごく", "ひらく"], meaning: "まぶしいほど明るく光ること。", example: "冬の夜空に星が美しく**輝く**。" }

  // ▼ ここに次の単元（小学06〜15、中1、中2、中3、特訓）を追記 ▼
,
  // ==========================================
  // 小学 06：小5 重要熟語 ①（考え・発表）（10語）
  // ==========================================
  { id: "k_el_051", category: "小学", unitOrder: 6, unit: "小5 重要熟語 ①（考え・発表）", level: "漢検6級", kanji: "賛成", reading: "さんせい", distractors: ["ざんせい", "さんぜい", "さんしょう"], meaning: "他の人の意見や計画に同意すること。", example: "クラス会議で彼の提案に**賛成**した。" },
  { id: "k_el_052", category: "小学", unitOrder: 6, unit: "小5 重要熟語 ①（考え・発表）", level: "漢検6級", kanji: "反対", reading: "はんたい", distractors: ["ばんたい", "はんだい", "はんてい"], meaning: "意見や行動に同意せず、逆らうこと。", example: "理由を添えて**反対**の意見を述べた。" },
  { id: "k_el_053", category: "小学", unitOrder: 6, unit: "小5 重要熟語 ①（考え・発表）", level: "漢検6級", kanji: "主張", reading: "しゅちょう", distractors: ["しゅじょう", "じゅちょう", "しゅちょ"], meaning: "自分の考えを強く言い張ること。", example: "話し合いで自分の**主張**をわかりやすく伝えた。" },
  { id: "k_el_054", category: "小学", unitOrder: 6, unit: "小5 重要熟語 ①（考え・発表）", level: "漢検6級", kanji: "原因", reading: "げんいん", distractors: ["けんいん", "げんにん", "げいん"], meaning: "ある出来事や状態を引き起こすもと。", example: "計算ミスの**原因**をノートに書き出した。" },
  { id: "k_el_055", category: "小学", unitOrder: 6, unit: "小5 重要熟語 ①（考え・発表）", level: "漢検6級", kanji: "判断", reading: "はんだん", distractors: ["ばんだん", "はんたん", "はんだ"], meaning: "物事のよしあしや状況を見極めて決めること。", example: "落ち着いて正しい**判断**をすることが大切だ。" },
  { id: "k_el_056", category: "小学", unitOrder: 6, unit: "小5 重要熟語 ①（考え・発表）", level: "漢検6級", kanji: "評価", reading: "ひょうか", distractors: ["びょうか", "ひょか", "ひょうが"], meaning: "物事の価値や出来ばえを定めること。", example: "一生懸命作った工作が高い**評価**を受けた。" },
  { id: "k_el_057", category: "小学", unitOrder: 6, unit: "小5 重要熟語 ①（考え・発表）", level: "漢検6級", kanji: "比較", reading: "ひかく", distractors: ["びかく", "ひがく", "ひっかく"], meaning: "二つ以上のものを比べて違いを見つけること。", example: "二つのグラフを**比較**して特徴をまとめた。" },
  { id: "k_el_058", category: "小学", unitOrder: 6, unit: "小5 重要熟語 ①（考え・発表）", level: "漢検6級", kanji: "証明", reading: "しょうめい", distractors: ["じょうめい", "しょめい", "せつめい"], meaning: "それが真実であると証拠をあげてはっきりさせること。", example: "実験によって予想が正しいことを**証明**した。" },
  { id: "k_el_059", category: "小学", unitOrder: 6, unit: "小5 重要熟語 ①（考え・発表）", level: "漢検6級", kanji: "提案", reading: "ていあん", distractors: ["だいあん", "てあん", "ていなん"], meaning: "考えや計画を出し、採用してもらうように言うこと。", example: "係活動の新しいやり方を**提案**した。" },
  { id: "k_el_060", category: "小学", unitOrder: 6, unit: "小5 重要熟語 ①（考え・発表）", level: "漢検6級", kanji: "要約", reading: "ようやく", distractors: ["よやく", "ようや", "ようがく"], meaning: "長い文章や話の大切な点だけを短くまとめること。", example: "説明文の内容を100字以内に**要約**した。" },

  // ==========================================
  // 小学 07：小5 重要熟語 ②（社会・経済）（10語）
  // ==========================================
  { id: "k_el_061", category: "小学", unitOrder: 7, unit: "小5 重要熟語 ②（社会・経済）", level: "漢検6級", kanji: "貿易", reading: "ぼうえき", distractors: ["もうえき", "ぼうやき", "ほえき"], meaning: "国と国との間で品物を売り買いすること。", example: "日本は多くの国と**貿易**を行っている。" },
  { id: "k_el_062", category: "小学", unitOrder: 7, unit: "小5 重要熟語 ②（社会・経済）", level: "漢検6級", kanji: "輸出", reading: "ゆしゅつ", distractors: ["ゆしつ", "よしゅつ", "ゆじゅつ"], meaning: "国内で作った品物を外国へ売り出すこと。", example: "日本の自動車は世界中に**輸出**されている。" },
  { id: "k_el_063", category: "小学", unitOrder: 7, unit: "小5 重要熟語 ②（社会・経済）", level: "漢検6級", kanji: "輸入", reading: "ゆにゅう", distractors: ["ゆにゅ", "よにゅう", "ゆいれ"], meaning: "外国から品物を買い入れること。", example: "石油や小麦の多くを外国から**輸入**している。" },
  { id: "k_el_064", category: "小学", unitOrder: 7, unit: "小5 重要熟語 ②（社会・経済）", level: "漢検6級", kanji: "資源", reading: "しげん", distractors: ["じげん", "しけん", "しぜん"], meaning: "生活や産業に役立つ天然の材料やエネルギー。", example: "限られた**資源**を大切に使おう。" },
  { id: "k_el_065", category: "小学", unitOrder: 7, unit: "小5 重要熟語 ②（社会・経済）", level: "漢検6級", kanji: "経済", reading: "けいざい", distractors: ["げいざい", "けいさい", "けいぜい"], meaning: "お金や品物を作り、やり取りする社会の仕組み。", example: "地域の店が元気になると**経済**が活発になる。" },
  { id: "k_el_066", category: "小学", unitOrder: 7, unit: "小5 重要熟語 ②（社会・経済）", level: "漢検6級", kanji: "生産", reading: "せいさん", distractors: ["ぜいさん", "せいざん", "しょうさん"], meaning: "農作物や工業製品などを作り出すこと。", example: "この地域ではおいしい野菜が**生産**されている。" },
  { id: "k_el_067", category: "小学", unitOrder: 7, unit: "小5 重要熟語 ②（社会・経済）", level: "漢検6級", kanji: "消費", reading: "しょうひ", distractors: ["じょうひ", "しょひ", "しょうび"], meaning: "お金や物、電気などを使うこと。", example: "こまめに電気を消して**消費**電力を減らす。" },
  { id: "k_el_068", category: "小学", unitOrder: 7, unit: "小5 重要熟語 ②（社会・経済）", level: "漢検6級", kanji: "情報", reading: "じょうほう", distractors: ["しょうほう", "じょほう", "じょうぽう"], meaning: "ある物事について知らせる内容やデータ。", example: "インターネットで必要な**情報**を調べる。" },
  { id: "k_el_069", category: "小学", unitOrder: 7, unit: "小5 重要熟語 ②（社会・経済）", level: "漢検6級", kanji: "製造", reading: "せいぞう", distractors: ["せいそう", "ぜいぞう", "せいじょう"], meaning: "工場などで原料から製品を作ること。", example: "社会科見学で自動車の**製造**工程を見た。" },
  { id: "k_el_070", category: "小学", unitOrder: 7, unit: "小5 重要熟語 ②（社会・経済）", level: "漢検6級", kanji: "予算", reading: "よさん", distractors: ["ようさん", "よざん", "よっさん"], meaning: "あらかじめ見込んだ収入と支出の計画。", example: "班の**予算**に合わせて買い物の計画を立てた。" },

  // ==========================================
  // 小学 08：小5 重要熟語 ③（環境・科学）（10語）
  // ==========================================
  { id: "k_el_071", category: "小学", unitOrder: 8, unit: "小5 重要熟語 ③（環境・科学）", level: "漢検6級", kanji: "環境", reading: "かんきょう", distractors: ["がんきょう", "かんきょ", "けんきょう"], meaning: "人や生き物を取り巻く自然や社会の状況。", example: "ゴミを分別して自然**環境**を守ろう。" },
  { id: "k_el_072", category: "小学", unitOrder: 8, unit: "小5 重要熟語 ③（環境・科学）", level: "漢検6級", kanji: "酸素", reading: "さんそ", distractors: ["ざんそ", "さんぞ", "さんす"], meaning: "空気中に含まれ、生き物の呼吸に必要な気体。", example: "植物は日光を浴びて**酸素**を作り出す。" },
  { id: "k_el_073", category: "小学", unitOrder: 8, unit: "小5 重要熟語 ③（環境・科学）", level: "漢検6級", kanji: "現象", reading: "げんしょう", distractors: ["けんしょう", "げんじょう", "げんしょ"], meaning: "自然界や社会で目に見える形で起こること。", example: "虹が出るのは光の反射による自然**現象**だ。" },
  { id: "k_el_074", category: "小学", unitOrder: 8, unit: "小5 重要熟語 ③（環境・科学）", level: "漢検6級", kanji: "測定", reading: "そくてい", distractors: ["ぞくてい", "そくでい", "しょくてい"], meaning: "長さや重さ、時間などを器械で測ること。", example: "ストップウォッチで振り子の時間を**測定**した。" },
  { id: "k_el_075", category: "小学", unitOrder: 8, unit: "小5 重要熟語 ③（環境・科学）", level: "漢検6級", kanji: "液体", reading: "えきたい", distractors: ["えきだい", "いきだい", "えっきたい"], meaning: "水のように決まった形がなく流れる状態の物質。", example: "氷を温めると溶けて**液体**になる。" },
  { id: "k_el_076", category: "小学", unitOrder: 8, unit: "小5 重要熟語 ③（環境・科学）", level: "漢検6級", kanji: "個体", reading: "こたい", distractors: ["こだい", "ごたい", "こったい"], meaning: "一つひとつの独立した生き物。", example: "メダカの**個体**ごとの動きを詳しく調べた。" },
  { id: "k_el_077", category: "小学", unitOrder: 8, unit: "小5 重要熟語 ③（環境・科学）", level: "漢検6級", kanji: "構造", reading: "こうぞう", distractors: ["こうそう", "ごうぞう", "こぞう"], meaning: "いくつかの部分が組み合わさってできている仕組み。", example: "花の**構造**をルーペで観察した。" },
  { id: "k_el_078", category: "小学", unitOrder: 8, unit: "小5 重要熟語 ③（環境・科学）", level: "漢検6級", kanji: "保護", reading: "ほご", distractors: ["ぼご", "ほこ", "ほうご"], meaning: "危険や害から守って大切にすること。", example: "絶滅しそうな野鳥を**保護**する活動に参加した。" },
  { id: "k_el_079", category: "小学", unitOrder: 8, unit: "小5 重要熟語 ③（環境・科学）", level: "漢検6級", kanji: "防災", reading: "ぼうさい", distractors: ["ほうさい", "ぼうざい", "もさい"], meaning: "地震や台風などの災害を防ぐための備え。", example: "家族で非常持ち出し袋や**防災**計画を確認した。" },
  { id: "k_el_080", category: "小学", unitOrder: 8, unit: "小5 重要熟語 ③（環境・科学）", level: "漢検6級", kanji: "知識", reading: "ちしき", distractors: ["じしき", "ちじき", "ちっしき"], meaning: "学んだり経験したりして知っている事柄。", example: "たくさんの本を読んで幅広い**知識**を身につけた。" },

  // ==========================================
  // 小学 09：小5 重要熟語 ④（人間関係・態度）（10語）
  // ==========================================
  { id: "k_el_081", category: "小学", unitOrder: 9, unit: "小5 重要熟語 ④（人間関係・態度）", level: "漢検6級", kanji: "責任", reading: "せきにん", distractors: ["ぜきにん", "せきじん", "せきん"], meaning: "自分が引き受けて果たさなければならない務め。", example: "クラスのリーダーとして最後まで**責任**を果たす。" },
  { id: "k_el_082", category: "小学", unitOrder: 9, unit: "小5 重要熟語 ④（人間関係・態度）", level: "漢検6級", kanji: "義務", reading: "ぎむ", distractors: ["きむ", "ぎぶ", "ぎょうむ"], meaning: "決まりや道徳として必ずしなければならないこと。", example: "日本では9年間の**義務**教育が定められている。" },
  { id: "k_el_083", category: "小学", unitOrder: 9, unit: "小5 重要熟語 ④（人間関係・態度）", level: "漢検6級", kanji: "習慣", reading: "しゅうかん", distractors: ["しゅかん", "じゅうかん", "しゅうがん"], meaning: "長い間くり返して身についている行い。", example: "毎日少しずつ英単語を覚える**習慣**をつけよう。" },
  { id: "k_el_084", category: "小学", unitOrder: 9, unit: "小5 重要熟語 ④（人間関係・態度）", level: "漢検6級", kanji: "態度", reading: "たいど", distractors: ["だいど", "たいと", "たど"], meaning: "物事や人に対する向き合い方や振る舞い。", example: "相手の話をうなずきながら聞く**態度**が大切だ。" },
  { id: "k_el_085", category: "小学", unitOrder: 9, unit: "小5 重要熟語 ④（人間関係・態度）", level: "漢検6級", kanji: "信頼", reading: "しんらい", distractors: ["じんらい", "しんたい", "しらい"], meaning: "相手を信じて頼りにすること。", example: "約束を守り続けることで仲間からの**信頼**を得る。" },
  { id: "k_el_086", category: "小学", unitOrder: 9, unit: "小5 重要熟語 ④（人間関係・態度）", level: "漢検6級", kanji: "個性", reading: "こせい", distractors: ["ごせい", "こぜい", "こうせい"], meaning: "その人だけが持っている特有の性質や持ち味。", example: "一人ひとりの**個性**を認め合うクラスにしたい。" },
  { id: "k_el_087", category: "小学", unitOrder: 9, unit: "小5 重要熟語 ④（人間関係・態度）", level: "漢検6級", kanji: "平等", reading: "びょうどう", distractors: ["へいどう", "ひょうどう", "びょうとう"], meaning: "差別や偏りがなく、みんな同じ扱いであること。", example: "すべての人に**平等**にチャンスが与えられる。" },
  { id: "k_el_088", category: "小学", unitOrder: 9, unit: "小5 重要熟語 ④（人間関係・態度）", level: "漢検6級", kanji: "謝罪", reading: "しゃざい", distractors: ["じゃざい", "しゃさい", "あやざい"], meaning: "自分の過ちを認めて心からわびること。", example: "約束に遅れたことを素直に**謝罪**した。" },
  { id: "k_el_089", category: "小学", unitOrder: 9, unit: "小5 重要熟語 ④（人間関係・態度）", level: "漢検6級", kanji: "容認", reading: "ようにん", distractors: ["よにん", "ようじん", "ゆにん"], meaning: "相手の考えや行いを受け入れて許すこと。", example: "みんなの意見を聞いて新しいルールを**容認**した。" },
  { id: "k_el_090", category: "小学", unitOrder: 9, unit: "小5 重要熟語 ④（人間関係・態度）", level: "漢検6級", kanji: "承知", reading: "しょうち", distractors: ["じょうち", "しょち", "しょうじ"], meaning: "相手の頼みや事情をわかって引き受けること。", example: "「明日の当番、**承知**しました」と元気に返事した。" },

  // ==========================================
  // 小学 10：小5 まちがえやすい読み・訓読み（10語）
  // ==========================================
  { id: "k_el_091", category: "小学", unitOrder: 10, unit: "小5 まちがえやすい読み・訓読み", level: "漢検6級", kanji: "築く", reading: "きずく", distractors: ["つく", "ひらく", "みちびく"], meaning: "土台からしっかり作り上げること。", example: "仲間との強いきずなを**築く**。" },
  { id: "k_el_092", category: "小学", unitOrder: 10, unit: "小5 まちがえやすい読み・訓読み", level: "漢検6級", kanji: "導く", reading: "みちびく", distractors: ["ひびく", "きずく", "かたむく"], meaning: "正しい方向へ案内して連れていくこと。", example: "キャプテンがチームを勝利へ**導く**。" },
  { id: "k_el_093", category: "小学", unitOrder: 10, unit: "小5 まちがえやすい読み・訓読み", level: "漢検6級", kanji: "備える", reading: "そなえる", distractors: ["かまえる", "ととのえる", "かなえる"], meaning: "いざという時のために前もって準備しておくこと。", example: "地震に**備える**ために水と食料を置いておく。" },
  { id: "k_el_094", category: "小学", unitOrder: 10, unit: "小5 まちがえやすい読み・訓読み", level: "漢検6級", kanji: "述べる", reading: "のべる", distractors: ["くらべる", "しらべる", "たべる"], meaning: "自分の考えや事実を言葉や文章で表すこと。", example: "話し合いで自分の考えをはっきり**述べる**。" },
  { id: "k_el_095", category: "小学", unitOrder: 10, unit: "小5 まちがえやすい読み・訓読み", level: "漢検6級", kanji: "養う", reading: "やしなう", distractors: ["おぎなう", "うしなう", "かなう"], meaning: "育てて強くすること。力を身につけること。", example: "毎日の読書で豊かな想像力を**養う**。" },
  { id: "k_el_096", category: "小学", unitOrder: 10, unit: "小5 まちがえやすい読み・訓読み", level: "漢検6級", kanji: "預ける", reading: "あずける", distractors: ["かたづける", "つづける", "さずける"], meaning: "人や施設に一時的に保管や世話を頼むこと。", example: "旅行の間、ペットの犬を祖母に**預ける**。" },
  { id: "k_el_097", category: "小学", unitOrder: 10, unit: "小5 まちがえやすい読み・訓読み", level: "漢検6級", kanji: "招く", reading: "まねく", distractors: ["ひらく", "のぞく", "えがく"], meaning: "客として呼び寄せること。", example: "誕生日に仲よしの友だちを家に**招く**。" },
  { id: "k_el_098", category: "小学", unitOrder: 10, unit: "小5 まちがえやすい読み・訓読み", level: "漢検6級", kanji: "耕す", reading: "たがやす", distractors: ["さがす", "はがす", "ながす"], meaning: "農作物を育てるために田畑の土を掘り起こすこと。", example: "春になると農家の人が田んぼを**耕す**。" },
  { id: "k_el_099", category: "小学", unitOrder: 10, unit: "小5 まちがえやすい読み・訓読み", level: "漢検6級", kanji: "務める", reading: "つとめる", distractors: ["まとめる", "とめる", "みとめる"], meaning: "与えられた役割や仕事を引き受けて行うこと。", example: "運動会で放送係の司会を**務める**。" },
  { id: "k_el_100", category: "小学", unitOrder: 10, unit: "小5 まちがえやすい読み・訓読み", level: "漢検6級", kanji: "設ける", reading: "もうける", distractors: ["とどける", "つづける", "あずける"], meaning: "設備や規則、時間などを新しく作ること。", example: "質問しやすいように相談の時間を**設ける**。" },

  // ==========================================
  // 小学 11：小6 重要熟語 ①（政治・歴史）（10語）
  // ==========================================
  { id: "k_el_101", category: "小学", unitOrder: 11, unit: "小6 重要熟語 ①（政治・歴史）", level: "漢検5級", kanji: "憲法", reading: "けんぽう", distractors: ["けんほう", "げんぽう", "こんぽう"], meaning: "国の政治や国民の権利を定めた最も大切なきまり。", example: "社会科の授業で日本国**憲法**の三原則を学んだ。" },
  { id: "k_el_102", category: "小学", unitOrder: 11, unit: "小6 重要熟語 ①（政治・歴史）", level: "漢検5級", kanji: "選挙", reading: "せんきょ", distractors: ["せんぎょ", "ぜんきょ", "せんきゅう"], meaning: "代表者をみんなの投票によって選ぶこと。", example: "18歳になると国の**選挙**で投票できる。" },
  { id: "k_el_103", category: "小学", unitOrder: 11, unit: "小6 重要熟語 ①（政治・歴史）", level: "漢検5級", kanji: "幕府", reading: "ばくふ", distractors: ["まくふ", "ばくぶ", "はくふ"], meaning: "武士が中心となって政治を行った機関。", example: "徳川家康は江戸に**幕府**を開いた。" },
  { id: "k_el_104", category: "小学", unitOrder: 11, unit: "小6 重要熟語 ①（政治・歴史）", level: "漢検5級", kanji: "貴族", reading: "きぞく", distractors: ["きそく", "ぎぞく", "きづく"], meaning: "昔、高い身分や特権を持っていた人々。", example: "平安時代には**貴族**を中心とする文化が栄えた。" },
  { id: "k_el_105", category: "小学", unitOrder: 11, unit: "小6 重要熟語 ①（政治・歴史）", level: "漢検5級", kanji: "条約", reading: "じょうやく", distractors: ["しょうやく", "じょやく", "ちょうやく"], meaning: "国と国との間で結ばれる正式な約束。", example: "歴史の授業で不平等**条約**の改正を学んだ。" },
  { id: "k_el_106", category: "小学", unitOrder: 11, unit: "小6 重要熟語 ①（政治・歴史）", level: "漢検5級", kanji: "権利", reading: "けんり", distractors: ["げんり", "けんりん", "けり"], meaning: "人が正当に主張したり行動したりできる資格。", example: "すべての子どもには教育を受ける**権利**がある。" },
  { id: "k_el_107", category: "小学", unitOrder: 11, unit: "小6 重要熟語 ①（政治・歴史）", level: "漢検5級", kanji: "税金", reading: "ぜいきん", distractors: ["せいきん", "ぜいぎん", "ぞうきん"], meaning: "国や地域の仕事のために国民が納めるお金。", example: "公園や道路の整備にはみんなの**税金**が使われる。" },
  { id: "k_el_108", category: "小学", unitOrder: 11, unit: "小6 重要熟語 ①（政治・歴史）", level: "漢検5級", kanji: "改革", reading: "かいかく", distractors: ["がいがく", "かいがく", "かいきゃく"], meaning: "古い制度ややり方を新しく改めること。", example: "明治時代には社会の大きな**改革**が進められた。" },
  { id: "k_el_109", category: "小学", unitOrder: 11, unit: "小6 重要熟語 ①（政治・歴史）", level: "漢検5級", kanji: "統治", reading: "とうち", distractors: ["どうち", "とうじ", "とち"], meaning: "国や領地を治め、まとめること。", example: "戦国時代が終わり、全国が一つに**統治**された。" },
  { id: "k_el_110", category: "小学", unitOrder: 11, unit: "小6 重要熟語 ①（政治・歴史）", level: "漢検5級", kanji: "外交", reading: "がいこう", distractors: ["かいこう", "がいごう", "がいこ"], meaning: "外国と交渉し、よい関係を築くための活動。", example: "平和を守るためには国どうしの**外交**が欠かせない。" },

  // ==========================================
  // 小学 12：小6 重要熟語 ②（文化・芸術）（10語）
  // ==========================================
  { id: "k_el_111", category: "小学", unitOrder: 12, unit: "小6 重要熟語 ②（文化・芸術）", level: "漢検5級", kanji: "伝統", reading: "でんとう", distractors: ["てんとう", "でんどう", "でんと"], meaning: "昔から受け継がれてきた文化やしきたり。", example: "地域の**伝統**あるお祭りを大切に残したい。" },
  { id: "k_el_112", category: "小学", unitOrder: 12, unit: "小6 重要熟語 ②（文化・芸術）", level: "漢検5級", kanji: "彫刻", reading: "ちょうこく", distractors: ["じょうこく", "ちょこく", "ちょうごく"], meaning: "木や石などを彫って立体的な作品を作ること。", example: "美術館で古い木造の**彫刻**を見学した。" },
  { id: "k_el_113", category: "小学", unitOrder: 12, unit: "小6 重要熟語 ②（文化・芸術）", level: "漢検5級", kanji: "俳句", reading: "はいく", distractors: ["ばいく", "はいぐ", "ひく"], meaning: "五・七・五の十七音と季語で詠む短い詩。", example: "夏の思い出を込めて**俳句**を一句作った。" },
  { id: "k_el_114", category: "小学", unitOrder: 12, unit: "小6 重要熟語 ②（文化・芸術）", level: "漢検5級", kanji: "尊敬", reading: "そんけい", distractors: ["ぞんけい", "そんげい", "そけい"], meaning: "相手の人柄や行いを立派だと思い敬うこと。", example: "いつも親切な先輩を心から**尊敬**している。" },
  { id: "k_el_115", category: "小学", unitOrder: 12, unit: "小6 重要熟語 ②（文化・芸術）", level: "漢検5級", kanji: "創造", reading: "そうぞう", distractors: ["ぞうぞう", "そうそう", "しょぞう"], meaning: "新しいものを初めて作り出すこと。", example: "自由な発想で新しいゲームを**創造**する。" },
  { id: "k_el_116", category: "小学", unitOrder: 12, unit: "小6 重要熟語 ②（文化・芸術）", level: "漢検5級", kanji: "鑑賞", reading: "かんしょう", distractors: ["がんしょう", "かんじょう", "けんしょう"], meaning: "芸術作品や音楽の良さをじっくり味わうこと。", example: "音楽室でクラシックの名曲を**鑑賞**した。" },
  { id: "k_el_117", category: "小学", unitOrder: 12, unit: "小6 重要熟語 ②（文化・芸術）", level: "漢検5級", kanji: "劇場", reading: "げきじょう", distractors: ["けきじょう", "げきば", "げきちょう"], meaning: "演劇や音楽などを上演するための施設。", example: "休日に家族と**劇場**へミュージカルを見に行った。" },
  { id: "k_el_118", category: "小学", unitOrder: 12, unit: "小6 重要熟語 ②（文化・芸術）", level: "漢検5級", kanji: "朗読", reading: "ろうどく", distractors: ["ろどく", "ろうとく", "りょうどく"], meaning: "文章に気持ちを込めて声に出して読むこと。", example: "国語の時間に物語の名場面を**朗読**した。" },
  { id: "k_el_119", category: "小学", unitOrder: 12, unit: "小6 重要熟語 ②（文化・芸術）", level: "漢検5級", kanji: "遺産", reading: "いさん", distractors: ["いざん", "きさん", "いっさん"], meaning: "昔の人が残した貴重な文化財や財産。", example: "姫路城は世界文化**遺産**に登録されている。" },
  { id: "k_el_120", category: "小学", unitOrder: 12, unit: "小6 重要熟語 ②（文化・芸術）", level: "漢検5級", kanji: "建築", reading: "けんちく", distractors: ["げんちく", "けんじく", "けんつく"], meaning: "建物などを設計して建てること。", example: "奈良には古い木造**建築**が数多く残っている。" },

  // ==========================================
  // 小学 13：小6 重要熟語 ③（論理・説明文）（10語）
  // ==========================================
  { id: "k_el_121", category: "小学", unitOrder: 13, unit: "小6 重要熟語 ③（論理・説明文）", level: "漢検5級", kanji: "根拠", reading: "こんきょ", distractors: ["ごんきょ", "こんぎょ", "こんしょ"], meaning: "ある考えや主張が正しいと言えるもとになる理由。", example: "本文の中から答えの**根拠**となる一文を探そう。" },
  { id: "k_el_122", category: "小学", unitOrder: 13, unit: "小6 重要熟語 ③（論理・説明文）", level: "漢検5級", kanji: "推論", reading: "すいろん", distractors: ["ずいろん", "すいろう", "しゅいろん"], meaning: "わかっている事柄をもとに筋道を立てて考えること。", example: "手がかりを集めて犯人を**推論**する。" },
  { id: "k_el_123", category: "小学", unitOrder: 13, unit: "小6 重要熟語 ③（論理・説明文）", level: "漢検5級", kanji: "批判", reading: "ひはん", distractors: ["びはん", "ひばん", "ひぱん"], meaning: "物事のよい点や問題点をよく考えて評価すること。", example: "感情的にならず冷静に**批判**的な視点で考える。" },
  { id: "k_el_124", category: "小学", unitOrder: 13, unit: "小6 重要熟語 ③（論理・説明文）", level: "漢検5級", kanji: "疑問", reading: "ぎもん", distractors: ["きもん", "ぎぶん", "ぎも"], meaning: "本当はどうなのかと不思議に思うこと。", example: "授業で生まれた**疑問**を図書館の本で調べた。" },
  { id: "k_el_125", category: "小学", unitOrder: 13, unit: "小6 重要熟語 ③（論理・説明文）", level: "漢検5級", kanji: "解決", reading: "かいけつ", distractors: ["がいけつ", "かいげつ", "かいせつ"], meaning: "問題や困りごとをうまく処理して片づけること。", example: "みんなで知恵を出し合って課題を**解決**した。" },
  { id: "k_el_126", category: "小学", unitOrder: 13, unit: "小6 重要熟語 ③（論理・説明文）", level: "漢検5級", kanji: "解釈", reading: "かいしゃく", distractors: ["かいじゃく", "がいしゃく", "かいせき"], meaning: "言葉や文章の意味を自分なりに理解して説明すること。", example: "同じ物語でも読む人によって**解釈**が変わる。" },
  { id: "k_el_127", category: "小学", unitOrder: 13, unit: "小6 重要熟語 ③（論理・説明文）", level: "漢検5級", kanji: "確認", reading: "かくにん", distractors: ["がくにん", "かくじん", "かつにん"], meaning: "間違いがないかもう一度はっきり確かめること。", example: "テストの終了前に名前を書いたか**確認**する。" },
  { id: "k_el_128", category: "小学", unitOrder: 13, unit: "小6 重要熟語 ③（論理・説明文）", level: "漢検5級", kanji: "抽象", reading: "ちゅうしょう", distractors: ["ちゅしょう", "じゅうしょう", "ちゅうぞう"], meaning: "具体的なものから共通の性質だけを抜き出すこと。", example: "**抽象**的な言葉は具体例をあげるとわかりやすい。" },
  { id: "k_el_129", category: "小学", unitOrder: 13, unit: "小6 重要熟語 ③（論理・説明文）", level: "漢検5級", kanji: "論点", reading: "ろんてん", distractors: ["ろうてん", "ろんでん", "りんてん"], meaning: "議論や文章の中心となる大切なポイント。", example: "話し合いの**論点**を黒板に整理した。" },
  { id: "k_el_130", category: "小学", unitOrder: 13, unit: "小6 重要熟語 ③（論理・説明文）", level: "漢検5級", kanji: "結論", reading: "けつろん", distractors: ["げつろん", "けつろう", "けっろん"], meaning: "考え抜いたり話し合ったりして最後に出た答え。", example: "長い議論のすえ、ようやく**結論**が出た。" },

  // ==========================================
  // 小学 14：小6 重要熟語 ④（生活・自然）（10語）
  // ==========================================
  { id: "k_el_131", category: "小学", unitOrder: 14, unit: "小6 重要熟語 ④（生活・自然）", level: "漢検5級", kanji: "穀物", reading: "こくもつ", distractors: ["ごくもつ", "こくぶつ", "こっもつ"], meaning: "米・麦・とうもろこしなど主食となる農作物。", example: "米や小麦などの**穀物**は私たちの大切なエネルギー源だ。" },
  { id: "k_el_132", category: "小学", unitOrder: 14, unit: "小6 重要熟語 ④（生活・自然）", level: "漢検5級", kanji: "暖流", reading: "だんりゅう", distractors: ["たんりゅう", "なんりゅう", "だんりゅ"], meaning: "まわりの海水より温度が高い海の流れ。", example: "日本列島の近くには黒潮という**暖流**が流れている。" },
  { id: "k_el_133", category: "小学", unitOrder: 14, unit: "小6 重要熟語 ④（生活・自然）", level: "漢検5級", kanji: "砂漠", reading: "さばく", distractors: ["ざばく", "しゃばく", "すなばく"], meaning: "雨がほとんど降らず、砂や岩が広がる乾燥地帯。", example: "**砂漠**では昼と夜の気温差がとても大きい。" },
  { id: "k_el_134", category: "小学", unitOrder: 14, unit: "小6 重要熟語 ④（生活・自然）", level: "漢検5級", kanji: "処置", reading: "しょち", distractors: ["じょち", "しょうち", "しょじ"], meaning: "物事やけがなどに対して適切な手当てや対応をすること。", example: "すり傷にすぐ消毒の**処置**をした。" },
  { id: "k_el_135", category: "小学", unitOrder: 14, unit: "小6 重要熟語 ④（生活・自然）", level: "漢検5級", kanji: "清潔", reading: "せいけつ", distractors: ["ぜいけつ", "せいげつ", "しょけつ"], meaning: "汚れがなくきれいで衛生的なこと。", example: "手洗いとうがいで体を**清潔**に保とう。" },
  { id: "k_el_136", category: "小学", unitOrder: 14, unit: "小6 重要熟語 ④（生活・自然）", level: "漢検5級", kanji: "血液", reading: "けつえき", distractors: ["げつえき", "けつやき", "けっえき"], meaning: "心臓から送り出されて血管の中を流れる赤い液体。", example: "**血液**は酸素や栄養を体のすみずみまで運ぶ。" },
  { id: "k_el_137", category: "小学", unitOrder: 14, unit: "小6 重要熟語 ④（生活・自然）", level: "漢検5級", kanji: "呼吸", reading: "こきゅう", distractors: ["ごきゅう", "こぎゅう", "こうきゅう"], meaning: "息を吸ったり吐いたりすること。", example: "緊張したときはゆっくり深**呼吸**をしよう。" },
  { id: "k_el_138", category: "小学", unitOrder: 14, unit: "小6 重要熟語 ④（生活・自然）", level: "漢検5級", kanji: "蒸発", reading: "じょうはつ", distractors: ["しょうはつ", "じょはつ", "じょうばつ"], meaning: "液体が気体になって空気中へ出ていくこと。", example: "晴れた日には水たまりの水がすぐ**蒸発**する。" },
  { id: "k_el_139", category: "小学", unitOrder: 14, unit: "小6 重要熟語 ④（生活・自然）", level: "漢検5級", kanji: "森林", reading: "しんりん", distractors: ["じんりん", "もりばやし", "しんり"], meaning: "木々が生い茂り、多くの生き物が暮らす場所。", example: "**森林**の伐採を減らす取り組みが広がっている。" },
  { id: "k_el_140", category: "小学", unitOrder: 14, unit: "小6 重要熟語 ④（生活・自然）", level: "漢検5級", kanji: "厳冬", reading: "げんとう", distractors: ["けんとう", "げんどう", "きびふゆ"], meaning: "寒さが非常に厳しい冬。", example: "**厳冬**の朝は池の表面に厚い氷が張る。" },

  // ==========================================
  // 小学 15：小6 まちがえやすい読み・訓読み（10語）
  // ==========================================
  { id: "k_el_141", category: "小学", unitOrder: 15, unit: "小6 まちがえやすい読み・訓読み", level: "漢検5級", kanji: "補う", reading: "おぎなう", distractors: ["やしなう", "うしなう", "あじわう"], meaning: "足りない部分を足して完全な状態にすること。", example: "水分をしっかり取って失った分を**補う**。" },
  { id: "k_el_142", category: "小学", unitOrder: 15, unit: "小6 まちがえやすい読み・訓読み", level: "漢検5級", kanji: "担う", reading: "になう", distractors: ["かなう", "うやまう", "ともなう"], meaning: "大切な役割や責任を引き受けて背負うこと。", example: "これからの未来を**担う**子どもたちが学ぶ。" },
  { id: "k_el_143", category: "小学", unitOrder: 15, unit: "小6 まちがえやすい読み・訓読み", level: "漢検5級", kanji: "操る", reading: "あやつる", distractors: ["さがる", "たよる", "ささえる"], meaning: "道具や機械、言葉などを思い通りに使いこなすこと。", example: "英語と日本語の二つを上手に**操る**。" },
  { id: "k_el_144", category: "小学", unitOrder: 15, unit: "小6 まちがえやすい読み・訓読み", level: "漢検5級", kanji: "貫く", reading: "つらぬく", distractors: ["かたむく", "みちびく", "きずく"], meaning: "自分の考えや方針を最後まで曲げずに通すこと。", example: "一度決めた目標を最後まで**貫く**。" },
  { id: "k_el_145", category: "小学", unitOrder: 15, unit: "小6 まちがえやすい読み・訓読み", level: "漢検5級", kanji: "臨む", reading: "のぞむ", distractors: ["はげむ", "すすむ", "いどむ"], meaning: "大切な場面や行事に向き合うこと。", example: "万全の準備を整えてテストに**臨む**。" },
  { id: "k_el_146", category: "小学", unitOrder: 15, unit: "小6 まちがえやすい読み・訓読み", level: "漢検5級", kanji: "敬う", reading: "うやまう", distractors: ["あつかう", "やしなう", "かなう"], meaning: "相手を尊いと思い、礼儀正しく接すること。", example: "お年寄りや先生を心から**敬う**。" },
  { id: "k_el_147", category: "小学", unitOrder: 15, unit: "小6 まちがえやすい読み・訓読み", level: "漢検5級", kanji: "届ける", reading: "とどける", distractors: ["もうける", "あずける", "さずける"], meaning: "品物や気持ちを相手のもとへ渡すこと。", example: "落とし物を交番へ**届ける**。" },
  { id: "k_el_148", category: "小学", unitOrder: 15, unit: "小6 まちがえやすい読み・訓読み", level: "漢検5級", kanji: "収める", reading: "おさめる", distractors: ["すすめる", "とどめる", "つとめる"], meaning: "よい結果を手に入れること。元の場所へしまうこと。", example: "日々の練習が実を結び、見事な勝利を**収める**。" },
  { id: "k_el_149", category: "小学", unitOrder: 15, unit: "小6 まちがえやすい読み・訓読み", level: "漢検5級", kanji: "優れる", reading: "すぐれる", distractors: ["わかれる", "みだれる", "たおれる"], meaning: "他のものより際立ってよい点があること。", example: "彼女は計算力だけでなく発想力にも**優れる**。" },
  { id: "k_el_150", category: "小学", unitOrder: 15, unit: "小6 まちがえやすい読み・訓読み", level: "漢検5級", kanji: "尊ぶ", reading: "とうとぶ", distractors: ["よろこぶ", "まなぶ", "はこぶ"], meaning: "かけがえのないものとして大切にすること。", example: "すべての生き物の命を**尊ぶ**心を育てる。" }
,
  // ==========================================
  // 中1 01：漢検4級 熟語 ①（スピード・変化）（10語）
  // ==========================================
  { id: "k_j1_001", category: "中1", unitOrder: 1, unit: "漢検4級 熟語 ①（スピード・変化）", level: "漢検4級", kanji: "迅速", reading: "じんそく", distractors: ["しんそく", "じんぞく", "しんぞく"], meaning: "動作や処理がとても速いこと。", example: "先生はトラブルに**迅速**に対応してくれた。" },
  { id: "k_j1_002", category: "中1", unitOrder: 1, unit: "漢検4級 熟語 ①（スピード・変化）", level: "漢検4級", kanji: "促進", reading: "そくしん", distractors: ["ぞくしん", "そくじん", "しょくしん"], meaning: "物事が速く進むようにうながすこと。", example: "地域交流を**促進**するためのイベントを開く。" },
  { id: "k_j1_003", category: "中1", unitOrder: 1, unit: "漢検4級 熟語 ①（スピード・変化）", level: "漢検4級", kanji: "拡大", reading: "かくだい", distractors: ["がくだい", "かくたい", "こうだい"], meaning: "規模や範囲を大きく広げること。", example: "地図を**拡大**して駅の場所を確かめた。" },
  { id: "k_j1_004", category: "中1", unitOrder: 1, unit: "漢検4級 熟語 ①（スピード・変化）", level: "漢検4級", kanji: "縮小", reading: "しゅくしょう", distractors: ["しゅしょう", "じゅくしょう", "しゅうしょう"], meaning: "規模や範囲を小さくちぢめること。", example: "印刷しやすいように画像を**縮小**した。" },
  { id: "k_j1_005", category: "中1", unitOrder: 1, unit: "漢検4級 熟語 ①（スピード・変化）", level: "漢検4級", kanji: "転換", reading: "てんかん", distractors: ["でんかん", "てんがん", "てんげん"], meaning: "方向や方針を別のものへ切り替えること。", example: "勉強の合間に散歩をして気分**転換**をした。" },
  { id: "k_j1_006", category: "中1", unitOrder: 1, unit: "漢検4級 熟語 ①（スピード・変化）", level: "漢検4級", kanji: "急速", reading: "きゅうそく", distractors: ["きゅそく", "ぎゅうそく", "きゅうぞく"], meaning: "変化や進行のスピードが非常に速いこと。", example: "近年、AI技術が**急速**に発展している。" },
  { id: "k_j1_007", category: "中1", unitOrder: 1, unit: "漢検4級 熟語 ①（スピード・変化）", level: "漢検4級", kanji: "進展", reading: "しんてん", distractors: ["しんでん", "じんてん", "しんてい"], meaning: "物事がよい方向へ進んで広がっていくこと。", example: "話し合いがようやく大きく**進展**した。" },
  { id: "k_j1_008", category: "中1", unitOrder: 1, unit: "漢検4級 熟語 ①（スピード・変化）", level: "漢検4級", kanji: "加速", reading: "かそく", distractors: ["がそく", "かぞく", "かっそく"], meaning: "スピードや勢いがさらに増すこと。", example: "後半に入ってチームの勢いが**加速**した。" },
  { id: "k_j1_009", category: "中1", unitOrder: 1, unit: "漢検4級 熟語 ①（スピード・変化）", level: "漢検4級", kanji: "停滞", reading: "ていたい", distractors: ["でいたい", "ていだい", "ちょうたい"], meaning: "物事が進まず一か所にとどまること。", example: "梅雨が長引き、前線が日本付近に**停滞**している。" },
  { id: "k_j1_010", category: "中1", unitOrder: 1, unit: "漢検4級 熟語 ①（スピード・変化）", level: "漢検4級", kanji: "推移", reading: "すいい", distractors: ["ずいい", "すいり", "しゅいい"], meaning: "時間の経過とともに状態が移り変わること。", example: "過去10年間の気温の**推移**をグラフにした。" },

  // ==========================================
  // 中1 02：漢検4級 熟語 ②（思考・分析）（10語）
  // ==========================================
  { id: "k_j1_011", category: "中1", unitOrder: 2, unit: "漢検4級 熟語 ②（思考・分析）", level: "漢検4級", kanji: "具体", reading: "ぐたい", distractors: ["くたい", "ぐだい", "こうたい"], meaning: "はっきりとした形や実例があること。", example: "発表では**具体**的な数字をあげて説明した。" },
  { id: "k_j1_012", category: "中1", unitOrder: 2, unit: "漢検4級 熟語 ②（思考・分析）", level: "漢検4級", kanji: "把握", reading: "はあく", distractors: ["ばあく", "はくあく", "ぱあく"], meaning: "物事の内容や状況をしっかりつかむこと。", example: "まず自分の苦手な単元を正確に**把握**しよう。" },
  { id: "k_j1_013", category: "中1", unitOrder: 2, unit: "漢検4級 熟語 ②（思考・分析）", level: "漢検4級", kanji: "推測", reading: "すいそく", distractors: ["ずいそく", "すいぞく", "しゅいそく"], meaning: "手がかりをもとに見当をつけて考えること。", example: "文脈から知らない英単語の意味を**推測**する。" },
  { id: "k_j1_014", category: "中1", unitOrder: 2, unit: "漢検4級 熟語 ②（思考・分析）", level: "漢検4級", kanji: "分析", reading: "ぶんせき", distractors: ["ふんせき", "ぶんぜき", "ぶんしゃく"], meaning: "複雑な物事を細かく分けてしくみを調べること。", example: "テストの答案を見直してミスを**分析**した。" },
  { id: "k_j1_015", category: "中1", unitOrder: 2, unit: "漢検4級 熟語 ②（思考・分析）", level: "漢検4級", kanji: "検討", reading: "けんとう", distractors: ["げんとう", "けんどう", "けんと"], meaning: "よいかどうか多方面からよく調べること。", example: "文化祭の出し物について班で**検討**した。" },
  { id: "k_j1_016", category: "中1", unitOrder: 2, unit: "漢検4級 熟語 ②（思考・分析）", level: "漢検4級", kanji: "考察", reading: "こうさつ", distractors: ["ごうさつ", "こさつ", "こうざつ"], meaning: "物事を深く考えて明らかにすること。", example: "実験結果から分かったことを**考察**にまとめた。" },
  { id: "k_j1_017", category: "中1", unitOrder: 2, unit: "漢検4級 熟語 ②（思考・分析）", level: "漢検4級", kanji: "発想", reading: "はっそう", distractors: ["ばっそう", "はつそう", "はっぞう"], meaning: "新しい考えやアイデアを思いつくこと。", example: "柔軟な**発想**でユニークな企画を生み出した。" },
  { id: "k_j1_018", category: "中1", unitOrder: 2, unit: "漢検4級 熟語 ②（思考・分析）", level: "漢検4級", kanji: "認識", reading: "にんしき", distractors: ["じんしき", "にんじき", "ねんしき"], meaning: "物事の意味や本質を正しく知ること。", example: "防災の大切さをあらためて**認識**した。" },
  { id: "k_j1_019", category: "中1", unitOrder: 2, unit: "漢検4級 熟語 ②（思考・分析）", level: "漢検4級", kanji: "論理", reading: "ろんり", distractors: ["ろうり", "りんり", "ろり"], meaning: "考えや議論の筋道が正しく通っていること。", example: "数学は**論理**的な思考力を鍛えるのに役立つ。" },
  { id: "k_j1_020", category: "中1", unitOrder: 2, unit: "漢検4級 熟語 ②（思考・分析）", level: "漢検4級", kanji: "着眼", reading: "ちゃくがん", distractors: ["じゃくがん", "ちゃっかん", "ちくがん"], meaning: "物事の特定の点に目をつけること。", example: "彼は誰も気づかない細部に**着眼**した。" },

  // ==========================================
  // 中1 03：漢検4級 熟語 ③（人間関係・対話）（10語）
  // ==========================================
  { id: "k_j1_021", category: "中1", unitOrder: 3, unit: "漢検4級 熟語 ③（人間関係・対話）", level: "漢検4級", kanji: "妥協", reading: "だきょう", distractors: ["たきょう", "だぎょう", "だきょ"], meaning: "対立する双方が譲り合って折り合いをつけること。", example: "お互いの意見を聞いて**妥協**点を見つけた。" },
  { id: "k_j1_022", category: "中1", unitOrder: 3, unit: "漢検4級 熟語 ③（人間関係・対話）", level: "漢検4級", kanji: "配慮", reading: "はいりょ", distractors: ["ばいりょ", "はいりょう", "はいろ"], meaning: "相手の立場や気持ちに心を配ること。", example: "小さな子どもにも分かりやすいように**配慮**した。" },
  { id: "k_j1_023", category: "中1", unitOrder: 3, unit: "漢検4級 熟語 ③（人間関係・対話）", level: "漢検4級", kanji: "交流", reading: "こうりゅう", distractors: ["ごうりゅう", "こりゅう", "こうりゅ"], meaning: "人や文化が行き来して関わり合うこと。", example: "台湾の高校生と音楽を通じて**交流**した。" },
  { id: "k_j1_024", category: "中1", unitOrder: 3, unit: "漢検4級 熟語 ③（人間関係・対話）", level: "漢検4級", kanji: "共感", reading: "きょうかん", distractors: ["ぎょうかん", "きょかん", "こうかん"], meaning: "他人の意見や気持ちに自分も同じだと感じること。", example: "主人公の悩みには深く**共感**できた。" },
  { id: "k_j1_025", category: "中1", unitOrder: 3, unit: "漢検4級 熟語 ③（人間関係・対話）", level: "漢検4級", kanji: "対話", reading: "たいわ", distractors: ["だいわ", "たいば", "たわ"], meaning: "向かい合って互いに話し合うこと。", example: "誤解を解くためにじっくり**対話**を重ねた。" },
  { id: "k_j1_026", category: "中1", unitOrder: 3, unit: "漢検4級 熟語 ③（人間関係・対話）", level: "漢検4級", kanji: "協調", reading: "きょうちょう", distractors: ["ぎょうちょう", "きょちょう", "こうちょう"], meaning: "立場や意見の違う人どうしが力を合わせること。", example: "部活動を通じて**協調**性が身についた。" },
  { id: "k_j1_027", category: "中1", unitOrder: 3, unit: "漢検4級 熟語 ③（人間関係・対話）", level: "漢検4級", kanji: "譲歩", reading: "じょうほ", distractors: ["しょうほ", "じょほ", "ゆずほ"], meaning: "自分の主張を少し引いて相手に譲ること。", example: "話し合いを前に進めるために一歩**譲歩**した。" },
  { id: "k_j1_028", category: "中1", unitOrder: 3, unit: "漢検4級 熟語 ③（人間関係・対話）", level: "漢検4級", kanji: "懇親", reading: "こんしん", distractors: ["ごんしん", "こんじん", "げんしん"], meaning: "打ち解けて親しく交わること。", example: "新入生を歓迎する**懇親**会が開かれた。" },
  { id: "k_j1_029", category: "中1", unitOrder: 3, unit: "漢検4級 熟語 ③（人間関係・対話）", level: "漢検4級", kanji: "仲介", reading: "ちゅうかい", distractors: ["ちゅかい", "じゅうかい", "なかがい"], meaning: "二つの間に入って取り持つこと。", example: "友だちが**仲介**してくれたおかげで仲直りできた。" },
  { id: "k_j1_030", category: "中1", unitOrder: 3, unit: "漢検4級 熟語 ③（人間関係・対話）", level: "漢検4級", kanji: "慰労", reading: "いろう", distractors: ["いろ", "いりょう", "きろう"], meaning: "人の苦労や働きをねぎらうこと。", example: "大会を終えた部員たちのために**慰労**会を開いた。" },

  // ==========================================
  // 中1 04：漢検4級 熟語 ④（行動・姿勢）（10語）
  // ==========================================
  { id: "k_j1_031", category: "中1", unitOrder: 4, unit: "漢検4級 熟語 ④（行動・姿勢）", level: "漢検4級", kanji: "挑戦", reading: "ちょうせん", distractors: ["じょうせん", "ちょせん", "ちょうぜん"], meaning: "難しいことや新しいことに立ち向かうこと。", example: "今年は漢検4級の合格に**挑戦**する。" },
  { id: "k_j1_032", category: "中1", unitOrder: 4, unit: "漢検4級 熟語 ④（行動・姿勢）", level: "漢検4級", kanji: "徹底", reading: "てってい", distractors: ["でってい", "てつてい", "てっでい"], meaning: "すみずみまで行き届き、中途半端がないこと。", example: "基礎計算の練習を**徹底**してミスをなくす。" },
  { id: "k_j1_033", category: "中1", unitOrder: 4, unit: "漢検4級 熟語 ④（行動・姿勢）", level: "漢検4級", kanji: "貢献", reading: "こうけん", distractors: ["ごうけん", "こけん", "こうげん"], meaning: "社会やチームのために力を尽くして役立つこと。", example: "守備での活躍がチームの勝利に**貢献**した。" },
  { id: "k_j1_034", category: "中1", unitOrder: 4, unit: "漢検4級 熟語 ④（行動・姿勢）", level: "漢検4級", kanji: "忍耐", reading: "にんたい", distractors: ["じんたい", "にんだい", "ねんたい"], meaning: "苦しさや辛さをじっと我慢して耐え抜くこと。", example: "語学の習得にはコツコツ続ける**忍耐**が必要だ。" },
  { id: "k_j1_035", category: "中1", unitOrder: 4, unit: "漢検4級 熟語 ④（行動・姿勢）", level: "漢検4級", kanji: "実践", reading: "じっせん", distractors: ["しっせん", "じつせん", "じっぜん"], meaning: "学んだことや計画を実際に行動に移すこと。", example: "本で読んだ勉強法を今日から**実践**してみる。" },
  { id: "k_j1_036", category: "中1", unitOrder: 4, unit: "漢検4級 熟語 ④（行動・姿勢）", level: "漢検4級", kanji: "発揮", reading: "はっき", distractors: ["ばっき", "はつき", "はっぎ"], meaning: "持っている力や才能を十分に表に出すこと。", example: "本番のステージで練習の成果を**発揮**した。" },
  { id: "k_j1_037", category: "中1", unitOrder: 4, unit: "漢検4級 熟語 ④（行動・姿勢）", level: "漢検4級", kanji: "専念", reading: "せんねん", distractors: ["ぜんねん", "せんれん", "せねん"], meaning: "他のことを考えず一つのことだけに集中すること。", example: "テスト前の1週間は勉強に**専念**する。" },
  { id: "k_j1_038", category: "中1", unitOrder: 4, unit: "漢検4級 熟語 ④（行動・姿勢）", level: "漢検4級", kanji: "奮闘", reading: "ふんとう", distractors: ["ぶんとう", "ふんどう", "ほんとう"], meaning: "気持ちを奮い立たせて一生けんめい戦うこと。", example: "強豪校を相手に最後まで**奮闘**した。" },
  { id: "k_j1_039", category: "中1", unitOrder: 4, unit: "漢検4級 熟語 ④（行動・姿勢）", level: "漢検4級", kanji: "積極", reading: "せっきょく", distractors: ["ぜっきょく", "せききょく", "せっぎょく"], meaning: "自分から進んで物事に取り組む姿勢。", example: "英語の授業では**積極**的に発言しよう。" },
  { id: "k_j1_040", category: "中1", unitOrder: 4, unit: "漢検4級 熟語 ④（行動・姿勢）", level: "漢検4級", kanji: "慎重", reading: "しんちょう", distractors: ["じんちょう", "しんじょう", "しんちょ"], meaning: "失敗のないように十分に注意深く行動すること。", example: "符号ミスを防ぐため**慎重**に計算を見直した。" },

  // ==========================================
  // 中1 05：漢検4級 熟語 ⑤（社会・ルール）（10語）
  // ==========================================
  { id: "k_j1_041", category: "中1", unitOrder: 5, unit: "漢検4級 熟語 ⑤（社会・ルール）", level: "漢検4級", kanji: "違反", reading: "いはん", distractors: ["いばん", "きはん", "いぱん"], meaning: "法律やきまり、約束に背くこと。", example: "ルール**違反**にならないよう事前に確認する。" },
  { id: "k_j1_042", category: "中1", unitOrder: 5, unit: "漢検4級 熟語 ⑤（社会・ルール）", level: "漢検4級", kanji: "禁止", reading: "きんし", distractors: ["ぎんし", "きんじ", "こんし"], meaning: "ある行為をしてはいけないと止めること。", example: "博物館の展示室はフラッシュ撮影が**禁止**だ。" },
  { id: "k_j1_043", category: "中1", unitOrder: 5, unit: "漢検4級 熟語 ⑤（社会・ルール）", level: "漢検4級", kanji: "許可", reading: "きょか", distractors: ["ぎょか", "きょが", "きょうか"], meaning: "願い出などを認めて許すこと。", example: "先生の**許可**を得て教室のパソコンを使った。" },
  { id: "k_j1_044", category: "中1", unitOrder: 5, unit: "漢検4級 熟語 ⑤（社会・ルール）", level: "漢検4級", kanji: "制度", reading: "せいど", distractors: ["ぜいど", "せいと", "しょうど"], meaning: "社会や団体の中で定められた仕組みやきまり。", example: "新しい図書館の貸し出し**制度**がスタートした。" },
  { id: "k_j1_045", category: "中1", unitOrder: 5, unit: "漢検4級 熟語 ⑤（社会・ルール）", level: "漢検4級", kanji: "契約", reading: "けいやく", distractors: ["げいやく", "けいぎゃく", "けやく"], meaning: "当事者どうしが法的な約束を結ぶこと。", example: "スマートフォンの利用**契約**をよく読む。" },
  { id: "k_j1_046", category: "中1", unitOrder: 5, unit: "漢検4級 熟語 ⑤（社会・ルール）", level: "漢検4級", kanji: "規定", reading: "きてい", distractors: ["ぎてい", "きでい", "きってい"], meaning: "きまりとしてあらかじめ定めておくこと。", example: "大会の**規定**に合わせて作品を提出した。" },
  { id: "k_j1_047", category: "中1", unitOrder: 5, unit: "漢検4級 熟語 ⑤（社会・ルール）", level: "漢検4級", kanji: "遵守", reading: "じゅんしゅ", distractors: ["しゅんしゅ", "そんしゅ", "じゅんじゅ"], meaning: "法律や規則をきちんと守ること。", example: "自転車に乗るときは交通ルールの**遵守**が大切だ。" },
  { id: "k_j1_048", category: "中1", unitOrder: 5, unit: "漢検4級 熟語 ⑤（社会・ルール）", level: "漢検4級", kanji: "制裁", reading: "せいさい", distractors: ["ぜいさい", "せいざい", "しょさい"], meaning: "きまりを破った者に対して罰を与えること。", example: "不正行為には厳しい**制裁**が科される。" },
  { id: "k_j1_049", category: "中1", unitOrder: 5, unit: "漢検4級 熟語 ⑤（社会・ルール）", level: "漢検4級", kanji: "承認", reading: "しょうにん", distractors: ["じょうにん", "しょにん", "しょうじん"], meaning: "申請や提案が正しいと認めること。", example: "生徒総会で新しい部活の設立が**承認**された。" },
  { id: "k_j1_050", category: "中1", unitOrder: 5, unit: "漢検4級 熟語 ⑤（社会・ルール）", level: "漢検4級", kanji: "義務", reading: "ぎむ", distractors: ["きむ", "ぎぶ", "ぎょうむ"], meaning: "法や約束によって必ず果たすべき務め。", example: "市民には納税や教育を受けさせる**義務**がある。" },

  // ==========================================
  // 中1 06：漢検4級 熟語 ⑥（文化・表現）（10語）
  // ==========================================
  { id: "k_j1_051", category: "中1", unitOrder: 6, unit: "漢検4級 熟語 ⑥（文化・表現）", level: "漢検4級", kanji: "模倣", reading: "もほう", distractors: ["ぼほう", "もぼう", "もほ"], meaning: "他のやり方や作品をまねること。", example: "名作の**模倣**から始めて自分の作風をつかむ。" },
  { id: "k_j1_052", category: "中1", unitOrder: 6, unit: "漢検4級 熟語 ⑥（文化・表現）", level: "漢検4級", kanji: "洗練", reading: "せんれん", distractors: ["ぜんれん", "せんねん", "せれん"], meaning: "むだがなくなり、美しくあか抜けていること。", example: "**洗練**されたシンプルなデザインが見やすい。" },
  { id: "k_j1_053", category: "中1", unitOrder: 6, unit: "漢検4級 熟語 ⑥（文化・表現）", level: "漢検4級", kanji: "表現", reading: "ひょうげん", distractors: ["びょうげん", "ひょげん", "ひょうけん"], meaning: "心の中の思いや考えを言葉・音楽・絵などで表すこと。", example: "豊かな**表現**力で歌を歌い上げた。" },
  { id: "k_j1_054", category: "中1", unitOrder: 6, unit: "漢検4級 熟語 ⑥（文化・表現）", level: "漢検4級", kanji: "傑作", reading: "けっさく", distractors: ["げっさく", "けつさく", "けっざく"], meaning: "きわだって出来ばえのすぐれた作品。", example: "この小説は時代を超えて愛される**傑作**だ。" },
  { id: "k_j1_055", category: "中1", unitOrder: 6, unit: "漢検4級 熟語 ⑥（文化・表現）", level: "漢検4級", kanji: "描写", reading: "びょうしゃ", distractors: ["ひょうしゃ", "びょしゃ", "みょうしゃ"], meaning: "見たことや感じたことを文章や絵で詳しく表すこと。", example: "物語の冒頭にある情景**描写**がとても美しい。" },
  { id: "k_j1_056", category: "中1", unitOrder: 6, unit: "漢検4級 熟語 ⑥（文化・表現）", level: "漢検4級", kanji: "風刺", reading: "ふうし", distractors: ["ぶうし", "ふうじ", "かざし"], meaning: "社会や人の欠点を遠回しに皮肉って批評すること。", example: "その漫画は現代社会をユーモアで**風刺**している。" },
  { id: "k_j1_057", category: "中1", unitOrder: 6, unit: "漢検4級 熟語 ⑥（文化・表現）", level: "漢検4級", kanji: "独創", reading: "どくそう", distractors: ["とくそう", "どくぞう", "どっそう"], meaning: "人のまねをせず独自の考えで新しく作り出すこと。", example: "**独創**的なアイデアが審査員に高く評価された。" },
  { id: "k_j1_058", category: "中1", unitOrder: 6, unit: "漢検4級 熟語 ⑥（文化・表現）", level: "漢検4級", kanji: "芸術", reading: "げいじゅつ", distractors: ["けいじゅつ", "げいしゅつ", "げじゅつ"], meaning: "音楽・絵画・文学など美を創造し表現する活動。", example: "秋は読書や音楽などの**芸術**に親しむ季節だ。" },
  { id: "k_j1_059", category: "中1", unitOrder: 6, unit: "漢検4級 熟語 ⑥（文化・表現）", level: "漢検4級", kanji: "演劇", reading: "えんげき", distractors: ["えんけき", "えげき", "いんげき"], meaning: "俳優が舞台の上で役を演じて見せる芸術。", example: "文化祭で**演劇**部の公演を観て感動した。" },
  { id: "k_j1_060", category: "中1", unitOrder: 6, unit: "漢検4級 熟語 ⑥（文化・表現）", level: "漢検4級", kanji: "趣向", reading: "しゅこう", distractors: ["しゅごう", "じゅこう", "しゅうこう"], meaning: "面白味が出るように凝らした工夫やアイデア。", example: "今年の文化祭は新しい**趣向**を凝らしている。" },

  // ==========================================
  // 中1 07：漢検4級 熟語 ⑦（自然・現象）（10語）
  // ==========================================
  { id: "k_j1_061", category: "中1", unitOrder: 7, unit: "漢検4級 熟語 ⑦（自然・現象）", level: "漢検4級", kanji: "乾燥", reading: "かんそう", distractors: ["がんそう", "かんぞう", "けんそう"], meaning: "水分がなくなって乾くこと。", example: "冬は空気が**乾燥**するので加湿器をつける。" },
  { id: "k_j1_062", category: "中1", unitOrder: 7, unit: "漢検4級 熟語 ⑦（自然・現象）", level: "漢検4級", kanji: "湿気", reading: "しっけ", distractors: ["しっき", "じっけ", "しつけ"], meaning: "空気や物に含まれている水気。", example: "梅雨の時期は部屋に**湿気**がたまりやすい。" },
  { id: "k_j1_063", category: "中1", unitOrder: 7, unit: "漢検4級 熟語 ⑦（自然・現象）", level: "漢検4級", kanji: "洪水", reading: "こうずい", distractors: ["ごうずい", "こうすい", "こずい"], meaning: "大雨などで川の水があふれ出す災害。", example: "堤防を強化して**洪水**の被害を防ぐ。" },
  { id: "k_j1_064", category: "中1", unitOrder: 7, unit: "漢検4級 熟語 ⑦（自然・現象）", level: "漢検4級", kanji: "爆発", reading: "ばくはつ", distractors: ["はくはつ", "ばくばつ", "ぼうはつ"], meaning: "急激に膨張して大きな音とともにはじけること。", example: "火山の**爆発**によって火山灰が遠くまで飛んだ。" },
  { id: "k_j1_065", category: "中1", unitOrder: 7, unit: "漢検4級 熟語 ⑦（自然・現象）", level: "漢検4級", kanji: "循環", reading: "じゅんかん", distractors: ["しゅんかん", "じゅんがん", "じゅかん"], meaning: "ひと回りして元の場所へ戻り、くり返すこと。", example: "自然界では水が海・空・陸の間を**循環**している。" },
  { id: "k_j1_066", category: "中1", unitOrder: 7, unit: "漢検4級 熟語 ⑦（自然・現象）", level: "漢検4級", kanji: "沸騰", reading: "ふっとう", distractors: ["ぶっとう", "ふつとう", "ふっどう"], meaning: "液体が熱せられて内部から泡を出して煮えたつこと。", example: "水は1気圧のもとで100度になると**沸騰**する。" },
  { id: "k_j1_067", category: "中1", unitOrder: 7, unit: "漢検4級 熟語 ⑦（自然・現象）", level: "漢検4級", kanji: "凝固", reading: "ぎょうこ", distractors: ["きょうこ", "ぎょこ", "ぎょうご"], meaning: "液体が冷えて固体に固まること。", example: "水を冷やすと0度で**凝固**して氷になる。" },
  { id: "k_j1_068", category: "中1", unitOrder: 7, unit: "漢検4級 熟語 ⑦（自然・現象）", level: "漢検4級", kanji: "侵食", reading: "しんしょく", distractors: ["じんしょく", "しんじょく", "しんそく"], meaning: "川の流れや波などが岩石や土地を削り取ること。", example: "長い年月をかけた川の**侵食**で深い谷ができた。" },
  { id: "k_j1_069", category: "中1", unitOrder: 7, unit: "漢検4級 熟語 ⑦（自然・現象）", level: "漢検4級", kanji: "堆積", reading: "たいせき", distractors: ["だいせき", "たいぜき", "たせき"], meaning: "土砂などが水底や地表に積み重なること。", example: "海底に泥や砂が**堆積**して地層が作られる。" },
  { id: "k_j1_070", category: "中1", unitOrder: 7, unit: "漢検4級 熟語 ⑦（自然・現象）", level: "漢検4級", kanji: "霧散", reading: "むさん", distractors: ["きさん", "ぶさん", "むざん"], meaning: "霧が晴れるように跡形もなく消え去ること。", example: "友だちの笑顔を見たら不安が一気に**霧散**した。" },

  // ==========================================
  // 中1 08：漢検4級 熟語 ⑧（状態・程度）（10語）
  // ==========================================
  { id: "k_j1_071", category: "中1", unitOrder: 8, unit: "漢検4級 熟語 ⑧（状態・程度）", level: "漢検4級", kanji: "顕著", reading: "けんちょ", distractors: ["げんちょ", "けんじょ", "けんちょう"], meaning: "はっきりと目立って表れていること。", example: "毎日アプリを続けた効果が**顕著**に表れた。" },
  { id: "k_j1_072", category: "中1", unitOrder: 8, unit: "漢検4級 熟語 ⑧（状態・程度）", level: "漢検4級", kanji: "深刻", reading: "しんこく", distractors: ["じんこく", "しんごく", "しんこう"], meaning: "問題が重く、簡単には解決できない状態であること。", example: "プラスチックごみによる海洋汚染は**深刻**だ。" },
  { id: "k_j1_073", category: "中1", unitOrder: 8, unit: "漢検4級 熟語 ⑧（状態・程度）", level: "漢検4級", kanji: "膨大", reading: "ぼうだい", distractors: ["ほうだい", "ぼうたい", "もだい"], meaning: "数量や規模が非常に大きいこと。", example: "インターネット上には**膨大**な情報が集まっている。" },
  { id: "k_j1_074", category: "中1", unitOrder: 8, unit: "漢検4級 熟語 ⑧（状態・程度）", level: "漢検4級", kanji: "微妙", reading: "びみょう", distractors: ["みみょう", "びみょ", "ぴみょう"], meaning: "わずかで言い表しにくいほど細かい様子。", example: "二つの表現には**微妙**なニュアンスの違いがある。" },
  { id: "k_j1_075", category: "中1", unitOrder: 8, unit: "漢検4級 熟語 ⑧（状態・程度）", level: "漢検4級", kanji: "明確", reading: "めいかく", distractors: ["めいがく", "みょうかく", "めっかく"], meaning: "あいまいな点がなくはっきりしていること。", example: "質問に対して**明確**な答えを返してくれた。" },
  { id: "k_j1_076", category: "中1", unitOrder: 8, unit: "漢検4級 熟語 ⑧（状態・程度）", level: "漢検4級", kanji: "鮮明", reading: "せんめい", distractors: ["ぜんめい", "せんみょう", "せめい"], meaning: "色や映像、記憶などがくっきり鮮やかなこと。", example: "修学旅行の思い出は今でも**鮮明**に残っている。" },
  { id: "k_j1_077", category: "中1", unitOrder: 8, unit: "漢検4級 熟語 ⑧（状態・程度）", level: "漢検4級", kanji: "莫大", reading: "ばくだい", distractors: ["まくだい", "ばくたい", "はくだい"], meaning: "費用や量などがはかり知れないほど大きいこと。", example: "新しい橋の建設には**莫大**な費用がかかった。" },
  { id: "k_j1_078", category: "中1", unitOrder: 8, unit: "漢検4級 熟語 ⑧（状態・程度）", level: "漢検4級", kanji: "極端", reading: "きょくたん", distractors: ["ぎょくたん", "きょくだん", "ごくたん"], meaning: "普通の範囲を超えて一方に片寄りすぎていること。", example: "**極端**な夜ふかしは体調を崩す原因になる。" },
  { id: "k_j1_079", category: "中1", unitOrder: 8, unit: "漢検4級 熟語 ⑧（状態・程度）", level: "漢検4級", kanji: "緻密", reading: "ちみつ", distractors: ["じみつ", "ちみづ", "きみつ"], meaning: "すみずみまで細かく行き届いてすきがないこと。", example: "テストに向けて**緻密**な学習計画を立てた。" },
  { id: "k_j1_080", category: "中1", unitOrder: 8, unit: "漢検4級 熟語 ⑧（状態・程度）", level: "漢検4級", kanji: "過酷", reading: "かこく", distractors: ["がこく", "かごく", "かっこう"], meaning: "条件や環境が非常に厳しくてつらいこと。", example: "砂漠の**過酷**な環境でも生きる植物がある。" },

  // ==========================================
  // 中1 09：漢検4級 熟語 ⑨（反対・対立）（10語）
  // ==========================================
  { id: "k_j1_081", category: "中1", unitOrder: 9, unit: "漢検4級 熟語 ⑨（反対・対立）", level: "漢検4級", kanji: "矛盾", reading: "むじゅん", distractors: ["むしゅん", "ぶじゅん", "もじゅん"], meaning: "二つの事柄のつじつまが合わず食い違うこと。", example: "彼の話には前後の**矛盾**が見つかった。" },
  { id: "k_j1_082", category: "中1", unitOrder: 9, unit: "漢検4級 熟語 ⑨（反対・対立）", level: "漢検4級", kanji: "対立", reading: "たいりつ", distractors: ["だいりつ", "たいりっ", "たりつ"], meaning: "意見や立場が正反対に分かれて争うこと。", example: "二つの意見が**対立**して会議が長引いた。" },
  { id: "k_j1_083", category: "中1", unitOrder: 9, unit: "漢検4級 熟語 ⑨（反対・対立）", level: "漢検4級", kanji: "衝突", reading: "しょうとつ", distractors: ["じょうとつ", "しょとつ", "しょうどつ"], meaning: "物どうしがぶつかること。意見が激しくぶつかること。", example: "交差点では自転車どうしの**衝突**に気をつけよう。" },
  { id: "k_j1_084", category: "中1", unitOrder: 9, unit: "漢検4級 熟語 ⑨（反対・対立）", level: "漢検4級", kanji: "拒否", reading: "きょひ", distractors: ["ぎょひ", "きょび", "きょうひ"], meaning: "相手の要求や誘いを断って受け入れないこと。", example: "不公平な条件はきっぱりと**拒否**した。" },
  { id: "k_j1_085", category: "中1", unitOrder: 9, unit: "漢検4級 熟語 ⑨（反対・対立）", level: "漢検4級", kanji: "抵抗", reading: "ていこう", distractors: ["でいこう", "ていごう", "てこう"], meaning: "外の力や意見に逆らって押し返そうとすること。", example: "強い向かい風の**抵抗**を受けながら走った。" },
  { id: "k_j1_086", category: "中1", unitOrder: 9, unit: "漢検4級 熟語 ⑨（反対・対立）", level: "漢検4級", kanji: "反発", reading: "はんぱつ", distractors: ["はんばつ", "ばんぱつ", "はんはつ"], meaning: "相手の態度や決定に逆らってはね返すこと。", example: "急なルール変更に生徒たちから**反発**が起きた。" },
  { id: "k_j1_087", category: "中1", unitOrder: 9, unit: "漢検4級 熟語 ⑨（反対・対立）", level: "漢検4級", kanji: "摩擦", reading: "まさつ", distractors: ["ばさつ", "まざつ", "まつさつ"], meaning: "物どうしがこすれ合うこと。人間関係の食い違い。", example: "異文化を知ることで無用な**摩擦**を防げる。" },
  { id: "k_j1_088", category: "中1", unitOrder: 9, unit: "漢検4級 熟語 ⑨（反対・対立）", level: "漢検4級", kanji: "論争", reading: "ろんそう", distractors: ["ろうそう", "ろんぞう", "りんそう"], meaning: "互いの意見を戦わせて激しく議論すること。", example: "スマホの持ち込みをめぐって熱い**論争**が起きた。" },
  { id: "k_j1_089", category: "中1", unitOrder: 9, unit: "漢検4級 熟語 ⑨（反対・対立）", level: "漢検4級", kanji: "対抗", reading: "たいこう", distractors: ["だいこう", "たいごう", "たこう"], meaning: "相手に負けないように張り合って立ち向かうこと。", example: "運動会でクラス**対抗**リレーに出場した。" },
  { id: "k_j1_090", category: "中1", unitOrder: 9, unit: "漢検4級 熟語 ⑨（反対・対立）", level: "漢検4級", kanji: "排他", reading: "はいた", distractors: ["ばいた", "はいだ", "ぱいた"], meaning: "自分たち以外の仲間や考えを締め出すこと。", example: "**排他**的な態度ではなく誰にでも開かれた場を作る。" },

  // ==========================================
  // 中1 10：漢検4級 熟語 ⑩（仕事・産業）（10語）
  // ==========================================
  { id: "k_j1_091", category: "中1", unitOrder: 10, unit: "漢検4級 熟語 ⑩（仕事・産業）", level: "漢検4級", kanji: "運営", reading: "うんえい", distractors: ["うねい", "ぐんえい", "うんけい"], meaning: "組織やイベントがうまく回るように動かすこと。", example: "生徒会が中心となって文化祭の**運営**を行う。" },
  { id: "k_j1_092", category: "中1", unitOrder: 10, unit: "漢検4級 熟語 ⑩（仕事・産業）", level: "漢検4級", kanji: "経営", reading: "けいえい", distractors: ["げいえい", "けいけい", "きえい"], meaning: "会社や店を計画的に切り盛りしていくこと。", example: "商店街で小さなパン屋を**経営**している。" },
  { id: "k_j1_093", category: "中1", unitOrder: 10, unit: "漢検4級 熟語 ⑩（仕事・産業）", level: "漢検4級", kanji: "収入", reading: "しゅうにゅう", distractors: ["しゅにゅう", "じゅうにゅう", "しゅういれ"], meaning: "仕事や事業などで手に入るお金。", example: "模擬店の**収入**をすべて募金に回した。" },
  { id: "k_j1_094", category: "中1", unitOrder: 10, unit: "漢検4級 熟語 ⑩（仕事・産業）", level: "漢検4級", kanji: "支出", reading: "ししゅつ", distractors: ["じしゅつ", "ししつ", "しじゅつ"], meaning: "お金を支払って外へ出すこと。", example: "家計簿をつけて毎月の**支出**を見直した。" },
  { id: "k_j1_095", category: "中1", unitOrder: 10, unit: "漢検4級 熟語 ⑩（仕事・産業）", level: "漢検4級", kanji: "需要", reading: "じゅよう", distractors: ["しゅよう", "じゅうよう", "じゅよ"], meaning: "商品やサービスを買いたい・使いたいという求め。", example: "暑い夏は冷たい飲み物の**需要**が高まる。" },
  { id: "k_j1_096", category: "中1", unitOrder: 10, unit: "漢検4級 熟語 ⑩（仕事・産業）", level: "漢検4級", kanji: "供給", reading: "きょうきゅう", distractors: ["ぎょうきゅう", "きょきゅう", "こうきゅう"], meaning: "必要な物やエネルギーを相手へ届けること。", example: "発電所から各家庭へ安定して電気が**供給**される。" },
  { id: "k_j1_097", category: "中1", unitOrder: 10, unit: "漢検4級 熟語 ⑩（仕事・産業）", level: "漢検4級", kanji: "流通", reading: "りゅうつう", distractors: ["りゅつう", "るつう", "りゅうづう"], meaning: "商品が生産者から消費者へ届くまでの流れ。", example: "冷蔵技術の発達で生鮮食品の**流通**が速くなった。" },
  { id: "k_j1_098", category: "中1", unitOrder: 10, unit: "漢検4級 熟語 ⑩（仕事・産業）", level: "漢検4級", kanji: "雇用", reading: "こよう", distractors: ["ごよう", "こうよう", "こよ"], meaning: "給料を払って人を雇い働いてもらうこと。", example: "新しい工場ができて地域の**雇用**が増えた。" },
  { id: "k_j1_099", category: "中1", unitOrder: 10, unit: "漢検4級 熟語 ⑩（仕事・産業）", level: "漢検4級", kanji: "融資", reading: "ゆうし", distractors: ["ゆし", "ようし", "ゆうじ"], meaning: "事業などのために銀行などがお金を貸すこと。", example: "新しい店を開くために銀行から**融資**を受けた。" },
  { id: "k_j1_100", category: "中1", unitOrder: 10, unit: "漢検4級 熟語 ⑩（仕事・産業）", level: "漢検4級", kanji: "採算", reading: "さいさん", distractors: ["ざいさん", "さいざん", "せいさん"], meaning: "収入と支出を比べて利益が出るか計算すること。", example: "材料費が高くなり、今の価格では**採算**が合わない。" },

  // ==========================================
  // 中1 11：漢検4級 訓読み ①（動作・変化）（10語）
  // ==========================================
  { id: "k_j1_101", category: "中1", unitOrder: 11, unit: "漢検4級 訓読み ①（動作・変化）", level: "漢検4級", kanji: "促す", reading: "うながす", distractors: ["ながす", "そくす", "たがやす"], meaning: "早く実行するようにせき立てて勧めること。", example: "班長がみんなに早めの集合を**促す**。" },
  { id: "k_j1_102", category: "中1", unitOrder: 11, unit: "漢検4級 訓読み ①（動作・変化）", level: "漢検4級", kanji: "怠る", reading: "おこたる", distractors: ["なまける", "おちいる", "あたる"], meaning: "すべきことや注意をなまけてやらないこと。", example: "毎日の復習を**怠る**とテスト前にあわてる。" },
  { id: "k_j1_103", category: "中1", unitOrder: 11, unit: "漢検4級 訓読み ①（動作・変化）", level: "漢検4級", kanji: "偽る", reading: "いつわる", distractors: ["かわる", "まわる", "おわる"], meaning: "本当のことを隠してうそをつくこと。", example: "自分の気持ちや年齢を**偽る**のはよくない。" },
  { id: "k_j1_104", category: "中1", unitOrder: 11, unit: "漢検4級 訓読み ①（動作・変化）", level: "漢検4級", kanji: "覆う", reading: "おおう", distractors: ["うばう", "かよう", "さそう"], meaning: "上からかぶせて全体を隠すこと。", example: "厚い雲が空全体を**覆う**日だった。" },
  { id: "k_j1_105", category: "中1", unitOrder: 11, unit: "漢検4級 訓読み ①（動作・変化）", level: "漢検4級", kanji: "挑む", reading: "いどむ", distractors: ["のぞむ", "はげむ", "たのむ"], meaning: "難しい課題や強い相手に戦いを申し込むこと。", example: "応用問題に果敢に**挑む**姿勢がすばらしい。" },
  { id: "k_j1_106", category: "中1", unitOrder: 11, unit: "漢検4級 訓読み ①（動作・変化）", level: "漢検4級", kanji: "奪う", reading: "うばう", distractors: ["おおう", "あつかう", "やしなう"], meaning: "人の持っているものを無理やり取り上げること。", example: "相手チームから素早くボールを**奪う**。" },
  { id: "k_j1_107", category: "中1", unitOrder: 11, unit: "漢検4級 訓読み ①（動作・変化）", level: "漢検4級", kanji: "繕う", reading: "つくろう", distractors: ["やとう", "ととのう", "まとう"], meaning: "破れた衣服を直すこと。体裁を整えること。", example: "ほころびた袖口を針と糸で**繕う**。" },
  { id: "k_j1_108", category: "中1", unitOrder: 11, unit: "漢検4級 訓読み ①（動作・変化）", level: "漢検4級", kanji: "衰える", reading: "おとろえる", distractors: ["ととのえる", "おさえる", "こたえる"], meaning: "勢いや体力が次第に弱くなっていくこと。", example: "運動不足が続くと体力が**衰える**。" },
  { id: "k_j1_109", category: "中1", unitOrder: 11, unit: "漢検4級 訓読み ①（動作・変化）", level: "漢検4級", kanji: "授ける", reading: "さずける", distractors: ["あずける", "とどける", "もうける"], meaning: "知識や賞、資格などを与えること。", example: "優勝したチームにトロフィーを**授ける**。" },
  { id: "k_j1_110", category: "中1", unitOrder: 11, unit: "漢検4級 訓読み ①（動作・変化）", level: "漢検4級", kanji: "省みる", reading: "かえりみる", distractors: ["はぶくみる", "みとめる", "こころみる"], meaning: "過去の自分の行いを振り返って反省すること。", example: "一日の終わりに自分の行動を**省みる**。" },

  // ==========================================
  // 中1 12：漢検4級 訓読み ②（心・感情）（10語）
  // ==========================================
  { id: "k_j1_111", category: "中1", unitOrder: 12, unit: "漢検4級 訓読み ②（心・感情）", level: "漢検4級", kanji: "抱く", reading: "いだく", distractors: ["ひらく", "えがく", "みがく"], meaning: "心の中に思いや夢を持ち続けること。", example: "将来に向けて大きな夢を**抱く**。" },
  { id: "k_j1_112", category: "中1", unitOrder: 12, unit: "漢検4級 訓読み ②（心・感情）", level: "漢検4級", kanji: "悔いる", reading: "くいる", distractors: ["うらむ", "まよいる", "しいる"], meaning: "してしまったことを残念に思い後悔すること。", example: "準備不足で本番を迎えたことを**悔いる**。" },
  { id: "k_j1_113", category: "中1", unitOrder: 12, unit: "漢検4級 訓読み ②（心・感情）", level: "漢検4級", kanji: "慕う", reading: "したう", distractors: ["うたう", "いわう", "ねがう"], meaning: "相手を敬い、そばにいたいと恋しく思うこと。", example: "優しい先輩を後輩たちが心から**慕う**。" },
  { id: "k_j1_114", category: "中1", unitOrder: 12, unit: "漢検4級 訓読み ②（心・感情）", level: "漢検4級", kanji: "憎む", reading: "にくむ", distractors: ["なやむ", "いたむ", "つつむ"], meaning: "ひどく嫌い、恨めしく思うこと。", example: "罪を**憎む**が人は憎まないという言葉がある。" },
  { id: "k_j1_115", category: "中1", unitOrder: 12, unit: "漢検4級 訓読み ②（心・感情）", level: "漢検4級", kanji: "焦る", reading: "あせる", distractors: ["いそる", "こげる", "まざる"], meaning: "早くしようとして気持ちが落ち着かなくなること。", example: "制限時間が近づいても**焦る**必要はない。" },
  { id: "k_j1_116", category: "中1", unitOrder: 12, unit: "漢検4級 訓読み ②（心・感情）", level: "漢検4級", kanji: "嘆く", reading: "なげく", distractors: ["うなずく", "かたむく", "つぶやく"], meaning: "悲しみや不満でため息をついて悔しがること。", example: "森が失われていく現状を深く**嘆く**。" },
  { id: "k_j1_117", category: "中1", unitOrder: 12, unit: "漢検4級 訓読み ②（心・感情）", level: "漢検4級", kanji: "恥じる", reading: "はじる", distractors: ["こじる", "まじる", "とじる"], meaning: "自分の言動をみっともないと思って気後れすること。", example: "わからないことを質問するのは**恥じる**ことではない。" },
  { id: "k_j1_118", category: "中1", unitOrder: 12, unit: "漢検4級 訓読み ②（心・感情）", level: "漢検4級", kanji: "恐れる", reading: "おそれる", distractors: ["あきれる", "たおれる", "みだれる"], meaning: "危険や失敗などをこわいと感じること。", example: "間違いを**恐れる**より、まず手を動かそう。" },
  { id: "k_j1_119", category: "中1", unitOrder: 12, unit: "漢検4級 訓読み ②（心・感情）", level: "漢検4級", kanji: "憐れむ", reading: "あわれむ", distractors: ["なぐさめる", "うやまう", "たのしむ"], meaning: "かわいそうだと思い、同情する気持ちになること。", example: "雨に濡れた子犬を**憐れむ**気持ちがわいた。" },
  { id: "k_j1_120", category: "中1", unitOrder: 12, unit: "漢検4級 訓読み ②（心・感情）", level: "漢検4級", kanji: "憧れる", reading: "あこがれる", distractors: ["ながれる", "まぎれる", "こがれる"], meaning: "理想の姿や人に心をひかれ、そうなりたいと願うこと。", example: "世界で活躍する選手に**憧れる**。" },

  // ==========================================
  // 中1 13：漢検4級 訓読み ③（自然・様子）（10語）
  // ==========================================
  { id: "k_j1_121", category: "中1", unitOrder: 13, unit: "漢検4級 訓読み ③（自然・様子）", level: "漢検4級", kanji: "潤う", reading: "うるおう", distractors: ["ただよう", "かよう", "さそう"], meaning: "水分を含んでしっとりすること。豊かになること。", example: "恵みの雨で乾いていた畑の土が**潤う**。" },
  { id: "k_j1_122", category: "中1", unitOrder: 13, unit: "漢検4級 訓読み ③（自然・様子）", level: "漢検4級", kanji: "茂る", reading: "しげる", distractors: ["あげる", "にげる", "とげる"], meaning: "草木が勢いよくたくさん生えること。", example: "夏になると公園の木々に緑の葉が生い**茂る**。" },
  { id: "k_j1_123", category: "中1", unitOrder: 13, unit: "漢検4級 訓読み ③（自然・様子）", level: "漢検4級", kanji: "漂う", reading: "ただよう", distractors: ["うるおう", "まよう", "よそう"], meaning: "水や空気の中にふわりと浮かんで動くこと。", example: "台所からおいしそうなカレーの香りが**漂う**。" },
  { id: "k_j1_124", category: "中1", unitOrder: 13, unit: "漢検4級 訓読み ③（自然・様子）", level: "漢検4級", kanji: "沈む", reading: "しずむ", distractors: ["すすむ", "のぞむ", "ひそむ"], meaning: "水底へ下がっていくこと。太陽が西へ隠れること。", example: "水平線の向こうへ真っ赤な夕日が**沈む**。" },
  { id: "k_j1_125", category: "中1", unitOrder: 13, unit: "漢検4級 訓読み ③（自然・様子）", level: "漢検4級", kanji: "透ける", reading: "すける", distractors: ["とける", "さける", "ぬける"], meaning: "光が通って向こう側が見える状態になること。", example: "薄いカーテン越しに朝日が**透ける**。" },
  { id: "k_j1_126", category: "中1", unitOrder: 13, unit: "漢検4級 訓読み ③（自然・様子）", level: "漢検4級", kanji: "濁る", reading: "にごる", distractors: ["くもる", "しげる", "まざる"], meaning: "水や空気が澄んでおらず、よどんで暗くなること。", example: "大雨が降ったあとの川は泥で**濁る**。" },
  { id: "k_j1_127", category: "中1", unitOrder: 13, unit: "漢検4級 訓読み ③（自然・様子）", level: "漢検4級", kanji: "澄む", reading: "すむ", distractors: ["しずむ", "くむ", "やむ"], meaning: "水や空気に濁りがなく透き通っていること。", example: "秋の夜空は空気が**澄む**ので星がよく見える。" },
  { id: "k_j1_128", category: "中1", unitOrder: 13, unit: "漢検4級 訓読み ③（自然・様子）", level: "漢検4級", kanji: "凍える", reading: "こごえる", distractors: ["おびえる", "きえる", "もえる"], meaning: "寒さのために体がかじかんで動かなくなること。", example: "雪の降る朝は指先が**凍える**ほど冷たい。" },
  { id: "k_j1_129", category: "中1", unitOrder: 13, unit: "漢検4級 訓読み ③（自然・様子）", level: "漢検4級", kanji: "枯れる", reading: "かれる", distractors: ["われる", "ぬれる", "はれる"], meaning: "草木が水分を失って生気がなくなること。", example: "冬になると庭の草花は一時的に**枯れる**。" },
  { id: "k_j1_130", category: "中1", unitOrder: 13, unit: "漢検4級 訓読み ③（自然・様子）", level: "漢検4級", kanji: "綻ぶ", reading: "ほころぶ", distractors: ["よろこぶ", "はこぶ", "まなぶ"], meaning: "花のつぼみが少し開くこと。笑顔になること。", example: "暖かな日差しを浴びて桜のつぼみが**綻ぶ**。" },

  // ==========================================
  // 中1 14：漢検4級 誤読注意 ①（10語）
  // ==========================================
  { id: "k_j1_131", category: "中1", unitOrder: 14, unit: "漢検4級 誤読注意 ①", level: "漢検4級", kanji: "網羅", reading: "もうら", distractors: ["あみら", "おうら", "ぼうら"], meaning: "もれなくすべてを取り入れること。", example: "このアプリは中学必修の英単語を**網羅**している。" },
  { id: "k_j1_132", category: "中1", unitOrder: 14, unit: "漢検4級 誤読注意 ①", level: "漢検4級", kanji: "相殺", reading: "そうさい", distractors: ["そうさつ", "あいさつ", "しょうさい"], meaning: "プラスとマイナスが打ち消し合ってゼロになること。", example: "利益と損失がちょうど**相殺**された。" },
  { id: "k_j1_133", category: "中1", unitOrder: 14, unit: "漢検4級 誤読注意 ①", level: "漢検4級", kanji: "重複", reading: "ちょうふく", distractors: ["じゅうふく", "しゅうふく", "ちゅうふく"], meaning: "同じ物事がいくつも重なり合うこと。", example: "名簿に同じ名前が**重複**していないか確認する。" },
  { id: "k_j1_134", category: "中1", unitOrder: 14, unit: "漢検4級 誤読注意 ①", level: "漢検4級", kanji: "貼付", reading: "ちょうふ", distractors: ["てんぷ", "はりふ", "じょうふ"], meaning: "切手やシールなどを貼りつけること。", example: "願書の決められた欄に写真を**貼付**する。" },
  { id: "k_j1_135", category: "中1", unitOrder: 14, unit: "漢検4級 誤読注意 ①", level: "漢検4級", kanji: "出納", reading: "すいとう", distractors: ["しゅつのう", "でいれ", "しゅっとう"], meaning: "お金や品物を出し入れすること。", example: "会計係が部費の**出納**を帳簿に記録する。" },
  { id: "k_j1_136", category: "中1", unitOrder: 14, unit: "漢検4級 誤読注意 ①", level: "漢検4級", kanji: "早急", reading: "さっきゅう", distractors: ["そうきゅう", "はやきゅう", "さきゅう"], meaning: "非常に急ぐこと。（慣用読み「そうきゅう」も広まるが本来は「さっきゅう」）", example: "故障が見つかったので**早急**に修理をお願いした。" },
  { id: "k_j1_137", category: "中1", unitOrder: 14, unit: "漢検4級 誤読注意 ①", level: "漢検4級", kanji: "汎用", reading: "はんよう", distractors: ["ぼんよう", "ふよう", "ぱんよう"], meaning: "一つの目的だけでなく広くいろいろな用途に使えること。", example: "この道具は**汎用**性が高く様々な場面で役立つ。" },
  { id: "k_j1_138", category: "中1", unitOrder: 14, unit: "漢検4級 誤読注意 ①", level: "漢検4級", kanji: "気質", reading: "かたぎ", distractors: ["きしつ", "きじつ", "けしつ"], meaning: "特定の職業や立場の人々に共通する気風・性質。", example: "職人**気質**の祖父は道具の手入れを欠かさない。" },
  { id: "k_j1_139", category: "中1", unitOrder: 14, unit: "漢検4級 誤読注意 ①", level: "漢検4級", kanji: "生粋", reading: "きっすい", distractors: ["せいすい", "なますい", "しょうすい"], meaning: "混じりけがなく純粋であること。", example: "彼は生まれも育ちも兵庫の**生粋**の地元っ子だ。" },
  { id: "k_j1_140", category: "中1", unitOrder: 14, unit: "漢検4級 誤読注意 ①", level: "漢検4級", kanji: "画一", reading: "かくいつ", distractors: ["がいち", "えいち", "かいつ"], meaning: "どれも同じ型にはまっていて個性がないこと。", example: "**画一**的なやり方ではなく一人ひとりに合わせる。" },

  // ==========================================
  // 中1 15：漢検4級 前半まとめ（10語）
  // ==========================================
  { id: "k_j1_141", category: "中1", unitOrder: 15, unit: "漢検4級 前半まとめ", level: "漢検4級", kanji: "核心", reading: "かくしん", distractors: ["がくしん", "かっしん", "かじん"], meaning: "物事の一番中心となる大切な部分。", example: "彼女の質問は問題の**核心**を突いていた。" },
  { id: "k_j1_142", category: "中1", unitOrder: 15, unit: "漢検4級 前半まとめ", level: "漢検4級", kanji: "打開", reading: "だかい", distractors: ["たかい", "うちあけ", "だがい"], meaning: "行き詰まった状況を切り開いて前へ進めること。", example: "新しい作戦で苦しい試合展開を**打開**した。" },
  { id: "k_j1_143", category: "中1", unitOrder: 15, unit: "漢検4級 前半まとめ", level: "漢検4級", kanji: "充実", reading: "じゅうじつ", distractors: ["しゅうじつ", "じゅじつ", "じゅうしつ"], meaning: "中身が十分に満たされていて満足感があること。", example: "部活も勉強もがんばり**充実**した毎日を送る。" },
  { id: "k_j1_144", category: "中1", unitOrder: 15, unit: "漢検4級 前半まとめ", level: "漢検4級", kanji: "効率", reading: "こうりつ", distractors: ["ごうりつ", "こりつ", "こうりっ"], meaning: "かけた時間や労力に対する成果の割合。", example: "集中できる環境を整えて勉強の**効率**を上げる。" },
  { id: "k_j1_145", category: "中1", unitOrder: 15, unit: "漢検4級 前半まとめ", level: "漢検4級", kanji: "柔軟", reading: "じゅうなん", distractors: ["しゅうなん", "じゅなん", "にゅうなん"], meaning: "柔らかくてしなやかなこと。考え方が固くないこと。", example: "予定が変わっても**柔軟**に対応できるようにする。" },
  { id: "k_j1_146", category: "中1", unitOrder: 15, unit: "漢検4級 前半まとめ", level: "漢検4級", kanji: "的確", reading: "てきかく", distractors: ["できかく", "てっかく", "てきがく"], meaning: "ねらいや状況にぴたりと合って間違いがないこと。", example: "先生から**的確**なアドバイスをもらって納得した。" },
  { id: "k_j1_147", category: "中1", unitOrder: 15, unit: "漢検4級 前半まとめ", level: "漢検4級", kanji: "必須", reading: "ひっす", distractors: ["ひつす", "びっす", "ひっしゅ"], meaning: "どうしてもなくてはならないこと。", example: "長文読解には基本的な単語力が**必須**だ。" },
  { id: "k_j1_148", category: "中1", unitOrder: 15, unit: "漢検4級 前半まとめ", level: "漢検4級", kanji: "円滑", reading: "えんかつ", distractors: ["えんがい", "えんかっ", "えんぞく"], meaning: "つっかえることなくスムーズに進む様子。", example: "事前の打ち合わせのおかげで進行が**円滑**だった。" },
  { id: "k_j1_149", category: "中1", unitOrder: 15, unit: "漢検4級 前半まとめ", level: "漢検4級", kanji: "躍進", reading: "やくしん", distractors: ["やきしん", "ぎゃくしん", "やくじん"], meaning: "目覚ましい勢いで大きく進歩・発展すること。", example: "若手の活躍によりチームは大きく**躍進**した。" },
  { id: "k_j1_150", category: "中1", unitOrder: 15, unit: "漢検4級 前半まとめ", level: "漢検4級", kanji: "模索", reading: "もさく", distractors: ["ぼさく", "もざく", "もっさく"], meaning: "手探りで解決の方法を探し求めること。", example: "よりよい解決策をみんなで**模索**し続けている。" }
,
  // ==========================================
  // 中2 01：評論文の語彙 ①（論理・構造）（10語）
  // ==========================================
  { id: "k_j2_001", category: "中2", unitOrder: 1, unit: "評論文の語彙 ①（論理・構造）", level: "漢検4級", kanji: "概念", reading: "がいねん", distractors: ["かいねん", "がいれん", "がんねん"], meaning: "物事についての共通した大まかなとらえ方・意味内容。", example: "数学では新しい**概念**を少しずつ積み上げて学ぶ。" },
  { id: "k_j2_002", category: "中2", unitOrder: 1, unit: "評論文の語彙 ①（論理・構造）", level: "漢検4級", kanji: "前提", reading: "ぜんてい", distractors: ["せんてい", "ぜんでい", "まえだい"], meaning: "ある議論や行動が成り立つための土台となる条件。", example: "全員がルールを守ることを**前提**に試合を行う。" },
  { id: "k_j2_003", category: "中2", unitOrder: 1, unit: "評論文の語彙 ①（論理・構造）", level: "漢検4級", kanji: "視点", reading: "してん", distractors: ["じてん", "しでん", "みてん"], meaning: "物事を見たり考えたりする立場や角度。", example: "相手の**視点**に立って考えると解決策が見えてくる。" },
  { id: "k_j2_004", category: "中2", unitOrder: 1, unit: "評論文の語彙 ①（論理・構造）", level: "漢検4級", kanji: "客観", reading: "きゃっかん", distractors: ["かくかん", "きゃくがん", "ぎゃっかん"], meaning: "個人の感情を交えず、誰が見ても同じように判断できる立場。", example: "データをもとに**客観**的な意見をまとめた。" },
  { id: "k_j2_005", category: "中2", unitOrder: 1, unit: "評論文の語彙 ①（論理・構造）", level: "漢検4級", kanji: "主観", reading: "しゅかん", distractors: ["じゅかん", "しゅうかん", "しゅがん"], meaning: "自分個人の感じ方や考え方に偏った見方。", example: "**主観**だけで決めつけず、事実も確かめよう。" },
  { id: "k_j2_006", category: "中2", unitOrder: 1, unit: "評論文の語彙 ①（論理・構造）", level: "漢検4級", kanji: "側面", reading: "そくめん", distractors: ["ぞくめん", "そっめん", "がわめん"], meaning: "物事をある一方の角度から見たときの一面。", example: "どんな出来事にもよい**側面**と悪い面がある。" },
  { id: "k_j2_007", category: "中2", unitOrder: 1, unit: "評論文の語彙 ①（論理・構造）", level: "漢検4級", kanji: "要素", reading: "ようそ", distractors: ["よそ", "ようぞ", "ゆそ"], meaning: "物事を成り立たせている大切な部品や条件。", example: "規則正しい生活は成績を伸ばす重要な**要素**だ。" },
  { id: "k_j2_008", category: "中2", unitOrder: 1, unit: "評論文の語彙 ①（論理・構造）", level: "漢検4級", kanji: "体系", reading: "たいけい", distractors: ["だいけい", "たいげい", "たけい"], meaning: "個々の知識や仕組みが秩序だってまとまった全体。", example: "歴史の出来事を**体系**的に整理して覚える。" },
  { id: "k_j2_009", category: "中2", unitOrder: 1, unit: "評論文の語彙 ①（論理・構造）", level: "漢検4級", kanji: "枠組", reading: "わくぐみ", distractors: ["わくくみ", "わぐみ", "きぐみ"], meaning: "物事の基本的な骨組みや大枠のルール。", example: "新しいプロジェクトの基本的な**枠組**を決めた。" },
  { id: "k_j2_010", category: "中2", unitOrder: 1, unit: "評論文の語彙 ①（論理・構造）", level: "漢検4級", kanji: "定義", reading: "ていぎ", distractors: ["でいぎ", "ていき", "じょうぎ"], meaning: "言葉や概念の意味をはっきり決めて説明すること。", example: "二等辺三角形の**定義**を正しく言えるようにしよう。" },

  // ==========================================
  // 中2 02：評論文の語彙 ②（原因・影響）（10語）
  // ==========================================
  { id: "k_j2_011", category: "中2", unitOrder: 2, unit: "評論文の語彙 ②（原因・影響）", level: "漢検4級", kanji: "契機", reading: "けいき", distractors: ["げいき", "けいぎ", "せいき"], meaning: "物事が動き出したり変化したりするきっかけ。", example: "この本との出会いが数学を好きになる**契機**だった。" },
  { id: "k_j2_012", category: "中2", unitOrder: 2, unit: "評論文の語彙 ②（原因・影響）", level: "漢検4級", kanji: "影響", reading: "えいきょう", distractors: ["えいぎょう", "えきょ", "けいきょう"], meaning: "あるものの働きが他のものに及んで変化を起こすこと。", example: "睡眠時間は翌日の集中力に大きな**影響**を与える。" },
  { id: "k_j2_013", category: "中2", unitOrder: 2, unit: "評論文の語彙 ②（原因・影響）", level: "漢検4級", kanji: "要因", reading: "よういん", distractors: ["よいん", "ようにん", "ゆいん"], meaning: "ある結果を引き起こす最も大切な原因。", example: "チームが勝てた最大の**要因**は日々の基礎練習だ。" },
  { id: "k_j2_014", category: "中2", unitOrder: 2, unit: "評論文の語彙 ②（原因・影響）", level: "漢検4級", kanji: "弊害", reading: "へいがい", distractors: ["べいがい", "へいかい", "ひがい"], meaning: "ある仕組みや行動によって生じる悪い影響。", example: "スマホの見すぎによる視力低下などの**弊害**を防ぐ。" },
  { id: "k_j2_015", category: "中2", unitOrder: 2, unit: "評論文の語彙 ②（原因・影響）", level: "漢検4級", kanji: "恩恵", reading: "おんけい", distractors: ["おんげい", "うんけい", "おけい"], meaning: "自然や人、技術などから受けるありがたい恵み。", example: "私たちは科学技術の発達による多くの**恩恵**を受けている。" },
  { id: "k_j2_016", category: "中2", unitOrder: 2, unit: "評論文の語彙 ②（原因・影響）", level: "漢検4級", kanji: "背景", reading: "はいけい", distractors: ["ばいけい", "はいげい", "せけい"], meaning: "ある出来事の奥にある歴史的・社会的な事情。", example: "作品の書かれた時代**背景**を知ると理解が深まる。" },
  { id: "k_j2_017", category: "中2", unitOrder: 2, unit: "評論文の語彙 ②（原因・影響）", level: "漢検4級", kanji: "派生", reading: "はせい", distractors: ["ばせい", "はぜい", "ぱせい"], meaning: "一つの大もとから枝分かれして新しいものが生まれること。", example: "元の言葉からさまざまな**派生**語が生まれた。" },
  { id: "k_j2_018", category: "中2", unitOrder: 2, unit: "評論文の語彙 ②（原因・影響）", level: "漢検4級", kanji: "波及", reading: "はきゅう", distractors: ["ばきゅう", "なみきゅう", "はぎゅう"], meaning: "波紋のように影響が次々と周囲へ広がること。", example: "一つの工夫がクラス全体へよい影響を**波及**させた。" },
  { id: "k_j2_019", category: "中2", unitOrder: 2, unit: "評論文の語彙 ②（原因・影響）", level: "漢検4級", kanji: "連鎖", reading: "れんさ", distractors: ["れんざ", "れさ", "ねんさ"], meaning: "鎖のようにつながって次々と出来事が起こること。", example: "親切の**連鎖**が広がれば町はもっと明るくなる。" },
  { id: "k_j2_020", category: "中2", unitOrder: 2, unit: "評論文の語彙 ②（原因・影響）", level: "漢検4級", kanji: "由来", reading: "ゆらい", distractors: ["ゆうらい", "よりらい", "じゅらい"], meaning: "物事が起こったもとのわけや成り立ち。", example: "この町の珍しい地名の**由来**を図書館で調べた。" },

  // ==========================================
  // 中2 03：評論文の語彙 ③（価値・評価）（10語）
  // ==========================================
  { id: "k_j2_021", category: "中2", unitOrder: 3, unit: "評論文の語彙 ③（価値・評価）", level: "漢検4級", kanji: "貴重", reading: "きちょう", distractors: ["ぎちょう", "きじょう", "きちょ"], meaning: "めったになく、とても大切で価値が高いこと。", example: "海外の生徒と交流できたのは**貴重**な経験だった。" },
  { id: "k_j2_022", category: "中2", unitOrder: 3, unit: "評論文の語彙 ③（価値・評価）", level: "漢検4級", kanji: "不可欠", reading: "ふかけつ", distractors: ["ぶかけつ", "ふがけつ", "ふかげつ"], meaning: "それなしでは成り立たないほど絶対に必要であること。", example: "健康な毎日を送るには十分な睡眠が**不可欠**だ。" },
  { id: "k_j2_023", category: "中2", unitOrder: 3, unit: "評論文の語彙 ③（価値・評価）", level: "漢検4級", kanji: "優位", reading: "ゆうい", distractors: ["ゆい", "うい", "ようい"], meaning: "相手や他と比べてすぐれた有利な立場にあること。", example: "序盤にリードを奪って試合を**優位**に進めた。" },
  { id: "k_j2_024", category: "中2", unitOrder: 3, unit: "評論文の語彙 ③（価値・評価）", level: "漢検4級", kanji: "劣等", reading: "れっとう", distractors: ["れつとう", "れっどう", "ねっとう"], meaning: "他のものに比べて質や能力が劣っていること。", example: "他人と比べて**劣等**感を抱く必要はない。" },
  { id: "k_j2_025", category: "中2", unitOrder: 3, unit: "評論文の語彙 ③（価値・評価）", level: "漢検4級", kanji: "妥当", reading: "だとう", distractors: ["たとう", "だどう", "だと"], meaning: "状況によく合っていてもっともだと納得できること。", example: "みんなの意見を反映した**妥当**な結論になった。" },
  { id: "k_j2_026", category: "中2", unitOrder: 3, unit: "評論文の語彙 ③（価値・評価）", level: "漢検4級", kanji: "有益", reading: "ゆうえき", distractors: ["ゆえき", "ようえき", "ゆうやき"], meaning: "ためになり、大きな利益や効果があること。", example: "先輩から高校受験に向けた**有益**な話を聞いた。" },
  { id: "k_j2_027", category: "中2", unitOrder: 3, unit: "評論文の語彙 ③（価値・評価）", level: "漢検4級", kanji: "意義", reading: "いぎ", distractors: ["いき", "ぎぎ", "いいぎ"], meaning: "その言葉や行動が持つ大切な価値やねうち。", example: "地域清掃に参加する**意義**について話し合った。" },
  { id: "k_j2_028", category: "中2", unitOrder: 3, unit: "評論文の語彙 ③（価値・評価）", level: "漢検4級", kanji: "欠陥", reading: "けっかん", distractors: ["げっかん", "けつかん", "けっがん"], meaning: "足りていない部分や不完全なきず。", example: "発売前に製品の**欠陥**が見つかり修正された。" },
  { id: "k_j2_029", category: "中2", unitOrder: 3, unit: "評論文の語彙 ③（価値・評価）", level: "漢検4級", kanji: "卓越", reading: "たくえつ", distractors: ["だくえつ", "たっくえつ", "たくせつ"], meaning: "他の人よりずば抜けてすぐれていること。", example: "彼女は**卓越**したピアノの技術を持っている。" },
  { id: "k_j2_030", category: "中2", unitOrder: 3, unit: "評論文の語彙 ③（価値・評価）", level: "漢検4級", kanji: "凡庸", reading: "ぼんよう", distractors: ["はんよう", "ほんよう", "ぼんよ"], meaning: "これといった特徴がなく、ごくありふれていること。", example: "一見**凡庸**に見える工夫が大きな差を生む。" },

  // ==========================================
  // 中2 04：小説・心情の語彙 ①（喜び・安心）（10語）
  // ==========================================
  { id: "k_j2_031", category: "中2", unitOrder: 4, unit: "小説・心情の語彙 ①（喜び・安心）", level: "漢検4級", kanji: "安堵", reading: "あんど", distractors: ["あんと", "やすど", "あんづ"], meaning: "心配事がなくなってほっと安心すること。", example: "合格通知を見て胸をなでおろし、深く**安堵**した。" },
  { id: "k_j2_032", category: "中2", unitOrder: 4, unit: "小説・心情の語彙 ①（喜び・安心）", level: "漢検4級", kanji: "歓喜", reading: "かんき", distractors: ["がんき", "かんぎ", "けんき"], meaning: "飛び上がるほど大いに喜ぶこと。", example: "優勝が決まった瞬間、会場は**歓喜**に包まれた。" },
  { id: "k_j2_033", category: "中2", unitOrder: 4, unit: "小説・心情の語彙 ①（喜び・安心）", level: "漢検4級", kanji: "満足", reading: "まんぞく", distractors: ["ばんぞく", "まんそく", "まぞく"], meaning: "心がいっぱいに満たされて不服がないこと。", example: "全力を出し切ったので結果に**満足**している。" },
  { id: "k_j2_034", category: "中2", unitOrder: 4, unit: "小説・心情の語彙 ①（喜び・安心）", level: "漢検4級", kanji: "感激", reading: "かんげき", distractors: ["がんげき", "かんけき", "けんげき"], meaning: "心に強く響いて深く感動すること。", example: "友だちからのサプライズの手紙に**感激**した。" },
  { id: "k_j2_035", category: "中2", unitOrder: 4, unit: "小説・心情の語彙 ①（喜び・安心）", level: "漢検4級", kanji: "興奮", reading: "こうふん", distractors: ["ごうふん", "こふん", "こうぶん"], meaning: "気持ちがたかぶって胸がどきどきすること。", example: "初めての海外旅行を前に**興奮**して眠れなかった。" },
  { id: "k_j2_036", category: "中2", unitOrder: 4, unit: "小説・心情の語彙 ①（喜び・安心）", level: "漢検4級", kanji: "爽快", reading: "そうかい", distractors: ["ぞうかい", "そかい", "そうがい"], meaning: "気持ちがすっきりしてさわやかなこと。", example: "朝の澄んだ空気の中で走るのは**爽快**だ。" },
  { id: "k_j2_037", category: "中2", unitOrder: 4, unit: "小説・心情の語彙 ①（喜び・安心）", level: "漢検4級", kanji: "誇り", reading: "ほこり", distractors: ["かがり", "さとり", "たより"], meaning: "自分や仲間を立派だと思い胸を張れる気持ち。", example: "地域の伝統を守り続けることに**誇り**を持っている。" },
  { id: "k_j2_038", category: "中2", unitOrder: 4, unit: "小説・心情の語彙 ①（喜び・安心）", level: "漢検4級", kanji: "高揚", reading: "こうよう", distractors: ["ごうよう", "こよう", "たかよう"], meaning: "気持ちや意気が高く盛り上がること。", example: "本番前の円陣でチームの士気が**高揚**した。" },
  { id: "k_j2_039", category: "中2", unitOrder: 4, unit: "小説・心情の語彙 ①（喜び・安心）", level: "漢検4級", kanji: "平穏", reading: "へいおん", distractors: ["べいおん", "ひょうおん", "へおん"], meaning: "変わったことがなく穏やかで落ち着いていること。", example: "試験が終わり、ようやく**平穏**な週末が戻った。" },
  { id: "k_j2_040", category: "中2", unitOrder: 4, unit: "小説・心情の語彙 ①（喜び・安心）", level: "漢検4級", kanji: "幸福", reading: "こうふく", distractors: ["ごうふく", "こふく", "こうぶく"], meaning: "心が満ち足りて幸せであること。", example: "家族と笑顔で食卓を囲む時間に**幸福**を感じる。" },

  // ==========================================
  // 中2 05：小説・心情の語彙 ②（迷い・不安）（10語）
  // ==========================================
  { id: "k_j2_041", category: "中2", unitOrder: 5, unit: "小説・心情の語彙 ②（迷い・不安）", level: "漢検4級", kanji: "葛藤", reading: "かっとう", distractors: ["かつとう", "がっとう", "かどう"], meaning: "心の中で二つの相反する思いがぶつかり苦しむこと。", example: "部活と勉強の両立に悩み、心の中で**葛藤**した。" },
  { id: "k_j2_042", category: "中2", unitOrder: 5, unit: "小説・心情の語彙 ②（迷い・不安）", level: "漢検4級", kanji: "焦燥", reading: "しょうそう", distractors: ["じょうそう", "しょそう", "しょうぞう"], meaning: "思い通りにいかず、いらいらして焦る気持ち。", example: "締め切りが近づくにつれ**焦燥**感が募った。" },
  { id: "k_j2_043", category: "中2", unitOrder: 5, unit: "小説・心情の語彙 ②（迷い・不安）", level: "漢検4級", kanji: "懸念", reading: "けねん", distractors: ["げねん", "けんねん", "けいねん"], meaning: "うまくいかないのではないかと気がかりに思うこと。", example: "台風による交通の乱れが**懸念**されている。" },
  { id: "k_j2_044", category: "中2", unitOrder: 5, unit: "小説・心情の語彙 ②（迷い・不安）", level: "漢検4級", kanji: "困惑", reading: "こんわく", distractors: ["ごんわく", "こんばく", "こわく"], meaning: "どう対応してよいか分からず困り果てること。", example: "予想外の質問を受けて一瞬**困惑**した。" },
  { id: "k_j2_045", category: "中2", unitOrder: 5, unit: "小説・心情の語彙 ②（迷い・不安）", level: "漢検4級", kanji: "後悔", reading: "こうかい", distractors: ["ごうかい", "こかい", "こうがい"], meaning: "あとになって自分の言動を悔やむこと。", example: "あのとき挑戦しなかったことを今も**後悔**している。" },
  { id: "k_j2_046", category: "中2", unitOrder: 5, unit: "小説・心情の語彙 ②（迷い・不安）", level: "漢検4級", kanji: "動揺", reading: "どうよう", distractors: ["とうよう", "どよう", "どうよ"], meaning: "驚いたり不安になったりして心が落ち着かなくなること。", example: "思わぬミスをして少し**動揺**してしまった。" },
  { id: "k_j2_047", category: "中2", unitOrder: 5, unit: "小説・心情の語彙 ②（迷い・不安）", level: "漢検4級", kanji: "落胆", reading: "らくたん", distractors: ["らくだん", "らったん", "ろくたん"], meaning: "期待が外れてがっかりと気落ちすること。", example: "雨で遠足が延期になり、みんな深く**落胆**した。" },
  { id: "k_j2_048", category: "中2", unitOrder: 5, unit: "小説・心情の語彙 ②（迷い・不安）", level: "漢検4級", kanji: "孤独", reading: "こどく", distractors: ["ごとく", "ことく", "こうどく"], meaning: "仲間や頼る人がおらず一人ぼっちで寂しいこと。", example: "転校したばかりのころは少し**孤独**を感じた。" },
  { id: "k_j2_049", category: "中2", unitOrder: 5, unit: "小説・心情の語彙 ②（迷い・不安）", level: "漢検4級", kanji: "嫉妬", reading: "しっと", distractors: ["じっと", "しつと", "しっど"], meaning: "他人の才能や恵まれた境遇をうらやみ妬むこと。", example: "友だちの成功に**嫉妬**せず、素直に祝いたい。" },
  { id: "k_j2_050", category: "中2", unitOrder: 5, unit: "小説・心情の語彙 ②（迷い・不安）", level: "漢検4級", kanji: "憤慨", reading: "ふんがい", distractors: ["ぶんがい", "ふんかい", "ほんがい"], meaning: "理不尽なことに対してひどく腹を立てること。", example: "ゴミをポイ捨てするマナー違反に**憤慨**した。" },

  // ==========================================
  // 中2 06：漢検4級 熟語 ⑪（歴史・伝統）（10語）
  // ==========================================
  { id: "k_j2_051", category: "中2", unitOrder: 6, unit: "漢検4級 熟語 ⑪（歴史・伝統）", level: "漢検4級", kanji: "継承", reading: "けいしょう", distractors: ["げいしょう", "けいじょう", "けしょ"], meaning: "先人の文化や仕事を受け継ぐこと。", example: "地域の伝統芸能を若い世代へ**継承**する。" },
  { id: "k_j2_052", category: "中2", unitOrder: 6, unit: "漢検4級 熟語 ⑪（歴史・伝統）", level: "漢検4級", kanji: "衰退", reading: "すいたい", distractors: ["ずいたい", "すいだい", "しゅいたい"], meaning: "栄えていた勢いが次第に衰えていくこと。", example: "人口減少によって古い商店街が**衰退**している。" },
  { id: "k_j2_053", category: "中2", unitOrder: 6, unit: "漢検4級 熟語 ⑪（歴史・伝統）", level: "漢検4級", kanji: "繁栄", reading: "はんえい", distractors: ["ばんえい", "はんけい", "ぱんえい"], meaning: "豊かに栄えて勢いが盛んになること。", example: "港町は貿易の中心地として長く**繁栄**した。" },
  { id: "k_j2_054", category: "中2", unitOrder: 6, unit: "漢検4級 熟語 ⑪（歴史・伝統）", level: "漢検4級", kanji: "遺跡", reading: "いせき", distractors: ["きせき", "いぜき", "ゆいせき"], meaning: "大昔の建物や人々の暮らしの跡が残っている場所。", example: "校外学習で弥生時代の**遺跡**を見学した。" },
  { id: "k_j2_055", category: "中2", unitOrder: 6, unit: "漢検4級 熟語 ⑪（歴史・伝統）", level: "漢検4級", kanji: "起源", reading: "きげん", distractors: ["ぎげん", "きけん", "きぜん"], meaning: "物事の一番最初の始まり・起こり。", example: "スポーツの**起源**をたどると面白い発見がある。" },
  { id: "k_j2_056", category: "中2", unitOrder: 6, unit: "漢検4級 熟語 ⑪（歴史・伝統）", level: "漢検4級", kanji: "発掘", reading: "はっくつ", distractors: ["ばっくつ", "はつくつ", "はっぐつ"], meaning: "地中に埋もれた土器や化石などを掘り出すこと。", example: "工事現場の近くから古い土器が**発掘**された。" },
  { id: "k_j2_057", category: "中2", unitOrder: 6, unit: "漢検4級 熟語 ⑪（歴史・伝統）", level: "漢検4級", kanji: "保存", reading: "ほぞん", distractors: ["ぼぞん", "ほそん", "ほうぞん"], meaning: "価値あるものを損なわないよう大切に保つこと。", example: "昔ながらの町並みを地域全体で**保存**している。" },
  { id: "k_j2_058", category: "中2", unitOrder: 6, unit: "漢検4級 熟語 ⑪（歴史・伝統）", level: "漢検4級", kanji: "復元", reading: "ふくげん", distractors: ["ぶくげん", "ふくけん", "ふっげん"], meaning: "壊れたり失われたりしたものを元の姿に戻すこと。", example: "資料をもとに当時の城門を忠実に**復元**した。" },
  { id: "k_j2_059", category: "中2", unitOrder: 6, unit: "漢検4級 熟語 ⑪（歴史・伝統）", level: "漢検4級", kanji: "史料", reading: "しりょう", distractors: ["じりょう", "しりょ", "ちりょう"], meaning: "歴史を研究するための古い文書や遺物などの材料。", example: "博物館で江戸時代の貴重な**史料**を観察した。" },
  { id: "k_j2_060", category: "中2", unitOrder: 6, unit: "漢検4級 熟語 ⑪（歴史・伝統）", level: "漢検4級", kanji: "風習", reading: "ふうしゅう", distractors: ["ぶうしゅう", "ふしゅう", "ふうじゅう"], meaning: "その土地や時代に昔から受け継がれてきたしきたり。", example: "お正月には地域ごとにさまざまな**風習**がある。" },

  // ==========================================
  // 中2 07：漢検4級 熟語 ⑫（科学・技術）（10語）
  // ==========================================
  { id: "k_j2_061", category: "中2", unitOrder: 7, unit: "漢検4級 熟語 ⑫（科学・技術）", level: "漢検4級", kanji: "開発", reading: "かいはつ", distractors: ["がいはつ", "かいばつ", "かいぱつ"], meaning: "新しい技術や製品、アプリなどを考え出し実用化すること。", example: "学習に役立つWebアプリを自分で**開発**する。" },
  { id: "k_j2_062", category: "中2", unitOrder: 7, unit: "漢検4級 熟語 ⑫（科学・技術）", level: "漢検4級", kanji: "検証", reading: "けんしょう", distractors: ["げんしょう", "けんじょう", "けんしょ"], meaning: "仮説や仕組みが本当に正しいか実際に調べて確かめること。", example: "実験を繰り返してデータの正しさを**検証**した。" },
  { id: "k_j2_063", category: "中2", unitOrder: 7, unit: "漢検4級 熟語 ⑫（科学・技術）", level: "漢検4級", kanji: "精密", reading: "せいみつ", distractors: ["ぜいみつ", "せいびつ", "しょうみつ"], meaning: "非常に細かく正確に作られていること。", example: "腕時計の内部はとても**精密**な部品でできている。" },
  { id: "k_j2_064", category: "中2", unitOrder: 7, unit: "漢検4級 熟語 ⑫（科学・技術）", level: "漢検4級", kanji: "装置", reading: "そうち", distractors: ["ぞうち", "そち", "そうじ"], meaning: "ある目的の働きをするように組み立てた機械や仕組み。", example: "理科室に気体を集める実験**装置**を準備した。" },
  { id: "k_j2_065", category: "中2", unitOrder: 7, unit: "漢検4級 熟語 ⑫（科学・技術）", level: "漢検4級", kanji: "機能", reading: "きのう", distractors: ["ぎのう", "きの", "きんのう"], meaning: "機械や器官などが備えている本来の働き。", example: "苦手ボックスは復習にとても便利な**機能**だ。" },
  { id: "k_j2_066", category: "中2", unitOrder: 7, unit: "漢検4級 熟語 ⑫（科学・技術）", level: "漢検4級", kanji: "革新", reading: "かくしん", distractors: ["がくしん", "かっしん", "かくじん"], meaning: "古いやり方を大きく改め、まったく新しくすること。", example: "技術**革新**によって私たちの暮らしは便利になった。" },
  { id: "k_j2_067", category: "中2", unitOrder: 7, unit: "漢検4級 熟語 ⑫（科学・技術）", level: "漢検4級", kanji: "制御", reading: "せいぎょ", distractors: ["ぜいぎょ", "せいきょ", "せいご"], meaning: "機械やシステムを思い通りに操りコントロールすること。", example: "プログラムを書いてロボットの動きを**制御**する。" },
  { id: "k_j2_068", category: "中2", unitOrder: 7, unit: "漢検4級 熟語 ⑫（科学・技術）", level: "漢検4級", kanji: "搭載", reading: "とうさい", distractors: ["どうさい", "とさい", "とうざい"], meaning: "船・車・機器などに装置や機能を積み込むこと。", example: "最新のスマホには高性能なカメラが**搭載**されている。" },
  { id: "k_j2_069", category: "中2", unitOrder: 7, unit: "漢検4級 熟語 ⑫（科学・技術）", level: "漢検4級", kanji: "稼働", reading: "かどう", distractors: ["がどう", "かとう", "かつどう"], meaning: "機械や工場、システムが実際に動いて働くこと。", example: "新しい発電所が来月から本格的に**稼働**する。" },
  { id: "k_j2_070", category: "中2", unitOrder: 7, unit: "漢検4級 熟語 ⑫（科学・技術）", level: "漢検4級", kanji: "合成", reading: "ごうせい", distractors: ["こうせい", "ごうぜい", "ごせい"], meaning: "二つ以上のものを合わせて一つの新しいものを作ること。", example: "音声**合成**の技術を使って英単語の発音を聞く。" },

  // ==========================================
  // 中2 08：漢検4級 熟語 ⑬（医療・安全）（10語）
  // ==========================================
  { id: "k_j2_071", category: "中2", unitOrder: 8, unit: "漢検4級 熟語 ⑬（医療・安全）", level: "漢検4級", kanji: "診断", reading: "しんだん", distractors: ["じんだん", "しんたん", "しだん"], meaning: "医師が患者を診察して病気や状態を判断すること。", example: "病院で**診断**を受け、ただの風邪だと分かって安心した。" },
  { id: "k_j2_072", category: "中2", unitOrder: 8, unit: "漢検4級 熟語 ⑬（医療・安全）", level: "漢検4級", kanji: "治療", reading: "ちりょう", distractors: ["じりょう", "ちりょ", "しりょう"], meaning: "病気やけがを治すために手当てをすること。", example: "虫歯が小さいうちに歯医者で**治療**してもらった。" },
  { id: "k_j2_073", category: "中2", unitOrder: 8, unit: "漢検4級 熟語 ⑬（医療・安全）", level: "漢検4級", kanji: "予防", reading: "よぼう", distractors: ["ようぼう", "よほう", "よも"], meaning: "病気や事故が起こらないように前もって防ぐこと。", example: "手洗いとうがいを徹底してインフルエンザを**予防**する。" },
  { id: "k_j2_074", category: "中2", unitOrder: 8, unit: "漢検4級 熟語 ⑬（医療・安全）", level: "漢検4級", kanji: "避難", reading: "ひなん", distractors: ["びなん", "ひだん", "ぴなん"], meaning: "災害や危険を避けて安全な場所へ移ること。", example: "地震の訓練で校庭へ素早く**避難**した。" },
  { id: "k_j2_075", category: "中2", unitOrder: 8, unit: "漢検4級 熟語 ⑬（医療・安全）", level: "漢検4級", kanji: "救助", reading: "きゅうじょ", distractors: ["ぎゅうじょ", "きゅじょ", "きゅうしょ"], meaning: "危険な状態にある人の命や体を助けること。", example: "山で道に迷った登山者が無事に**救助**された。" },
  { id: "k_j2_076", category: "中2", unitOrder: 8, unit: "漢検4級 熟語 ⑬（医療・安全）", level: "漢検4級", kanji: "感染", reading: "かんせん", distractors: ["がんせん", "かんぜん", "けんせん"], meaning: "ウイルスや細菌が体の中に入って増えること。", example: "部屋の換気をして**感染**が広がるのを防ぐ。" },
  { id: "k_j2_077", category: "中2", unitOrder: 8, unit: "漢検4級 熟語 ⑬（医療・安全）", level: "漢検4級", kanji: "免疫", reading: "めんえき", distractors: ["べんえき", "めんやき", "みんえき"], meaning: "病原体から体を守ろうとする働きや抵抗力。", example: "バランスのよい食事と睡眠が**免疫**力を高める。" },
  { id: "k_j2_078", category: "中2", unitOrder: 8, unit: "漢検4級 熟語 ⑬（医療・安全）", level: "漢検4級", kanji: "応急", reading: "おうきゅう", distractors: ["おきゅう", "こうきゅう", "おうぎゅう"], meaning: "急なけがや故障に対し、とりあえずその場で手当てすること。", example: "保健室で足をひねった友だちに**応急**手当をした。" },
  { id: "k_j2_079", category: "中2", unitOrder: 8, unit: "漢検4級 熟語 ⑬（医療・安全）", level: "漢検4級", kanji: "警戒", reading: "けいかい", distractors: ["げいかい", "けいがい", "きかい"], meaning: "危険や異常が起こらないか十分に気をつけて見張ること。", example: "大雨の予報が出たので川の水位に**警戒**する。" },
  { id: "k_j2_080", category: "中2", unitOrder: 8, unit: "漢検4級 熟語 ⑬（医療・安全）", level: "漢検4級", kanji: "衛生", reading: "えいせい", distractors: ["けいせい", "えいぜい", "いせい"], meaning: "健康を保ち病気を防ぐための清潔な環境や心がけ。", example: "調理実習では手や道具の**衛生**管理に気をつける。" },

  // ==========================================
  // 中2 09：漢検4級 熟語 ⑭（教育・成長）（10語）
  // ==========================================
  { id: "k_j2_081", category: "中2", unitOrder: 9, unit: "漢検4級 熟語 ⑭（教育・成長）", level: "漢検4級", kanji: "育成", reading: "いくせい", distractors: ["いっせい", "いくぜい", "ゆうせい"], meaning: "人や才能、生き物などを大切に育て上げること。", example: "地域のスポーツクラブが次世代の選手を**育成**している。" },
  { id: "k_j2_082", category: "中2", unitOrder: 9, unit: "漢検4級 熟語 ⑭（教育・成長）", level: "漢検4級", kanji: "習得", reading: "しゅうとく", distractors: ["しゅとく", "じゅうとく", "しゅうどく"], meaning: "学問や技術などを練習して自分のものにすること。", example: "毎日音読を続けて英語の発音を**習得**した。" },
  { id: "k_j2_083", category: "中2", unitOrder: 9, unit: "漢検4級 熟語 ⑭（教育・成長）", level: "漢検4級", kanji: "克服", reading: "こくふく", distractors: ["ごくふく", "こくぶく", "こっふく"], meaning: "苦手なものや困難を努力して乗り越えること。", example: "苦手ボックスで繰り返し復習して弱点を**克服**した。" },
  { id: "k_j2_084", category: "中2", unitOrder: 9, unit: "漢検4級 熟語 ⑭（教育・成長）", level: "漢検4級", kanji: "自立", reading: "じりつ", distractors: ["しりつ", "ちりつ", "じりっ"], meaning: "他人に頼りきらず、自分の力で考え行動できること。", example: "自分で学習計画を立てることは**自立**への第一歩だ。" },
  { id: "k_j2_085", category: "中2", unitOrder: 9, unit: "漢検4級 熟語 ⑭（教育・成長）", level: "漢検4級", kanji: "啓発", reading: "けいはつ", distractors: ["げいはつ", "けいばつ", "きはつ"], meaning: "人が気づいていない知識や考え方を教え導くこと。", example: "交通安全を呼びかける**啓発**ポスターを作った。" },
  { id: "k_j2_086", category: "中2", unitOrder: 9, unit: "漢検4級 熟語 ⑭（教育・成長）", level: "漢検4級", kanji: "鍛錬", reading: "たんれん", distractors: ["だんれん", "たんねん", "たれん"], meaning: "厳しい練習を積んで心や体を強くきたえること。", example: "夏の合宿で基礎体力と精神力を**鍛錬**した。" },
  { id: "k_j2_087", category: "中2", unitOrder: 9, unit: "漢検4級 熟語 ⑭（教育・成長）", level: "漢検4級", kanji: "向上", reading: "こうじょう", distractors: ["ごうじょう", "こじょう", "こうしょう"], meaning: "能力や状態が以前より高い水準へ上がること。", example: "毎日15×15の掛け算を解いて計算力が**向上**した。" },
  { id: "k_j2_088", category: "中2", unitOrder: 9, unit: "漢検4級 熟語 ⑭（教育・成長）", level: "漢検4級", kanji: "熟達", reading: "じゅくたつ", distractors: ["しゅくたつ", "じゅくだつ", "じゅうたつ"], meaning: "経験を積んで技術や芸が非常に上達すること。", example: "毎日ギターを弾き続け、見事に演奏に**熟達**した。" },
  { id: "k_j2_089", category: "中2", unitOrder: 9, unit: "漢検4級 熟語 ⑭（教育・成長）", level: "漢検4級", kanji: "素質", reading: "そしつ", distractors: ["ぞしつ", "そじつ", "しょうしつ"], meaning: "生まれつき備わっている才能や性質。", example: "彼女には優れたリーダーとしての**素質**がある。" },
  { id: "k_j2_090", category: "中2", unitOrder: 9, unit: "漢検4級 熟語 ⑭（教育・成長）", level: "漢検4級", kanji: "飛躍", reading: "ひやく", distractors: ["びやく", "とびやく", "ひぎゃく"], meaning: "勢いよく大きく進歩・発展すること。", example: "基礎を固めたことで2学期の成績が**飛躍**的に伸びた。" },

  // ==========================================
  // 中2 10：漢検4級 熟語 ⑮（表現・言葉）（10語）
  // ==========================================
  { id: "k_j2_091", category: "中2", unitOrder: 10, unit: "漢検4級 熟語 ⑮（表現・言葉）", level: "漢検4級", kanji: "比喩", reading: "ひゆ", distractors: ["びゆ", "ひゅう", "ひょ"], meaning: "あるものを別の似たものにたとえて表現すること。", example: "「雪のように白い」はわかりやすい**比喩**表現だ。" },
  { id: "k_j2_092", category: "中2", unitOrder: 10, unit: "漢検4級 熟語 ⑮（表現・言葉）", level: "漢検4級", kanji: "誇張", reading: "こちょう", distractors: ["ごちょう", "こじょう", "こうちょう"], meaning: "実際のものより大げさに表現すること。", example: "事実を**誇張**せず、ありのままを報告しよう。" },
  { id: "k_j2_093", category: "中2", unitOrder: 10, unit: "漢検4級 熟語 ⑮（表現・言葉）", level: "漢検4級", kanji: "省略", reading: "しょうりゃく", distractors: ["じょうりゃく", "しょりゃく", "せいりゃく"], meaning: "長い言葉や手順の一部をはぶいて短くすること。", example: "あいさつを**省略**してすぐ本題に入った。" },
  { id: "k_j2_094", category: "中2", unitOrder: 10, unit: "漢検4級 熟語 ⑮（表現・言葉）", level: "漢検4級", kanji: "引用", reading: "いんよう", distractors: ["いよう", "きんよう", "いんよ"], meaning: "他の人の言葉や文章を自分の文の中に取り入れること。", example: "感想文の中に物語の名セリフを**引用**した。" },
  { id: "k_j2_095", category: "中2", unitOrder: 10, unit: "漢検4級 熟語 ⑮（表現・言葉）", level: "漢検4級", kanji: "抜粋", reading: "ばっすい", distractors: ["はっすい", "ばつすい", "ばっずい"], meaning: "長い文章や作品から必要な部分だけを抜き出すこと。", example: "小説の印象的な場面をノートに**抜粋**した。" },
  { id: "k_j2_096", category: "中2", unitOrder: 10, unit: "漢検4級 熟語 ⑮（表現・言葉）", level: "漢検4級", kanji: "簡潔", reading: "かんけつ", distractors: ["がんけつ", "かんげつ", "けんけつ"], meaning: "むだがなく短くて要領を得ていること。", example: "発表のスライドは**簡潔**な言葉でまとめよう。" },
  { id: "k_j2_097", category: "中2", unitOrder: 10, unit: "漢検4級 熟語 ⑮（表現・言葉）", level: "漢検4級", kanji: "強調", reading: "きょうちょう", distractors: ["ぎょうちょう", "きょちょう", "ごうちょう"], meaning: "特に大切な部分を強く目立たせて示すこと。", example: "例文の中の大切な語句を太字で**強調**した。" },
  { id: "k_j2_098", category: "中2", unitOrder: 10, unit: "漢検4級 熟語 ⑮（表現・言葉）", level: "漢検4級", kanji: "文脈", reading: "ぶんみゃく", distractors: ["ふんみゃく", "ぶんばく", "もんみゃく"], meaning: "文章全体の流れや前後の言葉のつながり。", example: "知らない漢字も前後の**文脈**から意味を考えよう。" },
  { id: "k_j2_099", category: "中2", unitOrder: 10, unit: "漢検4級 熟語 ⑮（表現・言葉）", level: "漢検4級", kanji: "語彙", reading: "ごい", distractors: ["ごいん", "こい", "ごうい"], meaning: "ある言語や人が知っている単語の集まり・量。", example: "毎日少しずつアプリを続けて豊かな**語彙**を増やす。" },
  { id: "k_j2_100", category: "中2", unitOrder: 10, unit: "漢検4級 熟語 ⑮（表現・言葉）", level: "漢検4級", kanji: "対比", reading: "たいひ", distractors: ["だいひ", "たいび", "たひ"], meaning: "二つのものを並べて違いをはっきり際立たせること。", example: "筆者は昔と今の暮らしを**対比**して述べている。" },

  // ==========================================
  // 中2 11：漢検4級 訓読み ④（動作・扱い）（10語）
  // ==========================================
  { id: "k_j2_101", category: "中2", unitOrder: 11, unit: "漢検4級 訓読み ④（動作・扱い）", level: "漢検4級", kanji: "滞る", reading: "とどこおる", distractors: ["ただよう", "とどまる", "こおる"], meaning: "流れや手続きがつかえてスムーズに進まなくなること。", example: "雪の影響で電車の運行が一時的に**滞る**。" },
  { id: "k_j2_102", category: "中2", unitOrder: 11, unit: "漢検4級 訓読み ④（動作・扱い）", level: "漢検4級", kanji: "携わる", reading: "たずさわる", distractors: ["かかわる", "つたわる", "まじわる"], meaning: "ある仕事や活動に関係して取り組むこと。", example: "将来は教育に**携わる**仕事がしたいと考えている。" },
  { id: "k_j2_103", category: "中2", unitOrder: 11, unit: "漢検4級 訓読み ④（動作・扱い）", level: "漢検4級", kanji: "費やす", reading: "ついやす", distractors: ["ふやす", "こやす", "ひやす"], meaning: "時間やお金、労力などを使い果たすこと。", example: "文化祭のジオラマ制作に多くの時間を**費やす**。" },
  { id: "k_j2_104", category: "中2", unitOrder: 11, unit: "漢検4級 訓読み ④（動作・扱い）", level: "漢検4級", kanji: "施す", reading: "ほどこす", distractors: ["おこす", "のこす", "うつす"], meaning: "工夫や装飾、手当てなどを付け加えること。", example: "木製のコースターにレーザーで模様を**施す**。" },
  { id: "k_j2_105", category: "中2", unitOrder: 11, unit: "漢検4級 訓読み ④（動作・扱い）", level: "漢検4級", kanji: "阻む", reading: "はばむ", distractors: ["こばむ", "いどむ", "かこむ"], meaning: "行く手や進行をじゃまして止めようとすること。", example: "強い向かい風がランナーの前進を**阻む**。" },
  { id: "k_j2_106", category: "中2", unitOrder: 11, unit: "漢検4級 訓読み ④（動作・扱い）", level: "漢検4級", kanji: "拒む", reading: "こばむ", distractors: ["はばむ", "たのむ", "のぞむ"], meaning: "相手の申し出や要求を断って受け入れないこと。", example: "不正な誘いを強い意志で**拒む**。" },
  { id: "k_j2_107", category: "中2", unitOrder: 11, unit: "漢検4級 訓読み ④（動作・扱い）", level: "漢検4級", kanji: "委ねる", reading: "ゆだねる", distractors: ["たずねる", "かさねる", "つらねる"], meaning: "判断や処理などを他の人にすべて任せること。", example: "最終的な判断はキャプテンに**委ねる**ことにした。" },
  { id: "k_j2_108", category: "中2", unitOrder: 11, unit: "漢検4級 訓読み ④（動作・扱い）", level: "漢検4級", kanji: "募る", reading: "つのる", distractors: ["いのる", "みのる", "さぐる"], meaning: "広く呼びかけて人や意見を募集すること。思いが強まること。", example: "文化祭の実行委員を全校生徒から**募る**。" },
  { id: "k_j2_109", category: "中2", unitOrder: 11, unit: "漢検4級 訓読み ④（動作・扱い）", level: "漢検4級", kanji: "控える", reading: "ひかえる", distractors: ["かかえる", "むかえる", "こたえる"], meaning: "度を越さないように遠慮する。大切な行事が目前に迫る。", example: "テストを来週に**控える**ため毎日復習している。" },
  { id: "k_j2_110", category: "中2", unitOrder: 11, unit: "漢検4級 訓読み ④（動作・扱い）", level: "漢検4級", kanji: "遂げる", reading: "とげる", distractors: ["あげる", "しげる", "さげる"], meaning: "最後までやり通して目的を果たすこと。", example: "多くの困難を乗り越え、見事に目標を成し**遂げる**。" },

  // ==========================================
  // 中2 12：漢検4級 訓読み ⑤（様子・性質）（10語）
  // ==========================================
  { id: "k_j2_111", category: "中2", unitOrder: 12, unit: "漢検4級 訓読み ⑤（様子・性質）", level: "漢検4級", kanji: "鮮やか", reading: "あざやか", distractors: ["おだやか", "すこやか", "さわやか"], meaning: "色や印象がくっきりとして美しい様子。手際が見事な様子。", example: "秋の山が赤や黄色の紅葉で**鮮やか**に染まった。" },
  { id: "k_j2_112", category: "中2", unitOrder: 12, unit: "漢検4級 訓読み ⑤（様子・性質）", level: "漢検4級", kanji: "穏やか", reading: "おだやか", distractors: ["あざやか", "ゆるやか", "しずやか"], meaning: "波風が立たず静かで落ち着いている様子。", example: "春の**穏やか**な日差しの中で本を読んだ。" },
  { id: "k_j2_113", category: "中2", unitOrder: 12, unit: "漢検4級 訓読み ⑤（様子・性質）", level: "漢検4級", kanji: "健やか", reading: "すこやか", distractors: ["さわやか", "ほがらか", "なめらか"], meaning: "体も心も病気なく元気で丈夫な様子。", example: "子どもたちの**健やか**な成長を心から願う。" },
  { id: "k_j2_114", category: "中2", unitOrder: 12, unit: "漢検4級 訓読み ⑤（様子・性質）", level: "漢検4級", kanji: "華やか", reading: "はなやか", distractors: ["あざやか", "かろやか", "にぎやか"], meaning: "明るく美しく人目を引く様子。", example: "文化祭のステージは**華やか**な衣装で彩られた。" },
  { id: "k_j2_115", category: "中2", unitOrder: 12, unit: "漢検4級 訓読み ⑤（様子・性質）", level: "漢検4級", kanji: "滑らか", reading: "なめらか", distractors: ["やわらか", "ほがらか", "おおらか"], meaning: "表面に引っかかりがなくつるつるしている様子。", example: "やすりで丁寧に磨くと木の表面が**滑らか**になる。" },
  { id: "k_j2_116", category: "中2", unitOrder: 12, unit: "漢検4級 訓読み ⑤（様子・性質）", level: "漢検4級", kanji: "朗らか", reading: "ほがらか", distractors: ["おおらか", "あきらか", "やわらか"], meaning: "心が明るく晴れ晴れとして屈託がない様子。", example: "彼女はいつも**朗らか**な笑顔で周りを明るくする。" },
  { id: "k_j2_117", category: "中2", unitOrder: 12, unit: "漢検4級 訓読み ⑤（様子・性質）", level: "漢検4級", kanji: "厳か", reading: "おごそか", distractors: ["しずか", "ほのか", "にわか"], meaning: "重々しく引き締まっていて立派な様子。", example: "体育館で**厳か**な雰囲気の中、卒業式が行われた。" },
  { id: "k_j2_118", category: "中2", unitOrder: 12, unit: "漢検4級 訓読み ⑤（様子・性質）", level: "漢検4級", kanji: "健気", reading: "けなげ", distractors: ["けんき", "すこぎ", "たけぎ"], meaning: "弱い立場ながらも一生懸命がんばるいじらしい様子。", example: "小さな弟が重い荷物を運ぶ**健気**な姿に感心した。" },
  { id: "k_j2_119", category: "中2", unitOrder: 12, unit: "漢検4級 訓読み ⑤（様子・性質）", level: "漢検4級", kanji: "遥か", reading: "はるか", distractors: ["ほのか", "にわか", "わずか"], meaning: "距離や時間がとても遠く離れている様子。", example: "展望台から**遥か**遠くの島々まで見渡せた。" },
  { id: "k_j2_120", category: "中2", unitOrder: 12, unit: "漢検4級 訓読み ⑤（様子・性質）", level: "漢検4級", kanji: "僅か", reading: "わずか", distractors: ["はるか", "ひそか", "たしか"], meaning: "数量や程度がとても少ない様子。", example: "ゴールまであと**僅か**のところで力を振り絞った。" },

  // ==========================================
  // 中2 13：漢検4級 訓読み ⑥（見分ける・判断）（10語）
  // ==========================================
  { id: "k_j2_121", category: "中2", unitOrder: 13, unit: "漢検4級 訓読み ⑥（見分ける・判断）", level: "漢検4級", kanji: "悟る", reading: "さとる", distractors: ["まもる", "さぐる", "つのる"], meaning: "物事の本質や自分の立場をはっきり理解すること。", example: "努力の積み重ねこそが一番の近道だと**悟る**。" },
  { id: "k_j2_122", category: "中2", unitOrder: 13, unit: "漢検4級 訓読み ⑥（見分ける・判断）", level: "漢検4級", kanji: "侮る", reading: "あなどる", distractors: ["さぐる", "たどる", "おこる"], meaning: "相手や物事を軽く見てばかにすること。", example: "基本問題だからと**侮る**とケアレスミスをする。" },
  { id: "k_j2_123", category: "中2", unitOrder: 13, unit: "漢検4級 訓読み ⑥（見分ける・判断）", level: "漢検4級", kanji: "譲る", reading: "ゆずる", distractors: ["まもる", "いのる", "さぐる"], meaning: "自分の場所や物を他の人に渡してあげること。", example: "電車でお年寄りに快く席を**譲る**。" },
  { id: "k_j2_124", category: "中2", unitOrder: 13, unit: "漢検4級 訓読み ⑥（見分ける・判断）", level: "漢検4級", kanji: "称える", reading: "たたえる", distractors: ["こたえる", "ととのえる", "そなえる"], meaning: "すぐれた行いや成果をほめて高く評価すること。", example: "全力を出し切った両チームの健闘を**称える**。" },
  { id: "k_j2_125", category: "中2", unitOrder: 13, unit: "漢検4級 訓読み ⑥（見分ける・判断）", level: "漢検4級", kanji: "見極める", reading: "みきわめる", distractors: ["みとどめる", "みさだめる", "みとめる"], meaning: "本当の状態やタイミングをじっくり観察して確かめること。", example: "相手チームの動きをよく**見極める**ことが大切だ。" },
  { id: "k_j2_126", category: "中2", unitOrder: 13, unit: "漢検4級 訓読み ⑥（見分ける・判断）", level: "漢検4級", kanji: "諭す", reading: "さとす", distractors: ["はなす", "うつす", "たす"], meaning: "相手が納得できるように穏やかに言い聞かせること。", example: "先生はケンカをした二人を静かに**諭す**ように話した。" },
  { id: "k_j2_127", category: "中2", unitOrder: 13, unit: "漢検4級 訓読み ⑥（見分ける・判断）", level: "漢検4級", kanji: "咎める", reading: "とがめる", distractors: ["ながめる", "おさめる", "みとめる"], meaning: "人の過ちやルール違反を指摘して責めること。", example: "約束を破ったことで良心が**咎める**。" },
  { id: "k_j2_128", category: "中2", unitOrder: 13, unit: "漢検4級 訓読み ⑥（見分ける・判断）", level: "漢検4級", kanji: "戒める", reading: "いましめる", distractors: ["しめる", "とどめる", "たしかめる"], meaning: "過ちをしないように強く注意すること。", example: "油断しないように自分自身の心を**戒める**。" },
  { id: "k_j2_129", category: "中2", unitOrder: 13, unit: "漢検4級 訓読み ⑥（見分ける・判断）", level: "漢検4級", kanji: "欺く", reading: "あざむく", distractors: ["かたむく", "そむく", "みちびく"], meaning: "うそや策略で人をだますこと。", example: "相手を**欺く**ようなフェイントでゴールを決めた。" },
  { id: "k_j2_130", category: "中2", unitOrder: 13, unit: "漢検4級 訓読み ⑥（見分ける・判断）", level: "漢検4級", kanji: "顧みる", reading: "かえりみる", distractors: ["こころみる", "みとめる", "はぶくみる"], meaning: "過ぎ去った出来事やこれまでの歩みを振り返ること。", example: "過去を**顧みる**ことで次の目標がはっきりしてくる。" },

  // ==========================================
  // 中2 14：漢検4級 誤読注意 ②（10語）
  // ==========================================
  { id: "k_j2_131", category: "中2", unitOrder: 14, unit: "漢検4級 誤読注意 ②", level: "漢検4級", kanji: "踏襲", reading: "とうしゅう", distractors: ["ふしゅう", "どうしゅう", "とうしゅ"], meaning: "前任者のやり方や方針をそのまま受け継ぐこと。", example: "昨年の成功したやり方を今年も**踏襲**する。" },
  { id: "k_j2_132", category: "中2", unitOrder: 14, unit: "漢検4級 誤読注意 ②", level: "漢検4級", kanji: "破綻", reading: "はたん", distractors: ["はじょう", "ばたん", "はだん"], meaning: "計画や仕組みがうまくいかなくなり崩れてしまうこと。", example: "無理なスケジュールを立てると途中で**破綻**する。" },
  { id: "k_j2_133", category: "中2", unitOrder: 14, unit: "漢検4級 誤読注意 ②", level: "漢検4級", kanji: "代替", reading: "だいたい", distractors: ["だいがえ", "たいたい", "かわりたい"], meaning: "別のものが代わりを務めること。", example: "プラスチックの**代替**となる紙製のストローを使う。" },
  { id: "k_j2_134", category: "中2", unitOrder: 14, unit: "漢検4級 誤読注意 ②", level: "漢検4級", kanji: "進捗", reading: "しんちょく", distractors: ["しんぽ", "しんしょう", "じんちょく"], meaning: "仕事や計画がどれくらい進んでいるかという進行具合。", example: "班のみんなでポスター制作の**進捗**を確認した。" },
  { id: "k_j2_135", category: "中2", unitOrder: 14, unit: "漢検4級 誤読注意 ②", level: "漢検4級", kanji: "漸次", reading: "ぜんじ", distractors: ["ざんじ", "せんじ", "じゅんじ"], meaning: "一度にではなく、次第に・少しずつ進む様子。", example: "新しい設備を教室へ**漸次**導入していく予定だ。" },
  { id: "k_j2_136", category: "中2", unitOrder: 14, unit: "漢検4級 誤読注意 ②", level: "漢検4級", kanji: "示唆", reading: "しさ", distractors: ["じさ", "ししゃ", "しっさ"], meaning: "直接言わずにそれとなくヒントを与えて知らせること。", example: "先生の言葉が問題解決のヒントを**示唆**してくれた。" },
  { id: "k_j2_137", category: "中2", unitOrder: 14, unit: "漢検4級 誤読注意 ②", level: "漢検4級", kanji: "一段落", reading: "いちだんらく", distractors: ["ひとだんらく", "いっだんらく", "いちだんら"], meaning: "物事のひとつの区切りがついてひと安心すること。", example: "期末テストが終わり、ようやく**一段落**ついた。" },
  { id: "k_j2_138", category: "中2", unitOrder: 14, unit: "漢検4級 誤読注意 ②", level: "漢検4級", kanji: "直向き", reading: "ひたむき", distractors: ["じきむき", "ちょくむき", "すぐむき"], meaning: "一つの目標に向かってわき目もふらず一生懸命な様子。", example: "毎日練習に励む**直向き**な姿勢が胸を打つ。" },
  { id: "k_j2_139", category: "中2", unitOrder: 14, unit: "漢検4級 誤読注意 ②", level: "漢検4級", kanji: "情緒", reading: "じょうちょ", distractors: ["じょうしょ", "しょうちょ", "じょちょ"], meaning: "折にふれて起こる細やかな感情やしみじみとした趣。", example: "古い城下町にはどこか懐かしい**情緒**がある。" },
  { id: "k_j2_140", category: "中2", unitOrder: 14, unit: "漢検4級 誤読注意 ②", level: "漢検4級", kanji: "発足", reading: "ほっそく", distractors: ["はっそく", "ぼっそく", "はつそく"], meaning: "新しい団体やプロジェクトが新しく始まること。", example: "今月から新しい生徒会委員会が**発足**した。" },

  // ==========================================
  // 中2 15：漢検4級 後半まとめ（10語）
  // ==========================================
  { id: "k_j2_141", category: "中2", unitOrder: 15, unit: "漢検4級 後半まとめ", level: "漢検4級", kanji: "多様", reading: "たよう", distractors: ["だよう", "たよ", "おおよう"], meaning: "いろいろな種類や考え方があり変化に富んでいること。", example: "**多様**な意見を聞き合うことで新しい発見が生まれる。" },
  { id: "k_j2_142", category: "中2", unitOrder: 15, unit: "漢検4級 後半まとめ", level: "漢検4級", kanji: "共存", reading: "きょうぞん", distractors: ["きょうそん", "ぎょうぞん", "こうぞん"], meaning: "異なるものどうしが互いに認め合って共に生きること。", example: "自然と人間が**共存**できる未来を目指そう。" },
  { id: "k_j2_143", category: "中2", unitOrder: 15, unit: "漢検4級 後半まとめ", level: "漢検4級", kanji: "革新", reading: "かくしん", distractors: ["がくしん", "かっしん", "かくじん"], meaning: "従来の仕組みを大きく変えて新しくすること。", example: "古い習慣を見直し、**革新**的な方法を取り入れた。" },
  { id: "k_j2_144", category: "中2", unitOrder: 15, unit: "漢検4級 後半まとめ", level: "漢検4級", kanji: "着実", reading: "ちゃくじつ", distractors: ["じゃくじつ", "ちゃくしつ", "ちくじつ"], meaning: "あせらず一歩ずつ確実に成果を積み上げる様子。", example: "毎日アプリを続けることで**着実**に語彙力がつく。" },
  { id: "k_j2_145", category: "中2", unitOrder: 15, unit: "漢検4級 後半まとめ", level: "漢検4級", kanji: "緻密", reading: "ちみつ", distractors: ["じみつ", "きみつ", "ちみづ"], meaning: "細部までよく考えられていてすきがない様子。", example: "**緻密**な計算と準備が成功のカギを握る。" },
  { id: "k_j2_146", category: "中2", unitOrder: 15, unit: "漢検4級 後半まとめ", level: "漢検4級", kanji: "誠意", reading: "せいい", distractors: ["ぜいい", "しょうい", "せいぎ"], meaning: "うそ偽りのないまごころ・誠実な気持ち。", example: "相手のミスを責めるより**誠意**をもって話し合う。" },
  { id: "k_j2_147", category: "中2", unitOrder: 15, unit: "漢検4級 後半まとめ", level: "漢検4級", kanji: "貫徹", reading: "かんてつ", distractors: ["がんてつ", "かんでつ", "けんてつ"], meaning: "自分の意志や方針を最後まで貫き通すこと。", example: "一度立てた目標を最後まで**貫徹**しよう。" },
  { id: "k_j2_148", category: "中2", unitOrder: 15, unit: "漢検4級 後半まとめ", level: "漢検4級", kanji: "展望", reading: "てんぼう", distractors: ["でんぼう", "てんもう", "てんほう"], meaning: "遠くまで見渡すこと。将来の見通し。", example: "来年度に向けた明るい**展望**が見えてきた。" },
  { id: "k_j2_149", category: "中2", unitOrder: 15, unit: "漢検4級 後半まとめ", level: "漢検4級", kanji: "顕在", reading: "けんざい", distractors: ["げんざい", "けんさい", "きんざい"], meaning: "隠れていた問題などがはっきり表に現れて存在すること。", example: "テストを受けて自分の弱点が**顕在**化した。" },
  { id: "k_j2_150", category: "中2", unitOrder: 15, unit: "漢検4級 後半まとめ", level: "漢検4級", kanji: "飛躍", reading: "ひやく", distractors: ["びやく", "とびやく", "ひぎゃく"], meaning: "これまでの水準を大きく超えて成長すること。", example: "中2の漢字を制覇して国語力の大きな**飛躍**につなげよう。" }
  ,
  // ==========================================
  // 中3 01：入試論説文 ①（抽象・本質）（10語）
  // ==========================================
  { id: "k_j3_001", category: "中3", unitOrder: 1, unit: "入試論説文 ①（抽象・本質）", level: "漢検3級", kanji: "普遍", reading: "ふへん", distractors: ["ふべん", "ぶへん", "ふっぺん"], meaning: "時代や場所を問わずすべてのものに広く当てはまること。", example: "優しさや思いやりは世界中で**普遍**的な価値を持つ。" },
  { id: "k_j3_002", category: "中3", unitOrder: 1, unit: "入試論説文 ①（抽象・本質）", level: "漢検3級", kanji: "本質", reading: "ほんしつ", distractors: ["ほんじつ", "ぼんしつ", "もとしつ"], meaning: "物事の奥にある最も大切で本来の性質。", example: "表面的な現象だけでなく問題の**本質**を見抜こう。" },
  { id: "k_j3_003", category: "中3", unitOrder: 1, unit: "入試論説文 ①（抽象・本質）", level: "漢検3級", kanji: "曖昧", reading: "あいまい", distractors: ["あまい", "がいまい", "あいばい"], meaning: "はっきりせず、どちらともとれる状態。", example: "**曖昧**な記憶のまま答えず、辞書でしっかり調べた。" },
  { id: "k_j3_004", category: "中3", unitOrder: 1, unit: "入試論説文 ①（抽象・本質）", level: "漢検3級", kanji: "象徴", reading: "しょうちょう", distractors: ["じょうちょう", "しょちょう", "しょうじょう"], meaning: "抽象的な意味や理念を具体的な形や物で表したもの。", example: "折り鶴は世界中の人々にとって平和の**象徴**だ。" },
  { id: "k_j3_005", category: "中3", unitOrder: 1, unit: "入試論説文 ①（抽象・本質）", level: "漢検3級", kanji: "典型", reading: "てんけい", distractors: ["でんけい", "てんぎょう", "てんかた"], meaning: "同じ種類の特徴を最もよく表している代表例。", example: "この問題は高校入試によく出る**典型**的なパターンだ。" },
  { id: "k_j3_006", category: "中3", unitOrder: 1, unit: "入試論説文 ①（抽象・本質）", level: "漢検3級", kanji: "必然", reading: "ひつぜん", distractors: ["びつぜん", "ひっぜん", "ひつせん"], meaning: "偶然ではなく、必ずそうなるべき道理があること。", example: "毎日の地道な努力がよい結果を生むのは**必然**だ。" },
  { id: "k_j3_007", category: "中3", unitOrder: 1, unit: "入試論説文 ①（抽象・本質）", level: "漢検3級", kanji: "偶然", reading: "ぐうぜん", distractors: ["くうぜん", "ぐぜん", "ぐうせん"], meaning: "思いがけず、何の予定や理由もなく起こること。", example: "旅先の駅で小学生のころの友だちと**偶然**出会った。" },
  { id: "k_j3_008", category: "中3", unitOrder: 1, unit: "入試論説文 ①（抽象・本質）", level: "漢検3級", kanji: "理念", reading: "りねん", distractors: ["りれん", "りいねん", "れいねん"], meaning: "物事のあるべき姿についての根本的な考え方。", example: "新しい学習塾の**理念**をわかりやすく言葉にした。" },
  { id: "k_j3_009", category: "中3", unitOrder: 1, unit: "入試論説文 ①（抽象・本質）", level: "漢検3級", kanji: "具現", reading: "ぐげん", distractors: ["くげん", "ぐけん", "ぐうげん"], meaning: "頭の中の考えや理想をはっきりした形に表すこと。", example: "思い描いていたアプリの構想をついに**具現**化した。" },
  { id: "k_j3_010", category: "中3", unitOrder: 1, unit: "入試論説文 ①（抽象・本質）", level: "漢検3級", kanji: "固有", reading: "こゆう", distractors: ["ごゆう", "こゆ", "こうゆう"], meaning: "その土地や物事だけが本来持っている特有のもの。", example: "この島には他では見られない**固有**の植物が育つ。" },

  // ==========================================
  // 中3 02：入試論説文 ②（均衡・変化）（10語）
  // ==========================================
  { id: "k_j3_011", category: "中3", unitOrder: 2, unit: "入試論説文 ②（均衡・変化）", level: "漢検3級", kanji: "均衡", reading: "きんこう", distractors: ["ぎんこう", "きんごう", "こんこう"], meaning: "二つ以上の力や状態がちょうどよくつり合っていること。", example: "自然界の生態系は絶妙な**均衡**の上に成り立つ。" },
  { id: "k_j3_012", category: "中3", unitOrder: 2, unit: "入試論説文 ②（均衡・変化）", level: "漢検3級", kanji: "膨張", reading: "ぼうちょう", distractors: ["ほうちょう", "ぼうじょう", "もちょう"], meaning: "体積や規模が大きくふくらみ広がること。", example: "空気は温められると**膨張**して軽くなる。" },
  { id: "k_j3_013", category: "中3", unitOrder: 2, unit: "入試論説文 ②（均衡・変化）", level: "漢検3級", kanji: "収縮", reading: "しゅうしゅく", distractors: ["しゅしゅく", "じゅうしゅく", "しゅうじゅく"], meaning: "体積や長さが小さくちぢまること。", example: "金属は冷えるとわずかに**収縮**する性質がある。" },
  { id: "k_j3_014", category: "中3", unitOrder: 2, unit: "入試論説文 ②（均衡・変化）", level: "漢検3級", kanji: "変遷", reading: "へんせん", distractors: ["べんせん", "へんぜん", "ぺんせん"], meaning: "時代の流れとともに物事が移り変わっていくこと。", example: "博物館で日本の暮らしの**変遷**をたどった。" },
  { id: "k_j3_015", category: "中3", unitOrder: 2, unit: "入試論説文 ②（均衡・変化）", level: "漢検3級", kanji: "移行", reading: "いこう", distractors: ["いごう", "きこう", "いこ"], meaning: "ある状態や仕組みから別のものへ移り変わること。", example: "紙の連絡網からアプリでの連絡へ**移行**した。" },
  { id: "k_j3_016", category: "中3", unitOrder: 2, unit: "入試論説文 ②（均衡・変化）", level: "漢検3級", kanji: "変革", reading: "へんかく", distractors: ["べんかく", "へんがく", "へんきゃく"], meaning: "これまでのあり方を根本から大きく変えること。", example: "インターネットの普及は社会に大きな**変革**をもたらした。" },
  { id: "k_j3_017", category: "中3", unitOrder: 2, unit: "入試論説文 ②（均衡・変化）", level: "漢検3級", kanji: "浸透", reading: "しんとう", distractors: ["じんとう", "しんどう", "しんと"], meaning: "水や考え方がすみずみまでじわじわと染み渡ること。", example: "環境に配慮する意識が地域全体に**浸透**してきた。" },
  { id: "k_j3_018", category: "中3", unitOrder: 2, unit: "入試論説文 ②（均衡・変化）", level: "漢検3級", kanji: "激変", reading: "げきへん", distractors: ["けきへん", "げきべん", "ぎゃくへん"], meaning: "状況や環境が短期間に非常に激しく変わること。", example: "ここ10年で私たちの学び方も**激変**した。" },
  { id: "k_j3_019", category: "中3", unitOrder: 2, unit: "入試論説文 ②（均衡・変化）", level: "漢検3級", kanji: "枯渇", reading: "こかつ", distractors: ["ごかつ", "こがつ", "かれかつ"], meaning: "水や資源などがすっかり尽きてなくなってしまうこと。", example: "石油などの化石燃料は将来**枯渇**する恐れがある。" },
  { id: "k_j3_020", category: "中3", unitOrder: 2, unit: "入試論説文 ②（均衡・変化）", level: "漢検3級", kanji: "兆候", reading: "ちょうこう", distractors: ["じょうこう", "ちょこう", "ちょうごう"], meaning: "何かが起こる前に現れるきざし・前ぶれ。", example: "景気が回復する明るい**兆候**が見え始めた。" },

  // ==========================================
  // 中3 03：入試論説文 ③（対立・統合）（10語）
  // ==========================================
  { id: "k_j3_021", category: "中3", unitOrder: 3, unit: "入試論説文 ③（対立・統合）", level: "漢検3級", kanji: "排斥", reading: "はいせき", distractors: ["ばいせき", "はいぜき", "はいしゃく"], meaning: "自分たちと異なるものを押しのけて締め出すこと。", example: "異なる意見を持つ人を**排斥**せず耳を傾けよう。" },
  { id: "k_j3_022", category: "中3", unitOrder: 3, unit: "入試論説文 ③（対立・統合）", level: "漢検3級", kanji: "融合", reading: "ゆうごう", distractors: ["ゆごう", "ようごう", "ゆうこう"], meaning: "異なるものが溶け合って一つにまとまること。", example: "伝統音楽と現代の電子音楽が美しく**融合**した。" },
  { id: "k_j3_023", category: "中3", unitOrder: 3, unit: "入試論説文 ③（対立・統合）", level: "漢検3級", kanji: "調和", reading: "ちょうわ", distractors: ["じょうわ", "ちょわ", "ちょうば"], meaning: "全体がうまくつり合い、まとまりがよいこと。", example: "周囲の自然と**調和**した美しい建物が並んでいる。" },
  { id: "k_j3_024", category: "中3", unitOrder: 3, unit: "入試論説文 ③（対立・統合）", level: "漢検3級", kanji: "共生", reading: "きょうせい", distractors: ["ぎょうせい", "きょうぜい", "こうせい"], meaning: "異なる生き物や人々が助け合いながら共に生きること。", example: "多文化**共生**の社会を築くために語学を学ぶ。" },
  { id: "k_j3_025", category: "中3", unitOrder: 3, unit: "入試論説文 ③（対立・統合）", level: "漢検3級", kanji: "乖離", reading: "かいり", distractors: ["がいり", "かり", "けいり"], meaning: "本来結びつくべき二つのものが離れ食い違うこと。", example: "理想と現実の**乖離**を埋めるために工夫する。" },
  { id: "k_j3_026", category: "中3", unitOrder: 3, unit: "入試論説文 ③（対立・統合）", level: "漢検3級", kanji: "統合", reading: "とうごう", distractors: ["どうごう", "とごう", "とうこう"], meaning: "二つ以上のものを一つにまとめて合わせること。", example: "複数のデータを一つに**統合**して見やすくした。" },
  { id: "k_j3_027", category: "中3", unitOrder: 3, unit: "入試論説文 ③（対立・統合）", level: "漢検3級", kanji: "分断", reading: "ぶんだん", distractors: ["ふんだん", "ぶんたん", "ぶだん"], meaning: "つながっていたものが途中で切り離されること。", example: "意見の違いが人々の**分断**を生まないようにしたい。" },
  { id: "k_j3_028", category: "中3", unitOrder: 3, unit: "入試論説文 ③（対立・統合）", level: "漢検3級", kanji: "包括", reading: "ほうかつ", distractors: ["ぼうかつ", "ほかつ", "ほうがつ"], meaning: "関連するものをすべてまとめて包み込むこと。", example: "課題を**包括**的にとらえて解決策を考える。" },
  { id: "k_j3_029", category: "中3", unitOrder: 3, unit: "入試論説文 ③（対立・統合）", level: "漢検3級", kanji: "折衷", reading: "せっちゅう", distractors: ["ぜっちゅう", "せつちゅう", "せっじゅう"], meaning: "異なる二つの考え方のよい点を取り合わせてまとめること。", example: "和風と洋風の**折衷**スタイルの建物が人気だ。" },
  { id: "k_j3_030", category: "中3", unitOrder: 3, unit: "入試論説文 ③（対立・統合）", level: "漢検3級", kanji: "連帯", reading: "れんたい", distractors: ["れんだい", "ねんたい", "れたい"], meaning: "同じ目的のために人々が固く結びつき助け合うこと。", example: "災害時には地域住民どうしの**連帯**が力を発揮する。" },

  // ==========================================
  // 中3 04：入試論説文 ④（制度・社会）（10語）
  // ==========================================
  { id: "k_j3_031", category: "中3", unitOrder: 4, unit: "入試論説文 ④（制度・社会）", level: "漢検3級", kanji: "規範", reading: "きはん", distractors: ["ぎはん", "きばん", "きぱん"], meaning: "判断や行動のよりどころとなる手本・基準。", example: "社会で暮らすうえで守るべき**規範**を学ぶ。" },
  { id: "k_j3_032", category: "中3", unitOrder: 4, unit: "入試論説文 ④（制度・社会）", level: "漢検3級", kanji: "倫理", reading: "りんり", distractors: ["ろんり", "りり", "にんり"], meaning: "人として守るべき道徳や正しい行いの道理。", example: "AIを使う際には情報**倫理**をしっかり意識しよう。" },
  { id: "k_j3_033", category: "中3", unitOrder: 4, unit: "入試論説文 ④（制度・社会）", level: "漢検3級", kanji: "秩序", reading: "ちつじょ", distractors: ["じつじょ", "ちっじょ", "しつじょ"], meaning: "物事が乱れず正しい順序やきまりで保たれている状態。", example: "一人ひとりがマナーを守ることで社会の**秩序**が保たれる。" },
  { id: "k_j3_034", category: "中3", unitOrder: 4, unit: "入試論説文 ④（制度・社会）", level: "漢検3級", kanji: "世論", reading: "よろん", distractors: ["せろん", "せいろん", "よろう"], meaning: "社会の問題に対する多くの人々の共通した意見。（「せろん」とも読む）", example: "環境保護を求める**世論**が年々高まっている。" },
  { id: "k_j3_035", category: "中3", unitOrder: 4, unit: "入試論説文 ④（制度・社会）", level: "漢検3級", kanji: "福祉", reading: "ふくし", distractors: ["ぶくし", "ふくしゅ", "ふっし"], meaning: "すべての人が安心して暮らせるよう支え合う仕組み。", example: "公民の授業で地域の社会**福祉**について調べた。" },
  { id: "k_j3_036", category: "中3", unitOrder: 4, unit: "入試論説文 ④（制度・社会）", level: "漢検3級", kanji: "公共", reading: "こうきょう", distractors: ["ごうきょう", "こきょう", "こうぎょう"], meaning: "社会全体のみんなに広く関わること。", example: "公園や図書館などの**公共**施設はきれいに使おう。" },
  { id: "k_j3_037", category: "中3", unitOrder: 4, unit: "入試論説文 ④（制度・社会）", level: "漢検3級", kanji: "自治", reading: "じち", distractors: ["しち", "ちち", "じじ"], meaning: "自分たちの地域のことを住民自身の手で治めること。", example: "生徒会は学校の**自治**活動を担う大切な組織だ。" },
  { id: "k_j3_038", category: "中3", unitOrder: 4, unit: "入試論説文 ④（制度・社会）", level: "漢検3級", kanji: "主権", reading: "しゅけん", distractors: ["じゅけん", "しゅうけん", "しゅげん"], meaning: "国の政治のあり方を最終的に決める最高の権利。", example: "日本国憲法では国民**主権**が定められている。" },
  { id: "k_j3_039", category: "中3", unitOrder: 4, unit: "入試論説文 ④（制度・社会）", level: "漢検3級", kanji: "格差", reading: "かくさ", distractors: ["がくさ", "かくざ", "かっさ"], meaning: "収入や条件などの間に生じる大きな違いや開き。", example: "教育の機会に地域**格差**が生じないように工夫する。" },
  { id: "k_j3_040", category: "中3", unitOrder: 4, unit: "入試論説文 ④（制度・社会）", level: "漢検3級", kanji: "人権", reading: "じんけん", distractors: ["しんけん", "にんけん", "じんげん"], meaning: "すべての人が生まれながらに持っている大切な権利。", example: "お互いの**人権**を尊重し合うことが平和の基本だ。" },

  // ==========================================
  // 中3 05：入試論説文 ⑤（思考・認識）（10語）
  // ==========================================
  { id: "k_j3_041", category: "中3", unitOrder: 5, unit: "入試論説文 ⑤（思考・認識）", level: "漢検3級", kanji: "洞察", reading: "どうさつ", distractors: ["とうさつ", "どさつ", "どうざつ"], meaning: "物事の表面だけでなく奥にある本質を鋭く見抜くこと。", example: "歴史を学ぶことで未来を見通す**洞察**力が養われる。" },
  { id: "k_j3_042", category: "中3", unitOrder: 5, unit: "入試論説文 ⑤（思考・認識）", level: "漢検3級", kanji: "錯覚", reading: "さっかく", distractors: ["ざっかく", "さくかく", "さっがく"], meaning: "実際のものとは違った形や大きさに見えたり思い込んだりすること。", example: "目の**錯覚**を利用したトリックアートに驚いた。" },
  { id: "k_j3_043", category: "中3", unitOrder: 5, unit: "入試論説文 ⑤（思考・認識）", level: "漢検3級", kanji: "偏見", reading: "へんけん", distractors: ["べんけん", "へんげん", "ぺんけん"], meaning: "確かな根拠もなく一方に片寄った見方をすること。", example: "**偏見**を持たずにまず相手と直接話してみよう。" },
  { id: "k_j3_044", category: "中3", unitOrder: 5, unit: "入試論説文 ⑤（思考・認識）", level: "漢検3級", kanji: "先入観", reading: "せんにゅうかん", distractors: ["せんいりかん", "ぜんにゅうかん", "せんにゅかん"], meaning: "前もって頭の中に固定されてしまった思い込み。", example: "**先入観**を捨てて新しい角度から問題を考えよう。" },
  { id: "k_j3_045", category: "中3", unitOrder: 5, unit: "入試論説文 ⑤（思考・認識）", level: "漢検3級", kanji: "懐疑", reading: "かいぎ", distractors: ["がいぎ", "かいき", "けいぎ"], meaning: "本当にそうなのかと疑いの気持ちを持つこと。", example: "うわさをそのまま信じず**懐疑**的な目で確かめる。" },
  { id: "k_j3_046", category: "中3", unitOrder: 5, unit: "入試論説文 ⑤（思考・認識）", level: "漢検3級", kanji: "直感", reading: "ちょっかん", distractors: ["じょっかん", "ちょくかん", "ちょっがん"], meaning: "理屈で考えずに瞬間的にピンと感じ取ること。", example: "最初はこの答えだという**直感**がはたらいた。" },
  { id: "k_j3_047", category: "中3", unitOrder: 5, unit: "入試論説文 ⑤（思考・認識）", level: "漢検3級", kanji: "仮説", reading: "かせつ", distractors: ["がせつ", "かぜつ", "かっせつ"], meaning: "実験や調査の前に「こうではないか」と立てる仮の考え。", example: "まず**仮説**を立ててから実験で確かめる手順を学ぶ。" },
  { id: "k_j3_048", category: "中3", unitOrder: 5, unit: "入試論説文 ⑤（思考・認識）", level: "漢検3級", kanji: "誤解", reading: "ごかい", distractors: ["こかい", "ごがい", "ごうかい"], meaning: "事実や相手の気持ちを間違って受け取ってしまうこと。", example: "**誤解**が生じないように丁寧な言葉で伝えた。" },
  { id: "k_j3_049", category: "中3", unitOrder: 5, unit: "入試論説文 ⑤（思考・認識）", level: "漢検3級", kanji: "自覚", reading: "じかく", distractors: ["しかく", "ちかく", "じがく"], meaning: "自分の立場や責任を自分でしっかり意識すること。", example: "受験生としての**自覚**を持って毎日の学習に励む。" },
  { id: "k_j3_050", category: "中3", unitOrder: 5, unit: "入試論説文 ⑤（思考・認識）", level: "漢検3級", kanji: "盲点", reading: "もうてん", distractors: ["ぼうてん", "もてん", "もうでん"], meaning: "うっかり見落としやすい気づきにくいポイント。", example: "簡単な計算ほど**盲点**になりやすいので要注意だ。" },

  // ==========================================
  // 中3 06：漢検3級 熟語 ①（人柄・態度）（10語）
  // ==========================================
  { id: "k_j3_051", category: "中3", unitOrder: 6, unit: "漢検3級 熟語 ①（人柄・態度）", level: "漢検3級", kanji: "謙遜", reading: "けんそん", distractors: ["げんそん", "けんぞん", "けんしゅん"], meaning: "自分の力を自慢せず控えめにふるまうこと。", example: "素晴らしい実力があるのに彼はいつも**謙遜**している。" },
  { id: "k_j3_052", category: "中3", unitOrder: 6, unit: "漢検3級 熟語 ①（人柄・態度）", level: "漢検3級", kanji: "誠実", reading: "せいじつ", distractors: ["ぜいじつ", "せいしつ", "しょうじつ"], meaning: "うそやごまかしがなく真面目で真心があること。", example: "誰に対しても**誠実**な態度で接する人は信頼される。" },
  { id: "k_j3_053", category: "中3", unitOrder: 6, unit: "漢検3級 熟語 ①（人柄・態度）", level: "漢検3級", kanji: "寛容", reading: "かんよう", distractors: ["がんよう", "かんよ", "けんよう"], meaning: "心が広く、相手の失敗や違いを許して受け入れること。", example: "他人の小さなミスに対しても**寛容**でありたい。" },
  { id: "k_j3_054", category: "中3", unitOrder: 6, unit: "漢検3級 熟語 ①（人柄・態度）", level: "漢検3級", kanji: "頑固", reading: "がんこ", distractors: ["かんこ", "がんご", "けんこ"], meaning: "自分の考えをなかなか変えようとしない意地っ張りな様子。", example: "おじいさんは少し**頑固**だが、とても優しい人だ。" },
  { id: "k_j3_055", category: "中3", unitOrder: 6, unit: "漢検3級 熟語 ①（人柄・態度）", level: "漢検3級", kanji: "傲慢", reading: "ごうまん", distractors: ["こうまん", "ごまん", "ごうばん"], meaning: "思い上がって人を見下すような態度をとること。", example: "成功しても**傲慢**にならず感謝の心を忘れない。" },
  { id: "k_j3_056", category: "中3", unitOrder: 6, unit: "漢検3級 熟語 ①（人柄・態度）", level: "漢検3級", kanji: "勤勉", reading: "きんべん", distractors: ["ぎんべん", "きんぺん", "こんべん"], meaning: "仕事や勉強に真面目にコツコツ励むこと。", example: "毎日欠かさず復習を続ける**勤勉**な生徒だ。" },
  { id: "k_j3_057", category: "中3", unitOrder: 6, unit: "漢検3級 熟語 ①（人柄・態度）", level: "漢検3級", kanji: "温厚", reading: "おんこう", distractors: ["おんごう", "うんこう", "おこ"], meaning: "性格が穏やかで人当たりがとても優しいこと。", example: "**温厚**な人柄の先生なので誰でも気軽に相談できる。" },
  { id: "k_j3_058", category: "中3", unitOrder: 6, unit: "漢検3級 熟語 ①（人柄・態度）", level: "漢検3級", kanji: "率直", reading: "そっちょく", distractors: ["そくちょく", "ぞっちょく", "そっじき"], meaning: "隠し立てせず思ったことをありのままに言う様子。", example: "改善点があればぜひ**率直**な意見を聞かせてほしい。" },
  { id: "k_j3_059", category: "中3", unitOrder: 6, unit: "漢検3級 熟語 ①（人柄・態度）", level: "漢検3級", kanji: "几帳面", reading: "きちょうめん", distractors: ["ぎちょうめん", "きじょうめん", "きちょめん"], meaning: "細かいところまできちんとしていてだらしなさがない様子。", example: "**几帳面**な性格なのでノートがとても見やすく整理されている。" },
  { id: "k_j3_060", category: "中3", unitOrder: 6, unit: "漢検3級 熟語 ①（人柄・態度）", level: "漢検3級", kanji: "豪快", reading: "ごうかい", distractors: ["こうかい", "ごかい", "ごうがい"], meaning: "細かいことにこだわらず勢いよく気持ちのよい様子。", example: "彼はホームランを打ったあと**豪快**に笑った。" },

  // ==========================================
  // 中3 07：漢検3級 熟語 ②（行動・処理）（10語）
  // ==========================================
  { id: "k_j3_061", category: "中3", unitOrder: 7, unit: "漢検3級 熟語 ②（行動・処理）", level: "漢検3級", kanji: "陳列", reading: "ちんれつ", distractors: ["じんれつ", "ちれつ", "しんれつ"], meaning: "商品や展示物を見やすいように並べて飾ること。", example: "美術館のケースに古い焼き物が美しく**陳列**されている。" },
  { id: "k_j3_062", category: "中3", unitOrder: 7, unit: "漢検3級 熟語 ②（行動・処理）", level: "漢検3級", kanji: "醸造", reading: "じょうぞう", distractors: ["しょうぞう", "じょぞう", "じょうそう"], meaning: "米や大豆などを発酵させて醤油・味噌・酒などを作ること。", example: "この地域では昔から醤油の**醸造**がさかんだ。" },
  { id: "k_j3_063", category: "中3", unitOrder: 7, unit: "漢検3級 熟語 ②（行動・処理）", level: "漢検3級", kanji: "採取", reading: "さいしゅ", distractors: ["ざいしゅ", "さいじゅ", "せいしゅ"], meaning: "研究や利用のために自然から植物や標本などを採り集めること。", example: "川の水を**採取**して水質調査の実験を行った。" },
  { id: "k_j3_064", category: "中3", unitOrder: 7, unit: "漢検3級 熟語 ②（行動・処理）", level: "漢検3級", kanji: "廃棄", reading: "はいき", distractors: ["ばいき", "はいぎ", "ぱいき"], meaning: "不要になったものを捨てて処分すること。", example: "まだ食べられる食品の**廃棄**を減らす工夫をする。" },
  { id: "k_j3_065", category: "中3", unitOrder: 7, unit: "漢検3級 熟語 ②（行動・処理）", level: "漢検3級", kanji: "撤去", reading: "てっきょ", distractors: ["でっきょ", "てつきょ", "てっぎょ"], meaning: "設置されていた設備や障害物を取り払うこと。", example: "文化祭の終了後、全員でテントを素早く**撤去**した。" },
  { id: "k_j3_066", category: "中3", unitOrder: 7, unit: "漢検3級 熟語 ②（行動・処理）", level: "漢検3級", kanji: "添付", reading: "てんぷ", distractors: ["でんぷ", "てんぶ", "ちょうふ"], meaning: "書類やメールに別の資料やファイルを添えて付けること。", example: "メールに発表用のスライド資料を**添付**して送った。" },
  { id: "k_j3_067", category: "中3", unitOrder: 7, unit: "漢検3級 熟語 ②（行動・処理）", level: "漢検3級", kanji: "収集", reading: "しゅうしゅう", distractors: ["しゅしゅう", "じゅうしゅう", "しゅうじゅう"], meaning: "資料やデータ、趣味の品などをあちこちから集めること。", example: "レポートを書くために図書館で資料を**収集**した。" },
  { id: "k_j3_068", category: "中3", unitOrder: 7, unit: "漢検3級 熟語 ②（行動・処理）", level: "漢検3級", kanji: "遂行", reading: "すいこう", distractors: ["ずいこう", "すいごう", "しゅいこう"], meaning: "与えられた任務や計画を最後までやり遂げること。", example: "実行委員として自分の役割を責任もって**遂行**した。" },
  { id: "k_j3_069", category: "中3", unitOrder: 7, unit: "漢検3級 熟語 ②（行動・処理）", level: "漢検3級", kanji: "頒布", reading: "はんぷ", distractors: ["ばんぷ", "はんぶ", "ぱんぷ"], meaning: "冊子や案内などを広く人々に配り分けること。", example: "地域のイベント案内を町内会で広く**頒布**した。" },
  { id: "k_j3_070", category: "中3", unitOrder: 7, unit: "漢検3級 熟語 ②（行動・処理）", level: "漢検3級", kanji: "彫刻", reading: "ちょうこく", distractors: ["じょうこく", "ちょこく", "ちょうごく"], meaning: "木や石、金属などを彫り刻んで作品に仕上げること。", example: "レーザー加工機で木の板に緻密な**彫刻**を施した。" },

  // ==========================================
  // 中3 08：漢検3級 熟語 ③（心理・感情）（10語）
  // ==========================================
  { id: "k_j3_071", category: "中3", unitOrder: 8, unit: "漢検3級 熟語 ③（心理・感情）", level: "漢検3級", kanji: "憂鬱", reading: "ゆううつ", distractors: ["ゆうう", "ゆっうつ", "よううつ"], meaning: "心が晴れず、気がふさいで重い気持ちになること。", example: "雨の日が続くと少し**憂鬱**な気分になりやすい。" },
  { id: "k_j3_072", category: "中3", unitOrder: 8, unit: "漢検3級 熟語 ③（心理・感情）", level: "漢検3級", kanji: "執着", reading: "しゅうちゃく", distractors: ["しゅちゃく", "しつちゃく", "じゅうちゃく"], meaning: "一つの物事に強く心がとらわれて離れられないこと。", example: "過去の失敗に**執着**せず、次の一歩を踏み出そう。" },
  { id: "k_j3_073", category: "中3", unitOrder: 8, unit: "漢検3級 熟語 ③（心理・感情）", level: "漢検3級", kanji: "羨望", reading: "せんぼう", distractors: ["ぜんぼう", "せんもう", "しんぼう"], meaning: "他人のすぐれた点や境遇をうらやましいと思うこと。", example: "流暢に英語を話す先輩を**羨望**のまなざしで見た。" },
  { id: "k_j3_074", category: "中3", unitOrder: 8, unit: "漢検3級 熟語 ③（心理・感情）", level: "漢検3級", kanji: "憧憬", reading: "しょうけい", distractors: ["どうけい", "じょうけい", "しょけい"], meaning: "理想のものや遠い世界に強くあこがれること。（「どうけい」とも読む）", example: "幼いころから宇宙飛行士への**憧憬**を抱いていた。" },
  { id: "k_j3_075", category: "中3", unitOrder: 8, unit: "漢検3級 熟語 ③（心理・感情）", level: "漢検3級", kanji: "畏敬", reading: "いけい", distractors: ["いげい", "きけい", "ゆいけい"], meaning: "相手や自然の偉大さに恐れを抱きつつ深く敬うこと。", example: "雄大な山の姿を前にすると自然への**畏敬**の念がわく。" },
  { id: "k_j3_076", category: "中3", unitOrder: 8, unit: "漢検3級 熟語 ③（心理・感情）", level: "漢検3級", kanji: "感慨", reading: "かんがい", distractors: ["がんがい", "かんかい", "けんがい"], meaning: "過去の歩みなどを思い返してしみじみと深く感じ入ること。", example: "卒業式で3年間を振り返り、**感慨**深い気持ちになった。" },
  { id: "k_j3_077", category: "中3", unitOrder: 8, unit: "漢検3級 熟語 ③（心理・感情）", level: "漢検3級", kanji: "驚愕", reading: "きょうがく", distractors: ["ぎょうがく", "きょがく", "きょうかく"], meaning: "信じられないほどひどく驚くこと。", example: "鮮やかな暗算のスピードを見てクラス全員が**驚愕**した。" },
  { id: "k_j3_078", category: "中3", unitOrder: 8, unit: "漢検3級 熟語 ③（心理・感情）", level: "漢検3級", kanji: "哀愁", reading: "あいしゅう", distractors: ["かいしゅう", "あいじゅう", "あしゅう"], meaning: "もの悲しくしみじみとした寂しさ。", example: "秋の夕暮れにはどこか**哀愁**が漂っている。" },
  { id: "k_j3_079", category: "中3", unitOrder: 8, unit: "漢検3級 熟語 ③（心理・感情）", level: "漢検3級", kanji: "陶酔", reading: "とうすい", distractors: ["どうすい", "とすい", "とうずい"], meaning: "音楽や美しさにうっとりと心を奪われること。", example: "美しいピアノの旋律に観客たちはすっかり**陶酔**した。" },
  { id: "k_j3_080", category: "中3", unitOrder: 8, unit: "漢検3級 熟語 ③（心理・感情）", level: "漢検3級", kanji: "決意", reading: "けつい", distractors: ["げつい", "けっい", "けつぎ"], meaning: "こうしようと心を固く決めること。", example: "志望校合格に向けて毎日勉強すると**決意**を新たにした。" },

  // ==========================================
  // 中3 09：漢検3級 熟語 ④（空間・範囲）（10語）
  // ==========================================
  { id: "k_j3_081", category: "中3", unitOrder: 9, unit: "漢検3級 熟語 ④（空間・範囲）", level: "漢検3級", kanji: "領域", reading: "りょういき", distractors: ["りょいき", "りょうぎ", "ろういき"], meaning: "ある分野や勢力が及ぶ一定の範囲。", example: "AIは医療や教育などさまざまな**領域**で活躍している。" },
  { id: "k_j3_082", category: "中3", unitOrder: 9, unit: "漢検3級 熟語 ④（空間・範囲）", level: "漢検3級", kanji: "境界", reading: "きょうかい", distractors: ["ぎょうかい", "きょかい", "きょうがい"], meaning: "二つの土地や領域を分けるさかいめ。", example: "この川が隣の市との**境界**になっている。" },
  { id: "k_j3_083", category: "中3", unitOrder: 9, unit: "漢検3級 熟語 ④（空間・範囲）", level: "漢検3級", kanji: "範囲", reading: "はんい", distractors: ["ばんい", "ぱんい", "はいい"], meaning: "物事が及ぶ一定の広がりやくぎり。", example: "期末テストの出題**範囲**をカレンダーにメモした。" },
  { id: "k_j3_084", category: "中3", unitOrder: 9, unit: "漢検3級 熟語 ④（空間・範囲）", level: "漢検3級", kanji: "全域", reading: "ぜんいき", distractors: ["せんいき", "ぜんぎ", "ぜにき"], meaning: "その地域や範囲のすみずみまで全体。", example: "明日は兵庫県**全域**で晴れの予報が出ている。" },
  { id: "k_j3_085", category: "中3", unitOrder: 9, unit: "漢検3級 熟語 ④（空間・範囲）", level: "漢検3級", kanji: "局所", reading: "きょくしょ", distractors: ["ぎょくしょ", "きょくじょ", "きょしょ"], meaning: "全体の中のごく限られた一部の場所。", example: "夕方は**局所**的に激しい雨が降るおそれがある。" },
  { id: "k_j3_086", category: "中3", unitOrder: 9, unit: "漢検3級 熟語 ④（空間・範囲）", level: "漢検3級", kanji: "広範", reading: "こうはん", distractors: ["ごうはん", "こはん", "こうばん"], meaning: "範囲がとても広く多方面にわたる様子。", example: "入試では小中学校の**広範**な知識が問われる。" },
  { id: "k_j3_087", category: "中3", unitOrder: 9, unit: "漢検3級 熟語 ④（空間・範囲）", level: "漢検3級", kanji: "隣接", reading: "りんせつ", distractors: ["にんせつ", "りんぜつ", "りせつ"], meaning: "すぐ隣にぴったり接して並んでいること。", example: "駅のすぐ北側に大きな公園が**隣接**している。" },
  { id: "k_j3_088", category: "中3", unitOrder: 9, unit: "漢検3級 熟語 ④（空間・範囲）", level: "漢検3級", kanji: "隔絶", reading: "かくぜつ", distractors: ["がくぜつ", "かくせつ", "かっぜつ"], meaning: "遠くへだたり、つながりが断たれていること。", example: "山奥の村は雪で一時的に外界から**隔絶**された。" },
  { id: "k_j3_089", category: "中3", unitOrder: 9, unit: "漢検3級 熟語 ④（空間・範囲）", level: "漢検3級", kanji: "密集", reading: "みっしゅう", distractors: ["みつしゅう", "みっじゅう", "びっしゅう"], meaning: "多くの人や建物がすき間なくぎっしり集まること。", example: "駅前には商店やマンションが**密集**している。" },
  { id: "k_j3_090", category: "中3", unitOrder: 9, unit: "漢検3級 熟語 ④（空間・範囲）", level: "漢検3級", kanji: "点在", reading: "てんざい", distractors: ["でんざい", "てんさい", "てざい"], meaning: "あちこちに離れてぽつぽつと存在していること。", example: "瀬戸内海には大小さまざまな島が**点在**している。" },

  // ==========================================
  // 中3 10：漢検3級 熟語 ⑤（時間・継続）（10語）
  // ==========================================
  { id: "k_j3_091", category: "中3", unitOrder: 10, unit: "漢検3級 熟語 ⑤（時間・継続）", level: "漢検3級", kanji: "恒久", reading: "こうきゅう", distractors: ["ごうきゅう", "こきゅう", "こうぎゅう"], meaning: "いつまでも変わることなく長く続くこと。", example: "世界中の人々が**恒久**の平和を願い続けている。" },
  { id: "k_j3_092", category: "中3", unitOrder: 10, unit: "漢検3級 熟語 ⑤（時間・継続）", level: "漢検3級", kanji: "暫定", reading: "ざんてい", distractors: ["さんてい", "ざんでい", "ぜんてい"], meaning: "正式に決まるまでの間、仮に定めておくこと。", example: "本番のルールが決まるまで**暫定**的な基準で進める。" },
  { id: "k_j3_093", category: "中3", unitOrder: 10, unit: "漢検3級 熟語 ⑤（時間・継続）", level: "漢検3級", kanji: "頻繁", reading: "ひんぱん", distractors: ["びんぱん", "ひんばん", "ひんはん"], meaning: "短い間隔で何度もくり返し起こること。", example: "試験前は質問のために職員室へ**頻繁**に通った。" },
  { id: "k_j3_094", category: "中3", unitOrder: 10, unit: "漢検3級 熟語 ⑤（時間・継続）", level: "漢検3級", kanji: "即時", reading: "そくじ", distractors: ["ぞくじ", "そくし", "しょくじ"], meaning: "その場ですぐに時間を置かずに行うこと。", example: "答えを選ぶと**即時**に解説が表示される仕組みだ。" },
  { id: "k_j3_095", category: "中3", unitOrder: 10, unit: "漢検3級 熟語 ⑤（時間・継続）", level: "漢検3級", kanji: "持続", reading: "じぞく", distractors: ["しぞく", "じそく", "ちぞく"], meaning: "同じ状態や取り組みを長く保ち続けること。", example: "**持続**可能な社会を目指してリサイクルに取り組む。" },
  { id: "k_j3_096", category: "中3", unitOrder: 10, unit: "漢検3級 熟語 ⑤（時間・継続）", level: "漢検3級", kanji: "刹那", reading: "せつな", distractors: ["ぜつな", "さつな", "せつだ"], meaning: "きわめて短いほんの一瞬の時間。", example: "花火が夜空に咲いて消える**刹那**の美しさに見入った。" },
  { id: "k_j3_097", category: "中3", unitOrder: 10, unit: "漢検3級 熟語 ⑤（時間・継続）", level: "漢検3級", kanji: "悠久", reading: "ゆうきゅう", distractors: ["ゆっきゅう", "ようきゅう", "ゆうぎゅう"], meaning: "果てしなく長い年月が続く様子。", example: "古墳の前に立つと**悠久**の歴史の流れを感じる。" },
  { id: "k_j3_098", category: "中3", unitOrder: 10, unit: "漢検3級 熟語 ⑤（時間・継続）", level: "漢検3級", kanji: "中断", reading: "ちゅうだん", distractors: ["じゅうだん", "ちゅだん", "ちゅうたん"], meaning: "続けていたことを途中で一時的に止めること。", example: "雷が鳴り始めたため屋外の試合を**中断**した。" },
  { id: "k_j3_099", category: "中3", unitOrder: 10, unit: "漢検3級 熟語 ⑤（時間・継続）", level: "漢検3級", kanji: "延期", reading: "えんき", distractors: ["えんぎ", "いんき", "のびき"], meaning: "予定していた日取りを後の日へ延ばすこと。", example: "台風のため体育祭は来週の月曜日へ**延期**された。" },
  { id: "k_j3_100", category: "中3", unitOrder: 10, unit: "漢検3級 熟語 ⑤（時間・継続）", level: "漢検3級", kanji: "永遠", reading: "えいえん", distractors: ["けいえん", "えいねん", "いえん"], meaning: "始まりも終わりもなく果てしなく続くこと。", example: "仲間と過ごした夏の思い出は**永遠**の宝物だ。" },

  // ==========================================
  // 中3 11：漢検3級 訓読み ①（動詞）（10語）
  // ==========================================
  { id: "k_j3_101", category: "中3", unitOrder: 11, unit: "漢検3級 訓読み ①（動詞）", level: "漢検3級", kanji: "培う", reading: "つちかう", distractors: ["やしなう", "おぎなう", "うしなう"], meaning: "長い時間をかけて力や精神をしっかり育て上げること。", example: "毎日のトレーニングで揺るぎない基礎力を**培う**。" },
  { id: "k_j3_102", category: "中3", unitOrder: 11, unit: "漢検3級 訓読み ①（動詞）", level: "漢検3級", kanji: "損なう", reading: "そこなう", distractors: ["まかなう", "おぎなう", "あつかう"], meaning: "健康や信頼、価値などを傷つけて悪くすること。", example: "睡眠を削って勉強するとかえって健康を**損なう**。" },
  { id: "k_j3_103", category: "中3", unitOrder: 11, unit: "漢検3級 訓読み ①（動詞）", level: "漢検3級", kanji: "賄う", reading: "まかなう", distractors: ["そこなう", "つちかう", "うやまう"], meaning: "必要な費用やエネルギー、食事などをやりくりして用意すること。", example: "屋根の太陽光パネルで家の電気の一部を**賄う**。" },
  { id: "k_j3_104", category: "中3", unitOrder: 11, unit: "漢検3級 訓読み ①（動詞）", level: "漢検3級", kanji: "企てる", reading: "くわだてる", distractors: ["たてる", "そだてる", "かなてる"], meaning: "新しい計画や作戦を心の中で考えて実行しようとする。", example: "クラスのみんなを驚かせる楽しい企画を**企てる**。" },
  { id: "k_j3_105", category: "中3", unitOrder: 11, unit: "漢検3級 訓読み ①（動詞）", level: "漢検3級", kanji: "覆す", reading: "くつがえす", distractors: ["おおうす", "かえす", "ひっくりかえす"], meaning: "これまでの常識や予想、判定などを根底からひっくり返すこと。", example: "下馬評を**覆す**見事な逆転勝利を収めた。" },
  { id: "k_j3_106", category: "中3", unitOrder: 11, unit: "漢検3級 訓読み ①（動詞）", level: "漢検3級", kanji: "紛れる", reading: "まぎれる", distractors: ["ながれる", "わかれる", "みだれる"], meaning: "他のものに混じって見分けがつかなくなる。気がそれる。", example: "音楽を聴いていると少しだけ緊張が**紛れる**。" },
  { id: "k_j3_107", category: "中3", unitOrder: 11, unit: "漢検3級 訓読み ①（動詞）", level: "漢検3級", kanji: "費える", reading: "ついえる", distractors: ["たえる", "きえる", "こえる"], meaning: "望みや計画がむだになって消えてしまうこと。", example: "最後まであきらめなければ望みは決して**費える**ことはない。" },
  { id: "k_j3_108", category: "中3", unitOrder: 11, unit: "漢検3級 訓読み ①（動詞）", level: "漢検3級", kanji: "赴く", reading: "おもむく", distractors: ["かたむく", "そむく", "みちびく"], meaning: "目的を持ってその場所へ出向いていくこと。", example: "国際交流のために生徒たちと台湾へ**赴く**。" },
  { id: "k_j3_109", category: "中3", unitOrder: 11, unit: "漢検3級 訓読み ①（動詞）", level: "漢検3級", kanji: "賜る", reading: "たまわる", distractors: ["あつまる", "うけたまわる", "きわまる"], meaning: "目上の人や団体から賞や言葉などをいただくこと。", example: "全国大会で栄誉ある賞を**賜る**ことができた。" },
  { id: "k_j3_110", category: "中3", unitOrder: 11, unit: "漢検3級 訓読み ①（動詞）", level: "漢検3級", kanji: "購う", reading: "あがなう", distractors: ["おぎなう", "うしなう", "かなう"], meaning: "代金を払って品物を買い求めること。", example: "古書店でずっと探していた歴史書を**購う**。" },

  // ==========================================
  // 中3 12：漢検3級 訓読み ②（動詞）（10語）
  // ==========================================
  { id: "k_j3_111", category: "中3", unitOrder: 12, unit: "漢検3級 訓読み ②（動詞）", level: "漢検3級", kanji: "脅かす", reading: "おびやかす", distractors: ["おどろかす", "まどわす", "さわがす"], meaning: "安全や平和を危うくして不安にさせること。", example: "異常気象が世界の食料生産を**脅かす**恐れがある。" },
  { id: "k_j3_112", category: "中3", unitOrder: 12, unit: "漢検3級 訓読み ②（動詞）", level: "漢検3級", kanji: "妨げる", reading: "さまたげる", distractors: ["たすける", "ささげる", "ひろげる"], meaning: "物事がスムーズに進むのをじゃますること。", example: "スマホの通知は勉強の集中力を**妨げる**原因になる。" },
  { id: "k_j3_113", category: "中3", unitOrder: 12, unit: "漢検3級 訓読み ②（動詞）", level: "漢検3級", kanji: "陥る", reading: "おちいる", distractors: ["いる", "おこたる", "たよる"], meaning: "よくない状態や困難な状況にはまり込んでしまうこと。", example: "油断していると計算ミスのわなに**陥る**ことがある。" },
  { id: "k_j3_114", category: "中3", unitOrder: 12, unit: "漢検3級 訓読み ②（動詞）", level: "漢検3級", kanji: "携える", reading: "たずさえる", distractors: ["そなえる", "ととのえる", "かなえる"], meaning: "手や身につけて持ち運ぶこと。人を連れて行くこと。", example: "カメラを**携える**ようにして町を散策した。" },
  { id: "k_j3_115", category: "中3", unitOrder: 12, unit: "漢検3級 訓読み ②（動詞）", level: "漢検3級", kanji: "潤す", reading: "うるおす", distractors: ["ながす", "こわす", "うつす"], meaning: "乾いたものに水分を与えること。心や生活を豊かにすること。", example: "冷たい麦茶を飲んで乾いたのどを**潤す**。" },
  { id: "k_j3_116", category: "中3", unitOrder: 12, unit: "漢検3級 訓読み ②（動詞）", level: "漢検3級", kanji: "促す", reading: "うながす", distractors: ["そくす", "ながす", "たがやす"], meaning: "相手の行動や成長を後押しして進めること。", example: "適度な運動は体内の血行を**促す**効果がある。" },
  { id: "k_j3_117", category: "中3", unitOrder: 12, unit: "漢検3級 訓読み ②（動詞）", level: "漢検3級", kanji: "施す", reading: "ほどこす", distractors: ["おこす", "のこす", "さがす"], meaning: "工夫や処置などを実際に行うこと。", example: "玄関の段差に安全な手すりをつける工夫を**施す**。" },
  { id: "k_j3_118", category: "中3", unitOrder: 12, unit: "漢検3級 訓読み ②（動詞）", level: "漢検3級", kanji: "凌ぐ", reading: "しのぐ", distractors: ["ふせぐ", "つなぐ", "そそぐ"], meaning: "苦しさや暑さを耐え抜くこと。他のものを上回ること。", example: "うちわと冷たいお茶で真夏の暑さを**凌ぐ**。" },
  { id: "k_j3_119", category: "中3", unitOrder: 12, unit: "漢検3級 訓読み ②（動詞）", level: "漢検3級", kanji: "紡ぐ", reading: "つむぐ", distractors: ["ふせぐ", "かつぐ", "つなぐ"], meaning: "綿や繭から糸を引き出すこと。言葉や物語を丁寧に作り上げること。", example: "卒業生への思いを込めて新しい歌詞を**紡ぐ**。" },
  { id: "k_j3_120", category: "中3", unitOrder: 12, unit: "漢検3級 訓読み ②（動詞）", level: "漢検3級", kanji: "仰ぐ", reading: "あおぐ", distractors: ["ふせぐ", "しのぐ", "つなぐ"], meaning: "上を見上げること。教えや助けを求めること。", example: "わからない問題があれば遠慮せず先生の教えを**仰ぐ**。" },

  // ==========================================
  // 中3 13：漢検3級 訓読み ③（形容詞・名詞）（10語）
  // ==========================================
  { id: "k_j3_121", category: "中3", unitOrder: 13, unit: "漢検3級 訓読み ③（形容詞・名詞）", level: "漢検3級", kanji: "乏しい", reading: "とぼしい", distractors: ["まずしい", "さびしい", "むなしい"], meaning: "必要な量や内容が十分に足りていない様子。", example: "経験が**乏しい**分野ほどまずは基礎から学ぼう。" },
  { id: "k_j3_122", category: "中3", unitOrder: 13, unit: "漢検3級 訓読み ③（形容詞・名詞）", level: "漢検3級", kanji: "著しい", reading: "いちじるしい", distractors: ["あたらしい", "うつくしい", "たくましい"], meaning: "変化や進歩の度合いが誰の目にもはっきり目立つ様子。", example: "この1年で彼の英語力は**著しい**伸びを見せた。" },
  { id: "k_j3_123", category: "中3", unitOrder: 13, unit: "漢検3級 訓読み ③（形容詞・名詞）", level: "漢検3級", kanji: "潔い", reading: "いさぎよい", distractors: ["きよい", "つよい", "するどい"], meaning: "未練や言い訳がなく態度がすっきりしている様子。", example: "負けを素直に認めて相手を称える姿が**潔い**。" },
  { id: "k_j3_124", category: "中3", unitOrder: 13, unit: "漢検3級 訓読み ③（形容詞・名詞）", level: "漢検3級", kanji: "疎い", reading: "うとい", distractors: ["おそい", "あさい", "かたい"], meaning: "その分野の知識や事情にあまり詳しくない様子。", example: "最新の流行には少し**疎い**ので友だちに聞いた。" },
  { id: "k_j3_125", category: "中3", unitOrder: 13, unit: "漢検3級 訓読み ③（形容詞・名詞）", level: "漢検3級", kanji: "趣", reading: "おもむき", distractors: ["しゅ", "むき", "こころき"], meaning: "しみじみと感じられる風情や味わい、意味合い。", example: "古い木造の校舎には独特の**趣**がある。" },
  { id: "k_j3_126", category: "中3", unitOrder: 13, unit: "漢検3級 訓読み ③（形容詞・名詞）", level: "漢検3級", kanji: "賢い", reading: "かしこい", distractors: ["きびしい", "するどい", "たかい"], meaning: "頭がよく判断力にすぐれている様子。", example: "時間の使い方を工夫する**賢い**勉強法を身につけた。" },
  { id: "k_j3_127", category: "中3", unitOrder: 13, unit: "漢検3級 訓読み ③（形容詞・名詞）", level: "漢検3級", kanji: "尊い", reading: "とうとい", distractors: ["たかい", "おおい", "とおい"], meaning: "何ものにも代えがたいほど価値が高く立派な様子。", example: "日々の小さな努力の積み重ねこそ最も**尊い**。" },
  { id: "k_j3_128", category: "中3", unitOrder: 13, unit: "漢検3級 訓読み ③（形容詞・名詞）", level: "漢検3級", kanji: "儚い", reading: "はかない", distractors: ["せつない", "すくない", "おさない"], meaning: "もろく消えやすく、長く続かない様子。", example: "桜の花は美しく咲いてすぐ散るからこそ**儚い**。" },
  { id: "k_j3_129", category: "中3", unitOrder: 13, unit: "漢検3級 訓読み ③（形容詞・名詞）", level: "漢検3級", kanji: "誉れ", reading: "ほまれ", distractors: ["あこがれ", "わかれ", "めぐれ"], meaning: "世間から高く評価される名誉や誇り。", example: "全国大会で受賞したことは学校の大きな**誉れ**だ。" },
  { id: "k_j3_130", category: "中3", unitOrder: 13, unit: "漢検3級 訓読み ③（形容詞・名詞）", level: "漢検3級", kanji: "礎", reading: "いしずえ", distractors: ["もと", "かまえ", "そなえ"], meaning: "建物の土台石。転じて物事を支える大切な基礎。", example: "小中学校での学びが将来の大きな夢の**礎**になる。" },

  // ==========================================
  // 中3 14：漢検3級 誤読注意（入試頻出）（10語）
  // ==========================================
  { id: "k_j3_131", category: "中3", unitOrder: 14, unit: "漢検3級 誤読注意（入試頻出）", level: "漢検3級", kanji: "月極", reading: "つきぎめ", distractors: ["げっきょく", "つききょく", "げつぎめ"], meaning: "1か月単位で契約や料金を決めること。", example: "駅の近くに**月極**の駐輪場が新しくできた。" },
  { id: "k_j3_132", category: "中3", unitOrder: 14, unit: "漢検3級 誤読注意（入試頻出）", level: "漢検3級", kanji: "凡例", reading: "はんれい", distractors: ["ぼんれい", "ふつれい", "ばんれい"], meaning: "辞書や地図などの最初に書かれている記号の使い方や説明。", example: "地図帳の**凡例**を見て地図記号の意味を確かめた。" },
  { id: "k_j3_133", category: "中3", unitOrder: 14, unit: "漢検3級 誤読注意（入試頻出）", level: "漢検3級", kanji: "既成", reading: "きせい", distractors: ["がいせい", "ぎせい", "けいせい"], meaning: "すでに以前からできあがっていること。", example: "**既成**の枠にとらわれず自由な発想で考える。" },
  { id: "k_j3_134", category: "中3", unitOrder: 14, unit: "漢検3級 誤読注意（入試頻出）", level: "漢検3級", kanji: "更迭", reading: "こうてつ", distractors: ["こうそう", "さらてつ", "ごうてつ"], meaning: "役職にある人を別の人に代えること。", example: "新聞で大臣の**更迭**についての記事を読んだ。" },
  { id: "k_j3_135", category: "中3", unitOrder: 14, unit: "漢検3級 誤読注意（入試頻出）", level: "漢検3級", kanji: "遊説", reading: "ゆうぜい", distractors: ["ゆうせつ", "あそびせつ", "ゆぜい"], meaning: "選挙などで自分の意見を訴えるために各地を回って演説すること。", example: "候補者が駅前で選挙の**遊説**を行っている。" },
  { id: "k_j3_136", category: "中3", unitOrder: 14, unit: "漢検3級 誤読注意（入試頻出）", level: "漢検3級", kanji: "健脚", reading: "けんきゃく", distractors: ["けんあし", "すこあし", "げんきゃく"], meaning: "長い距離を歩いても疲れにくい丈夫な足腰。", example: "毎日歩いて通学しているのでクラス一番の**健脚**だ。" },
  { id: "k_j3_137", category: "中3", unitOrder: 14, unit: "漢検3級 誤読注意（入試頻出）", level: "漢検3級", kanji: "悪寒", reading: "おかん", distractors: ["あくかん", "わるかん", "あかん"], meaning: "熱が出る前などに体がぞくぞくと寒気を感じること。", example: "夕方から**悪寒**がするので早めに布団に入った。" },
  { id: "k_j3_138", category: "中3", unitOrder: 14, unit: "漢検3級 誤読注意（入試頻出）", level: "漢検3級", kanji: "完遂", reading: "かんすい", distractors: ["かんつい", "かんずい", "がんすい"], meaning: "計画や仕事を途中で投げ出さず最後までやり遂げること。", example: "英単語の全単元制覇を見事に**完遂**した。" },
  { id: "k_j3_139", category: "中3", unitOrder: 14, unit: "漢検3級 誤読注意（入試頻出）", level: "漢検3級", kanji: "固執", reading: "こしゅう", distractors: ["こしつ", "ごしゅう", "こじつ"], meaning: "自分の意見ややり方に強くこだわって譲らないこと。（「こしつ」とも読む）", example: "古いやり方に**固執**せず、よい方法は積極的に取り入れる。" },
  { id: "k_j3_140", category: "中3", unitOrder: 14, unit: "漢検3級 誤読注意（入試頻出）", level: "漢検3級", kanji: "相違", reading: "そうい", distractors: ["あいい", "しょうい", "ぞうい"], meaning: "二つのものが違っていて一致しないこと。", example: "二つの資料の内容に大きな**相違**点が見つかった。" },

  // ==========================================
  // 中3 15：高校入試・漢検3級 総仕上げ（10語）
  // ==========================================
  { id: "k_j3_141", category: "中3", unitOrder: 15, unit: "高校入試・漢検3級 総仕上げ", level: "漢検3級", kanji: "網膜", reading: "もうまく", distractors: ["あみまく", "おうまく", "ぼうまく"], meaning: "目の奥にあり、光を感じ取って映像を脳へ送る薄い膜。", example: "理科で目のしくみと**網膜**の働きを学習した。" },
  { id: "k_j3_142", category: "中3", unitOrder: 15, unit: "高校入試・漢検3級 総仕上げ", level: "漢検3級", kanji: "斬新", reading: "ざんしん", distractors: ["さんしん", "きしん", "ざんじん"], meaning: "これまでにないほど際立って新しいこと。", example: "ゲーム感覚で漢字を学ぶ**斬新**なアイデアが好評だ。" },
  { id: "k_j3_143", category: "中3", unitOrder: 15, unit: "高校入試・漢検3級 総仕上げ", level: "漢検3級", kanji: "簡素", reading: "かんそ", distractors: ["がんそ", "かんぞ", "けんそ"], meaning: "余計な飾りがなくシンプルで質素な様子。", example: "**簡素**で使いやすい画面ほど毎日続けやすい。" },
  { id: "k_j3_144", category: "中3", unitOrder: 15, unit: "高校入試・漢検3級 総仕上げ", level: "漢検3級", kanji: "顕彰", reading: "けんしょう", distractors: ["げんしょう", "けんじょう", "けんしょ"], meaning: "すぐれた功績や善い行いを広く世間にたたえて知らせること。", example: "地域貢献を続けたボランティア団体を**顕彰**する。" },
  { id: "k_j3_145", category: "中3", unitOrder: 15, unit: "高校入試・漢検3級 総仕上げ", level: "漢検3級", kanji: "刷新", reading: "さっしん", distractors: ["ざっしん", "さつしん", "さっじん"], meaning: "古い体制やデザインを一新して新しくすること。", example: "新学期に向けて学習計画を**刷新**した。" },
  { id: "k_j3_146", category: "中3", unitOrder: 15, unit: "高校入試・漢検3級 総仕上げ", level: "漢検3級", kanji: "邁進", reading: "まいしん", distractors: ["ばいしん", "まんしん", "めいしん"], meaning: "わき目もふらず目標に向かってまっすぐ突き進むこと。", example: "志望校合格という目標に向かって力強く**邁進**する。" },
  { id: "k_j3_147", category: "中3", unitOrder: 15, unit: "高校入試・漢検3級 総仕上げ", level: "漢検3級", kanji: "洗練", reading: "せんれん", distractors: ["ぜんれん", "せんねん", "せれん"], meaning: "余分なものがそぎ落とされ、気品と美しさがあること。", example: "何度も推敲を重ねて**洗練**された文章に仕上げた。" },
  { id: "k_j3_148", category: "中3", unitOrder: 15, unit: "高校入試・漢検3級 総仕上げ", level: "漢検3級", kanji: "確固", reading: "かっこ", distractors: ["がっこ", "かくこ", "かっご"], meaning: "しっかり定まっていて少しも揺らがない様子。", example: "基礎を固めて**確固**たる実力を身につけよう。" },
  { id: "k_j3_149", category: "中3", unitOrder: 15, unit: "高校入試・漢検3級 総仕上げ", level: "漢検3級", kanji: "飛躍", reading: "ひやく", distractors: ["びやく", "とびやく", "ひぎゃく"], meaning: "これまでの水準を大きく超えて目覚ましく成長すること。", example: "中3の総復習を終えて高校への大きな**飛躍**につなげる。" },
  { id: "k_j3_150", category: "中3", unitOrder: 15, unit: "高校入試・漢検3級 総仕上げ", level: "漢検3級", kanji: "栄冠", reading: "えいかん", distractors: ["えいがん", "けいかん", "えかん"], meaning: "優勝や合格など、努力の末に勝ち取る名誉ある成果。", example: "最後まで粘り強く戦い抜き、見事に**栄冠**を手にした。" }
  ,
  // ==========================================
  // 特訓 01：四字熟語 ①（努力・目標）（10語）
  // ==========================================
  { id: "k_sp_001", category: "特訓", unitOrder: 1, unit: "四字熟語 ①（努力・目標）", level: "特訓", kanji: "試行錯誤", reading: "しこうさくご", distractors: ["しこうざくご", "じこうさくご", "しこさくご"], meaning: "何度も試して失敗しながら、少しずつよい方法を見つけ出すこと。", example: "**試行錯誤**を重ねてついにプログラムが完成した。" },
  { id: "k_sp_002", category: "特訓", unitOrder: 1, unit: "四字熟語 ①（努力・目標）", level: "特訓", kanji: "初志貫徹", reading: "しょしかんてつ", distractors: ["しょじかんてつ", "しょうしかんてつ", "しょしがんでつ"], meaning: "最初に心に決めた志や目標を最後までやり通すこと。", example: "志望校合格まで**初志貫徹**の気持ちで努力を続ける。" },
  { id: "k_sp_003", category: "特訓", unitOrder: 1, unit: "四字熟語 ①（努力・目標）", level: "特訓", kanji: "切磋琢磨", reading: "せっさたくま", distractors: ["せつさたくま", "せっさだくま", "ぜっさたくま"], meaning: "仲間どうしで励まし合い、競い合って互いに向上すること。", example: "同じ目標を持つ友だちと**切磋琢磨**しながら学ぶ。" },
  { id: "k_sp_004", category: "特訓", unitOrder: 1, unit: "四字熟語 ①（努力・目標）", level: "特訓", kanji: "七転八起", reading: "しちてんはっき", distractors: ["しちてんばっき", "ななてんはっき", "しちでんはっき"], meaning: "何度失敗してもくじけず立ち上がって挑戦し続けること。", example: "テストで間違えても**七転八起**の精神で解き直す。" },
  { id: "k_sp_005", category: "特訓", unitOrder: 1, unit: "四字熟語 ①（努力・目標）", level: "特訓", kanji: "不撓不屈", reading: "ふとうふくつ", distractors: ["ぶとうふくつ", "ふどうふくつ", "ふとうぶくつ"], meaning: "どんな困難に出会っても決して心が折れず立ち向かうこと。", example: "**不撓不屈**の努力が実を結び、見事に全国大会へ進んだ。" },
  { id: "k_sp_006", category: "特訓", unitOrder: 1, unit: "四字熟語 ①（努力・目標）", level: "特訓", kanji: "一意専心", reading: "いちいせんしん", distractors: ["いちいぜんしん", "いっいせんしん", "ひとこころせんしん"], meaning: "わき目もふらず、心を一つにしてそのことだけに集中すること。", example: "本番までの1か月間は**一意専心**に練習へ打ち込んだ。" },
  { id: "k_sp_007", category: "特訓", unitOrder: 1, unit: "四字熟語 ①（努力・目標）", level: "特訓", kanji: "日進月歩", reading: "にっしんげっぽ", distractors: ["にっしんげつほ", "にちしんげっぽ", "にっじんげっぽ"], meaning: "毎日・毎月たえまなく急速に進歩していくこと。", example: "AIや通信の技術は**日進月歩**の勢いで進化している。" },
  { id: "k_sp_008", category: "特訓", unitOrder: 1, unit: "四字熟語 ①（努力・目標）", level: "特訓", kanji: "大器晩成", reading: "たいきばんせい", distractors: ["だいきばんせい", "たいきまんせい", "たいぎばんせい"], meaning: "本当に大きな才能を持つ人は、時間をかけて遅れて成功すること。", example: "あせらずコツコツ力を蓄える**大器晩成**のタイプだ。" },
  { id: "k_sp_009", category: "特訓", unitOrder: 1, unit: "四字熟語 ①（努力・目標）", level: "特訓", kanji: "臥薪嘗胆", reading: "がしんしょうたん", distractors: ["かしんしょうたん", "がしんじょうたん", "がじんしょうたん"], meaning: "目的を果たすために長い間つらい苦労を耐え忍ぶこと。", example: "昨年の悔しさをバネに**臥薪嘗胆**の思いで練習した。" },
  { id: "k_sp_010", category: "特訓", unitOrder: 1, unit: "四字熟語 ①（努力・目標）", level: "特訓", kanji: "有言実行", reading: "ゆうげんじっこう", distractors: ["ゆげんじっこう", "ゆうけんじっこう", "ゆうげんしっこう"], meaning: "自分で口に出して約束したことを必ずやり遂げること。", example: "毎日10分勉強すると宣言し、**有言実行**で続けている。" },

  // ==========================================
  // 特訓 02：四字熟語 ②（判断・対応）（10語）
  // ==========================================
  { id: "k_sp_011", category: "特訓", unitOrder: 2, unit: "四字熟語 ②（判断・対応）", level: "特訓", kanji: "臨機応変", reading: "りんきおうへん", distractors: ["りんぎおうへん", "りんきおへん", "にんきおうへん"], meaning: "その場の状況に合わせて最もよいやり方に素早く切り替えること。", example: "急な雨で予定が変わったが、**臨機応変**に対応できた。" },
  { id: "k_sp_012", category: "特訓", unitOrder: 2, unit: "四字熟語 ②（判断・対応）", level: "特訓", kanji: "単刀直入", reading: "たんとうちょくにゅう", distractors: ["だんとうちょくにゅう", "たんとちょくにゅう", "たんとうじきにゅう"], meaning: "前置きを省いて、いきなり話の本題に入ること。", example: "時間が限られているので**単刀直入**に結論から話します。" },
  { id: "k_sp_013", category: "特訓", unitOrder: 2, unit: "四字熟語 ②（判断・対応）", level: "特訓", kanji: "優柔不断", reading: "ゆうじゅうふだん", distractors: ["ゆじゅうふだん", "ゆうしゅうふだん", "ゆうじゅうぶだん"], meaning: "あれこれ迷ってなかなか決断できないこと。", example: "メニューの前で**優柔不断**になり、なかなか決められない。" },
  { id: "k_sp_014", category: "特訓", unitOrder: 2, unit: "四字熟語 ②（判断・対応）", level: "特訓", kanji: "自業自得", reading: "じごうじとく", distractors: ["じぎょうじとく", "しごうじとく", "じごうじどく"], meaning: "自分のよくない行いの報いを自分自身で受けること。", example: "宿題を後回しにして徹夜になったのは**自業自得**だ。" },
  { id: "k_sp_015", category: "特訓", unitOrder: 2, unit: "四字熟語 ②（判断・対応）", level: "特訓", kanji: "一石二鳥", reading: "いっせきにちょう", distractors: ["いちせきにちょう", "いっせきにじょう", "いっぜきにちょう"], meaning: "一つの行動で二つの利益を同時に得ること。", example: "英語の歌を覚えると発音も単語も学べて**一石二鳥**だ。" },
  { id: "k_sp_016", category: "特訓", unitOrder: 2, unit: "四字熟語 ②（判断・対応）", level: "特訓", kanji: "取捨選択", reading: "しゅしゃせんたく", distractors: ["じゅしゃせんたく", "しゅじゃせんたく", "しゅしゃぜんたく"], meaning: "必要なものを選び取り、不要なものを捨てること。", example: "あふれる情報の中から正しい内容を**取捨選択**する。" },
  { id: "k_sp_017", category: "特訓", unitOrder: 2, unit: "四字熟語 ②（判断・対応）", level: "特訓", kanji: "危機一髪", reading: "ききいっぱつ", distractors: ["ぎきいっぱつ", "ききいちはつ", "きぎいっぱつ"], meaning: "髪の毛1本ほどの差で危険が迫っている非常に危うい状態。", example: "信号が赤になる**危機一髪**のところで立ち止まった。" },
  { id: "k_sp_018", category: "特訓", unitOrder: 2, unit: "四字熟語 ②（判断・対応）", level: "特訓", kanji: "本末転倒", reading: "ほんまつてんとう", distractors: ["ぼんまつてんとう", "ほんまつでんとう", "もとすえてんとう"], meaning: "大切なこととどうでもよいことが逆になってしまうこと。", example: "ノートをきれいに書くことに夢中で内容を忘れるのは**本末転倒**だ。" },
  { id: "k_sp_019", category: "特訓", unitOrder: 2, unit: "四字熟語 ②（判断・対応）", level: "特訓", kanji: "疑心暗鬼", reading: "ぎしんあんき", distractors: ["きしんあんき", "ぎじんあんき", "ぎしんあんぎ"], meaning: "疑う心があると、何でもないことまで怖く怪しく見えてしまうこと。", example: "一度うそをつかれると**疑心暗鬼**になりやすい。" },
  { id: "k_sp_020", category: "特訓", unitOrder: 2, unit: "四字熟語 ②（判断・対応）", level: "特訓", kanji: "起死回生", reading: "きしかいせい", distractors: ["ぎしかいせい", "きじかいせい", "きしがいせい"], meaning: "絶望的なピンチの状態から一気に勢いを盛り返すこと。", example: "試合終了間際に**起死回生**の逆転シュートを決めた。" },

  // ==========================================
  // 特訓 03：四字熟語 ③（心・人間関係）（10語）
  // ==========================================
  { id: "k_sp_021", category: "特訓", unitOrder: 3, unit: "四字熟語 ③（心・人間関係）", level: "特訓", kanji: "以心伝心", reading: "いしんでんしん", distractors: ["いじんてんしん", "いしんてんしん", "きしんでんしん"], meaning: "言葉に出さなくても心と心で互いに気持ちが通じ合うこと。", example: "長年組んだダブルスのペアとは**以心伝心**の息の合い方だ。" },
  { id: "k_sp_022", category: "特訓", unitOrder: 3, unit: "四字熟語 ③（心・人間関係）", level: "特訓", kanji: "一期一会", reading: "いちごいちえ", distractors: ["いっきいちえ", "いちごいっかい", "いちきいちえ"], meaning: "一生に一度きりの大切な出会いだと心得て誠意を尽くすこと。", example: "台湾からの留学生との**一期一会**を大切にしたい。" },
  { id: "k_sp_023", category: "特訓", unitOrder: 3, unit: "四字熟語 ③（心・人間関係）", level: "特訓", kanji: "異口同音", reading: "いくどうおん", distractors: ["いぐどうおん", "いくとうおん", "いこうどうおん"], meaning: "大勢の人が口をそろえて同じ意見や感想を言うこと。", example: "発表を聞いた全員が**異口同音**に「すごい」と称賛した。" },
  { id: "k_sp_024", category: "特訓", unitOrder: 3, unit: "四字熟語 ③（心・人間関係）", level: "特訓", kanji: "大同小異", reading: "だいどうしょうい", distractors: ["たいどうしょうい", "だいとうしょうい", "だいどうじょうい"], meaning: "細かい違いはあるものの、大体のところはほとんど同じであること。", example: "二つの案は細かい表現が違うだけで内容は**大同小異**だ。" },
  { id: "k_sp_025", category: "特訓", unitOrder: 3, unit: "四字熟語 ③（心・人間関係）", level: "特訓", kanji: "十人十色", reading: "じゅうにんといろ", distractors: ["じゅうにんじゅうしょく", "とおにんといろ", "しゅうにんといろ"], meaning: "考え方や好み、個性は人それぞれみんな違うということ。", example: "勉強しやすいやり方も**十人十色**だから自分に合う方法を探そう。" },
  { id: "k_sp_026", category: "特訓", unitOrder: 3, unit: "四字熟語 ③（心・人間関係）", level: "特訓", kanji: "公明正大", reading: "こうめいせいだい", distractors: ["ごうめいせいだい", "こうみょうせいだい", "こうめいぜいだい"], meaning: "隠し事やえこひいきがなく、公平で堂々としていること。", example: "ルールを守り、**公明正大**な態度で試合に臨む。" },
  { id: "k_sp_027", category: "特訓", unitOrder: 3, unit: "四字熟語 ③（心・人間関係）", level: "特訓", kanji: "喜怒哀楽", reading: "きどあいらく", distractors: ["ぎどあいらく", "きとあいらく", "きどかいらく"], meaning: "喜び・怒り・哀しみ・楽しみという人間のさまざまな感情。", example: "彼女は**喜怒哀楽**が表情にわかりやすく表れる。" },
  { id: "k_sp_028", category: "特訓", unitOrder: 3, unit: "四字熟語 ③（心・人間関係）", level: "特訓", kanji: "和気藹々", reading: "わきあいあい", distractors: ["わぎあいあい", "かきあいあい", "わきかいかい"], meaning: "なごやかで楽しい雰囲気が満ちあふれている様子。", example: "新入生もすぐに打ち解けて**和気藹々**と話していた。" },
  { id: "k_sp_029", category: "特訓", unitOrder: 3, unit: "四字熟語 ③（心・人間関係）", level: "特訓", kanji: "誠心誠意", reading: "せいしんせいい", distractors: ["ぜいしんせいい", "せいじんせいい", "しょうしんせいい"], meaning: "うそ偽りのない心からのまごころを込めて取り組むこと。", example: "お客様一人ひとりに**誠心誠意**向き合って対応する。" },
  { id: "k_sp_030", category: "特訓", unitOrder: 3, unit: "四字熟語 ③（心・人間関係）", level: "特訓", kanji: "五里霧中", reading: "ごりむちゅう", distractors: ["こりむちゅう", "ごりぶちゅう", "ごりむじゅう"], meaning: "手がかりがつかめず、どうすればよいか見当がつかない状態。", example: "難問を前に最初は**五里霧中**だったが、図を描いて突破口が見えた。" },

  // ==========================================
  // 特訓 04：四字熟語 ④（学び・自然）（10語）
  // ==========================================
  { id: "k_sp_031", category: "特訓", unitOrder: 4, unit: "四字熟語 ④（学び・自然）", level: "特訓", kanji: "温故知新", reading: "おんこちしん", distractors: ["おんごちしん", "うんこちしん", "おんこじしん"], meaning: "昔の物事や歴史を学び直して、そこから新しい知識や道理を見つけること。", example: "**温故知新**の精神で、古典の教えを現代の学びに活かす。" },
  { id: "k_sp_032", category: "特訓", unitOrder: 4, unit: "四字熟語 ④（学び・自然）", level: "特訓", kanji: "花鳥風月", reading: "かちょうふうげつ", distractors: ["かじょうふうげつ", "がちょうふうげつ", "かちょうぶうげつ"], meaning: "自然界の美しい景色や風流な趣のこと。", example: "日本の俳句や和歌には**花鳥風月**を詠んだ名作が多い。" },
  { id: "k_sp_033", category: "特訓", unitOrder: 4, unit: "四字熟語 ④（学び・自然）", level: "特訓", kanji: "森羅万象", reading: "しんらばんしょう", distractors: ["じんらばんしょう", "しんらまんしょう", "しんらばんじょう"], meaning: "宇宙やこの世に存在するすべての物事や現象のこと。", example: "理科や数学は**森羅万象**のしくみを解き明かす学問だ。" },
  { id: "k_sp_034", category: "特訓", unitOrder: 4, unit: "四字熟語 ④（学び・自然）", level: "特訓", kanji: "晴耕雨読", reading: "せいこううどく", distractors: ["ぜいこううどく", "せいごううどく", "はれこううどく"], meaning: "晴れた日は外で働き、雨の日は家で読書をする穏やかな暮らし。", example: "自然豊かな田舎で**晴耕雨読**の生活を送ることに憧れる。" },
  { id: "k_sp_035", category: "特訓", unitOrder: 4, unit: "四字熟語 ④（学び・自然）", level: "特訓", kanji: "山紫水明", reading: "さんしすいめい", distractors: ["ざんしすいめい", "さんじすいめい", "さんしずいめい"], meaning: "山や川の景色が澄み渡りとても美しいこと。", example: "京都や瀬戸内には**山紫水明**の名所が数多くある。" },
  { id: "k_sp_036", category: "特訓", unitOrder: 4, unit: "四字熟語 ④（学び・自然）", level: "特訓", kanji: "明鏡止水", reading: "めいきょうしすい", distractors: ["みょうきょうしすい", "めいぎょうしすい", "めいきょうじすい"], meaning: "一点の曇りもなく澄み切って落ち着いた心の状態。", example: "深呼吸をして**明鏡止水**の心で入試本番に臨んだ。" },
  { id: "k_sp_037", category: "特訓", unitOrder: 4, unit: "四字熟語 ④（学び・自然）", level: "特訓", kanji: "博学多才", reading: "はくがくたさい", distractors: ["ばくがくたさい", "はくかくたさい", "はくがください"], meaning: "幅広い知識を持ち、さまざまな分野で豊かな才能があること。", example: "音楽もプログラミングもこなす**博学多才**な先生だ。" },
  { id: "k_sp_038", category: "特訓", unitOrder: 4, unit: "四字熟語 ④（学び・自然）", level: "特訓", kanji: "因果応報", reading: "いんがおうほう", distractors: ["いんかおうほう", "いんがおほう", "いんがおうぼう"], meaning: "よい行いにはよい結果が、悪い行いには悪い結果が返ってくること。", example: "日々の小さな努力が報われるのも**因果応報**の一つだ。" },
  { id: "k_sp_039", category: "特訓", unitOrder: 4, unit: "四字熟語 ④（学び・自然）", level: "特訓", kanji: "前代未聞", reading: "ぜんだいみもん", distractors: ["せんだいみもん", "ぜんだいみぶん", "ぜんだいびもん"], meaning: "これまでに一度も聞いたことがないほど珍しい出来事。", example: "1年生が全国大会で優勝するとは**前代未聞**の快挙だ。" },
  { id: "k_sp_040", category: "特訓", unitOrder: 4, unit: "四字熟語 ④（学び・自然）", level: "特訓", kanji: "縦横無尽", reading: "じゅうおうむじん", distractors: ["しゅうおうむじん", "じゅおうむじん", "たてよこむじん"], meaning: "思う存分に、何の制限もなく自由自在に活躍する様子。", example: "彼はグラウンドを**縦横無尽**に駆け回って活躍した。" },

  // ==========================================
  // 特訓 05：難読漢字 ①（季節・自然）（10語）
  // ==========================================
  { id: "k_sp_041", category: "特訓", unitOrder: 5, unit: "難読漢字 ①（季節・自然）", level: "特訓", kanji: "五月雨", reading: "さみだれ", distractors: ["ごがつあめ", "さつきあめ", "さみあめ"], meaning: "旧暦の5月（現在の梅雨の時期）に降り続く長雨。", example: "軒先から落ちる**五月雨**のしずくをじっと眺めた。" },
  { id: "k_sp_042", category: "特訓", unitOrder: 5, unit: "難読漢字 ①（季節・自然）", level: "特訓", kanji: "紅葉", reading: "もみじ", distractors: ["あかは", "べには", "くれは"], meaning: "秋になって木々の葉が赤や黄色に色づくこと。またカエデの木。（「こうよう」とも読む）", example: "秋になると山の**紅葉**が美しく色づいて見事だ。" },
  { id: "k_sp_043", category: "特訓", unitOrder: 5, unit: "難読漢字 ①（季節・自然）", level: "特訓", kanji: "吹雪", reading: "ふぶき", distractors: ["すいせつ", "ふきゆき", "ぶぶき"], meaning: "強い風を伴って雪が激しく吹き荒れること。", example: "激しい**吹雪**のため視界が真っ白になった。" },
  { id: "k_sp_044", category: "特訓", unitOrder: 5, unit: "難読漢字 ①（季節・自然）", level: "特訓", kanji: "梅雨", reading: "つゆ", distractors: ["うめあめ", "ばいあめ", "うめゆ"], meaning: "6月ごろから7月にかけて雨が長く降り続く季節。（「ばいう」とも読む）", example: "**梅雨**が明けると本格的な夏休みがやってくる。" },
  { id: "k_sp_045", category: "特訓", unitOrder: 5, unit: "難読漢字 ①（季節・自然）", level: "特訓", kanji: "時雨", reading: "しぐれ", distractors: ["ときあめ", "じう", "じあめ"], meaning: "晩秋から初冬にかけて降ったりやんだりする冷たい通り雨。", example: "冷たい**時雨**が降り、もうすぐ冬の訪れを感じた。" },
  { id: "k_sp_046", category: "特訓", unitOrder: 5, unit: "難読漢字 ①（季節・自然）", level: "特訓", kanji: "陽炎", reading: "かげろう", distractors: ["ようえん", "ひかげ", "ひほのお"], meaning: "春の暖かい日などに地面からゆらゆらと立ちのぼる空気の揺らぎ。", example: "よく晴れた校庭の向こうに**陽炎**がゆらめいている。" },
  { id: "k_sp_047", category: "特訓", unitOrder: 5, unit: "難読漢字 ①（季節・自然）", level: "特訓", kanji: "雪崩", reading: "なだれ", distractors: ["ゆきくずれ", "せつほう", "ゆきだれ"], meaning: "山の斜面に積もった雪が大きな塊となって一気に崩れ落ちること。", example: "気温が急に上がった日は山の**雪崩**に警戒が必要だ。" },
  { id: "k_sp_048", category: "特訓", unitOrder: 5, unit: "難読漢字 ①（季節・自然）", level: "特訓", kanji: "氷柱", reading: "つらら", distractors: ["こおりばしら", "ひょうちゅう", "ひばしら"], meaning: "軒下などからしずくが凍って棒状に垂れ下がった氷。", example: "寒い冬の朝、屋根の端に長い**氷柱**ができていた。" },
  { id: "k_sp_049", category: "特訓", unitOrder: 5, unit: "難読漢字 ①（季節・自然）", level: "特訓", kanji: "小春日和", reading: "こはるびより", distractors: ["しょうしゅんびより", "こはるひわ", "おはるびより"], meaning: "晩秋から初冬にかけて見られる、春のように暖かく穏やかな晴れの日。", example: "11月の**小春日和**に公園でピクニックを楽しんだ。" },
  { id: "k_sp_050", category: "特訓", unitOrder: 5, unit: "難読漢字 ①（季節・自然）", level: "特訓", kanji: "天の川", reading: "あまのがわ", distractors: ["てんのかわ", "そらのかわ", "あめのかわ"], meaning: "夜空を帯のように横断して見える無数の星の集まり。", example: "七夕の夜に山の上から美しい**天の川**を見上げた。" },

  // ==========================================
  // 特訓 06：難読漢字 ②（生活・食べ物）（10語）
  // ==========================================
  { id: "k_sp_051", category: "特訓", unitOrder: 6, unit: "難読漢字 ②（生活・食べ物）", level: "特訓", kanji: "老舗", reading: "しにせ", distractors: ["ろうほ", "おいみせ", "ろうぽ"], meaning: "何代にもわたって長く続き、信用のある古い店。", example: "城下町にある**老舗**の和菓子屋でおみやげを買った。" },
  { id: "k_sp_052", category: "特訓", unitOrder: 6, unit: "難読漢字 ②（生活・食べ物）", level: "特訓", kanji: "為替", reading: "かわせ", distractors: ["いせ", "ためかえ", "いかえ"], meaning: "現金を直接送らずに決済する仕組み。異なる国の通貨の交換。", example: "ニュースで円とドルの外国**為替**相場の動きを見た。" },
  { id: "k_sp_053", category: "特訓", unitOrder: 6, unit: "難読漢字 ②（生活・食べ物）", level: "特訓", kanji: "相撲", reading: "すもう", distractors: ["そうぼく", "あいぼく", "すも"], meaning: "土俵の上で力士どうしが技を競う日本の伝統的な格闘技。", example: "祖父と一緒にテレビで大**相撲**の取り組みを観戦した。" },
  { id: "k_sp_054", category: "特訓", unitOrder: 6, unit: "難読漢字 ②（生活・食べ物）", level: "特訓", kanji: "団扇", reading: "うちわ", distractors: ["だんせん", "まるおうぎ", "うちば"], meaning: "あおいで風を起こす丸い柄のついた道具。", example: "夏祭りの会場で涼しげなデザインの**団扇**をもらった。" },
  { id: "k_sp_055", category: "特訓", unitOrder: 6, unit: "難読漢字 ②（生活・食べ物）", level: "特訓", kanji: "果物", reading: "くだもの", distractors: ["かぶつ", "かもつ", "はてもの"], meaning: "りんごやみかん、ぶどうなど甘みのある食用になる果実。", example: "季節の**果物**をデザートに食べるのが楽しみだ。" },
  { id: "k_sp_056", category: "特訓", unitOrder: 6, unit: "難読漢字 ②（生活・食べ物）", level: "特訓", kanji: "八百屋", reading: "やおや", distractors: ["はっぴゃくや", "はちひゃくや", "やほや"], meaning: "新鮮な野菜や果物を専門に売る店。", example: "商店街の**八百屋**で大きなキャベツとトマトを買った。" },
  { id: "k_sp_057", category: "特訓", unitOrder: 6, unit: "難読漢字 ②（生活・食べ物）", level: "特訓", kanji: "土産", reading: "みやげ", distractors: ["どさん", "つちさん", "とさん"], meaning: "旅先などで買って家族や友人に贈るその土地の名産品。", example: "修学旅行のお**土産**に木製のキーホルダーを選んだ。" },
  { id: "k_sp_058", category: "特訓", unitOrder: 6, unit: "難読漢字 ②（生活・食べ物）", level: "特訓", kanji: "蕎麦", reading: "そば", distractors: ["きょうばく", "むぎばく", "そま"], meaning: "ソバの実をひいた粉で作る日本の伝統的な麺料理。", example: "大みそかの夜には家族みんなで年越し**蕎麦**を食べる。" },
  { id: "k_sp_059", category: "特訓", unitOrder: 6, unit: "難読漢字 ②（生活・食べ物）", level: "特訓", kanji: "浴衣", reading: "ゆかた", distractors: ["よくい", "あびころも", "ゆころも"], meaning: "夏祭りや湯上がりなどに着る涼しい綿の着物。", example: "花火大会の夜、色とりどりの**浴衣**を着た人が並んでいた。" },
  { id: "k_sp_060", category: "特訓", unitOrder: 6, unit: "難読漢字 ②（生活・食べ物）", level: "特訓", kanji: "足袋", reading: "たび", distractors: ["あしぶくろ", "そくたい", "そくぶくろ"], meaning: "着物を着るときに履く、親指と他の指が分かれた日本の靴下。", example: "茶道の体験教室で白い**足袋**を履いて正座した。" },

  // ==========================================
  // 特訓 07：難読漢字 ③（動物・植物）（10語）
  // ==========================================
  { id: "k_sp_061", category: "特訓", unitOrder: 7, unit: "難読漢字 ③（動物・植物）", level: "特訓", kanji: "河童", reading: "かっぱ", distractors: ["かわどう", "かどう", "かわわらべ"], meaning: "川や池に住むと伝えられる日本の伝説上の妖怪。", example: "民話に出てくる**河童**はきゅうりが大好物だと言われる。" },
  { id: "k_sp_062", category: "特訓", unitOrder: 7, unit: "難読漢字 ③（動物・植物）", level: "特訓", kanji: "海豚", reading: "いるか", distractors: ["うみぶた", "かいとん", "うみとん"], meaning: "知能が高く集団で泳ぐ海の哺乳類。", example: "水族館のショーで**海豚**が息を合わせてジャンプした。" },
  { id: "k_sp_063", category: "特訓", unitOrder: 7, unit: "難読漢字 ③（動物・植物）", level: "特訓", kanji: "向日葵", reading: "ひまわり", distractors: ["こうじつき", "むきひあおい", "ひむかい"], meaning: "夏に太陽のように大きな黄色い花を咲かせる植物。", example: "真夏の青空の下で**向日葵**畑が一面に広がっている。" },
  { id: "k_sp_064", category: "特訓", unitOrder: 7, unit: "難読漢字 ③（動物・植物）", level: "特訓", kanji: "紫陽花", reading: "あじさい", distractors: ["しようか", "むらさきはな", "しよばな"], meaning: "梅雨の時期に青や紫、ピンクの小花が集まって咲く花。", example: "雨に濡れた**紫陽花**の花びらがとてもみずみずしい。" },
  { id: "k_sp_065", category: "特訓", unitOrder: 7, unit: "難読漢字 ③（動物・植物）", level: "特訓", kanji: "蒲公英", reading: "たんぽぽ", distractors: ["ほこうえい", "かまこうえい", "たんぼぼ"], meaning: "春に黄色い花を咲かせ、のちに白い綿毛を飛ばす身近な野草。", example: "通学路の脇に咲く**蒲公英**の綿毛をふっと吹いた。" },
  { id: "k_sp_066", category: "特訓", unitOrder: 7, unit: "難読漢字 ③（動物・植物）", level: "特訓", kanji: "海月", reading: "くらげ", distractors: ["うみづき", "かいげつ", "みづき"], meaning: "半透明の傘のような体で海の中をふわふわ漂う生き物。", example: "水族館の暗い水槽で光る**海月**に癒やされた。" },
  { id: "k_sp_067", category: "特訓", unitOrder: 7, unit: "難読漢字 ③（動物・植物）", level: "特訓", kanji: "白鳥", reading: "はくちょう", distractors: ["しらとり", "しろどり", "ばくちょう"], meaning: "全身が真っ白で長い首を持つ美しい水鳥。", example: "冬になるとシベリアから湖へ**白鳥**が飛来する。" },
  { id: "k_sp_068", category: "特訓", unitOrder: 7, unit: "難読漢字 ③（動物・植物）", level: "特訓", kanji: "海老", reading: "えび", distractors: ["うみろう", "かいろう", "うみおい"], meaning: "長いひげと曲がった背中を持つ甲殻類。", example: "お正月のおせち料理に縁起物の**海老**が入っていた。" },
  { id: "k_sp_069", category: "特訓", unitOrder: 7, unit: "難読漢字 ③（動物・植物）", level: "特訓", kanji: "蜻蛉", reading: "とんぼ", distractors: ["せいれい", "かげろう", "ばった"], meaning: "細長い体と4枚の透明な羽を持ち、秋に多く見られる昆虫。", example: "夕焼けの空の下、校庭の上をたくさんの**蜻蛉**が飛んでいる。" },
  { id: "k_sp_070", category: "特訓", unitOrder: 7, unit: "難読漢字 ③（動物・植物）", level: "特訓", kanji: "銀杏", reading: "いちょう", distractors: ["ぎんあん", "ぎんきょう", "しろあん"], meaning: "秋に扇形の葉が鮮やかな黄色に色づく背の高い木。（実は「ぎんなん」）", example: "公園の**銀杏**並木が黄金色のじゅうたんのようになった。" },

  // ==========================================
  // 特訓 08：テストに出る同音異義語 ①（10語）
  // ==========================================
  { id: "k_sp_071", category: "特訓", unitOrder: 8, unit: "テストに出る同音異義語 ①", level: "特訓", kanji: "意志", reading: "いし", distractors: ["いじ", "きし", "いっし"], meaning: "何かを成し遂げようとする強い気持ちや決意。（例：強い意志）", example: "最後までやり抜くという固い**意志**を持って挑戦する。" },
  { id: "k_sp_072", category: "特訓", unitOrder: 8, unit: "テストに出る同音異義語 ①", level: "特訓", kanji: "意思", reading: "いし", distractors: ["いじ", "いっし", "きし"], meaning: "心の中で思っている考えや気持ち。（例：意思の疎通）", example: "言葉を交わしてお互いの**意思**をしっかり確認した。" },
  { id: "k_sp_073", category: "特訓", unitOrder: 8, unit: "テストに出る同音異義語 ①", level: "特訓", kanji: "保証", reading: "ほしょう", distractors: ["ぼしょう", "ほじょう", "ほうしょう"], meaning: "品質や約束に間違いがないと請け合うこと。（例：製品の保証書）", example: "新しいパソコンには3年間の修理**保証**がついている。" },
  { id: "k_sp_074", category: "特訓", unitOrder: 8, unit: "テストに出る同音異義語 ①", level: "特訓", kanji: "保障", reading: "ほしょう", distractors: ["ぼしょう", "ほじょう", "ほうしょう"], meaning: "権利や安全が脅かされないよう守ること。（例：人権の保障）", example: "日本国憲法は国民の基本的人権を**保障**している。" },
  { id: "k_sp_075", category: "特訓", unitOrder: 8, unit: "テストに出る同音異義語 ①", level: "特訓", kanji: "制作", reading: "せいさく", distractors: ["ぜいさく", "せいざく", "しょさく"], meaning: "芸術作品や映画、音楽などを作り上げること。（例：動画制作）", example: "卒業生のためにオリジナルの記念動画を**制作**した。" },
  { id: "k_sp_076", category: "特訓", unitOrder: 8, unit: "テストに出る同音異義語 ①", level: "特訓", kanji: "製作", reading: "せいさく", distractors: ["ぜいさく", "せいざく", "しょさく"], meaning: "道具や機械、実用品などを作ること。（例：木工品の製作）", example: "技術の授業で本立てや木製コースターを**製作**した。" },
  { id: "k_sp_077", category: "特訓", unitOrder: 8, unit: "テストに出る同音異義語 ①", level: "特訓", kanji: "関心", reading: "かんしん", distractors: ["がんしん", "かんじん", "けんしん"], meaning: "ある物事に興味や注意が向くこと。（例：ニュースに関心を持つ）", example: "環境問題に対して高い**関心**を持つ中学生が増えている。" },
  { id: "k_sp_078", category: "特訓", unitOrder: 8, unit: "テストに出る同音異義語 ①", level: "特訓", kanji: "感心", reading: "かんしん", distractors: ["がんしん", "かんじん", "けんしん"], meaning: "すぐれた行いや出来ばえにすごいと心を動かされること。", example: "毎日欠かさず練習する弟の粘り強さに**感心**した。" },
  { id: "k_sp_079", category: "特訓", unitOrder: 8, unit: "テストに出る同音異義語 ①", level: "特訓", kanji: "開放", reading: "かいほう", distractors: ["がいほう", "かいぼう", "かいほ"], meaning: "窓や施設を開け放して出入り自由にすること。（例：体育館の開放）", example: "休日は学校のグラウンドが地域の人へ**開放**される。" },
  { id: "k_sp_080", category: "特訓", unitOrder: 8, unit: "テストに出る同音異義語 ①", level: "特訓", kanji: "解放", reading: "かいほう", distractors: ["がいほう", "かいぼう", "かいほ"], meaning: "束縛や重荷、緊張などから解き放って自由にすること。", example: "期末テストが終わり、重いプレッシャーから**解放**された。" },

  // ==========================================
  // 特訓 09：テストに出る同音異義語 ②（10語）
  // ==========================================
  { id: "k_sp_081", category: "特訓", unitOrder: 9, unit: "テストに出る同音異義語 ②", level: "特訓", kanji: "構成", reading: "こうせい", distractors: ["ごうせい", "こせい", "こうぜい"], meaning: "いくつかの要素を組み合わせて全体を組み立てること。", example: "作文を書く前に、はじめ・なか・おわりの**構成**を考える。" },
  { id: "k_sp_082", category: "特訓", unitOrder: 9, unit: "テストに出る同音異義語 ②", level: "特訓", kanji: "公正", reading: "こうせい", distractors: ["ごうせい", "こせい", "こうぜい"], meaning: "かたよりがなく公平で正しいこと。（例：公正な審判）", example: "審判はどちらのチームにも偏らない**公正**な判定を下した。" },
  { id: "k_sp_083", category: "特訓", unitOrder: 9, unit: "テストに出る同音異義語 ②", level: "特訓", kanji: "対象", reading: "たいしょう", distractors: ["だいしょう", "たいじょう", "たしょう"], meaning: "行動や調査の相手・めあてとなるもの。（例：調査の対象）", example: "このアプリは小4から中3の生徒を**対象**にしている。" },
  { id: "k_sp_084", category: "特訓", unitOrder: 9, unit: "テストに出る同音異義語 ②", level: "特訓", kanji: "対照", reading: "たいしょう", distractors: ["だいしょう", "たいじょう", "たしょう"], meaning: "二つのものを照らし合わせて違いを際立たせること。（例：対照的）", example: "活発な兄と落ち着いた弟は性格がまったく**対照**的だ。" },
  { id: "k_sp_085", category: "特訓", unitOrder: 9, unit: "テストに出る同音異義語 ②", level: "特訓", kanji: "確率", reading: "かくりつ", distractors: ["がくりつ", "かっりつ", "かくりっ"], meaning: "ある出来事がどれくらいの割合で起こりやすいかを示す数値。", example: "さいころを振って偶数の目が出る**確率**を求める。" },
  { id: "k_sp_086", category: "特訓", unitOrder: 9, unit: "テストに出る同音異義語 ②", level: "特訓", kanji: "確立", reading: "かくりつ", distractors: ["がくりつ", "かっりつ", "かくりっ"], meaning: "仕組みや方法、自分のスタイルなどをしっかり築き上げること。", example: "毎日同じ時間に机に向かう学習リズムを**確立**した。" },
  { id: "k_sp_087", category: "特訓", unitOrder: 9, unit: "テストに出る同音異義語 ②", level: "特訓", kanji: "推移", reading: "すいい", distractors: ["ずいい", "すいり", "しゅいい"], meaning: "時間の流れとともに状態や数値が移り変わること。", example: "過去5年間の平均点の**推移**をグラフで確認した。" },
  { id: "k_sp_088", category: "特訓", unitOrder: 9, unit: "テストに出る同音異義語 ②", level: "特訓", kanji: "水泳", reading: "すいえい", distractors: ["ずいえい", "すいけい", "みずにえい"], meaning: "水の中を泳ぐスポーツや運動のこと。", example: "夏の体育の授業では**水泳**のクロールを練習した。" },
  { id: "k_sp_089", category: "特訓", unitOrder: 9, unit: "テストに出る同音異義語 ②", level: "特訓", kanji: "回答", reading: "かいとう", distractors: ["がいとう", "かいどう", "けいとう"], meaning: "質問やアンケート、問い合わせに対して返事をすること。", example: "文化祭のアンケートにスマホから**回答**を送った。" },
  { id: "k_sp_090", category: "特訓", unitOrder: 9, unit: "テストに出る同音異義語 ②", level: "特訓", kanji: "解答", reading: "かいとう", distractors: ["がいとう", "かいどう", "けいとう"], meaning: "テストや問題集の問いを解いて答えを出すこと。", example: "数学のテストが終わったらすぐ模範**解答**で復習する。" },

  // ==========================================
  // 特訓 10：故事成語・慣用句の重要漢字（10語）
  // ==========================================
  { id: "k_sp_091", category: "特訓", unitOrder: 10, unit: "故事成語・慣用句の重要漢字", level: "特訓", kanji: "杞憂", reading: "きゆう", distractors: ["ぎゆう", "きゆ", "こゆう"], meaning: "起こるはずのないことを取り越し苦労して心配すること。", example: "雨を心配していたが当日は快晴で、まったくの**杞憂**だった。" },
  { id: "k_sp_092", category: "特訓", unitOrder: 10, unit: "故事成語・慣用句の重要漢字", level: "特訓", kanji: "推敲", reading: "すいこう", distractors: ["ずいこう", "すいごう", "しゅいこう"], meaning: "文章や詩の表現をよりよくするために何度も練り直すこと。", example: "提出前にもう一度作文を読み返し、表現を丁寧に**推敲**した。" },
  { id: "k_sp_093", category: "特訓", unitOrder: 10, unit: "故事成語・慣用句の重要漢字", level: "特訓", kanji: "蛇足", reading: "だそく", distractors: ["じゃそく", "たそく", "へびあし"], meaning: "なくてもよい余計な付け足しのこと。", example: "せっかく簡潔にまとまっていたのに最後の一言は**蛇足**だった。" },
  { id: "k_sp_094", category: "特訓", unitOrder: 10, unit: "故事成語・慣用句の重要漢字", level: "特訓", kanji: "蛍雪", reading: "けいせつ", distractors: ["げいせつ", "けいぜつ", "ほたるゆき"], meaning: "苦労を惜しまず一生けんめい学問に励むこと。（蛍雪の功）", example: "長い間の**蛍雪**の功が実を結び、第一志望に合格した。" },
  { id: "k_sp_095", category: "特訓", unitOrder: 10, unit: "故事成語・慣用句の重要漢字", level: "特訓", kanji: "登竜門", reading: "とうりゅうもん", distractors: ["どうりゅうもん", "のぼりりゅうもん", "とりゅうもん"], meaning: "成功や出世のために必ず通過しなければならない難しい関門。", example: "この地区大会は全国を目指す若手にとっての**登竜門**だ。" },
  { id: "k_sp_096", category: "特訓", unitOrder: 10, unit: "故事成語・慣用句の重要漢字", level: "特訓", kanji: "背水の陣", reading: "はいすいのじん", distractors: ["ばいすいのじん", "せみずのじん", "はいずいのじん"], meaning: "後戻りできない覚悟を決めて全力で勝負に挑むこと。", example: "もう負けられない準決勝に**背水の陣**で臨んだ。" },
  { id: "k_sp_097", category: "特訓", unitOrder: 10, unit: "故事成語・慣用句の重要漢字", level: "特訓", kanji: "画竜点睛", reading: "がりょうてんせい", distractors: ["かりょうてんせい", "がりゅうてんせい", "がりょうでんせい"], meaning: "物事を完成させるための最後の大切な仕上げ。", example: "フェニタンの演出を加えてアプリの**画竜点睛**となった。" },
  { id: "k_sp_098", category: "特訓", unitOrder: 10, unit: "故事成語・慣用句の重要漢字", level: "特訓", kanji: "漁夫の利", reading: "ぎょふのり", distractors: ["りょうふのり", "きょふのり", "ぎょぶのり"], meaning: "二者が争っているすきに、第三者が労せず利益を横取りすること。", example: "強豪どうしが消耗し合い、三番手が**漁夫の利**を得た。" },
  { id: "k_sp_099", category: "特訓", unitOrder: 10, unit: "故事成語・慣用句の重要漢字", level: "特訓", kanji: "破竹", reading: "はちく", distractors: ["ばちく", "はたけ", "やぶたけ"], meaning: "竹を割るように勢いが激しく誰にも止められない様子。（破竹の勢い）", example: "春の大会で我が校は**破竹**の勢いで決勝まで勝ち進んだ。" },
  { id: "k_sp_100", category: "特訓", unitOrder: 10, unit: "故事成語・慣用句の重要漢字", level: "特訓", kanji: "白眉", reading: "はくび", distractors: ["ばくび", "しろまゆ", "はくみ"], meaning: "多くの人や作品の中で最もすぐれているもの。", example: "今年の文化祭の発表の中でも、合唱部の演奏はまさに**白眉**だった。" }
];