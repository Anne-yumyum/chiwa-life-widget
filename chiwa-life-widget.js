// ちわの生活ウィジェット (Scriptable)
// スペース「ちわの生活」のシーン決定ロジック再現版。
// ホーム画面に今のちわのシーンと活動名を表示します。
const BASE = "https://raw.githubusercontent.com/Anne-yumyum/chiwa-life-widget/main/images/";

// ---------- シーンキー → 画像ファイル / 活動名 ----------
const SCENES = {
  "room-bed-gorogoro": ["pokopoko-night-bed-gorogoro.webp", "夜のベッドでゴロゴロ"],
  "room-face-steamer": ["pokopoko-steamer-v2.webp", "フェイススチーマー"],
  "room-morning-skincare": ["pokopoko-morning-skincare-v2.webp", "朝のスキンケア"],
  "room-fruit-breakfast": ["pokopoko-fruit-breakfast.webp", "フルーツ朝食"],
  "room-dresser": ["pokopoko-dresser.webp", "ドレッサーで身支度"],
  "room-perfume": ["pokopoko-perfume.webp", "香水棚の整理"],
  "room-fridge": ["pokopoko-fridge.webp", "冷蔵庫整理"],
  "room-cardboard": ["pokopoko-cardboard.webp", "段ボール開封"],
  "room-splurge": ["pokopoko-splurge-v2.webp", "戦利品を眺める"],
  "room-bag-dump": ["pokopoko-bagdump.webp", "バッグの中身出し"],
  "room-morning-laundry": ["pokopoko-laundry.webp", "ドラム式洗濯"],
  "room-day-homecafe": ["pokopoko-day-homecafe-v2.webp", "おうちカフェ"],
  "room-day-reading": ["pokopoko-day-reading-v2.webp", "ソファで読書"],
  "room-day-work": ["pokopoko-day-work.webp", "おうちでお仕事"],
  "outing-cafe-work": ["pokopoko-cafe-work.webp", "カフェでPC作業"],
  "outing-lunch": ["pokopoko-day-lunch-v2.webp", "カフェランチ"],
  "outing-afternoon-tea": ["pokopoko-afternoontea-v2.webp", "アフタヌーンティー"],
  "outing-gym": ["pokopoko-gym.webp", "ジム"],
  "outing-hotel-spa": ["pokopoko-hotelspa.webp", "ホテルスパ"],
  "outing-convenience": ["pokopoko-conbini.webp", "コンビニご褒美"],
  "room-night-dinner": ["pokopoko-night-dinner.webp", "ヘルシー夕食"],
  "room-night-bath": ["pokopoko-night-bath.webp", "泡風呂"],
  "room-night-skincare": ["pokopoko-night-skincare-v2.webp", "夜のスキンケア"],
  "room-night-stretch": ["pokopoko-night-stretch.webp", "寝る前のストレッチ"],
  "room-night-stretch-b": ["pokopoko-night-stretch2.webp", "寝る前のストレッチ"],
  "room-night-diary": ["pokopoko-night.webp", "パックしながら日記"],
  "room-night-reading": ["pokopoko-night-reading-v2.webp", "ベッドで読書"],
  "room-hand-care": ["pokopoko-hand-care.webp", "ハンドケア"],
  "room-night-sleep": ["pokopoko-night-sleep.webp", "寝てるちわ"],
  "outing-nail": ["pokopoko-nail.webp", "ネイルサロン"],
  "outing-salon": ["pokopoko-matsupa.webp", "マツパ"],
  "outing-hair-salon": ["pokopoko-hair-shampoo.webp", "美容院シャンプー"],
  "outing-hair-set": ["pokopoko-hairsalon.webp", "巻き髪セット"],
  "outing-head-spa": ["pokopoko-headspa.webp", "ヘッドスパ"],
  "outing-shopping": ["pokopoko-shopping-v2.webp", "お買い物"],
  "outing-depacos": ["pokopoko-depacos.webp", "デパコス"],
  "outing-flower-shop": ["pokopoko-flower-shop.webp", "お花屋さん"],
  "room-hobby-embroidery": ["pokopoko-hobby-embroidery.webp", "刺繍の時間"],
  "room-hobby-baking": ["pokopoko-hobby-baking.webp", "お菓子作り"],
  "room-hobby-puzzle": ["pokopoko-hobby-puzzle.webp", "ジグソーパズル"],
  "room-hobby-knitting": ["pokopoko-hobby-knitting.webp", "編み物"],
  "room-hobby-plants": ["pokopoko-hobby-plants.webp", "観葉植物のお世話"],
  "room-hobby-movie": ["pokopoko-hobby-movie.webp", "映画鑑賞"],
  "outing-bakery": ["pokopoko-bakery.webp", "パン屋さんでお買い物"],
  "outing-bookstore": ["pokopoko-bookstore.webp", "本屋さん"],
  "outing-museum": ["pokopoko-museum.webp", "美術館"],
  "outing-supermarket": ["pokopoko-supermarket.webp", "スーパーでお買い物"],
  "room-cooking": ["pokopoko-cooking.webp", "夕ごはん作り"],
  "room-stuffed-tea": ["pokopoko-stuffed-tea.webp", "ぬいぐるみとお茶会"],
  "outing-rainy-walk": ["pokopoko-rainy-walk.webp", "雨の日散歩"],
  "outing-picnic": ["pokopoko-picnic.webp", "ピクニック"],
  "room-outfit-choosing": ["pokopoko-outfit-choosing.webp", "コーデ選び"],
  "outing-sauna": ["pokopoko-sauna.webp", "サウナ"],
  "room-rare-morning-bath": ["pokopoko-rare-morning-bath.webp", "朝風呂"],
  "room-rare-potatochips": ["pokopoko-rare-potatochips.webp", "ベッドでポテチ"],
  "room-rare-messy": ["pokopoko-rare-messy.webp", "散らかった部屋"],
  "room-rare-cupnoodle": ["pokopoko-rare-cupnoodle.webp", "カップ麺の夜"],
  "room-rare-nightowl": ["pokopoko-rare-nightowl.webp", "夜更かしスマホ"],
  "room-folding-laundry": ["pokopoko-folding-laundry.webp", "洗濯物をたたむ"],
  "room-flower-vase": ["pokopoko-flower-vase.webp", "花瓶に花を生ける"],
  "room-coming-home": ["pokopoko-coming-home.webp", "帰宅してほっとする"],
  "room-waking-up": ["pokopoko-waking-up.webp", "起床の伸び"],
  "room-leaving-home": ["pokopoko-leaving-home.webp", "玄関で出発"],
  "outing-train-commute": ["pokopoko-train-commute.webp", "電車で通勤"],
  "outing-walking-street": ["pokopoko-walking-street.webp", "夕方の帰り道"],
  "room-cleaning": ["pokopoko-cleaning.webp", "掃除"],
};

// 略記
const BED = "room-bed-gorogoro", STEAMER = "room-face-steamer",
  MSKIN = "room-morning-skincare", FRUIT = "room-fruit-breakfast",
  DRESSER = "room-dresser", PERFUME = "room-perfume", FRIDGE = "room-fridge",
  CARDBOARD = "room-cardboard", SPLURGE = "room-splurge", BAG = "room-bag-dump",
  LAUNDRY = "room-morning-laundry", HOMECAFE = "room-day-homecafe",
  DREAD = "room-day-reading", WORK = "room-day-work",
  CAFEWORK = "outing-cafe-work", LUNCH = "outing-lunch",
  TEA = "outing-afternoon-tea", GYM = "outing-gym", SPA = "outing-hotel-spa",
  CONV = "outing-convenience", DINNER = "room-night-dinner",
  BATH = "room-night-bath", NSKIN = "room-night-skincare",
  STRETCH = "room-night-stretch", STRETCHB = "room-night-stretch-b",
  DIARY = "room-night-diary", NREAD = "room-night-reading",
  HAND = "room-hand-care", SLEEP = "room-night-sleep",
  BAKERY = "outing-bakery", BOOKSTORE = "outing-bookstore",
  MUSEUM = "outing-museum", SUPERMARKET = "outing-supermarket",
  COOKING = "room-cooking", STUFFED = "room-stuffed-tea",
  RAINY = "outing-rainy-walk", PICNIC = "outing-picnic",
  OUTFIT = "room-outfit-choosing", SAUNA = "outing-sauna",
  FOLDING = "room-folding-laundry", FLOWERVASE = "room-flower-vase",
  COMINGHOME = "room-coming-home", WAKING = "room-waking-up",
  LEAVING = "room-leaving-home", TRAIN = "outing-train-commute",
  WALKING = "outing-walking-street", CLEANING = "room-cleaning";

const SALON = ["outing-nail", "outing-salon", "outing-hair-salon", "outing-hair-set", "outing-head-spa"];
const SHOP = ["outing-shopping", "outing-depacos", "outing-flower-shop",
  BAKERY, BOOKSTORE, SUPERMARKET];
const HOBBY = ["room-hobby-embroidery", "room-hobby-baking", "room-hobby-puzzle",
  "room-hobby-knitting", "room-hobby-plants", "room-hobby-movie"];
const HOBBY_DAY = HOBBY.concat([STUFFED]);
const HOME_DAY_BASE = [HOMECAFE, DREAD, FRIDGE, CARDBOARD, PERFUME, BAG, SPLURGE, LAUNDRY, DRESSER];
const EVENING_HOME_BASE = ["room-hobby-movie", SPLURGE, CARDBOARD, FRIDGE, PERFUME, HOMECAFE, DREAD, BAG, STUFFED];
// 新8シーン (2026-12-18追加) は2026-12-19から。過去日のプールは従来どおり。
const NEW_SCENES_START_DATE = "2026-12-19";
// 天気同期 (2026-12-18 アンさん「スクリプタブルと出てるシーンが違う」):
// 2026-12-19から、スペースもウィジェットも天気は Open-Meteo の日別
// weather_code (東京) を同じ対応表で決め、その日最初に取得した値を
// 1日固定する (スペースはDB、ウィジェットはキャッシュファイル)。
// 晴れ/曇り/霧/風の区別ではシーンが変わらない (雨・雪か否かだけ)。
// 因果の履歴も2026-12-19から両方で作り直す。それ以前は従来どおり。
const WEATHER_SYNC_START_DATE = "2026-12-19";
function homeDayOf(newScenes) {
  return newScenes ? HOME_DAY_BASE.concat([FOLDING, FLOWERVASE, CLEANING]) : HOME_DAY_BASE.slice();
}
function eveningHomeOf(newScenes) {
  return newScenes ? EVENING_HOME_BASE.concat([FOLDING, FLOWERVASE]) : EVENING_HOME_BASE.slice();
}
const NIGHT_SCENES = [DINNER, BATH, NSKIN, STRETCH, STRETCHB, DIARY, NREAD, HAND, SAUNA];
// Daytime outings. The sauna is not here: it is the night bath's
// alternative at 19:00, after she is home for the evening.
const OUTING = SALON.concat(["outing-depacos", "outing-flower-shop",
  "outing-shopping", TEA, GYM, SPA, CONV, LUNCH, CAFEWORK,
  BAKERY, BOOKSTORE, MUSEUM, SUPERMARKET, PICNIC, RAINY, TRAIN, WALKING]);
const RARE_SCENES = ["room-rare-morning-bath", "room-rare-potatochips", "room-rare-messy", "room-rare-cupnoodle", "room-rare-nightowl"];
const PAJAMA = [BED, MSKIN, STEAMER, LAUNDRY, FRUIT, DINNER, BATH, NSKIN,
  STRETCH, STRETCHB, DIARY, NREAD, HAND, OUTFIT, COOKING, WAKING].concat(RARE_SCENES);
const SHOPPING_SET = ["outing-shopping", "outing-depacos", "outing-flower-shop", CONV,
  BAKERY, SUPERMARKET];
const FOLLOW_SET = [SPLURGE, CARDBOARD, BAG, FRIDGE, PERFUME, DRESSER, HOMECAFE, FLOWERVASE, COMINGHOME, COOKING];
const COUNT_CAPS = {
  [WORK]: 4, [CAFEWORK]: 2, [HOMECAFE]: 3, [DREAD]: 3, [BED]: 4, [BAG]: 3,
  [SPLURGE]: 3, [DIARY]: 2, [NREAD]: 2, [FRIDGE]: 3, [DRESSER]: 3,
  [PERFUME]: 3, [CARDBOARD]: 3, [LAUNDRY]: 2, [TRAIN]: 2,
};
const MOODS = ["のんびり", "わくわく", "ねむねむ", "ほわほわ", "やる気まんまん",
  "ぼーっと", "うきうき", "しっとり", "ごきげん", "まったり", "キラキラ", "美意識高め"];

// ---------- 乱数 (FNV-1a 32 + mulberry32) ----------
function rngFrom(seed) {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  let a = h >>> 0;
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function pick(rng, arr) { return arr[Math.floor(rng() * arr.length)]; }
function pickWeighted(rng, pairs) {
  const total = pairs.reduce((s, p) => s + p[1], 0);
  let r = rng() * total;
  for (const [v, w] of pairs) { r -= w; if (r <= 0) return v; }
  return pairs[pairs.length - 1][0];
}

// ---------- 日付 ----------
function parseDate(s) {
  const [y, m, d] = s.split("-").map(Number);
  return { y, m, d, utc: Date.UTC(y, m - 1, d) };
}
function fmtDate(utc) {
  const t = new Date(utc);
  const p = (n) => String(n).padStart(2, "0");
  return t.getUTCFullYear() + "-" + p(t.getUTCMonth() + 1) + "-" + p(t.getUTCDate());
}
function addDays(dateStr, n) { return fmtDate(parseDate(dateStr).utc + n * 86400000); }
function diffDays(dateStr) {
  return Math.round((parseDate(dateStr).utc - parseDate("2026-12-16").utc) / 86400000);
}
function dayKindOf(dateStr) { return diffDays(dateStr) % 2 === 0 ? "rest" : "work"; }

// 就寝時刻 (2026-12-16 アンさん「大体22:00には寝よう。遅い時で23:00。
// レアな夜更かしの日は3:00ぐらいまで起きてる」): 通常22:00、遅い日23:00
// (日付シードで約3/4が22:00)。2026-12-17から適用し、過ぎたスロットは変えない。
function bedtimeHourOf(dateStr) {
  if (dateStr < "2026-12-17") return 23;
  const rng = rngFrom("hakoniwa-bedtime:" + dateStr);
  rng(); rng();
  return rng() < 0.75 ? 22 : 23;
}
// 夜更かしの夜の静かなローテーション (22:00-23:30 と翌0:00-2:30、3:00就寝)
const NIGHTOWL_QUIET = { 88: BED, 90: NREAD, 92: "room-rare-nightowl", 94: BED };
const NIGHTOWL_EARLY = { 0: DIARY, 2: "room-rare-nightowl", 4: NREAD, 6: BED, 8: "room-rare-nightowl", 10: BED };

// 保存天気と気分 (rng 1回目=天気, 2回目=mood)
function savedWeatherAndMood(dateStr) {
  const rng = rngFrom("hakoniwa:" + dateStr);
  const month = parseDate(dateStr).m;
  const pairs = [["晴れ", 38], ["曇り", 22], ["雨", 16], ["風", 10], ["霧", 8]];
  if (month === 12 || month === 1 || month === 2) pairs.push(["雪", 6]);
  const weather = pickWeighted(rng, pairs);
  const mood = pick(rng, MOODS);
  return { weather, mood };
}

// ---------- レア枠 ----------
function rareRaw(dateStr) {
  if (dateStr < "2026-12-17") return null;
  const rng = rngFrom("hakoniwa-rare:" + dateStr);
  rng(); rng();
  const bath = rng(), potato = rng(), messy = rng(), cup = rng(), owl = rng();
  const rest = dayKindOf(dateStr) === "rest";
  let type = null;
  if (bath < 0.04) type = "room-rare-morning-bath";
  else if (rest && potato < 0.07) type = "room-rare-potatochips";
  else if (rest && messy < 0.07) type = "room-rare-messy";
  else if (cup < 0.04) type = "room-rare-cupnoodle";
  else if (owl < 0.035) type = "room-rare-nightowl";
  if (!type) return null;
  let lazySlot = null;
  if (type === "room-rare-potatochips" || type === "room-rare-messy") {
    lazySlot = pick(rng, [54, 56, 58, 60, 62, 64, 66, 68, 70]);
  }
  return { type, lazySlot };
}
// 前日レアの日は当日レア休止。2026-12-17 から連鎖を辿る。
function rareEffective(dateStr) {
  if (dateStr < "2026-12-17") return null;
  let prevHadRare = false;
  let cur = "2026-12-17";
  while (true) {
    const raw = rareRaw(cur);
    const eff = prevHadRare ? null : raw;
    if (cur === dateStr) return eff;
    prevHadRare = !!eff;
    cur = addDays(cur, 1);
  }
}

// ---------- phasePool ----------
function phasePool(slot, kind, wet, clear, bedtimeHour, nightowl, newScenes) {
  const work = kind === "work";
  const HOME_DAY = homeDayOf(newScenes);
  const EVENING_HOME = eveningHomeOf(newScenes);
  switch (slot) {
    case 24: return newScenes ? [WAKING] : [MSKIN];
    case 26: return newScenes ? [MSKIN] : [STEAMER];
    case 28: return [OUTFIT];
    case 30: return [FRUIT];
    case 32: return work
      ? (newScenes ? [LEAVING] : [DRESSER, OUTFIT])
      : [LAUNDRY, HOMECAFE, OUTFIT];
    case 34: return work
      ? (newScenes ? [TRAIN] : [PERFUME, FRIDGE, OUTFIT])
      : (newScenes ? [HOMECAFE, DREAD, OUTFIT, CLEANING] : [HOMECAFE, DREAD, OUTFIT]);
    case 36: return work ? [WORK] : [DREAD, HOMECAFE, FRIDGE, OUTFIT];
    case 38: return work ? [FRIDGE, CARDBOARD, WORK] : [DRESSER, PERFUME, FRIDGE];
    case 40: return work ? [WORK]
      : (wet ? HOBBY_DAY.concat(HOME_DAY)
             : (newScenes
                ? [LEAVING, LEAVING, LEAVING, FRIDGE, PERFUME, DREAD, HOMECAFE]
                : [FRIDGE, PERFUME, DREAD, HOMECAFE]));
    case 42: return work ? [CARDBOARD, DREAD, HOMECAFE]
      : (wet ? [RAINY].concat(HOME_DAY)
             : (clear ? SHOP.concat(SHOP, [MUSEUM]) : HOME_DAY.slice()));
    case 44: return work ? [CAFEWORK]
      : (wet ? [RAINY, "outing-flower-shop", "outing-depacos"].concat(HOME_DAY)
             : SALON.concat(SALON, SHOP, [MUSEUM]));
    case 46: return work ? [LUNCH] : (clear ? [TEA, PICNIC] : [TEA]);
    case 48: return work
      ? (wet ? [CAFEWORK, "outing-flower-shop", BAKERY, BOOKSTORE, RAINY]
             : ["outing-flower-shop", "outing-depacos", CAFEWORK, BAKERY, BOOKSTORE])
      : (wet ? [RAINY].concat(HOME_DAY) : SHOP.concat([GYM, MUSEUM], SALON));
    case 50: return work ? [CAFEWORK, "outing-depacos", "outing-flower-shop", BAKERY, SUPERMARKET]
      : (wet ? [RAINY].concat(HOME_DAY) : [GYM, SPA, MUSEUM].concat(SHOP, SALON));
    case 52: return work ? [WORK] : [BAG, SPLURGE, CARDBOARD].concat(HOME_DAY);
    case 54: return work
      ? (newScenes
         ? [DREAD, HOMECAFE, FRIDGE, CARDBOARD, FOLDING, FLOWERVASE, CLEANING]
         : [DREAD, HOMECAFE, FRIDGE, CARDBOARD])
      : HOBBY_DAY.slice();
    case 56: return work ? [WORK] : HOME_DAY.slice();
    case 58: return work
      ? (newScenes
         ? [HOMECAFE, DREAD, CARDBOARD, FRIDGE, FOLDING, FLOWERVASE, CLEANING]
         : [HOMECAFE, DREAD, CARDBOARD, FRIDGE])
      : HOME_DAY.slice();
    case 60: return work
      ? (wet ? [CONV, GYM, BAKERY, BOOKSTORE, SUPERMARKET, RAINY]
             : [GYM, "outing-shopping", CONV, "outing-depacos", BAKERY, BOOKSTORE, MUSEUM, SUPERMARKET])
      : HOBBY_DAY.slice();
    case 62: return work
      ? (wet ? [BAG, CONV, BAKERY, SUPERMARKET, RAINY]
             : ["outing-shopping", CONV, "outing-flower-shop", GYM, BAKERY, BOOKSTORE, MUSEUM, SUPERMARKET])
      : (newScenes ? HOME_DAY.concat(HOME_DAY, SHOP) : HOME_DAY.slice());
    case 64: return work ? [CONV, BAG] : EVENING_HOME.slice();
    case 66: return [BAG].concat(EVENING_HOME);
    case 68: return EVENING_HOME.slice();
    case 70: return EVENING_HOME.slice();
    case 72: return [COOKING, PERFUME, DRESSER, FRIDGE, CARDBOARD, HOMECAFE];
    case 74: return [DINNER];
    case 76: return [BATH, BATH, SAUNA];
    case 78: return [NSKIN];
    case 80: return [STRETCH];
    case 82: return [DIARY];
    case 84: return [NREAD];
    case 86: return (bedtimeHour === 22 && !nightowl) ? [BED] : [HAND];
    case 88: return [STRETCHB];
    case 90: return [BED];
    default: return [SLEEP];
  }
}

function widenPool(slot, kind, newScenes) {
  const min = slot * 15;
  if (min < 600) return [DRESSER, PERFUME, FRIDGE, HOMECAFE, DREAD, LAUNDRY, OUTFIT]
    .concat(newScenes ? [CLEANING] : []);
  if (min < 1050) return kind === "work"
    ? [WORK, CAFEWORK, HOMECAFE, DREAD, FRIDGE, CARDBOARD, PERFUME, BAG]
        .concat(newScenes ? [FOLDING, FLOWERVASE, CLEANING] : [])
    : [HOMECAFE, DREAD].concat(HOBBY, [STUFFED, FRIDGE, CARDBOARD, PERFUME, BAG, SPLURGE, DRESSER, LAUNDRY],
        newScenes ? [FOLDING, FLOWERVASE, CLEANING] : []);
  if (min < 1110) return [COOKING, STUFFED, FRIDGE, PERFUME, DRESSER, CARDBOARD, HOMECAFE, BAG, SPLURGE, DREAD]
    .concat(newScenes ? [FOLDING, FLOWERVASE] : []);
  return [NSKIN, STRETCH, DIARY, NREAD, HAND, STRETCHB, DRESSER, PERFUME, BED];
}

// ---------- 因果の連鎖 (2026-12-17 アンさん「因果の連鎖を入れて」) ----------
// 2026-12-18から、前の行動が次の行動の理由になる。スーパー→料理→夕食、
// パン屋→翌朝の朝食/おうちカフェ、買い物→開封→翌日使う、洗濯→翌日たたむ、
// サロンの同じ施術は数日繰り返さない、花瓶の花、本屋の本を数日読む、
// 散らかった翌日は片付け、夜更かしの翌日は眠い朝と早寝、ジムの夜はケア。
// スペース側 (server/src/moments.ts) と同じシード付き確率ゲート・重みを、
// 同じシーン履歴から再現するので、両方で同じシーンが出る。
const CAUSAL_START_DATE = "2026-12-18";
function causalGate(dateStr, name, probability) {
  if (dateStr < CAUSAL_START_DATE) return false;
  const rng = rngFrom("hakoniwa-causal:" + name + ":" + dateStr);
  rng(); rng();
  return rng() < probability;
}

// ---------- 1日のシミュレーション ----------
// opts: { weatherOverride, excluded:Set, upToSlot, history:[{date,scenes}] }
function simulateDay(dateStr, opts) {
  opts = opts || {};
  const kind = dayKindOf(dateStr);
  const { weather: saved, mood } = savedWeatherAndMood(dateStr);
  const weather = opts.weatherOverride || saved;
  const wet = weather === "雨" || weather === "雪";
  // 天気同期日からは晴れ/曇り/霧/風のどれでも clear (雨・雪でない
  // ことだけがシーンを決める)。晴れ/曇りの境界で昼シーンが変わらない。
  const clear = dateStr >= WEATHER_SYNC_START_DATE
    ? !wet
    : (weather === "晴れ" || weather === "風");
  const rare = rareEffective(dateStr);
  const causal = dateStr >= CAUSAL_START_DATE;
  const newScenes = dateStr >= NEW_SCENES_START_DATE;
  const history = opts.history || [];
  const nightowl = !!rare && rare.type === "room-rare-nightowl";
  const prevRare = rareEffective(addDays(dateStr, -1));
  const nightowlContinuation = !!prevRare && prevRare.type === "room-rare-nightowl";
  // 夜更かしの翌日は早めに寝る (通常22:00へ前倒し)
  const bedtimeHour = causal && nightowlContinuation ? 22 : bedtimeHourOf(dateStr);
  const tomorrowRare = rareEffective(addDays(dateStr, 1));
  const bathCancelTonight = !!tomorrowRare && tomorrowRare.type === "room-rare-morning-bath";
  const excluded = new Set(opts.excluded || []);
  if (rare && (rare.type === "room-rare-potatochips" || rare.type === "room-rare-messy")) {
    SALON.concat(SHOPPING_SET, [TEA, GYM, SPA, BOOKSTORE, MUSEUM, PICNIC, RAINY])
      .forEach((s) => excluded.add(s));
  }

  const carry = {
    prevScene: null, counts: {}, salonDone: false, breakfastDone: false,
    lunchDone: false, dinnerDone: false, bathDone: false, hasGoneOut: false,
    eveningHome: false, shoppingPending: false, lastShoppingScene: null,
  };

  function todayHas(scene) { return (carry.counts[scene] || 0) > 0; }
  function sceneDaysAgo(scene, maxAgo) {
    let best = null;
    for (const day of history) {
      const ago = Math.round((parseDate(dateStr).utc - parseDate(day.date).utc) / 86400000);
      if (ago >= 1 && ago <= (maxAgo || 7) && day.scenes.includes(scene)) {
        if (best === null || ago < best) best = ago;
      }
    }
    return best;
  }
  // スペース側 causalBoost と同じ重み
  function causalBoost(scene) {
    if (!causal) return 1;
    let boost = 1;
    const up = (n) => { boost = Math.max(boost, n); };
    const marketToday = todayHas(SUPERMARKET);
    const marketYesterday = sceneDaysAgo(SUPERMARKET, 1) === 1;
    const bakeryToday = todayHas(BAKERY);
    const bakeryYesterday = sceneDaysAgo(BAKERY, 1) === 1;
    const shoppingYesterday =
      sceneDaysAgo("outing-shopping", 1) === 1 ||
      sceneDaysAgo("outing-depacos", 1) === 1;
    const laundryYesterday = sceneDaysAgo(LAUNDRY, 1) === 1;
    const messyYesterday = sceneDaysAgo("room-rare-messy", 1) === 1;
    const flowerRecent =
      todayHas("outing-flower-shop") ||
      sceneDaysAgo("outing-flower-shop", 3) !== null;
    const bookRecent =
      todayHas(BOOKSTORE) || sceneDaysAgo(BOOKSTORE, 3) !== null;
    const salonYesterday = SALON.some((s) => sceneDaysAgo(s, 1) === 1);

    if (scene === COOKING) {
      if (marketToday && causalGate(dateStr, "market-cook", 0.85)) up(16);
      else if (marketYesterday && causalGate(dateStr, "market-cook-next", 0.7)) up(8);
    }
    if (scene === FRIDGE) {
      if (marketToday) up(2);
      else if (marketYesterday) up(2);
    }
    if (scene === HOMECAFE) {
      if (bakeryToday && causalGate(dateStr, "bakery-cafe", 0.75)) up(3);
      else if (bakeryYesterday && causalGate(dateStr, "bakery-cafe-next", 0.7)) up(2);
      if (flowerRecent && causalGate(dateStr, "flower-home", 0.65)) up(2);
    }
    if (scene === "room-hobby-plants" && flowerRecent && causalGate(dateStr, "flower-home", 0.65)) up(3);
    if (scene === DREAD) {
      if (bookRecent && causalGate(dateStr, "book-read", 0.85)) up(3);
      else if (flowerRecent && causalGate(dateStr, "flower-home", 0.65)) up(2);
    }
    if ((scene === DRESSER || scene === PERFUME || scene === OUTFIT) &&
        shoppingYesterday && causalGate(dateStr, "shopping-next", 0.75)) up(3);
    if (scene === DRESSER && salonYesterday && causalGate(dateStr, "salon-showoff", 0.6)) up(2);
    if ((scene === OUTFIT || scene === DRESSER || scene === BAG || scene === CARDBOARD) &&
        laundryYesterday && causalGate(dateStr, "laundry-next", 0.8)) up(3);
    if ((scene === CARDBOARD || scene === BAG || scene === FRIDGE ||
         scene === DRESSER || scene === LAUNDRY) &&
        messyYesterday && causalGate(dateStr, "messy-tidy", 0.9)) up(3);
    if (scene === BATH && todayHas(GYM) && causalGate(dateStr, "gym-care", 0.8)) up(2);
    // 新8シーンの受け皿: 洗濯の翌日にたたむ、花を花瓶に、散らかった翌日に掃除
    if (scene === FOLDING) {
      if (laundryYesterday && causalGate(dateStr, "laundry-next", 0.8)) up(8);
      else if (todayHas(LAUNDRY)) up(4);
    }
    if (scene === FLOWERVASE && flowerRecent && causalGate(dateStr, "flower-home", 0.65)) {
      up(todayHas("outing-flower-shop") ? 4
        : sceneDaysAgo("outing-flower-shop", 1) === 1 ? 3 : 2);
    }
    if (scene === CLEANING && messyYesterday && causalGate(dateStr, "messy-tidy", 0.9)) up(8);
    if (carry.shoppingPending && carry.lastShoppingScene) {
      const source = carry.lastShoppingScene;
      if (source === "outing-depacos" && [DRESSER, PERFUME, SPLURGE].includes(scene)) up(3);
      if (source === "outing-shopping" && [SPLURGE, CARDBOARD, BAG].includes(scene)) up(3);
      if (source === "outing-supermarket" && (scene === FRIDGE || scene === COOKING)) up(3);
      if (source === BAKERY && scene === HOMECAFE) up(3);
      if (source === "outing-flower-shop" && scene === FLOWERVASE) up(4);
      if (source === "outing-flower-shop" && (scene === HOMECAFE || scene === DRESSER)) up(2);
      if (source === CONV && (scene === HOMECAFE || scene === BAG)) up(2);
    }
    return boost;
  }
  // スペース側 weightedCandidates と同じ候補の作り方
  function weightedCandidates(pool) {
    const unique = [...new Set(pool)];
    const min = Math.min.apply(null, unique.map((s) => carry.counts[s] || 0));
    if (!causal) return pool.filter((s) => (carry.counts[s] || 0) === min);
    const out = [];
    for (const scene of unique) {
      const boost = causalBoost(scene);
      if ((carry.counts[scene] || 0) !== min && boost <= 1) continue;
      const base = pool.filter((s) => s === scene).length;
      for (let i = 0; i < base * boost; i++) out.push(scene);
    }
    return out;
  }

  function eligible(scene, slot) {
    const min = slot * 15;
    if (scene === carry.prevScene) return false;
    if (excluded.has(scene)) return false;
    const cap = COUNT_CAPS[scene] !== undefined ? COUNT_CAPS[scene] : 1;
    if ((carry.counts[scene] || 0) >= cap) return false;
    if (carry.salonDone && SALON.includes(scene)) return false;
    // 同じサロン施術は数日繰り返さない (因果の連鎖)
    if (causal && SALON.includes(scene) && sceneDaysAgo(scene, 4) !== null) return false;
    if (scene === FRUIT && carry.breakfastDone) return false;
    if ((scene === LUNCH || scene === TEA || scene === PICNIC) && carry.lunchDone) return false;
    if (scene === DINNER && carry.dinnerDone) return false;
    if ((scene === BATH || scene === SPA || scene === SAUNA) && carry.bathDone) return false;
    if (NIGHT_SCENES.includes(scene) && min < 1050) return false;
    if ([MSKIN, STEAMER, FRUIT].includes(scene) && min >= 600) return false;
    if (scene === LAUNDRY && min >= 1020) return false;
    // 夜のベッドは夕方〜寝る前だけ (22:00ちょうどはストレッチ枠。
    // 夜更かしの静かなローテーションはこの判定を通らない)
    if (scene === BED && (min < 1080 || min >= 1380 || min === 1320)) return false;
    if (scene === LUNCH && !(min >= 660 && min < 840)) return false;
    if ((scene === WORK || scene === CAFEWORK) &&
        !(kind === "work" && min >= 540 && min < 1020)) return false;
    if (SALON.concat(["outing-shopping", "outing-depacos", "outing-flower-shop", GYM, SPA,
        BAKERY, BOOKSTORE, MUSEUM, SUPERMARKET, PICNIC, RAINY]).includes(scene) &&
        !(min >= 600 && min < 1050)) return false;
    if (scene === OUTFIT && min >= 600) return false;
    if (scene === COOKING) {
      if (min < 1020 || min >= 1110) return false;
      // スーパーで買った食材は、その夕方の料理になりやすい
      const marketChain =
        (todayHas(SUPERMARKET) && causalGate(dateStr, "market-cook", 0.85)) ||
        (sceneDaysAgo(SUPERMARKET, 1) === 1 &&
          causalGate(dateStr, "market-cook-next", 0.7));
      if (!marketChain && rngFrom("hakoniwa-cooking:" + dateStr)() >= 0.6) return false;
    }
    if (scene === STUFFED) {
      if (min < 600 || min >= 1110) return false;
      if (rngFrom("hakoniwa-stuffed-tea:" + dateStr)() >= 0.35) return false;
    }
    if (scene === RAINY && !wet) return false;
    if (scene === PICNIC &&
        (!clear || kind !== "rest" || min < 660 || min >= 960)) return false;
    if (scene === SAUNA && (min < 1080 || min >= 1290)) return false;
    if (scene === CONV && !(min >= 900 && min < 1140)) return false;
    if ([SPLURGE, CARDBOARD, BAG].includes(scene) && min < 600) return false;
    if (scene === TEA && !(min >= 660 && min < 960)) return false;
    if (HOBBY.includes(scene)) {
      if (!(kind === "rest" && min >= 600 && min < 1110)) return false;
      if (scene === "room-hobby-movie" && min < 720) return false;
    }
    if (scene === DINNER && !(min >= 1050 && min < 1200)) return false;
    if (scene === BATH && !(min >= 1080 && min < 1290)) return false;
    // 新8シーン (2026-12-18追加、2026-12-19から) の時間帯と流れ
    if ([FOLDING, FLOWERVASE, COMINGHOME, WAKING, LEAVING, TRAIN, WALKING, CLEANING].includes(scene)) {
      if (!newScenes) return false;
      const hour = slot / 4;
      if (scene === WAKING && slot !== 24) return false;
      if (scene === LEAVING) {
        if (carry.hasGoneOut || hour < 8 || hour >= 13) return false;
        if (kind === "rest" && !clear) return false;
      }
      if (scene === TRAIN) {
        if (kind !== "work") return false;
        const morning = slot === 34 && carry.prevScene === LEAVING;
        const evening = hour >= 15.5 && hour < 18 &&
          carry.prevScene !== null && OUTING.includes(carry.prevScene);
        if (!morning && !evening) return false;
      }
      if (scene === WALKING) {
        if (hour < 16 || hour >= 18) return false;
        if (carry.prevScene === null || !OUTING.includes(carry.prevScene)) return false;
      }
      if (scene === COMINGHOME) {
        if (hour < 16 || hour >= 19 || !carry.hasGoneOut) return false;
        if (carry.prevScene !== WALKING && carry.prevScene !== TRAIN &&
            (carry.prevScene === null || !OUTING.includes(carry.prevScene))) return false;
      }
      if (scene === FOLDING) {
        if (hour < 10 || hour >= 18) return false;
        const laundryYesterday = sceneDaysAgo(LAUNDRY, 1) === 1;
        const laundryToday = todayHas(LAUNDRY);
        if (laundryYesterday && !causalGate(dateStr, "laundry-next", 0.8)) return false;
        if (!laundryYesterday && !laundryToday &&
            rngFrom("hakoniwa-folding:" + dateStr)() >= 0.2) return false;
      }
      if (scene === FLOWERVASE) {
        if (hour < 10 || hour >= 18.5) return false;
        const flowerFresh = todayHas("outing-flower-shop") ||
          sceneDaysAgo("outing-flower-shop", 1) === 1;
        if (flowerFresh && !causalGate(dateStr, "flower-home", 0.65)) return false;
        if (!flowerFresh && rngFrom("hakoniwa-flower-vase:" + dateStr)() >= 0.08) return false;
      }
      if (scene === CLEANING) {
        if (hour < 8 || hour >= 16) return false;
        const messyYesterday = sceneDaysAgo("room-rare-messy", 1) === 1;
        if (!messyYesterday && rngFrom("hakoniwa-cleaning:" + dateStr)() >= 0.45) return false;
      }
    }
    const isOuting = OUTING.includes(scene);
    if (isOuting && (carry.bathDone || carry.eveningHome)) return false;
    if (carry.bathDone && min >= 1080 &&
        !NIGHT_SCENES.concat([BED, DRESSER, PERFUME]).includes(scene)) return false;
    if (carry.hasGoneOut && min >= 600 && min < 1050 && PAJAMA.includes(scene)) return false;
    if (kind === "work" && min >= 540 && min < 900 &&
        SALON.concat([GYM, SPA, "outing-shopping", CONV, SPLURGE,
          MUSEUM, PICNIC, SAUNA, COOKING]).includes(scene)) return false;
    return true;
  }

  function chooseScene(slot, rng) {
    // レア / 風呂キャン上書き (pick 消費なし)
    if (rare) {
      if (rare.type === "room-rare-morning-bath" && slot === 28) return rare.type;
      if (rare.type === "room-rare-cupnoodle" && slot === 74) return rare.type;
      if ((rare.type === "room-rare-potatochips" || rare.type === "room-rare-messy") &&
          slot === rare.lazySlot) return rare.type;
      // 夜更かしの夜は下の静かなローテーションで決める
    }
    if (bathCancelTonight && slot === 76 && !carry.bathDone && carry.prevScene !== BED) {
      return BED;
    }
    // 夜更かし: 22:00-23:30 と翌0:00-2:30 は静かなローテーション、3:00就寝
    if (nightowl && NIGHTOWL_QUIET[slot]) return NIGHTOWL_QUIET[slot];
    if (nightowlContinuation && NIGHTOWL_EARLY[slot]) return NIGHTOWL_EARLY[slot];
    if (slot < 24 || slot > 90) return SLEEP;
    if (!nightowl && slot >= bedtimeHour * 4) return SLEEP;

    // 夕方の帰り道 (2026-12-18): 用事→電車→帰り道→帰宅。外出の直後だけ。
    if (newScenes && carry.prevScene !== null) {
      const prev = carry.prevScene;
      if (slot === 64 && kind === "work" && OUTING.includes(prev) &&
          eligible(TRAIN, slot)) return TRAIN;
      if ((slot === 64 || slot === 66) && OUTING.includes(prev) &&
          prev !== WALKING && eligible(WALKING, slot)) return WALKING;
      if ((slot === 66 || slot === 68) &&
          (prev === WALKING || prev === TRAIN) &&
          eligible(COMINGHOME, slot)) return COMINGHOME;
    }
    const rawPool = phasePool(slot, kind, wet, clear, bedtimeHour, nightowl, newScenes);
    let pool = rawPool.filter((s) => eligible(s, slot));
    if (carry.shoppingPending) {
      const follow = pool.filter((s) => FOLLOW_SET.includes(s));
      if (follow.length) pool = follow;
      else if (!rawPool.some((s) => OUTING.includes(s))) {
        const putAway = FOLLOW_SET.filter((s) => eligible(s, slot));
        if (putAway.length) pool = putAway;
      }
    }
    if (!pool.length) {
      pool = widenPool(slot, kind, newScenes).filter((s) => eligible(s, slot));
      if (carry.shoppingPending) {
        const follow = pool.filter((s) => FOLLOW_SET.includes(s));
        if (follow.length) pool = follow;
      }
    }
    if (pool.length) return pick(rng, weightedCandidates(pool));
    // 緩和条件
    let relaxed = widenPool(slot, kind, newScenes).filter((s) =>
      s !== carry.prevScene &&
      !(carry.salonDone && SALON.includes(s)) &&
      !(carry.bathDone && s === BATH) &&
      !(carry.dinnerDone && s === DINNER));
    if (!relaxed.length) relaxed = [HOMECAFE];
    return pick(rng, relaxed);
  }

  function applyCarry(scene, slot) {
    carry.prevScene = scene;
    carry.counts[scene] = (carry.counts[scene] || 0) + 1;
    if (SALON.includes(scene)) carry.salonDone = true;
    if (scene === FRUIT) carry.breakfastDone = true;
    if (scene === LUNCH || scene === TEA || scene === PICNIC) carry.lunchDone = true;
    if (scene === DINNER || scene === "room-rare-cupnoodle") carry.dinnerDone = true;
    if (scene === BATH || scene === SPA || scene === SAUNA) carry.bathDone = true;
    if (OUTING.includes(scene)) carry.hasGoneOut = true;
    if (slot >= 62 && !OUTING.includes(scene)) carry.eveningHome = true;
    if (SHOPPING_SET.includes(scene)) {
      carry.shoppingPending = true;
      carry.lastShoppingScene = scene;
    } else if (carry.shoppingPending && FOLLOW_SET.includes(scene)) {
      carry.shoppingPending = false;
      carry.lastShoppingScene = null;
    }
  }

  const upTo = opts.upToSlot !== undefined ? opts.upToSlot : 94;
  const scenes = {};
  for (let slot = 0; slot <= Math.min(upTo, 94); slot += 2) {
    const rng = rngFrom("hakoniwa-slot15:" + dateStr + ":" + slot + ":" + mood);
    rng(); rng(); rng();
    const scene = chooseScene(slot, rng);
    pick(rng, [scene]); // 活動名 pick 1回消費
    scenes[slot] = scene;
    applyCarry(scene, slot);
  }
  return { date: dateStr, kind, weather, mood, rare, scenes };
}

// 前日の大きな出来事として記録される条件 (スペースの EVENT_KINDS と同じ)。
// シーンが起きても、働く日のお花屋さん・デパコスの用事や、16時前の
// コンビニ、10時台のお買い物のように記録されない場合は翌日休ませない。
const SPECIAL_EVENT_RULES = {
  "outing-nail": { dayKind: "rest", bands: ["昼", "夕方"] },
  "outing-salon": { dayKind: "rest", bands: ["昼", "夕方"] },
  "outing-hair-salon": { dayKind: "rest", bands: ["昼", "夕方"] },
  "outing-hair-set": { dayKind: "rest", bands: ["昼", "夕方"] },
  "outing-head-spa": { dayKind: "rest", bands: ["昼", "夕方"] },
  "outing-shopping": { dayKind: "rest", bands: ["昼", "夕方"], hours: [10, 18] },
  "outing-depacos": { dayKind: "rest", bands: ["昼", "夕方"] },
  "outing-flower-shop": { dayKind: "rest", bands: ["朝", "昼", "夕方"], hours: [10, 19] },
  "outing-afternoon-tea": { dayKind: "rest", bands: ["昼", "夕方"] },
  "outing-gym": { bands: ["昼", "夕方"] },
  "outing-hotel-spa": { dayKind: "rest", bands: ["昼", "夕方"] },
  "outing-convenience": { dayKind: "work", bands: ["夕方", "夜"] },
  "outing-bakery": { bands: ["朝", "昼", "夕方"], hours: [10, 18] },
  "outing-bookstore": { bands: ["朝", "昼", "夕方"], hours: [10, 18] },
  "outing-museum": { bands: ["朝", "昼", "夕方"], hours: [10, 18] },
  "outing-supermarket": { bands: ["朝", "昼", "夕方"], hours: [10, 18] },
  "outing-picnic": { dayKind: "rest", bands: ["昼"], hours: [11, 16], weather: "clear" },
  "outing-sauna": { bands: ["夜"], hours: [19, 22] },
  "room-rare-potatochips": { dayKind: "rest", bands: ["昼", "夕方"], hours: [13, 18] },
  "room-rare-messy": { dayKind: "rest", bands: ["昼", "夕方"], hours: [13, 18] },
  "room-rare-morning-bath": { bands: ["朝"], hours: [6, 10] },
  "room-rare-cupnoodle": { bands: ["夕方", "夜"], hours: [17, 20] },
  "room-rare-nightowl": { bands: ["夜"], hours: [23, 24] },
};
function bandForSlot(slot, scene) {
  if (scene === "room-rare-nightowl") return "夜";
  const min = slot * 15;
  if (min >= 1380 || min < 360) return "深夜";
  if (min < 660) return "朝";
  if (min < 960) return "昼";
  if (min < 1140) return "夕方";
  return "夜";
}
function specialEventLogged(scene, slot, day) {
  const rule = SPECIAL_EVENT_RULES[scene];
  if (!rule) return false;
  if (rule.dayKind && rule.dayKind !== day.kind) return false;
  if (!rule.bands.includes(bandForSlot(slot, scene))) return false;
  const hour = Math.floor(slot / 4);
  if (rule.hours && (hour < rule.hours[0] || hour >= rule.hours[1])) return false;
  if (rule.weather === "clear") {
    const clear = day.date >= WEATHER_SYNC_START_DATE
      ? !(day.weather === "雨" || day.weather === "雪")
      : (day.weather === "晴れ" || day.weather === "風" || day.weather === "風の強い日");
    if (!clear) return false;
  }
  return true;
}
// その日の大きな出来事から、翌日に休ませるシーンのセットを作る。
function nextDayExcluded(day) {
  const next = new Set();
  let prevSalon = false, prevShop = false;
  Object.entries(day.scenes).forEach(([slot, scene]) => {
    if (!specialEventLogged(scene, Number(slot), day)) return;
    next.add(scene);
    if (SALON.includes(scene)) prevSalon = true;
    if (scene === "outing-shopping" || scene === "outing-depacos") prevShop = true;
  });
  if (prevSalon) SALON.forEach((s) => next.add(s));
  if (prevShop) { next.add("outing-shopping"); next.add("outing-depacos"); }
  return next;
}

// 前日除外セットと因果の連鎖の履歴。天気同期日 (2026-12-19) 以降は
// 同期日から連鎖シミュレーションする: それ以前の日はスペースと
// ウィジェットで天気の決め方が違っていたため、保存スロットを再現
// できない。同期日からは日別天気 (weatherByDate、キャッシュ済み) が
// スペースと一致するので、履歴も一致する。同期日より前は従来どおり
// スペース開始日 2026-12-14 から (上限120日)。
function chainStateFromPrevDays(dateStr, weatherByDate) {
  let start;
  if (dateStr >= WEATHER_SYNC_START_DATE) {
    start = WEATHER_SYNC_START_DATE;
  } else {
    start = addDays(dateStr, -120);
    if (start < "2026-12-14") start = "2026-12-14";
  }
  let excluded = new Set();
  const history = [];
  for (let cur = start; cur < dateStr; cur = addDays(cur, 1)) {
    const day = simulateDay(cur, {
      weatherOverride: weatherByDate ? weatherByDate[cur] : undefined,
      excluded,
      history: history.slice(-7),
    });
    excluded = nextDayExcluded(day);
    history.push({ date: cur, scenes: Object.values(day.scenes) });
  }
  return { excluded, history: history.slice(-7) };
}
function excludedFromPrevDay(dateStr, weatherByDate) {
  return chainStateFromPrevDays(dateStr, weatherByDate).excluded;
}

// 連鎖状態のキャッシュ。同期日から毎日シミュレーションすると年々
// 重くなるので、「その日を決めるための除外セットと履歴」を日付ごとに
// 保存し、翌日は続きから計算する。シーン決定ロジックを変えたら
// CHAIN_LOGIC_VERSION を上げること (古いキャッシュは捨てられる)。
// weatherCount は、その日より前の天気キャッシュ件数。後から過去日の
// 天気が埋まったら件数が増えてキャッシュは無効になり、再計算する。
const CHAIN_CACHE_FILE = "chiwa-chain-sync-v1.json";
const CHAIN_LOGIC_VERSION = 1;
function readChainCache() {
  try {
    if (typeof FileManager === "undefined") return null;
    const fm = FileManager.local();
    const path = fm.joinPath(fm.documentsDirectory(), CHAIN_CACHE_FILE);
    if (!fm.fileExists(path)) return null;
    const parsed = JSON.parse(fm.readString(path));
    if (!parsed || parsed.logicVersion !== CHAIN_LOGIC_VERSION ||
        !parsed.states || typeof parsed.states !== "object") return null;
    return parsed;
  } catch (e) {
    return null;
  }
}
function writeChainCache(cache) {
  try {
    if (typeof FileManager === "undefined") return;
    const fm = FileManager.local();
    const path = fm.joinPath(fm.documentsDirectory(), CHAIN_CACHE_FILE);
    fm.writeString(path, JSON.stringify(cache));
  } catch (e) { /* キャッシュが書けなくても表示は続ける */ }
}
function weatherCountBefore(weatherByDate, dateStr) {
  return Object.keys(weatherByDate || {}).filter((d) => d < dateStr).length;
}
// dateStr を決めるための連鎖状態。キャッシュが使えれば続きから、
// 無ければ同期日から計算する。
function chainStateFor(dateStr, weatherByDate) {
  const cache = readChainCache();
  let start = WEATHER_SYNC_START_DATE;
  let excluded = new Set();
  let history = [];
  if (cache && dateStr >= WEATHER_SYNC_START_DATE) {
    const candidates = Object.keys(cache.states)
      .filter((d) => d >= WEATHER_SYNC_START_DATE && d <= dateStr)
      .sort();
    const resumeDate = candidates[candidates.length - 1];
    const state = resumeDate ? cache.states[resumeDate] : null;
    if (state && state.weatherCount === weatherCountBefore(weatherByDate, resumeDate)) {
      start = resumeDate;
      excluded = new Set(state.excluded);
      history = state.history;
    }
  }
  for (let cur = start; cur < dateStr; cur = addDays(cur, 1)) {
    const day = simulateDay(cur, {
      weatherOverride: weatherByDate ? weatherByDate[cur] : undefined,
      excluded,
      history: history.slice(-7),
    });
    excluded = nextDayExcluded(day);
    history = history.concat([{ date: cur, scenes: Object.values(day.scenes) }]).slice(-7);
  }
  return { excluded, history: history.slice(-7) };
}
// 今日の連鎖状態と明日の連鎖状態を保存する (今日を丸ごと決めてから)。
function rememberChainState(dateStr, weatherByDate, chain) {
  const fullToday = simulateDay(dateStr, {
    weatherOverride: weatherByDate ? weatherByDate[dateStr] : undefined,
    excluded: chain.excluded,
    history: chain.history,
  });
  const tomorrow = addDays(dateStr, 1);
  const cache = readChainCache() || { logicVersion: CHAIN_LOGIC_VERSION, states: {} };
  cache.states[dateStr] = {
    excluded: [...chain.excluded],
    history: chain.history,
    weatherCount: weatherCountBefore(weatherByDate, dateStr),
  };
  cache.states[tomorrow] = {
    excluded: [...nextDayExcluded(fullToday)],
    history: chain.history
      .concat([{ date: dateStr, scenes: Object.values(fullToday.scenes) }])
      .slice(-7),
    weatherCount: weatherCountBefore(weatherByDate, tomorrow),
  };
  // 古い状態は、再開用に直近の1件だけ残して捨てる。
  const dates = Object.keys(cache.states).sort();
  const keep = new Set([dateStr, tomorrow]);
  const older = dates.filter((d) => d < dateStr);
  if (older.length) keep.add(older[older.length - 1]);
  for (const d of dates) if (!keep.has(d)) delete cache.states[d];
  writeChainCache(cache);
}

// 現在シーン (dateStr, slot15)。奇数 slot は直前保持。
// weatherOverride は当日の天気ラベル、weatherByDate は過去日の
// 日別天気ラベル (日付 -> ラベル)。
function sceneAt(dateStr, slot15, weatherOverride, weatherByDate) {
  const evenSlot = slot15 - (slot15 % 2);
  const chain = chainStateFromPrevDays(dateStr, weatherByDate);
  const day = simulateDay(dateStr, {
    weatherOverride,
    excluded: chain.excluded,
    history: chain.history,
    upToSlot: evenSlot,
  });
  return day.scenes[evenSlot];
}

// ---------- 天気取得 (Open-Meteo 東京) ----------
// 日別 weather_code -> 天気ラベル。スペース側 weatherLabelFromCode と
// 完全に同じ対応表。Open-Meteo が出さないコードは曇り (雨にしない)。
function weatherFromCode(code) {
  if (code === 0 || code === 1) return "晴れ";
  if (code === 2 || code === 3) return "曇り";
  if (code === 45 || code === 48) return "霧";
  if ([71, 73, 75, 77, 85, 86].includes(code)) return "雪";
  if ([51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82, 95, 96, 99].includes(code)) return "雨";
  return "曇り";
}
// 同期日より前の従来の現在天気 (今日・過去の表示は変えない)。
async function fetchLiveWeather() {
  const url = "https://api.open-meteo.com/v1/forecast?latitude=35.68&longitude=139.69" +
    "&current=weather_code&timezone=Asia%2FTokyo";
  const req = new Request(url);
  req.timeoutInterval = 5;
  const json = await req.loadJSON();
  return weatherFromCode(json.current.weather_code);
}
// 日別天気。スペース側と完全に同じURL。past_days は過去日の履歴
// シミュレーション用 (キャッシュに無い日を補う)。
const DAILY_WEATHER_URL =
  "https://api.open-meteo.com/v1/forecast?latitude=35.68&longitude=139.69" +
  "&current=temperature_2m&daily=weather_code&timezone=Asia%2FTokyo" +
  "&past_days=92&forecast_days=1";
const WEATHER_CACHE_FILE = "chiwa-weather-sync-v1.json";
function readWeatherCache() {
  try {
    if (typeof FileManager === "undefined") return {};
    const fm = FileManager.local();
    const path = fm.joinPath(fm.documentsDirectory(), WEATHER_CACHE_FILE);
    if (!fm.fileExists(path)) return {};
    const parsed = JSON.parse(fm.readString(path));
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch (e) {
    return {};
  }
}
function writeWeatherCache(cache) {
  try {
    if (typeof FileManager === "undefined") return;
    const fm = FileManager.local();
    const path = fm.joinPath(fm.documentsDirectory(), WEATHER_CACHE_FILE);
    fm.writeString(path, JSON.stringify(cache));
  } catch (e) { /* キャッシュが書けなくても表示は続ける */ }
}
// 日別天気ラベル (日付 -> ラベル) を返す。その日最初に取得した値を
// キャッシュに固定し、後から予報コードが変わってもその日の天気は
// 変えない (スペース側がDBに固定するのと同じ)。取得失敗時は
// キャッシュだけを返し、無い日は保存天気 (日付シード) に落ちる。
async function fetchDailyWeather() {
  const cache = readWeatherCache();
  try {
    let json = null;
    // 一時的な取得失敗で保存天気に落ちるとスペースとずれるので1回だけ再試行。
    for (let attempt = 0; attempt < 2 && !json; attempt++) {
      try {
        const req = new Request(DAILY_WEATHER_URL);
        req.timeoutInterval = 5;
        json = await req.loadJSON();
      } catch (e) {
        if (attempt === 1) throw e;
      }
    }
    const times = json.daily.time;
    const codes = json.daily.weather_code;
    let changed = false;
    for (let i = 0; i < times.length; i++) {
      const date = times[i];
      if (date < WEATHER_SYNC_START_DATE) continue;
      if (cache[date] === undefined && typeof codes[i] === "number") {
        cache[date] = weatherFromCode(codes[i]);
        changed = true;
      }
    }
    if (changed) writeWeatherCache(cache);
  } catch (e) { /* キャッシュのみで続ける */ }
  return cache;
}

// ---------- ウィジェット表示 ----------
async function createWidget() {
  const now = new Date();
  const jst = new Date(now.getTime() + 9 * 60 * 60 * 1000);
  const p = (n) => String(n).padStart(2, "0");
  const dateStr = jst.getUTCFullYear() + "-" + p(jst.getUTCMonth() + 1) + "-" + p(jst.getUTCDate());
  const slot15 = jst.getUTCHours() * 4 + Math.floor(jst.getUTCMinutes() / 15);

  let scene;
  if (dateStr >= WEATHER_SYNC_START_DATE) {
    // 日別天気でスペースと完全同期。取得できなければ保存天気。
    const weatherByDate = await fetchDailyWeather();
    const chain = chainStateFor(dateStr, weatherByDate);
    const day = simulateDay(dateStr, {
      weatherOverride: weatherByDate[dateStr],
      excluded: chain.excluded,
      history: chain.history,
      upToSlot: slot15 - (slot15 % 2),
    });
    scene = day.scenes[slot15 - (slot15 % 2)];
    rememberChainState(dateStr, weatherByDate, chain);
  } else {
    let liveWeather = null;
    try { liveWeather = await fetchLiveWeather(); } catch (e) { liveWeather = null; }
    scene = sceneAt(dateStr, slot15, liveWeather);
  }
  const entry = SCENES[scene] || SCENES[SLEEP];
  const file = entry[0];

  const widget = new ListWidget();
  widget.setPadding(0, 0, 0, 0);
  try {
    const req = new Request(BASE + file);
    widget.backgroundImage = await req.loadImage();
  } catch (e) {
    widget.backgroundColor = new Color("#fdf2f5");
  }

  const next = new Date(now);
  next.setMinutes(now.getMinutes() < 30 ? 30 : 60, 0, 0);
  widget.refreshAfterDate = next;
  return widget;
}

if (typeof ListWidget !== "undefined" && typeof Script !== "undefined") {
  (async () => {
    const widget = await createWidget();
    if (config.runsInWidget) Script.setWidget(widget);
    else widget.presentSmall();
    Script.complete();
  })();
}
if (typeof module !== "undefined" && module.exports) {
  module.exports = { simulateDay, sceneAt, excludedFromPrevDay, chainStateFromPrevDays, chainStateFor, rememberChainState, nextDayExcluded, rareEffective, SCENES, weatherFromCode, savedWeatherAndMood, WEATHER_SYNC_START_DATE, DAILY_WEATHER_URL };
}
