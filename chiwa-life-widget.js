// ちわの生活ウィジェット (Scriptable)
// ホーム画面に今のちわのシーンと活動名を表示します。
const BASE = "https://raw.githubusercontent.com/Anne-yumyum/chiwa-life-widget/main/images/";

// 時間帯ごとのシーン候補 [画像ファイル, 活動名]
const MORNING = [
  ["pokopoko-morning-skincare-v2.webp", "朝のスキンケア"],
  ["pokopoko-steamer-v2.webp", "フェイススチーマー"],
  ["pokopoko-fruit-breakfast.webp", "フルーツ朝食"],
  ["pokopoko-dresser.webp", "ドレッサーで身支度"],
];
const WORK_DAY = [
  ["pokopoko-day-work.webp", "おうちでお仕事"],
  ["pokopoko-cafe-work.webp", "カフェでPC作業"],
];
const LUNCH = [
  ["pokopoko-day-lunch-v2.webp", "カフェランチ"],
];
const REST_DAY = [
  ["pokopoko-day-homecafe-v2.webp", "おうちカフェ"],
  ["pokopoko-day-reading-v2.webp", "ソファで読書"],
  ["pokopoko-hobby-embroidery.webp", "刺繍の時間"],
  ["pokopoko-hobby-baking.webp", "お菓子作り"],
  ["pokopoko-hobby-puzzle.webp", "ジグソーパズル"],
  ["pokopoko-hobby-knitting.webp", "編み物"],
  ["pokopoko-hobby-plants.webp", "観葉植物のお世話"],
  ["pokopoko-hobby-movie.webp", "映画鑑賞"],
  ["pokopoko-nail.webp", "ネイルサロン"],
  ["pokopoko-matsupa.webp", "マツパ"],
  ["pokopoko-afternoontea-v2.webp", "アフタヌーンティー"],
  ["pokopoko-shopping-v2.webp", "お買い物"],
  ["pokopoko-flower-shop.webp", "お花屋さん"],
  ["pokopoko-hairsalon.webp", "美容院"],
  ["pokopoko-headspa.webp", "ヘッドスパ"],
  ["pokopoko-depacos.webp", "デパコス"],
  ["pokopoko-gym.webp", "ジム"],
  ["pokopoko-hotelspa.webp", "ホテルスパ"],
];
const EVENING = [
  ["pokopoko-bagdump.webp", "帰宅してバッグの中身出し"],
  ["pokopoko-conbini.webp", "コンビニご褒美"],
  ["pokopoko-fridge.webp", "冷蔵庫整理"],
  ["pokopoko-splurge-v2.webp", "戦利品を眺める"],
  ["pokopoko-cardboard.webp", "段ボール開封"],
  ["pokopoko-laundry.webp", "ドラム式洗濯"],
];
const NIGHT_EARLY = [
  ["pokopoko-night-dinner.webp", "ヘルシー夕食"],
  ["pokopoko-night-bath.webp", "泡風呂"],
];
const NIGHT_CARE = [
  ["pokopoko-night-skincare-v2.webp", "夜のスキンケア"],
  ["pokopoko-night.webp", "パックしながら日記"],
  ["pokopoko-hand-care.webp", "ハンドケア"],
  ["pokopoko-night-stretch.webp", "寝る前のストレッチ"],
  ["pokopoko-night-reading-v2.webp", "ベッドで読書"],
];
const SLEEP = [["pokopoko-night-sleep.webp", "寝てるちわ"]];
// ごく稀な人間味レア枠
const RARE = [
  ["pokopoko-rare-potatochips.webp", "ベッドでポテチ"],
  ["pokopoko-rare-messy.webp", "散らかった部屋"],
  ["pokopoko-rare-cupnoodle.webp", "カップ麺の夜"],
  ["pokopoko-rare-morning-bath.webp", "朝風呂"],
  ["pokopoko-rare-nightowl.webp", "夜更かしスマホ"],
];

function hash(n) {
  let x = Math.sin(n) * 10000;
  return x - Math.floor(x);
}

function pickScene(now) {
  const h = now.getHours();
  const slot = Math.floor((h * 60 + now.getMinutes()) / 30); // 30分ごと
  const dayNum = Math.floor(now.getTime() / 86400000);
  const seed = dayNum * 100 + slot;
  const isWorkDay = dayNum % 2 === 1; // 働く日と休む日の日替わり

  // レア枠: 1日1回まで、月1回程度
  if (hash(dayNum * 7 + 13) < 0.035 && h >= 10 && h < 22) {
    const rareSlot = 20 + Math.floor(hash(dayNum * 3 + 1) * 20);
    if (slot === rareSlot) {
      return RARE[Math.floor(hash(dayNum * 5 + 2) * RARE.length)];
    }
  }

  let pool;
  if (h < 6 || h >= 23) pool = SLEEP;
  else if (h < 9) pool = MORNING;
  else if (h < 12) pool = isWorkDay ? WORK_DAY : REST_DAY;
  else if (h < 13) pool = isWorkDay ? LUNCH : REST_DAY;
  else if (h < 17) pool = isWorkDay ? WORK_DAY : REST_DAY;
  else if (h < 19) pool = EVENING;
  else if (h < 21) pool = NIGHT_EARLY;
  else pool = NIGHT_CARE;

  return pool[Math.floor(hash(seed) * pool.length)];
}

async function createWidget() {
  const now = new Date();
  const [file, activity] = pickScene(now);

  const widget = new ListWidget();
  widget.setPadding(0, 0, 0, 0);

  try {
    const req = new Request(BASE + file);
    const img = await req.loadImage();
    widget.backgroundImage = img;
  } catch (e) {
    widget.backgroundColor = new Color("#fdf2f5");
  }

  const spacer = widget.addSpacer();
  const stack = widget.addStack();
  stack.setPadding(6, 10, 8, 10);
  stack.backgroundColor = new Color("#ffffff", 0.75);
  const text = stack.addText(activity);
  text.font = Font.mediumSystemFont(13);
  text.textColor = new Color("#8a5a6b");

  // 次の30分で更新を試みる (実際のタイミングはiOSが決めます)
  const next = new Date(now);
  next.setMinutes(now.getMinutes() < 30 ? 30 : 60, 0, 0);
  widget.refreshAfterDate = next;

  return widget;
}

const widget = await createWidget();
if (config.runsInWidget) {
  Script.setWidget(widget);
} else {
  widget.presentMedium();
}
Script.complete();
