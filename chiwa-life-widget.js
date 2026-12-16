// ちわの生活ウィジェット (Scriptable)
// スペース「ちわの生活」のシーン決定ロジック再現版。
// ホーム画面に今のちわのシーンと活動名を表示します。
const BASE = "https://raw.githubusercontent.com/Anne-yumyum/chiwa-life-widget/main/images/";

// ---------- シーンキー → 画像ファイル / 活動名 ----------
const SCENES = {
  "room-bed-gorogoro": ["pokopoko-bed.webp", "ベッドでゴロゴロ"],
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
  "rare-morning-bath": ["pokopoko-rare-morning-bath.webp", "朝風呂"],
  "rare-potatochips": ["pokopoko-rare-potatochips.webp", "ベッドでポテチ"],
  "rare-messy": ["pokopoko-rare-messy.webp", "散らかった部屋"],
  "rare-cupnoodle": ["pokopoko-rare-cupnoodle.webp", "カップ麺の夜"],
  "rare-nightowl": ["pokopoko-rare-nightowl.webp", "夜更かしスマホ"],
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
  HAND = "room-hand-care", SLEEP = "room-night-sleep";

const SALON = ["outing-nail", "outing-salon", "outing-hair-salon", "outing-hair-set", "outing-head-spa"];
const SHOP = ["outing-shopping", "outing-depacos", "outing-flower-shop"];
const HOBBY = ["room-hobby-embroidery", "room-hobby-baking", "room-hobby-puzzle",
  "room-hobby-knitting", "room-hobby-plants", "room-hobby-movie"];
const HOME_DAY = [HOMECAFE, DREAD, FRIDGE, CARDBOARD, PERFUME, BAG, SPLURGE, LAUNDRY, BED, DRESSER];
const EVENING_HOME = ["room-hobby-movie", SPLURGE, CARDBOARD, FRIDGE, PERFUME, HOMECAFE, DREAD, BAG];
const NIGHT_SCENES = [DINNER, BATH, NSKIN, STRETCH, STRETCHB, DIARY, NREAD, HAND];
const RARE_SCENES = ["rare-morning-bath", "rare-potatochips", "rare-messy", "rare-cupnoodle", "rare-nightowl"];
const PAJAMA = [BED, MSKIN, STEAMER, LAUNDRY, FRUIT, DINNER, BATH, NSKIN,
  STRETCH, STRETCHB, DIARY, NREAD, HAND].concat(RARE_SCENES);
const SHOPPING_SET = ["outing-shopping", "outing-depacos", "outing-flower-shop", CONV];
const FOLLOW_SET = [SPLURGE, CARDBOARD, BAG, FRIDGE, PERFUME, DRESSER, HOMECAFE];
const COUNT_CAPS = {
  [WORK]: 4, [CAFEWORK]: 2, [HOMECAFE]: 3, [DREAD]: 3, [BED]: 4, [BAG]: 3,
  [SPLURGE]: 3, [DIARY]: 2, [NREAD]: 2, [FRIDGE]: 3, [DRESSER]: 3,
  [PERFUME]: 3, [CARDBOARD]: 3, [LAUNDRY]: 2,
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
  if (bath < 0.04) type = "rare-morning-bath";
  else if (rest && potato < 0.07) type = "rare-potatochips";
  else if (rest && messy < 0.07) type = "rare-messy";
  else if (cup < 0.04) type = "rare-cupnoodle";
  else if (owl < 0.035) type = "rare-nightowl";
  if (!type) return null;
  let lazySlot = null;
  if (type === "rare-potatochips" || type === "rare-messy") {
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
function phasePool(slot, kind, wet, clear) {
  const work = kind === "work";
  switch (slot) {
    case 24: return [BED];
    case 26: return [STEAMER];
    case 28: return [MSKIN];
    case 30: return [FRUIT];
    case 32: return work ? [DRESSER] : [LAUNDRY, HOMECAFE];
    case 34: return work ? [PERFUME, FRIDGE] : [HOMECAFE, DREAD];
    case 36: return work ? [WORK] : [DREAD, HOMECAFE, FRIDGE];
    case 38: return work ? [FRIDGE, CARDBOARD, WORK] : [DRESSER, PERFUME, FRIDGE];
    case 40: return work ? [WORK]
      : (wet ? HOBBY.concat(HOME_DAY) : [FRIDGE, PERFUME, DREAD, HOMECAFE]);
    case 42: return work ? [CARDBOARD, DREAD, HOMECAFE]
      : (wet ? HOME_DAY.slice() : (clear ? SHOP.concat(SHOP) : HOME_DAY.slice()));
    case 44: return work ? [CAFEWORK]
      : (wet ? ["outing-flower-shop", "outing-depacos"].concat(HOME_DAY)
             : SALON.concat(SALON, SHOP));
    case 46: return work ? [LUNCH] : [TEA];
    case 48: return work
      ? (wet ? [CAFEWORK, "outing-flower-shop"]
             : ["outing-flower-shop", "outing-depacos", CAFEWORK])
      : (wet ? HOME_DAY.slice() : SHOP.concat([GYM], SALON));
    case 50: return work ? [CAFEWORK, "outing-depacos", "outing-flower-shop"]
      : (wet ? HOME_DAY.slice() : [GYM, SPA].concat(SHOP, SALON));
    case 52: return work ? [WORK] : [BAG, SPLURGE, CARDBOARD].concat(HOME_DAY);
    case 54: return work ? [DREAD, HOMECAFE, FRIDGE, CARDBOARD] : HOBBY.slice();
    case 56: return work ? [WORK] : HOME_DAY.slice();
    case 58: return work ? [HOMECAFE, DREAD, CARDBOARD, FRIDGE] : HOME_DAY.slice();
    case 60: return work
      ? (wet ? [CONV, GYM] : [GYM, "outing-shopping", CONV, "outing-depacos"])
      : HOBBY.slice();
    case 62: return work
      ? (wet ? [BAG, CONV] : ["outing-shopping", CONV, "outing-flower-shop", GYM])
      : HOME_DAY.slice();
    case 64: return work ? [CONV, BAG] : EVENING_HOME.slice();
    case 66: return [BAG].concat(EVENING_HOME);
    case 68: return EVENING_HOME.slice();
    case 70: return EVENING_HOME.slice();
    case 72: return [PERFUME, DRESSER, FRIDGE, CARDBOARD, HOMECAFE];
    case 74: return [DINNER];
    case 76: return [BATH];
    case 78: return [NSKIN];
    case 80: return [STRETCH];
    case 82: return [DIARY];
    case 84: return [NREAD];
    case 86: return [HAND];
    case 88: return [STRETCHB];
    case 90: return [BED];
    default: return [SLEEP];
  }
}

function widenPool(slot, kind) {
  const min = slot * 15;
  if (min < 600) return [DRESSER, PERFUME, FRIDGE, HOMECAFE, DREAD, LAUNDRY];
  if (min < 1050) return kind === "work"
    ? [WORK, CAFEWORK, HOMECAFE, DREAD, FRIDGE, CARDBOARD, PERFUME, BAG]
    : [HOMECAFE, DREAD].concat(HOBBY, [FRIDGE, CARDBOARD, PERFUME, BAG, SPLURGE, DRESSER, LAUNDRY, BED]);
  if (min < 1110) return [FRIDGE, PERFUME, DRESSER, CARDBOARD, HOMECAFE, BAG, SPLURGE, DREAD];
  return [NSKIN, STRETCH, DIARY, NREAD, HAND, STRETCHB, DRESSER, PERFUME, BED];
}

// ---------- 1日のシミュレーション ----------
// opts: { weatherOverride, excluded:Set, upToSlot }
function simulateDay(dateStr, opts) {
  opts = opts || {};
  const kind = dayKindOf(dateStr);
  const { weather: saved, mood } = savedWeatherAndMood(dateStr);
  const weather = opts.weatherOverride || saved;
  const wet = weather === "雨" || weather === "雪";
  const clear = weather === "晴れ" || weather === "風";
  const rare = rareEffective(dateStr);
  const tomorrowRare = rareEffective(addDays(dateStr, 1));
  const bathCancelTonight = !!tomorrowRare && tomorrowRare.type === "rare-morning-bath";
  const excluded = new Set(opts.excluded || []);
  if (rare && (rare.type === "rare-potatochips" || rare.type === "rare-messy")) {
    SALON.concat(["outing-shopping", "outing-depacos", "outing-flower-shop", CONV, TEA, GYM, SPA])
      .forEach((s) => excluded.add(s));
  }

  const carry = {
    prevScene: null, counts: {}, salonDone: false, breakfastDone: false,
    lunchDone: false, dinnerDone: false, bathDone: false, hasGoneOut: false,
    eveningHome: false, shoppingPending: false,
  };

  function eligible(scene, slot) {
    const min = slot * 15;
    if (scene === carry.prevScene) return false;
    if (excluded.has(scene)) return false;
    const cap = COUNT_CAPS[scene] !== undefined ? COUNT_CAPS[scene] : 1;
    if ((carry.counts[scene] || 0) >= cap) return false;
    if (carry.salonDone && SALON.includes(scene)) return false;
    if (scene === FRUIT && carry.breakfastDone) return false;
    if ((scene === LUNCH || scene === TEA) && carry.lunchDone) return false;
    if (scene === DINNER && carry.dinnerDone) return false;
    if ((scene === BATH || scene === SPA) && carry.bathDone) return false;
    if (NIGHT_SCENES.includes(scene) && min < 1050) return false;
    if ([MSKIN, STEAMER, FRUIT].includes(scene) && min >= 600) return false;
    if (scene === LAUNDRY && min >= 1020) return false;
    if (scene === BED && min >= 600 && min < 1320 &&
        !(kind === "rest" && min >= 780 && min < 1020)) return false;
    if (scene === LUNCH && !(min >= 660 && min < 840)) return false;
    if ((scene === WORK || scene === CAFEWORK) &&
        !(kind === "work" && min >= 540 && min < 1020)) return false;
    if (SALON.concat(["outing-shopping", "outing-depacos", "outing-flower-shop", GYM, SPA]).includes(scene) &&
        !(min >= 600 && min < 1050)) return false;
    if (scene === CONV && !(min >= 900 && min < 1140)) return false;
    if ([SPLURGE, CARDBOARD, BAG].includes(scene) && min < 600) return false;
    if (scene === TEA && !(min >= 660 && min < 960)) return false;
    if (HOBBY.includes(scene)) {
      if (!(kind === "rest" && min >= 600 && min < 1110)) return false;
      if (scene === "room-hobby-movie" && min < 720) return false;
    }
    if (scene === DINNER && !(min >= 1050 && min < 1200)) return false;
    if (scene === BATH && !(min >= 1080 && min < 1290)) return false;
    const isOuting = scene.startsWith("outing-");
    if (isOuting && (carry.bathDone || carry.eveningHome)) return false;
    if (carry.bathDone && min >= 1080 &&
        !NIGHT_SCENES.concat([BED, DRESSER, PERFUME]).includes(scene)) return false;
    if (carry.hasGoneOut && min >= 600 && min < 1050 && PAJAMA.includes(scene)) return false;
    if (kind === "work" && min >= 540 && min < 900 &&
        SALON.concat([GYM, SPA, "outing-shopping", CONV, SPLURGE]).includes(scene)) return false;
    return true;
  }

  function minCountOnly(pool) {
    const min = Math.min.apply(null, pool.map((s) => carry.counts[s] || 0));
    return pool.filter((s) => (carry.counts[s] || 0) === min);
  }

  function chooseScene(slot, rng) {
    // レア / 風呂キャン上書き (pick 消費なし)
    if (rare) {
      if (rare.type === "rare-morning-bath" && slot === 28) return rare.type;
      if (rare.type === "rare-cupnoodle" && slot === 74) return rare.type;
      if ((rare.type === "rare-potatochips" || rare.type === "rare-messy") &&
          slot === rare.lazySlot) return rare.type;
      if (rare.type === "rare-nightowl" && (slot === 92 || slot === 94)) return rare.type;
    }
    if (bathCancelTonight && slot === 76 && !carry.bathDone && carry.prevScene !== BED) {
      return BED;
    }
    if (slot < 24 || slot > 90) return SLEEP;

    let pool = phasePool(slot, kind, wet, clear).filter((s) => eligible(s, slot));
    if (carry.shoppingPending && pool.length) {
      const follow = pool.filter((s) => FOLLOW_SET.includes(s));
      if (follow.length) pool = follow;
      else if (!pool.some((s) => s.startsWith("outing-"))) {
        pool = FOLLOW_SET.filter((s) => eligible(s, slot));
      }
    }
    if (!pool.length) {
      pool = widenPool(slot, kind).filter((s) => eligible(s, slot));
    }
    if (pool.length) return pick(rng, minCountOnly(pool));
    // 緩和条件
    let relaxed = widenPool(slot, kind).filter((s) =>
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
    if (scene === LUNCH || scene === TEA) carry.lunchDone = true;
    if (scene === DINNER || scene === "rare-cupnoodle") carry.dinnerDone = true;
    if (scene === BATH || scene === SPA) carry.bathDone = true;
    if (scene.startsWith("outing-")) carry.hasGoneOut = true;
    if (slot >= 62 && !scene.startsWith("outing-")) carry.eveningHome = true;
    if (SHOPPING_SET.includes(scene)) carry.shoppingPending = true;
    else if (FOLLOW_SET.includes(scene)) carry.shoppingPending = false;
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

// 前日除外セット。スペース開始日 2026-12-14 から連鎖シミュレーションする
// (上限120日。それ以前の誤差は連鎖の中でほぼ収束する)。
function excludedFromPrevDay(dateStr) {
  const special = SALON.concat(["outing-shopping", "outing-depacos",
    "outing-flower-shop", TEA, GYM, SPA, CONV], RARE_SCENES);
  let start = addDays(dateStr, -120);
  if (start < "2026-12-14") start = "2026-12-14";
  let excluded = new Set();
  for (let cur = start; cur < dateStr; cur = addDays(cur, 1)) {
    const day = simulateDay(cur, { excluded });
    const next = new Set();
    let prevSalon = false, prevShop = false;
    Object.values(day.scenes).forEach((s) => {
      if (special.includes(s)) next.add(s);
      if (SALON.includes(s)) prevSalon = true;
      if (s === "outing-shopping" || s === "outing-depacos") prevShop = true;
    });
    if (prevSalon) SALON.forEach((s) => next.add(s));
    if (prevShop) { next.add("outing-shopping"); next.add("outing-depacos"); }
    excluded = next;
  }
  return excluded;
}

// 現在シーン (dateStr, slot15)。奇数 slot は直前保持。
function sceneAt(dateStr, slot15, weatherOverride) {
  const evenSlot = slot15 - (slot15 % 2);
  const excluded = excludedFromPrevDay(dateStr);
  const day = simulateDay(dateStr, {
    weatherOverride, excluded, upToSlot: evenSlot,
  });
  return day.scenes[evenSlot];
}

// ---------- 天気取得 (Open-Meteo 東京) ----------
function weatherFromCode(code) {
  if (code === 0 || code === 1) return "晴れ";
  if (code === 2 || code === 3) return "曇り";
  if (code === 45 || code === 48) return "霧";
  if ([71, 73, 75, 77, 85, 86].includes(code)) return "雪";
  return "雨";
}
async function fetchLiveWeather() {
  const url = "https://api.open-meteo.com/v1/forecast?latitude=35.68&longitude=139.69" +
    "&current=weather_code&timezone=Asia%2FTokyo";
  const req = new Request(url);
  req.timeoutInterval = 5;
  const json = await req.loadJSON();
  return weatherFromCode(json.current.weather_code);
}

// ---------- ウィジェット表示 ----------
async function createWidget() {
  const now = new Date();
  const jst = new Date(now.getTime() + 9 * 60 * 60 * 1000);
  const p = (n) => String(n).padStart(2, "0");
  const dateStr = jst.getUTCFullYear() + "-" + p(jst.getUTCMonth() + 1) + "-" + p(jst.getUTCDate());
  const slot15 = jst.getUTCHours() * 4 + Math.floor(jst.getUTCMinutes() / 15);

  let liveWeather = null;
  try { liveWeather = await fetchLiveWeather(); } catch (e) { liveWeather = null; }
  const scene = sceneAt(dateStr, slot15, liveWeather);
  const entry = SCENES[scene] || SCENES[SLEEP];
  const file = entry[0], activity = entry[1];

  const widget = new ListWidget();
  widget.setPadding(0, 0, 0, 0);
  try {
    const req = new Request(BASE + file);
    widget.backgroundImage = await req.loadImage();
  } catch (e) {
    widget.backgroundColor = new Color("#fdf2f5");
  }
  widget.addSpacer();
  const stack = widget.addStack();
  stack.setPadding(6, 10, 8, 10);
  stack.backgroundColor = new Color("#ffffff", 0.75);
  const text = stack.addText(activity);
  text.font = Font.mediumSystemFont(13);
  text.textColor = new Color("#8a5a6b");

  const next = new Date(now);
  next.setMinutes(now.getMinutes() < 30 ? 30 : 60, 0, 0);
  widget.refreshAfterDate = next;
  return widget;
}

if (typeof ListWidget !== "undefined" && typeof Script !== "undefined") {
  (async () => {
    const widget = await createWidget();
    if (config.runsInWidget) Script.setWidget(widget);
    else widget.presentMedium();
    Script.complete();
  })();
}
if (typeof module !== "undefined" && module.exports) {
  module.exports = { simulateDay, sceneAt, excludedFromPrevDay, rareEffective, SCENES };
}
