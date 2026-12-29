// 三つの封印と、黒き城 - マスターデータ (Step 5-3 / B案・v5)
const SAVE_KEY = "miniRpgSave_v5";
const SAVE_VERSION = 5;
const MUTE_KEY = "miniRpgMute_v1";
const ENC_KEY = "miniRpgEncounter_v1";
const VIEW_SIZE = 9;

const ELEMENT_META = {
  fire: "🔥",
  ice: "❄️",
  thunder: "⚡",
  wind: "🍃",
  heal: "💚",
  phys: "💥",
  buff: "🛡️",
};

const ELEMENT_LABELS = {
  fire: "炎",
  ice: "氷",
  thunder: "雷",
  wind: "風",
};

const EQUIP_SLOT_LABELS = {
  weapon: "⚔️ ぶき",
  armor: "🛡️ ぼうぐ",
  accessory: "💍 アクセ",
};

const IMAGES = {
  hero: "images/hero.png",
  mina: "images/mina.png",
  gail: "images/gail.png",
  elder: "images/elder.png",
  guard: "images/guard.png",
  slime: "images/slime.png",
  ghost: "images/ghost.png",
  wolf: "images/wolf.png",
  skeleton: "images/skeleton.png",
  dragon: "images/dragon.png",
  gargoyle: "images/gargoyle.png",
  darkknight: "images/darkknight.png",
  demonlord: "images/demonlord.png",
  goblin: "images/goblin.png",
  lizard: "images/lizard.png",
  shadow: "images/shadow.png",
  bloodghost: "images/bloodghost.png",
  armorknight: "images/armorknight.png",
  demonmage: "images/demonmage.png",
  poisonslime: "images/poisonslime.png",
  poisonbee: "images/poisonbee.png",
  treant: "images/treant.png",
  guardian: "images/guardian.png",
  mistgolem: "images/mistgolem.png",
};

// キャラ別・レベル習得式の魔法／わざ
const SPELLS = {
  hero: [
    { id: "fire", name: "ファイア", element: "fire", cost: 4, base: 12, lvScale: 4, unlockLv: 1, desc: "炎の単体魔法" },
    { id: "blizzard", name: "ブリザド", element: "ice", cost: 6, base: 18, lvScale: 5, unlockLv: 2, desc: "氷の単体魔法" },
    { id: "thunder", name: "サンダー", element: "thunder", cost: 8, base: 26, lvScale: 6, unlockLv: 4, desc: "雷の強単体魔法" },
    { id: "heal", name: "ヒール", element: "heal", cost: 3, base: 12, lvScale: 4, unlockLv: 1, curesPoison: true, desc: "HP回復＆毒治療" },
  ],
  mina: [
    { id: "wind", name: "ウインド", element: "wind", cost: 4, base: 14, lvScale: 4, unlockLv: 1, desc: "風の単体魔法" },
    { id: "iceneedle", name: "アイスニードル", element: "ice", cost: 6, base: 20, lvScale: 5, unlockLv: 2, desc: "氷の鋭い刃" },
    { id: "tempest", name: "テンペスト", element: "wind", cost: 9, base: 30, lvScale: 6, unlockLv: 4, desc: "暴風の強魔法" },
    { id: "cure", name: "キュア", element: "heal", cost: 3, base: 16, lvScale: 5, unlockLv: 1, curesPoison: true, desc: "HP大回復＆毒治療" },
  ],
  gail: [
    { id: "ironwall", name: "てっぺき", element: "buff", cost: 3, type: "ironwall", unlockLv: 1, desc: "被ダメ60%減＆挑発" },
    { id: "smash", name: "スマッシュ", element: "phys", cost: 4, type: "phys", mult: 1.55, unlockLv: 1, desc: "高威力の重撃" },
    { id: "armorbreak", name: "アーマーブレイク", element: "phys", cost: 6, type: "debuff", mult: 1.35, unlockLv: 3, desc: "打撃＋敵ATK↓(3T)" },
    { id: "crossslash", name: "クロススラッシュ", element: "phys", cost: 8, type: "double", mult: 0.9, unlockLv: 5, desc: "高会心の2連撃" },
  ],
};

// 装備マスター（B案：武器・防具・アクセの3枠）
const EQUIP_ITEMS = {
  // 武器
  woodenSword: { id: "woodenSword", name: "きのつるぎ", slot: "weapon", atk: 2, def: 0, hp: 0, mp: 0, mag: 0, allowed: ["hero", "gail"], desc: "初心者の剣" },
  woodenStaff: { id: "woodenStaff", name: "きのつえ", slot: "weapon", atk: 1, def: 0, hp: 0, mp: 0, mag: 1, allowed: ["mina"], desc: "魔道士の基本杖" },
  ironSword: { id: "ironSword", name: "てつのけん", slot: "weapon", atk: 4, def: 1, hp: 0, mp: 0, mag: 0, allowed: ["hero", "gail"], desc: "王国騎士の鉄剣" },
  steelSword: { id: "steelSword", name: "はがねのつるぎ", slot: "weapon", atk: 7, def: 0, hp: 0, mp: 0, mag: 0, allowed: ["hero", "gail"], desc: "よく鍛えた鋼の剣" },
  windStaff: { id: "windStaff", name: "かぜのつえ", slot: "weapon", atk: 2, def: 0, hp: 0, mp: 10, mag: 7, allowed: ["mina"], desc: "風の力を宿す杖" },
  heroSword: { id: "heroSword", name: "ゆうしゃのけん", slot: "weapon", atk: 11, def: 1, hp: 0, mp: 0, mag: 2, allowed: ["hero"], desc: "勇者専用の聖なる剣" },
  knightBlade: { id: "knightBlade", name: "きしのたいけん", slot: "weapon", atk: 13, def: 2, hp: 0, mp: 0, mag: 0, allowed: ["gail", "hero"], desc: "重い一撃を放つ大剣" },
  mistWand: { id: "mistWand", name: "きりのまじょう", slot: "weapon", atk: 3, def: 0, hp: 0, mp: 18, mag: 12, allowed: ["mina"], desc: "古代遺跡の秘杖" },
  excalibur: { id: "excalibur", name: "エクスカリバー", slot: "weapon", atk: 18, def: 2, hp: 0, mp: 0, mag: 4, allowed: ["hero", "gail"], desc: "伝説の輝ける名剣" },

  // 防具
  clothTunic: { id: "clothTunic", name: "ぬののふく", slot: "armor", atk: 0, def: 2, hp: 0, mp: 0, mag: 0, allowed: ["hero", "mina", "gail"], desc: "動きやすい旅服" },
  leatherArmor: { id: "leatherArmor", name: "かわのよろい", slot: "armor", atk: 0, def: 4, hp: 10, mp: 0, mag: 0, allowed: ["hero", "mina", "gail"], desc: "軽くて丈夫な革鎧" },
  ironMail: { id: "ironMail", name: "てつのよろい", slot: "armor", atk: 0, def: 7, hp: 18, mp: 0, mag: 0, allowed: ["hero", "gail"], desc: "守りに優れた鉄鎧" },
  guardMail: { id: "guardMail", name: "ガーディアンメイル", slot: "armor", atk: 0, def: 11, hp: 30, mp: 0, mag: 0, allowed: ["hero", "gail"], desc: "遺跡に眠る重厚な鎧" },
  sageRobe: { id: "sageRobe", name: "せいじゃのローブ", slot: "armor", atk: 0, def: 8, hp: 28, mp: 16, mag: 4, allowed: ["hero", "mina", "gail"], desc: "魔力を高める法衣" },
  dragonScale: { id: "dragonScale", name: "りゅうりんのよろい", slot: "armor", atk: 2, def: 14, hp: 40, mp: 0, mag: 0, allowed: ["hero", "gail"], desc: "竜の鱗で編んだ鎧" },

  // アクセサリ
  magicRing: { id: "magicRing", name: "まりょくのゆびわ", slot: "accessory", atk: 0, def: 0, hp: 0, mp: 6, mag: 6, allowed: ["hero", "mina", "gail"], desc: "魔法と回復を強化" },
  lifeBracelet: { id: "lifeBracelet", name: "いのちのうでわ", slot: "accessory", atk: 0, def: 2, hp: 28, mp: 0, mag: 0, allowed: ["hero", "mina", "gail"], desc: "最大HPを大きく上昇" },
  poisonCharm: { id: "poisonCharm", name: "どくよけのまもり", slot: "accessory", atk: 0, def: 2, hp: 6, mp: 0, mag: 0, poisonResist: 0.5, allowed: ["hero", "mina", "gail"], desc: "どくになる確率を半減" },
  mistCloak: { id: "mistCloak", name: "きりのマント", slot: "accessory", atk: 4, def: 4, hp: 0, mp: 0, mag: 0, allowed: ["hero", "mina", "gail"], desc: "攻守を上げる霧の外套" },
  heroEmblem: { id: "heroEmblem", name: "おうけのもんしょう", slot: "accessory", atk: 6, def: 2, hp: 20, mp: 10, mag: 6, allowed: ["hero", "mina", "gail"], desc: "全能力を引き上げる紋章" },
};

// 初期所持装備（初期装備分を含む）
const INITIAL_OWNED_EQUIP = {
  woodenSword: 1,
  woodenStaff: 1,
  clothTunic: 2,
};

// 初期メンバー（基礎値＋初期装備）
const INITIAL_MEMBERS = {
  hero: {
    id: "hero",
    name: "ゆうしゃ",
    role: "旅の勇者",
    icon: "🧝",
    image: IMAGES.hero,
    lv: 1,
    exp: 0,
    nextExp: 10,
    baseMaxHp: 30,
    baseMaxMp: 12,
    baseAtk: 6,
    baseDef: 2,
    baseMagic: 0,
    hp: 30,
    mp: 12,
    equip: { weapon: "woodenSword", armor: "clothTunic", accessory: null },
    status: { poison: false, sleepTurns: 0 },
  },
  mina: {
    id: "mina",
    name: "ミナ",
    role: "風の魔導士",
    icon: "🧙‍♀️",
    image: IMAGES.mina,
    lv: 1,
    baseMaxHp: 26,
    baseMaxMp: 18,
    baseAtk: 4,
    baseDef: 1,
    baseMagic: 2,
    hp: 26,
    mp: 18,
    equip: { weapon: "woodenStaff", armor: "clothTunic", accessory: null },
    status: { poison: false, sleepTurns: 0 },
  },
  gail: {
    id: "gail",
    name: "ガイル",
    role: "王国の騎士",
    icon: "🛡️",
    image: IMAGES.gail,
    lv: 1,
    baseMaxHp: 42,
    baseMaxMp: 10,
    baseAtk: 8,
    baseDef: 4,
    baseMagic: 0,
    hp: 42,
    mp: 10,
    equip: { weapon: "ironSword", armor: "ironMail", accessory: null },
    status: { poison: false, sleepTurns: 0 },
  },
};

const INITIAL_INVENTORY = {
  potions: 1,
  ethers: 0,
  antidotes: 1,
};

const INITIAL_FLAGS = {
  talkedElder: false,
  joinedMina: false,
  bridgeOpened: false,
  gotSealWind: false,
  joinedGail: false,
  openedRuinGate: false,
  foundBrotherMemo: false,
  gotSealWater: false,
};

// ファストトラベル拠点
const WARP_POINTS = {
  village: { id: "village", name: "はじまりの村（やど前）", mapId: "field", x: 4, y: 2 },
  forestCamp: { id: "forestCamp", name: "きりのもり（焚き火）", mapId: "forest", x: 3, y: 17 },
  ruinFountain: { id: "ruinFountain", name: "古代いせき（泉）", mapId: "forest", x: 17, y: 9 },
  castleGate: { id: "castleGate", name: "まおうのしろ（入口）", mapId: "castle", x: 9, y: 18 },
};

// 3つの20×20マップ
const MAPS = {
  field: {
    name: "🌿 第1章：はじまりの そうげん",
    legend: "🏠やど 🪙みせ 👴村長 🛡️門番 🌲きりのもりへ",
    floorClass: "tile-grass",
    isCastle: false,
    isForest: false,
    startPos: { x: 4, y: 2 },
    template: [
      //01234567890123456789
      "MMMMMMMMMMMMMMMMMMMM", // y=0
      "M.H.P.S.WM......M>MM", // y=1
      "M.E.P.N.WM..MM..M4MM", // y=2
      "M..PP...WM..MMC..PMM", // y=3
      "M...P...WM..MM...P.M", // y=4
      "M...P.0.WM.......P.M", // y=5
      "M.C.P...WM..MMM..P.M", // y=6
      "M...PPP.WM..M3...P.M", // y=7
      "M.MM..P.WM..M.MM.P.M", // y=8
      "M.MM..P.WM..M.MC.P.M", // y=9
      "M...PPPPGP..PPPPPP.M", // y=10
      "M.1.P...WM..P....P.M", // y=11
      "M...P...WM..P.MM...M", // y=12
      "M.M.P..MWM..P.MM.C.M", // y=13
      "M.M.P..MWM..P......M", // y=14
      "M.C.P..MWM..PPP.2..M", // y=15
      "M...P..MWM..M...MM.M", // y=16
      "M...PPP.WM..M..C...M", // y=17
      "M.......WM.........M", // y=18
      "MMMMMMMMMMMMMMMMMMMM", // y=19
    ],
  },
  forest: {
    name: "🌲 第2章：きりのもり・古代いせき",
    legend: "☣️毒沼 📜石碑 🔒扉 ✨遺品 ⛲泉 🏰しろへ",
    floorClass: "tile-forest-floor",
    isCastle: false,
    isForest: true,
    startPos: { x: 3, y: 17 },
    template: [
      //01234567890123456789
      "TTTTTTTTTTTRRRRRRRRR", // y=0
      "T.C..T...T.R...>.CR", // y=1 -> 19文字だったので下で補正
      "T.TT.T.I.T.R...x...R", // y=2
      "T.TT...P.T.R.R.P.R.R", // y=3
      "T..P.Z.P.T.RK..P...R", // y=4
      "TT.P.Z.P.T.R.RRPRR.R", // y=5
      "T..P...P...RC..u..CR", // y=6
      "T.9P.TTPPP.R.R.P.R.R", // y=7
      "T..P...Z...R...P...R", // y=8
      "T..PPP.Z.T.R.R.P.RFR", // y=9
      "T.T..P...T.R...P...R", // y=10
      "T.C..PP8PT.RRRRQRRRR", // y=11
      "T..T..P..P.....P...T", // y=12
      "T..P..P.TPPZZP.PP..T", // y=13
      "T..P.T..T...ZP..9..T", // y=14
      "T.AP.T..T.S.TP.TTT.T", // y=15
      "T..P.T..P.P.PP.P...T", // y=16
      "T.FP.Z..P...P..P.C.T", // y=17
      "T.<PPZ..PPPPP..8...T", // y=18
      "TTTTTTTTTTTTTTTTTTTT", // y=19
    ],
  },
  castle: {
    name: "🏰 終章：まおうの しろ",
    legend: "🚪もりへ ⛲いずみ 🎁たから 👿まおう",
    floorClass: "tile-floor",
    isCastle: true,
    isForest: false,
    startPos: { x: 9, y: 18 },
    template: [
      //01234567890123456789
      "BBBBBBBBBBBBBBBBBBBB", // y=0
      "BLLLLLLLLBLLLLLLLLLB", // y=1
      "BLLLLLL..7..LLLLLLLB", // y=2
      "BLLLLLL..D..LLLLLLLB", // y=3
      "BBBBBBBBB6BBBBBBBBBB", // y=4
      "B.C..B...D...B..C..B", // y=5
      "B.BB.B.B.D.B.B.BB..B", // y=6
      "B....B.B.D.B.B.....B", // y=7
      "B.LL...B.D.B...LL..B", // y=8
      "B.LL.B...D...B.LL..B", // y=9
      "BBBB.BBB.D.BBB.BBBBB", // y=10
      "BC...B...5...B....CB", // y=11
      "B.BB.B.B.D.B.B.BB..B", // y=12
      "B.F..B.B.D.B.B.....B", // y=13
      "B.BB.B...D...B.BB..B", // y=14
      "B....LL..D..LL.....B", // y=15
      "B.BBBBBBBDBBBBBBBB.B", // y=16
      "B........D.........B", // y=17
      "BBBBBBBB<DBBBBBBBBBB", // y=18
      "BBBBBBBBBBBBBBBBBBBB", // y=19
    ],
  },
};

// forest y=1 を確実に20文字（T.C..T...T.R...>.C.R に修正：Cはx=18, Rはx=19）
MAPS.forest.template[1] = "T.C..T...T.R...>..CR";

// ポータル定義
const PORTALS = {
  "field:17,1": {
    toMap: "forest",
    x: 3,
    y: 17,
    unlockWarp: "forestCamp",
    message: "深い霧につつまれた『きりのもり』へ 足をふみいれた……！\n（北にいる 🛡️ガイル に はなしかけよう）",
  },
  "forest:2,18": {
    toMap: "field",
    x: 17,
    y: 3,
    message: "はじまりの そうげんへ もどった。",
  },
  "forest:15,1": {
    toMap: "castle",
    x: 9,
    y: 18,
    unlockWarp: "castleGate",
    message: "まおうの しろに たどりついた！\nつめたい闇の風が ふきぬける……",
  },
  "castle:8,18": {
    toMap: "forest",
    x: 15,
    y: 3,
    message: "きりのもり・古代いせきへ もどった。",
  },
};

// 宝箱（お金・消耗品・装備品）
const CHEST_REWARDS = {
  "field:2,6": { gold: 40, potions: 1, text: "40 G と やくそう 1こ" },
  "field:2,15": { gold: 60, equipId: "leatherArmor", text: "60 G と かわのよろい" },
  "field:14,3": { gold: 100, potions: 1, ethers: 1, text: "100 G と やくそう・せいすい 各1こ" },
  "field:15,9": { gold: 80, potions: 2, text: "80 G と やくそう 2こ" },
  "field:17,13": { gold: 90, ethers: 1, antidotes: 1, text: "90 G と せいすい・どくけしそう 各1こ" },
  "field:15,17": { gold: 120, potions: 1, ethers: 1, text: "120 G と やくそう・せいすい 各1こ" },

  "forest:2,1": { gold: 100, equipId: "mistCloak", text: "100 G と きりのマント" },
  "forest:2,11": { antidotes: 2, potions: 1, text: "どくけしそう 2こ と やくそう 1こ" },
  "forest:17,17": { gold: 120, ethers: 1, text: "120 G と せいすい 1こ" },
  "forest:12,6": { equipId: "guardMail", text: "ガーディアンメイル" },
  "forest:18,6": { gold: 150, antidotes: 2, ethers: 1, text: "150 G と どくけしそう 2こ・せいすい 1こ" },
  "forest:18,1": { equipId: "mistWand", text: "きりのまじょう" },

  "castle:1,11": { gold: 180, potions: 2, text: "180 G と やくそう 2こ" },
  "castle:18,11": { gold: 200, ethers: 2, text: "200 G と せいすい 2こ" },
  "castle:2,5": { equipId: "dragonScale", text: "りゅうりんのよろい" },
  "castle:16,5": { equipId: "heroEmblem", text: "おうけのもんしょう" },
};

// ショップ定義（マップ別）
const SHOP_CATALOG = {
  field: [
    { id: "item_potion", kind: "consumable", key: "potions", name: "やくそう", price: 15, desc: "HPを 25 かいふく" },
    { id: "item_ether", kind: "consumable", key: "ethers", name: "せいすい", price: 20, desc: "MPを 10 かいふく" },
    { id: "item_antidote", kind: "consumable", key: "antidotes", name: "どくけしそう", price: 12, desc: "どくを 治し HP+10" },
    { id: "eq_steelSword", kind: "equip", equipId: "steelSword", name: "はがねのつるぎ", price: 35, desc: "武器 / ATK+7 (勇・ガ)" },
    { id: "eq_leatherArmor", kind: "equip", equipId: "leatherArmor", name: "かわのよろい", price: 30, desc: "防具 / DEF+4・HP+10 (全員)" },
    { id: "eq_magicRing", kind: "equip", equipId: "magicRing", name: "まりょくのゆびわ", price: 45, desc: "アクセ / MAG+6・MP+6 (全員)" },
    { id: "eq_lifeBracelet", kind: "equip", equipId: "lifeBracelet", name: "いのちのうでわ", price: 60, desc: "アクセ / HP+28・DEF+2 (全員)" },
    { id: "eq_windStaff", kind: "equip", equipId: "windStaff", name: "かぜのつえ", price: 65, desc: "武器 / MAG+7・MP+10 (ミナ)", requiresMina: true },
    { id: "eq_heroSword", kind: "equip", equipId: "heroSword", name: "ゆうしゃのけん", price: 90, unique: true, desc: "武器 / ATK+11・DEF+1・MAG+2 (勇のみ・1個限)" },
  ],
  forest: [
    { id: "f_potion", kind: "consumable", key: "potions", name: "やくそう", price: 15, desc: "HPを 25 かいふく" },
    { id: "f_ether", kind: "consumable", key: "ethers", name: "せいすい", price: 20, desc: "MPを 10 かいふく" },
    { id: "f_antidote", kind: "consumable", key: "antidotes", name: "どくけしそう", price: 12, desc: "どくを 治し HP+10" },
    { id: "eq_poisonCharm", kind: "equip", equipId: "poisonCharm", name: "どくよけのまもり", price: 50, desc: "アクセ / 毒確率半減・DEF+2 (全員)" },
    { id: "eq_knightBlade", kind: "equip", equipId: "knightBlade", name: "きしのたいけん", price: 100, desc: "武器 / ATK+13・DEF+2 (ガ・勇)" },
    { id: "eq_sageRobe", kind: "equip", equipId: "sageRobe", name: "せいじゃのローブ", price: 130, desc: "防具 / DEF+8・HP+28・MP+16・MAG+4 (全員)" },
    { id: "eq_excalibur", kind: "equip", equipId: "excalibur", name: "エクスカリバー", price: 170, unique: true, desc: "武器 / ATK+18・DEF+2・MAG+4 (勇・ガ・1個限)" },
  ],
};

// 固定敵（マップ記号 -> 敵データ）
const FIXED_ENEMIES = {
  "0": { name: "スライム", icon: "💧", image: IMAGES.slime, hp: 20, maxHp: 20, atk: 6, exp: 10, gold: 30, weak: "fire", special: null },
  "1": { name: "ゴースト", icon: "👻", image: IMAGES.ghost, hp: 40, maxHp: 40, atk: 12, exp: 20, gold: 55, weak: "fire", special: { name: "きゅうけつ", type: "drain", rate: 0.4 } },
  "2": { name: "ウルフ", icon: "🐺", image: IMAGES.wolf, hp: 56, maxHp: 56, atk: 14, exp: 30, gold: 70, weak: "fire", special: { name: "2れんぞくこうげき", type: "double", rate: 0.35 } },
  "3": { name: "スケルトン", icon: "💀", image: IMAGES.skeleton, hp: 78, maxHp: 78, atk: 22, exp: 42, gold: 90, weak: "thunder", special: { name: "つうこんのいちげき", type: "heavy", rate: 0.3, power: 1.45 } },
  "4": { name: "ドラゴン", icon: "🐉", image: IMAGES.dragon, hp: 125, maxHp: 125, atk: 22, exp: 60, gold: 135, weak: "ice", special: { name: "かえんほうしゃ", type: "heavy", rate: 0.35, power: 1.45 } },
  "5": { name: "ガーゴイル", icon: "🦇", image: IMAGES.gargoyle, hp: 165, maxHp: 165, atk: 28, exp: 75, gold: 130, weak: "thunder", special: { name: "いわくだき", type: "heavy", rate: 0.35, power: 1.4 } },
  "6": { name: "ダークナイト", icon: "⚔️", image: IMAGES.darkknight, hp: 200, maxHp: 200, atk: 32, exp: 95, gold: 180, weak: "wind", special: { name: "あんこくぎり", type: "double", rate: 0.35 } },
  "7": { name: "まおう", icon: "👿", image: IMAGES.demonlord, hp: 310, maxHp: 310, atk: 35, exp: 160, gold: 350, isBoss: true, weak: null, special: { name: "ダークフレア", type: "heavy", rate: 0.35, power: 1.45 } },
  "8": { name: "ポイズンスライム", icon: "🟢", image: IMAGES.poisonslime, hp: 105, maxHp: 105, atk: 20, exp: 52, gold: 100, weak: "fire", special: { name: "どくえき", type: "poison", rate: 0.45, power: 1.05 } },
  "9": { name: "トレント", icon: "🌳", image: IMAGES.treant, hp: 130, maxHp: 130, atk: 24, exp: 64, gold: 120, weak: "fire", special: { name: "ねむりのこな", type: "sleep", rate: 0.4 } },
  "u": { name: "ガーディアン", icon: "🗿", image: IMAGES.guardian, hp: 175, maxHp: 175, atk: 27, exp: 80, gold: 150, weak: "thunder", special: { name: "せきぞうプレス", type: "heavy", rate: 0.35, power: 1.4 } },
  "x": { name: "ミストゴーレム", icon: "🌫️", image: IMAGES.mistgolem, hp: 245, maxHp: 245, atk: 30, exp: 115, gold: 240, isChapterBoss: true, weak: "ice", special: { name: "きりのブレス", type: "mist", rate: 0.45, power: 1.25 } },
};

// ランダムエンカウント専用
const RANDOM_ENEMIES = {
  goblin: { name: "ゴブリン", icon: "👺", image: IMAGES.goblin, hp: 30, maxHp: 30, atk: 8, exp: 14, gold: 35, weak: "fire", special: { name: "とっしん", type: "heavy", rate: 0.25, power: 1.3 } },
  lizard: { name: "リザードマン", icon: "🦎", image: IMAGES.lizard, hp: 68, maxHp: 68, atk: 17, exp: 34, gold: 80, weak: "ice", special: { name: "しっぽうち", type: "heavy", rate: 0.3, power: 1.35 } },
  shadow: { name: "シャドウ", icon: "👤", image: IMAGES.shadow, hp: 88, maxHp: 88, atk: 20, exp: 42, gold: 100, weak: "thunder", special: { name: "かげのつめ", type: "double", rate: 0.35 } },
  poisonbee: { name: "どくばち", icon: "🐝", image: IMAGES.poisonbee, hp: 98, maxHp: 98, atk: 21, exp: 50, gold: 95, weak: "wind", special: { name: "どくばり", type: "poison", rate: 0.45, power: 1.0 } },
  bloodghost: { name: "ブラッドゴースト", icon: "👻", image: IMAGES.bloodghost, hp: 155, maxHp: 155, atk: 29, exp: 74, gold: 145, weak: "fire", special: { name: "しんくのきゅうけつ", type: "drain", rate: 0.4 } },
  armorknight: { name: "じゅうそうきし", icon: "🪖", image: IMAGES.armorknight, hp: 185, maxHp: 185, atk: 31, exp: 86, gold: 165, weak: "thunder", special: { name: "シールドバッシュ", type: "heavy", rate: 0.35, power: 1.45 } },
  demonmage: { name: "まどうし", icon: "🧙‍♂️", image: IMAGES.demonmage, hp: 165, maxHp: 165, atk: 29, exp: 90, gold: 180, weak: "wind", special: { name: "やみのいかずち", type: "heavy", rate: 0.4, power: 1.5 } },
};

function pickRandomEnemyTemplate(mapId, x, y) {
  if (mapId === "field" && x <= 7 && y <= 3) return null;
  if (mapId === "forest" && x <= 4 && y >= 15) return null;

  let pool = [];
  if (mapId === "field" && x <= 8) {
    pool = [FIXED_ENEMIES["0"], RANDOM_ENEMIES.goblin, FIXED_ENEMIES["1"]];
  } else if (mapId === "field") {
    pool = [FIXED_ENEMIES["2"], RANDOM_ENEMIES.lizard, FIXED_ENEMIES["3"], RANDOM_ENEMIES.shadow];
  } else if (mapId === "forest" && x <= 10) {
    pool = [FIXED_ENEMIES["8"], RANDOM_ENEMIES.poisonbee, FIXED_ENEMIES["9"]];
  } else if (mapId === "forest") {
    pool = [RANDOM_ENEMIES.poisonbee, FIXED_ENEMIES["9"], FIXED_ENEMIES["u"]];
  } else if (mapId === "castle") {
    pool = [RANDOM_ENEMIES.bloodghost, FIXED_ENEMIES["5"], RANDOM_ENEMIES.armorknight, RANDOM_ENEMIES.demonmage];
  }

  if (pool.length === 0) return null;
  return pool[Math.floor(Math.random() * pool.length)];
}
