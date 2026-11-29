// 「聚會遊戲室」（gamebundle）的設計系統定義：色票、字級、間距、圓角、陰影、文案用詞。
// 色碼來自 docs/gamebundle/ui/ 那八張設計稿與規劃書第 11.2 節。
//
// 使用範圍：components/gamebundle/**、app/party/**、app/display/**。
// **不要跟另外四套互相 import**——菜鳥買菜記（綠）、記帳本（紫）、搭乘車（紫）、入口
// （globals.css ＋ components/ui.tsx）各有一份，這份是第五套，而且是唯一一套「深色底、
// 亮色卡片」的（另外四套都是淺底）。混用的結果不是「有點怪」而是整頁看不到字。
//
// 這套跟另外四套最大的結構差異：**同一組元件要同時服務手機與投影兩種尺寸**。所以字級
// 分成 text（手機，390–430px）與 displayText（投影，16:9 遠距可讀）兩張表，元件用
// size prop 切換，不要為投影另外抄一份元件。

export const colors = {
  /** 背景漸層上緣（靛藍） */
  bgTop: "#4354EF",
  /** 背景漸層下緣（天空藍） */
  bgBottom: "#05BAF3",
  /** 深色描邊＋深色文字。這套的所有卡片、按鈕、徽章都有這圈 2px 外框，少了它整個風格就散了 */
  outline: "#17213B",
  /** 卡片上的主要文字（跟 outline 同色，但語意不同：一個是線、一個是字） */
  ink: "#17213B",
  /** 卡片上的次要說明文字 */
  muted: "#5A6484",
  /** 更淡的輔助文字（空狀態、載入中） */
  faint: "#8A93AD",
  /** 卡片底色（帶藍的白） */
  panel: "#F4FAFF",
  /** 卡片內部再一層的淡底（題目列、選項列） */
  panelSoft: "#E8F3FF",
  /** 深藍底：底部導覽列、頁首膠囊、投影的資訊條 */
  navy: "#1B2A5E",
  /** 深藍底上的次要文字 */
  navyMuted: "#AEC0F0",
  blue: "#16AAFF",
  yellow: "#FFD329",
  purple: "#A960F2",
  green: "#5ADF35",
  pink: "#FF547D",
  /** 答對、存活、達成 */
  success: "#168A48",
  successBg: "#DDF7E3",
  /** 答錯、淘汰、刪除 */
  danger: "#C92747",
  dangerBg: "#FFE2E8",
  /** 倒數剩 5 秒、未分組、庫存不足這種「要注意但還沒錯」 */
  warning: "#E07B16",
  warningBg: "#FFF0D6",
  /** 白色（按鈕高光、卡片邊緣的亮面） */
  highlight: "rgba(255,255,255,0.65)",
} as const;

/** 四色選項（A／B／C／D）與隊伍色共用同一組。**顏色之外一定要同時顯示字母或隊名**
 *  ——色盲、投影色偏、黑白列印都靠那個字母辨識（規劃書 11.3）。 */
export const optionColors = [colors.yellow, colors.purple, colors.green, colors.pink] as const;
export const optionLetters = ["A", "B", "C", "D", "E", "F"] as const;

/** 隊伍色（最多 6 隊，規劃書 5.2）。**這裡只放色碼**；隊伍的 id 與預設名稱在
 *  lib/gamebundle/types.ts 的 TEAM_PRESETS——lib 不該 import components，
 *  所以兩邊用同一組 id 對接，色碼只有這一份。少一邊會讓那支隊伍的色塊變透明，
 *  gamebundle-feature-check 有一條專門驗兩邊的 id 對得起來。 */
export const teamColorHex: Record<string, string> = {
  yellow: colors.yellow,
  purple: colors.purple,
  green: colors.green,
  pink: colors.pink,
  blue: colors.blue,
  orange: "#FF9F1C",
};

export const gradient = {
  /** 整頁背景（靛藍 → 天空藍）。body 一定要鋪滿，透明會露出 hub 的淺底 */
  page: `linear-gradient(180deg, ${colors.bgTop} 0%, ${colors.bgBottom} 100%)`,
  /** 主要行動按鈕（開始遊戲、立即加入、建立房間） */
  primary: "linear-gradient(180deg, #7BEE5A 0%, #3FC91F 100%)",
  /** 次要行動按鈕（套用、儲存） */
  yellow: "linear-gradient(180deg, #FFE066 0%, #FFC700 100%)",
  /** 資訊類按鈕（分頁、工具列） */
  blue: "linear-gradient(180deg, #4FC3FF 0%, #0E95E8 100%)",
  /** 抽獎卡、紫色區塊 */
  purple: "linear-gradient(180deg, #C18BF7 0%, #9140E6 100%)",
  /** 退出、刪除 */
  danger: "linear-gradient(180deg, #FF7A9B 0%, #E02E55 100%)",
  /** 卡片本身的亮面（上淺下深的細微漸層，讓卡片不是死白） */
  panel: `linear-gradient(180deg, #FFFFFF 0%, ${colors.panel} 100%)`,
} as const;

export const shadow = {
  /** 按鈕的「厚底」——這是這套風格的招牌，按下去時位移 2px、厚度剩 3px */
  buttonDepth: `0 5px 0 ${colors.outline}`,
  buttonDepthPressed: `0 3px 0 ${colors.outline}`,
  /** 卡片：深色描邊之外再加一層柔影，讓卡片從藍色背景上浮起來 */
  card: "0 6px 0 rgba(23,33,59,0.18), 0 10px 24px -10px rgba(5,20,60,0.45)",
  /** 彈窗 */
  modal: "0 12px 40px -12px rgba(5,20,60,0.6)",
  /** 倒數大圓 */
  countdown: "0 6px 0 rgba(23,33,59,0.25)",
} as const;

/**
 * 圓角。**只有這五階**，而且全部是 4 的倍數（跟間距同一套邏輯）。
 *
 * | token | 值 | 用在什麼 |
 * | ----- | --- | -------- |
 * | `chip` | 12px | 小方塊（題號、選項字母底、圖示鈕） |
 * | `field` | 16px | 輸入框、清單列、卡片內的區塊 |
 * | `card` | 20px | 卡片、彈窗（規劃書的 --party-radius） |
 * | `cardLarge` | 24px | 大卡片（遊戲封面、首頁三入口、抽獎卡） |
 * | `pill` | 全圓 | 按鈕、徽章、分頁 |
 */
export const radius = {
  chip: "rounded-xl",
  field: "rounded-2xl",
  card: "rounded-[20px]",
  cardLarge: "rounded-[24px]",
  pill: "rounded-full",
} as const;

/** 描邊。這套的規則是「會被點的東西都有 2px 深色外框」，卡片內部的分隔線才用細線。 */
export const border = {
  solid: `2px solid ${colors.outline}`,
  thin: `1px solid rgba(23,33,59,0.15)`,
  dashed: `2px dashed rgba(23,33,59,0.35)`,
} as const;

/**
 * 手機字級（基準 390×844）。直接當 className 用。
 *
 * **只有這八階，畫面上不要出現第九種大小。** 階與階之間至少差 2px，不然並排時看起來
 * 只是「有點不一樣」而不是「不同層級」。
 *
 * | token        | 大小 / 字重  | 用在什麼 |
 * | ------------ | ----------- | -------- |
 * | `hero`       | 28 / 900    | 整頁最大的標題（今天玩什麼？、揪團開局） |
 * | `title`      | 22 / 700    | 每一頁的主標、結算緞帶 |
 * | `card`       | 16 / 700    | 卡片標題（建立房間、隊伍設定） |
 * | `body`       | 14 / 400    | 內文、欄位值、選項文字 |
 * | `bodyStrong` | 14 / 700    | 要強調的內文（按鈕文字、數值） |
 * | `label`      | 12 / 700    | 欄位小標、徽章、膠囊 |
 * | `note`       | 12 / 400    | 說明句、空狀態、載入中 |
 * | `micro`      | 10 / 400    | 最末端附註（頭像下的名字、提示小字） |
 *
 * **說明文字永遠不會比內文大**（跟另外三個工具同一條規則）。
 *
 * 下面四個是**別名**，指向上面同一階，留著是因為語意不同、讀程式時看得出意圖：
 * `heroTitle`＝hero、`pageTitle`＝title、`cardTitle`＝card、`badge`＝label、`hint`＝note。
 */
export const text = {
  hero: "text-[28px] font-black leading-tight",
  title: "text-[22px] font-bold leading-tight",
  card: "text-base font-bold",
  body: "text-sm",
  bodyStrong: "text-sm font-bold",
  label: "text-xs font-bold",
  note: "text-xs",
  micro: "text-[10px]",
  /** 題目卡的題幹：比內文大一階，長題目會自動換行 */
  prompt: "text-xl font-bold leading-snug",
  /** 倒數、分數這種「大數字」。一律 tabular-nums，數字跳動時整排才不會左右晃 */
  numeric: "text-[32px] font-black tabular-nums",
  /** 3-2-1 開場那個佔滿畫面的數字 */
  splash: "text-[96px] font-black tabular-nums leading-none",

  // 別名（同一階，語意不同）
  heroTitle: "text-[28px] font-black leading-tight",
  pageTitle: "text-[22px] font-bold leading-tight",
  cardTitle: "text-base font-bold",
  badge: "text-xs font-bold",
  hint: "text-xs",
} as const;

/**
 * 投影字級（基準 1920×1080，最小驗到 1280×720）。同一批元件帶 size="display" 時換這張表。
 * 投影是「三公尺外要看得清楚」，所以最小的字也有 20px——手機那張表直接放大會有一堆
 * 12px 的字在電視上變成看不見的灰線。
 */
export const displayText = {
  hero: "text-[64px] font-black leading-none",
  title: "text-[44px] font-bold leading-tight",
  card: "text-[32px] font-bold",
  body: "text-[24px]",
  bodyStrong: "text-[24px] font-bold",
  label: "text-[20px] font-bold",
  note: "text-[20px]",
  micro: "text-[16px]",
  prompt: "text-[40px] font-bold leading-snug",
  numeric: "text-[56px] font-black tabular-nums",
  splash: "text-[160px] font-black tabular-nums leading-none",

  // 別名，跟 text 那張表一一對應
  heroTitle: "text-[64px] font-black leading-none",
  pageTitle: "text-[44px] font-bold leading-tight",
  cardTitle: "text-[32px] font-bold",
  badge: "text-[20px] font-bold",
  hint: "text-[20px]",
} as const;

/**
 * 間距階。**全部是 4 的倍數，不用 Tailwind 的半階**（半階是 2／6／10／14px，一旦出現，
 * 畫面上就會同時存在 6／8／10 三種看起來差不多的縫，久了誰也說不出哪個才是對的）。
 * 唯一的例外是描邊（2px）與按鈕厚影（5px），那是視覺效果不是間距。
 *
 * gamebundle-feature-check 會掃 `components/gamebundle`、`app/party`、`app/display`，
 * 出現半階的間距 class 就算一項失敗。
 *
 * | token | 值 | 用在什麼 |
 * | ----- | --- | -------- |
 * | `xs` | 4px | 圖示跟它的文字、徽章內部 |
 * | `sm` | 8px | 密集排列（頭像列、膠囊列、按鈕並排） |
 * | `md` | 12px | 卡片內部、表單欄位之間、卡片內距 |
 * | `lg` | 16px | 頁面區塊之間 |
 * | `xl` | 24px | 大段落之間（首頁的品牌區跟入口區） |
 * | `xxl` | 32px | 投影版面的分區 |
 */
export const space = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 } as const;

/** flex／grid 的 gap。 */
export const gap = {
  xs: "gap-1",
  sm: "gap-2",
  md: "gap-3",
  lg: "gap-4",
  xl: "gap-6",
  xxl: "gap-8",
} as const;

/** 內距。卡片一律 `pad.md`，卡片內再一層的區塊用 `pad.sm`。 */
export const pad = {
  xs: "p-1",
  sm: "p-2",
  md: "p-3",
  lg: "p-4",
  xl: "p-6",
} as const;

/** 間距的語意別名——寫版面時用這幾個，看得出「為什麼是這個距離」。
 *  值一律指到上面的 gap 階，不要在這裡出現新的數字。 */
export const spacing = {
  /** 徽章、圖示這種密集排列 */
  tight: gap.sm,
  /** 卡片內部：標題跟內容 */
  card: gap.sm,
  /** 表單欄位之間 */
  field: gap.md,
  /** 頁面區塊之間 */
  section: gap.lg,
  /** 大段落之間 */
  page: gap.xl,
} as const;

/**
 * 文案用詞表——同一件事在不同畫面要用同一個詞。這個工具有三種介面（玩家手機、主持台、
 * 投影），同一個狀態會在三個地方各顯示一次，用詞不一致時現場會有人問「這兩個是不是
 * 不一樣的東西」。
 */
export const copy = {
  loading: "載入中…",
  submitting: "送出中…",
  connecting: "連線中…",
  reconnecting: "重新連線中…",
  offline: "連線中斷",
  /** 失敗訊息一律「<做什麼>失敗，請稍後再試」 */
  failed: (what: string) => `${what}失敗，請稍後再試`,
  save: "儲存",
  cancel: "取消",
  confirm: "確定",
  delete: "刪除",
  /** 階段 A 用的提示：畫面上一定要讓人知道現在不是真的多人連線 */
  localDemo: "本機試玩",
  waitingOthers: "等其他人作答…",
  locked: "已鎖定",
  timeUp: "時間到",
  eliminated: "已淘汰",
  spectating: "觀戰中",
  host: "主持人",
  guest: "訪客",
} as const;

/** 動畫時間。`prefers-reduced-motion` 開啟時元件一律跳到結果，不是放慢——抽獎轉盤
 *  轉得慢一點對會暈的人沒有幫助（規劃書 11.3）。 */
export const motion = {
  tapScale: "active:translate-y-[2px]",
  lotterySpinMs: 2600,
  countdownWarnAtSec: 5,
} as const;
