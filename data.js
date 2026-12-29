// 三つの封印と、黒き城 - マスターデータ (第3章『ほのおのどうくつ・溶岩宮』/ v6)
const SAVE_KEY = "miniRpgSave_v6";
const SAVE_VERSION = 6;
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
  leon: "images/leon.png",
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
  flameslime: "images/flameslime.png",
  magmabat: "images/magmabat.png",
  hellhound: "images/hellhound.png",
  salamander: "images/salamander.png",
  lavagolem: "images/lavagolem.png",
  magmaknight: "images/magmaknight.png",
  ifrit: "images/ifrit.png",
};

// キャラ別・レベル習得（＋イベント秘伝技）の魔法／わざ
const SPELLS = {
  hero: [
    { id: "fire", name: "ファイア", element: "fire", cost: 4, base: 12, lvScale: 4, unlockLv: 1, desc: "炎の単体魔法" },
    { id: "blizzard", name: "ブリザド", element: "ice", cost: 6, base: 18, lvScale: 5, unlockLv: 2, desc: "氷の単体魔法" },
    { id: "thunder", name: "サンダー", element: "thunder", cost: 8, base: 26, lvScale: 6, unlockLv: 4, desc: "雷の強単体魔法" },
    { id: "heal", name: "ヒール", element: "heal", cost: 3, base: 12, lvScale: 4, unlockLv: 1, curesPoison: true, curesBurn: true, desc: "HP回復＆毒・火傷治療" },
    { id: "healall", name: "ヒールオール", element: "heal", cost: 10, type: "heal_all", base: 34, lvScale: 7, unlockLv: 6, curesPoison: true, curesBurn: true, desc: "全員回復＆毒・火傷治療" },
    { id: "saintblade", name: "セイントブレイド", element: "ice", cost: 12, type: "hybrid", mult: 1.9, base: 18, lvScale: 5, unlockLv: 1, unlockFlag: "gotLeonGift", desc: "レオン秘伝・氷聖の一撃" },
  ],
  mina: [
    { id: "wind", name: "ウインド", element: "wind", cost: 4, base: 14, lvScale: 4, unlockLv: 1, desc: "風の単体魔法" },
    { id: "iceneedle", name: "アイスニードル", element: "ice", cost: 6, base: 20, lvScale: 5, unlockLv: 2, desc: "氷の鋭い刃" },
    { id: "tempest", name: "テンペスト", element: "wind", cost: 9, base: 30, lvScale: 6, unlockLv: 4, desc: "暴風の強魔法" },
    { id: "cure", name: "キュア", element: "heal", cost: 3, base: 16, lvScale: 5, unlockLv: 1, curesPoison: true, curesBurn: true, desc: "HP大回復＆毒・火傷治療" },
    { id: "blizzaga", name: "ブリザガ", element: "ice", cost: 11, base: 42, lvScale: 7, unlockLv: 6, desc: "絶対零度の強氷魔法" },
    { id: "highcure", name: "ハイキュア", element: "heal", cost: 12, type: "heal_all", base: 48, lvScale: 9, unlockLv: 7, curesPoison: true, curesBurn: true, desc: "全員大回復＆毒・火傷治療" },
    { id: "cyclone", name: "サイクロン", element: "wind", cost: 14, base: 56, lvScale: 8, unlockLv: 8, desc: "最大級の暴風魔法" },
  ],
  gail: [
    { id: "ironwall", name: "てっぺき", element: "buff", cost: 3, type: "ironwall", unlockLv: 1, desc: "被ダメ60%減＆挑発" },
    { id: "smash", name: "スマッシュ", element: "phys", cost: 4, type: "phys", mult: 1.55, unlockLv: 1, desc: "高威力の重撃" },
    { id: "armorbreak", name: "アーマーブレイク", element: "phys", cost: 6, type: "debuff", mult: 1.35, unlockLv: 3, desc: "打撃＋敵ATK↓(3T)" },
    { id: "crossslash", name: "クロススラッシュ", element: "phys", cost: 8, type: "double", mult: 0.9, unlockLv: 5, desc: "高会心の2連撃" },
    { id: "guardwall", name: "まもりのじん", element: "buff", cost: 7, type: "party_guard", unlockLv: 6, desc: "全員の被ダメ35%減(2T)" },
    { id: "gigaslash", name: "ギガスラッシュ", element: "phys", cost: 11, type: "debuff", mult: 2.1, unlockLv: 8, desc: "超重撃＋敵ATK↓(3T)" },
  ],
};

// 装備マスター（B案：武器・防具・アクセの3枠／属性武器＆売却価格対応）
const EQUIP_ITEMS = {
  // 武器
  woodenSword: { id: "woodenSword", name: "きのつるぎ", slot: "weapon", atk: 2, def: 0, hp: 0, mp: 0, mag: 0, sellPrice: 8, allowed: ["hero", "gail"], desc: "初心者の剣" },
  woodenStaff: { id: "woodenStaff", name: "きのつえ", slot: "weapon", atk: 1, def: 0, hp: 0, mp: 0, mag: 1, sellPrice: 8, allowed: ["mina"], desc: "魔導士の基本杖" },
  ironSword: { id: "ironSword", name: "てつのけん", slot: "weapon", atk: 4, def: 1, hp: 0, mp: 0, mag: 0, sellPrice: 18, allowed: ["hero", "gail"], desc: "王国騎士の鉄剣" },
  steelSword: { id: "steelSword", name: "はがねのつるぎ", slot: "weapon", atk: 7, def: 0, hp: 0, mp: 0, mag: 0, sellPrice: 20, allowed: ["hero", "gail"], desc: "よく鍛えた鋼の剣" },
  windStaff: { id: "windStaff", name: "かぜのつえ", slot: "weapon", element: "wind", atk: 2, def: 0, hp: 0, mp: 10, mag: 7, sellPrice: 35, allowed: ["mina"], desc: "風属性を宿す杖" },
  heroSword: { id: "heroSword", name: "ゆうしゃのけん", slot: "weapon", atk: 11, def: 1, hp: 0, mp: 0, mag: 2, sellPrice: 50, allowed: ["hero"], desc: "勇者専用の聖なる剣" },
  knightBlade: { id: "knightBlade", name: "きしのたいけん", slot: "weapon", atk: 13, def: 2, hp: 0, mp: 0, mag: 0, sellPrice: 55, allowed: ["gail", "hero"], desc: "重い一撃を放つ大剣" },
  mistWand: { id: "mistWand", name: "きりのまじょう", slot: "weapon", element: "ice", atk: 3, def: 0, hp: 0, mp: 18, mag: 12, sellPrice: 70, allowed: ["mina"], desc: "氷気を帯びた古代杖" },
  iceSword: { id: "iceSword", name: "こおりのつるぎ", slot: "weapon", element: "ice", atk: 16, def: 1, hp: 0, mp: 0, mag: 3, sellPrice: 80, allowed: ["hero", "gail"], desc: "炎の魔物に効く氷の剣" },
  thunderSpear: { id: "thunderSpear", name: "らいじんのやり", slot: "weapon", element: "thunder", atk: 19, def: 0, hp: 0, mp: 0, mag: 2, sellPrice: 95, allowed: ["hero", "gail"], desc: "雷を纏う鋭い槍" },
  flameBlade: { id: "flameBlade", name: "フレイムブレード", slot: "weapon", element: "fire", atk: 21, def: 0, hp: 0, mp: 0, mag: 2, sellPrice: 105, allowed: ["hero", "gail"], desc: "紅蓮の刃を持つ魔剣" },
  frostWand: { id: "frostWand", name: "ひょうがのつえ", slot: "weapon", element: "ice", atk: 5, def: 0, hp: 0, mp: 26, mag: 18, sellPrice: 105, allowed: ["mina"], desc: "極寒の魔力を宿す秘杖" },
  leonSword: { id: "leonSword", name: "レオンのけん", slot: "weapon", element: "ice", atk: 22, def: 2, hp: 15, mp: 12, mag: 7, sellPrice: 0, unsellable: true, allowed: ["hero"], desc: "兄レオンが託した氷の愛剣" },
  excalibur: { id: "excalibur", name: "エクスカリバー", slot: "weapon", element: "thunder", atk: 26, def: 3, hp: 0, mp: 10, mag: 6, sellPrice: 140, allowed: ["hero", "gail"], desc: "伝説の雷聖の名剣" },

  // 防具
  clothTunic: { id: "clothTunic", name: "ぬののふく", slot: "armor", atk: 0, def: 2, hp: 0, mp: 0, mag: 0, sellPrice: 6, allowed: ["hero", "mina", "gail"], desc: "動きやすい旅服" },
  leatherArmor: { id: "leatherArmor", name: "かわのよろい", slot: "armor", atk: 0, def: 4, hp: 10, mp: 0, mag: 0, sellPrice: 16, allowed: ["hero", "mina", "gail"], desc: "軽くて丈夫な革鎧" },
  ironMail: { id: "ironMail", name: "てつのよろい", slot: "armor", atk: 0, def: 7, hp: 18, mp: 0, mag: 0, sellPrice: 30, allowed: ["hero", "gail"], desc: "守りに優れた鉄鎧" },
  guardMail: { id: "guardMail", name: "ガーディアンメイル", slot: "armor", atk: 0, def: 11, hp: 30, mp: 0, mag: 0, sellPrice: 55, allowed: ["hero", "gail"], desc: "遺跡に眠る重厚な鎧" },
  sageRobe: { id: "sageRobe", name: "せいじゃのローブ", slot: "armor", atk: 0, def: 8, hp: 28, mp: 16, mag: 4, sellPrice: 70, allowed: ["hero", "mina", "gail"], desc: "魔力を高める法衣" },
  flameMail: { id: "flameMail", name: "かえんのよろい", slot: "armor", atk: 0, def: 15, hp: 42, mp: 0, mag: 0, burnResist: 0.5, sellPrice: 90, allowed: ["hero", "gail"], desc: "熱に強い鎧（火傷半減）" },
  magmaRobe: { id: "magmaRobe", name: "せいれんのローブ", slot: "armor", atk: 0, def: 13, hp: 40, mp: 26, mag: 8, burnResist: 0.5, sellPrice: 100, allowed: ["hero", "mina", "gail"], desc: "耐火の魔導衣（火傷半減）" },
  dragonScale: { id: "dragonScale", name: "りゅうりんのよろい", slot: "armor", atk: 3, def: 19, hp: 60, mp: 0, mag: 0, burnResist: 0.5, sellPrice: 125, allowed: ["hero", "gail"], desc: "竜鱗の最強鎧（火傷半減）" },
  celestialRobe: { id: "celestialRobe", name: "てんかいのころも", slot: "armor", atk: 0, def: 16, hp: 55, mp: 32, mag: 11, poisonResist: 0.5, burnResist: 0.5, sellPrice: 135, allowed: ["hero", "mina", "gail"], desc: "毒と火傷を防ぐ聖衣" },

  // アクセサリ
  magicRing: { id: "magicRing", name: "まりょくのゆびわ", slot: "accessory", atk: 0, def: 0, hp: 0, mp: 6, mag: 6, sellPrice: 24, allowed: ["hero", "mina", "gail"], desc: "魔法と回復を強化" },
  lifeBracelet: { id: "lifeBracelet", name: "いのちのうでわ", slot: "accessory", atk: 0, def: 2, hp: 28, mp: 0, mag: 0, sellPrice: 32, allowed: ["hero", "mina", "gail"], desc: "最大HPを大きく上昇" },
  poisonCharm: { id: "poisonCharm", name: "どくよけのまもり", slot: "accessory", atk: 0, def: 2, hp: 6, mp: 0, mag: 0, poisonResist: 0.5, sellPrice: 28, allowed: ["hero", "mina", "gail"], desc: "どく確率を半減" },
  burnCharm: { id: "burnCharm", name: "やけどよけのまもり", slot: "accessory", atk: 0, def: 3, hp: 12, mp: 0, mag: 0, burnResist: 0.5, sellPrice: 35, allowed: ["hero", "mina", "gail"], desc: "やけど確率を半減" },
  mistCloak: { id: "mistCloak", name: "きりのマント", slot: "accessory", atk: 4, def: 4, hp: 0, mp: 0, mag: 0, sellPrice: 45, allowed: ["hero", "mina", "gail"], desc: "攻守を上げる霧の外套" },
  frostHeart: { id: "frostHeart", name: "こおりのまぎょく", slot: "accessory", atk: 0, def: 3, hp: 20, mp: 14, mag: 10, burnResist: 0.7, sellPrice: 95, allowed: ["hero", "mina", "gail"], desc: "魔力強化＆火傷70%軽減" },
  heroEmblem: { id: "heroEmblem", name: "おうけのもんしょう", slot: "accessory", atk: 8, def: 4, hp: 30, mp: 15, mag: 8, sellPrice: 110, allowed: ["hero", "mina", "gail"], desc: "全能力を引き上げる紋章" },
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
    status: { poison: false, sleepTurns: 0, burnTurns: 0 },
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
    status: { poison: false, sleepTurns: 0, burnTurns: 0 },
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
    status: { poison: false, sleepTurns: 0, burnTurns: 0 },
  },
};

const INITIAL_INVENTORY = {
  potions: 1,
  ethers: 0,
  antidotes: 1,
  coolDrops: 0,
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
  volcanoSw1: false,
  volcanoSw2: false,
  gotLeonGift: false,
  gotSealFlame: false,
  openedCastleSeal: false,
};

// ファストトラベル拠点
const WARP_POINTS = {
  village: { id: "village", name: "はじまりの村（やど前）", mapId: "field", x: 4, y: 2 },
  forestCamp: { id: "forestCamp", name: "きりのもり（焚き火）", mapId: "forest", x: 3, y: 17 },
  ruinFountain: { id: "ruinFountain", name: "古代いせき（泉）", mapId: "forest", x: 17, y: 9 },
  volcanoCamp: { id: "volcanoCamp", name: "ほのおのどうくつ（温泉）", mapId: "volcano", x: 3, y: 17 },
  volcanoPalace: { id: "volcanoPalace", name: "溶岩宮（レオン前）", mapId: "volcano", x: 7, y: 5 },
  castleGate: { id: "castleGate", name: "まおうのしろ（入口）", mapId: "castle", x: 9, y: 18 },
};

// 氷の結晶スイッチ（溶岩を冷やして石橋を作る）
const ICE_SWITCHES = {
  "volcano:2,9": {
    flag: "volcanoSw1",
    coolTiles: [{ x: 7, y: 13 }, { x: 8, y: 13 }],
    message: "🧊 氷の結晶が かがやいた！\n中央の溶岩が冷えて、東エリアへの石橋がかかった！",
  },
  "volcano:17,9": {
    flag: "volcanoSw2",
    coolTiles: [{ x: 9, y: 8 }, { x: 9, y: 7 }],
    message: "🧊 氷の結晶が はじけた！\n北の溶岩が冷えて、溶岩宮への道が開いた！",
  },
};

// 4つの20×20マップ
const MAPS = {
  field: {
    name: "🌿 第1章：はじまりの そうげん",
    legend: "🏠やど 🪙みせ 👴村長 🛡️門番 🌲きりのもりへ",
    floorClass: "tile-grass",
    isCastle: false,
    isForest: false,
    isVolcano: false,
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
    legend: "☣️毒沼 📜石碑 🔒扉 ✨遺品 ⛲泉 🌋かざんへ",
    floorClass: "tile-forest-floor",
    isCastle: false,
    isForest: true,
    isVolcano: false,
    startPos: { x: 3, y: 17 },
    template: [
      //01234567890123456789
      "TTTTTTTTTTTRRRRRRRRR", // y=0
      "T.C..T...T.R...>..CR", // y=1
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
  volcano: {
    name: "🌋 第3章：ほのおのどうくつ・溶岩宮",
    legend: "♨️灼熱床 🧊結晶 🪙鍛冶屋 ⛲温泉 🏰しろへ",
    floorClass: "tile-volcano-floor",
    isCastle: false,
    isForest: false,
    isVolcano: true,
    startPos: { x: 2, y: 18 },
    template: [
      //01234567890123456789
      "OOOOOOOOOOOOOOOOOOOO", // y=0
      "OOOOOOOOO>OOOOOOOOOO", // y=1
      "OOOOOOOOOVOOOOOOOOOO", // y=2
      "OOOOOOC..f..COOOOOOO", // y=3
      "OOOOOO..PPP..OOOOOOO", // y=4
      "OOOOOO.F.P.J.OOOOOOO", // y=5
      "OOOOOO..PPP..OOOOOOO", // y=6
      "OOOOOOLLLLLLLOOOOOOO", // y=7
      "OOOOOOLLLLLLLOOOOOOO", // y=8
      "O.U.P..LLPPPPP.c.U.O", // y=9
      "O.O.YO.LL.Y..POOOOOO", // y=10
      "O.b.P..LLP.b.P...C.O", // y=11
      "O.Y.P..LLPY..P.YY..O", // y=12
      "OC..PPPLLPPP.P.a..CO", // y=13
      "O.OOaO.LL.Y..P.OO..O", // y=14
      "O.Y.P..LL..Y.a..Y..O", // y=15
      "O.PPP..LL.OO.P.OO..O", // y=16
      "O.PFPS.LL..b.P..Y.CO", // y=17
      "O<.PP..LL.C..P.....O", // y=18
      "OOOOOOOOOOOOOOOOOOOO", // y=19
    ],
  },
  castle: {
    name: "🏰 終章：まおうの しろ",
    legend: "🚪かざんへ ⛲いずみ 🎁たから 👿まおう",
    floorClass: "tile-floor",
    isCastle: true,
    isForest: false,
    isVolcano: false,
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
    toMap: "volcano",
    x: 2,
    y: 18,
    unlockWarp: "volcanoCamp",
    message: "灼熱の風吹きすさぶ『ほのおのどうくつ』に たどりついた！\n（そばの 温泉と鍛冶屋 で じゅんびしよう）",
  },
  "volcano:1,18": {
    toMap: "forest",
    x: 15,
    y: 3,
    message: "きりのもり・古代いせきへ もどった。",
  },
  "volcano:9,1": {
    toMap: "castle",
    x: 9,
    y: 18,
    unlockWarp: "castleGate",
    message: "三つの封印の力で『まおうの しろ』へ乗り込んだ！\nつめたい闇の風が ふきぬける……",
  },
  "castle:8,18": {
    toMap: "volcano",
    x: 9,
    y: 4,
    message: "ほのおのどうくつ・溶岩宮へ もどった。",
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

  "volcano:1,13": { gold: 160, coolDrops: 2, text: "160 G と ひやみず 2こ" },
  "volcano:10,18": { gold: 180, ethers: 2, text: "180 G と せいすい 2こ" },
  "volcano:18,17": { equipId: "frostHeart", text: "こおりのまぎょく" },
  "volcano:18,13": { gold: 200, potions: 2, coolDrops: 1, text: "200 G と やくそう2こ・ひやみず1こ" },
  "volcano:17,11": { equipId: "flameBlade", text: "フレイムブレード" },
  "volcano:6,3": { equipId: "celestialRobe", text: "てんかいのころも" },
  "volcano:12,3": { gold: 260, ethers: 2, coolDrops: 2, text: "260 G と せいすい2こ・ひやみず2こ" },

  "castle:1,11": { gold: 240, potions: 2, ethers: 1, text: "240 G と やくそう2こ・せいすい1こ" },
  "castle:18,11": { gold: 280, ethers: 2, coolDrops: 2, text: "280 G と せいすい2こ・ひやみず2こ" },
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
    { id: "eq_windStaff", kind: "equip", equipId: "windStaff", name: "かぜのつえ", price: 65, desc: "武器 / 風属性・MAG+7・MP+10 (ミナ)", requiresMina: true },
    { id: "eq_heroSword", kind: "equip", equipId: "heroSword", name: "ゆうしゃのけん", price: 90, unique: true, desc: "武器 / ATK+11・DEF+1・MAG+2 (勇のみ・1個限)" },
  ],
  forest: [
    { id: "f_potion", kind: "consumable", key: "potions", name: "やくそう", price: 15, desc: "HPを 25 かいふく" },
    { id: "f_ether", kind: "consumable", key: "ethers", name: "せいすい", price: 20, desc: "MPを 10 かいふく" },
    { id: "f_antidote", kind: "consumable", key: "antidotes", name: "どくけしそう", price: 12, desc: "どくを 治し HP+10" },
    { id: "eq_poisonCharm", kind: "equip", equipId: "poisonCharm", name: "どくよけのまもり", price: 50, desc: "アクセ / 毒確率半減・DEF+2 (全員)" },
    { id: "eq_knightBlade", kind: "equip", equipId: "knightBlade", name: "きしのたいけん", price: 100, desc: "武器 / ATK+13・DEF+2 (ガ・勇)" },
    { id: "eq_sageRobe", kind: "equip", equipId: "sageRobe", name: "せいじゃのローブ", price: 130, desc: "防具 / DEF+8・HP+28・MP+16・MAG+4 (全員)" },
  ],
  volcano: [
    { id: "v_potion", kind: "consumable", key: "potions", name: "やくそう", price: 15, desc: "HPを 25 かいふく" },
    { id: "v_ether", kind: "consumable", key: "ethers", name: "せいすい", price: 20, desc: "MPを 10 かいふく" },
    { id: "v_antidote", kind: "consumable", key: "antidotes", name: "どくけしそう", price: 12, desc: "どくを 治し HP+10" },
    { id: "v_coolDrops", kind: "consumable", key: "coolDrops", name: "ひやみず", price: 15, desc: "やけどを 治し HP+15" },
    { id: "eq_burnCharm", kind: "equip", equipId: "burnCharm", name: "やけどよけのまもり", price: 65, desc: "アクセ / 火傷半減・DEF+3・HP+12 (全員)" },
    { id: "eq_iceSword", kind: "equip", equipId: "iceSword", name: "こおりのつるぎ", price: 135, desc: "武器 / 氷属性・ATK+16・DEF+1・MAG+3 (勇・ガ)" },
    { id: "eq_thunderSpear", kind: "equip", equipId: "thunderSpear", name: "らいじんのやり", price: 155, desc: "武器 / 雷属性・ATK+19・MAG+2 (勇・ガ)" },
    { id: "eq_frostWand", kind: "equip", equipId: "frostWand", name: "ひょうがのつえ", price: 165, desc: "武器 / 氷属性・MAG+18・MP+26 (ミナ)" },
    { id: "eq_flameMail", kind: "equip", equipId: "flameMail", name: "かえんのよろい", price: 175, desc: "防具 / DEF+15・HP+42・火傷半減 (勇・ガ)" },
    { id: "eq_magmaRobe", kind: "equip", equipId: "magmaRobe", name: "せいれんのローブ", price: 185, desc: "防具 / DEF+13・HP+40・MP+26・MAG+8・火傷半減 (全員)" },
    { id: "eq_excalibur", kind: "equip", equipId: "excalibur", name: "エクスカリバー", price: 240, unique: true, desc: "武器 / 雷属性・ATK+26・DEF+3・MP+10・MAG+6 (勇・ガ・1個限)" },
  ],
};

// 固定敵（後半は手ごたえ重視の強化バランス）
const FIXED_ENEMIES = {
  "0": { name: "スライム", icon: "💧", image: IMAGES.slime, hp: 20, maxHp: 20, atk: 6, exp: 10, gold: 30, weak: "fire", special: null },
  "1": { name: "ゴースト", icon: "👻", image: IMAGES.ghost, hp: 40, maxHp: 40, atk: 12, exp: 20, gold: 55, weak: "fire", special: { name: "きゅうけつ", type: "drain", rate: 0.4 } },
  "2": { name: "ウルフ", icon: "🐺", image: IMAGES.wolf, hp: 56, maxHp: 56, atk: 14, exp: 30, gold: 70, weak: "fire", special: { name: "2れんぞくこうげき", type: "double", rate: 0.35 } },
  "3": { name: "スケルトン", icon: "💀", image: IMAGES.skeleton, hp: 78, maxHp: 78, atk: 22, exp: 42, gold: 90, weak: "thunder", special: { name: "つうこんのいちげき", type: "heavy", rate: 0.3, power: 1.45 } },
  "4": { name: "ドラゴン", icon: "🐉", image: IMAGES.dragon, hp: 135, maxHp: 135, atk: 24, exp: 65, gold: 140, weak: "ice", special: { name: "かえんほうしゃ", type: "heavy", rate: 0.38, power: 1.45 } },

  "8": { name: "ポイズンスライム", icon: "🟢", image: IMAGES.poisonslime, hp: 115, maxHp: 115, atk: 22, exp: 55, gold: 105, weak: "fire", special: { name: "どくえき", type: "poison", rate: 0.45, power: 1.05 } },
  "9": { name: "トレント", icon: "🌳", image: IMAGES.treant, hp: 150, maxHp: 150, atk: 27, exp: 70, gold: 130, weak: "fire", special: { name: "ねむりのこな", type: "sleep", rate: 0.42 } },
  "u": { name: "ガーディアン", icon: "🗿", image: IMAGES.guardian, hp: 215, maxHp: 215, atk: 33, exp: 92, gold: 175, weak: "thunder", special: { name: "せきぞうプレス", type: "heavy", rate: 0.38, power: 1.45 } },
  "x": { name: "ミストゴーレム", icon: "🌫️", image: IMAGES.mistgolem, hp: 310, maxHp: 310, atk: 37, exp: 140, gold: 280, isChapterBoss: true, chapterNo: 2, weak: "ice", special: { name: "きりのブレス", type: "mist", rate: 0.48, power: 1.25 } },

  "a": { name: "フレイムスライム", icon: "🔥", image: IMAGES.flameslime, hp: 165, maxHp: 165, atk: 34, exp: 85, gold: 160, weak: "ice", special: { name: "ねっぱ", type: "burn", rate: 0.48, power: 1.1 } },
  "b": { name: "サラマンダー", icon: "🦎", image: IMAGES.salamander, hp: 245, maxHp: 245, atk: 43, exp: 115, gold: 210, weak: "ice", special: { name: "かえんブレス", type: "burn", rate: 0.48, power: 1.35 } },
  "c": { name: "マグマナイト", icon: "🛡️", image: IMAGES.magmaknight, hp: 360, maxHp: 360, atk: 48, exp: 160, gold: 320, weak: "ice", special: { name: "ブレイズエッジ", type: "burn", rate: 0.45, power: 1.45 } },
  "f": { name: "イフリート", icon: "👹", image: IMAGES.ifrit, hp: 520, maxHp: 520, atk: 53, exp: 240, gold: 500, isChapterBoss: true, chapterNo: 3, weak: "ice", special: { name: "インフェルノ", type: "aoe_burn", rate: 0.46, power: 0.85 } },

  "5": { name: "ガーゴイル", icon: "🦇", image: IMAGES.gargoyle, hp: 340, maxHp: 340, atk: 51, exp: 155, gold: 280, weak: "thunder", special: { name: "いわくだき", type: "heavy", rate: 0.4, power: 1.45 } },
  "6": { name: "ダークナイト", icon: "⚔️", image: IMAGES.darkknight, hp: 460, maxHp: 460, atk: 58, exp: 220, gold: 420, weak: "wind", special: { name: "あんこくぎり", type: "double", rate: 0.4 } },
  "7": { name: "まおう", icon: "👿", image: IMAGES.demonlord, hp: 820, maxHp: 820, atk: 64, exp: 350, gold: 800, isBoss: true, weak: null, special: { name: "ダークフレア", type: "aoe_burn", rate: 0.45, power: 0.9 } },
};

// ランダムエンカウント専用
const RANDOM_ENEMIES = {
  goblin: { name: "ゴブリン", icon: "👺", image: IMAGES.goblin, hp: 30, maxHp: 30, atk: 8, exp: 14, gold: 35, weak: "fire", special: { name: "とっしん", type: "heavy", rate: 0.25, power: 1.3 } },
  lizard: { name: "リザードマン", icon: "🦎", image: IMAGES.lizard, hp: 68, maxHp: 68, atk: 17, exp: 34, gold: 80, weak: "ice", special: { name: "しっぽうち", type: "heavy", rate: 0.3, power: 1.35 } },
  shadow: { name: "シャドウ", icon: "👤", image: IMAGES.shadow, hp: 88, maxHp: 88, atk: 20, exp: 42, gold: 100, weak: "thunder", special: { name: "かげのつめ", type: "double", rate: 0.35 } },
  poisonbee: { name: "どくばち", icon: "🐝", image: IMAGES.poisonbee, hp: 110, maxHp: 110, atk: 24, exp: 54, gold: 100, weak: "wind", special: { name: "どくばり", type: "poison", rate: 0.45, power: 1.0 } },
  magmabat: { name: "マグマバット", icon: "🦇", image: IMAGES.magmabat, hp: 150, maxHp: 150, atk: 36, exp: 82, gold: 155, weak: "wind", special: { name: "ひのこ", type: "burn", rate: 0.42, power: 1.05 } },
  hellhound: { name: "ヘルハウンド", icon: "🐺", image: IMAGES.hellhound, hp: 210, maxHp: 210, atk: 40, exp: 98, gold: 185, weak: "ice", special: { name: "2れんのかみつき", type: "double", rate: 0.38 } },
  lavagolem: { name: "ラーヴァゴーレム", icon: "🪨", image: IMAGES.lavagolem, hp: 285, maxHp: 285, atk: 46, exp: 130, gold: 240, weak: "ice", special: { name: "ようがんスタンプ", type: "heavy", rate: 0.4, power: 1.45 } },
  bloodghost: { name: "ブラッドゴースト", icon: "👻", image: IMAGES.bloodghost, hp: 310, maxHp: 310, atk: 48, exp: 145, gold: 260, weak: "fire", special: { name: "しんくのきゅうけつ", type: "drain", rate: 0.42 } },
  armorknight: { name: "じゅうそうきし", icon: "🪖", image: IMAGES.armorknight, hp: 390, maxHp: 390, atk: 54, exp: 170, gold: 310, weak: "thunder", special: { name: "シールドバッシュ", type: "heavy", rate: 0.4, power: 1.5 } },
  demonmage: { name: "まどうし", icon: "🧙‍♂️", image: IMAGES.demonmage, hp: 330, maxHp: 330, atk: 52, exp: 175, gold: 330, weak: "wind", special: { name: "やみのいかずち", type: "aoe", rate: 0.42, power: 0.8 } },
};

function pickRandomEnemyTemplate(mapId, x, y) {
  if (mapId === "field" && x <= 7 && y <= 3) return null;
  if (mapId === "forest" && x <= 4 && y >= 15) return null;
  if (mapId === "volcano" && ((x <= 6 && y >= 16) || y <= 6)) return null;

  let pool = [];
  if (mapId === "field" && x <= 8) {
    pool = [FIXED_ENEMIES["0"], RANDOM_ENEMIES.goblin, FIXED_ENEMIES["1"]];
  } else if (mapId === "field") {
    pool = [FIXED_ENEMIES["2"], RANDOM_ENEMIES.lizard, FIXED_ENEMIES["3"], RANDOM_ENEMIES.shadow];
  } else if (mapId === "forest" && x <= 10) {
    pool = [FIXED_ENEMIES["8"], RANDOM_ENEMIES.poisonbee, FIXED_ENEMIES["9"]];
  } else if (mapId === "forest") {
    pool = [RANDOM_ENEMIES.poisonbee, FIXED_ENEMIES["9"], FIXED_ENEMIES["u"]];
  } else if (mapId === "volcano" && x <= 6) {
    pool = [FIXED_ENEMIES["a"], RANDOM_ENEMIES.magmabat, FIXED_ENEMIES["b"]];
  } else if (mapId === "volcano") {
    pool = [RANDOM_ENEMIES.magmabat, RANDOM_ENEMIES.hellhound, FIXED_ENEMIES["b"], RANDOM_ENEMIES.lavagolem];
  } else if (mapId === "castle") {
    pool = [RANDOM_ENEMIES.bloodghost, FIXED_ENEMIES["5"], RANDOM_ENEMIES.armorknight, RANDOM_ENEMIES.demonmage];
  }

  if (pool.length === 0) return null;
  return pool[Math.floor(Math.random() * pool.length)];
}
