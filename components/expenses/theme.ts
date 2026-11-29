// 記帳本自己的一份色票／字級規範，比照「搭乘車」工具實際用的色碼跟排版比例抽出來的——
// 搭乘車本身沒有共用 tokens 檔（刻意逐檔內嵌，不跨頁面 import 常數，見 home-view.tsx 的
// 說明），所以這裡另外為記帳本建一份，不是從搭乘車那邊 import。
// 只給記帳本模組（components/expenses/**、app/tools/expenses/**）用，不要讓登入／註冊／
// 管理後台／搭乘車去 import 這裡——那些共用 components/ui.tsx 那一套舊色票。

export const colors = {
  ink: "#4A3B7C", // 主要文字／標題
  muted: "#9C94C4", // 次要說明文字
  faint: "#B3ABD4", // 更淡的輔助文字（空狀態、載入中）
  border: "#ECE4FA", // 一般邊框
  borderSoft: "#F2EEFA", // 卡片內部分隔線
  surfaceSoft: "#F3EFFC", // 淡紫底（pill 選單底、hover 底）
  surfaceActive: "#EFEAFC", // 選中態底色
  brand: "#6F5FD6", // 品牌紫
  brandLight: "#8A7CEE", // 品牌紫漸層亮端
  positive: "#2FAE82",
  positiveBg: "#E3F6EC",
  negative: "#D1517E",
  negativeBg: "#FDEEF0",
} as const;

export const gradient = {
  primary: `linear-gradient(90deg, ${colors.brandLight}, ${colors.brand})`,
  /** 頁面底色。手機外殼（ExpensesMobileShell）跟首頁主視覺下面那張面板
   *  （HeroShell）共用同一條：首頁往下捲、切到明細頁，底色是連起來的同一片，
   *  不是「首頁白的、其他頁紫的」兩種背景。兩邊各寫一次的話，改色永遠會漏掉一邊。
   *
   *  搭乘車（transit-mobile-shell.tsx）跟入口頁（site-shell.tsx）的外殼是從同一組色碼
   *  走出來的，現在第一個色停已經不一樣（那兩邊還是 #EDE6FB）——這份 tokens 只給記帳本
   *  用（見檔案開頭），其他工具要跟著換就各自改自己那一行。 */
  page: "linear-gradient(180deg, #F9F4FA 0%, #F3E7F3 45%, #E7DEF9 100%)",
};

export const shadow = {
  cta: "0 8px 20px -6px rgba(111,95,214,0.6)",
};

/** 浮在頁面底上的白色區塊都用這一顆淡紫陰影：Card（首頁的收支卡、報表頁每一區、
 *  淨資產／資產／負債的 KpiCard…）、ListCard（收入來源、明細頁的每一列、轉帳明細、
 *  設定頁的每一列…），以及預算、收支分類那種自己包一層的分類卡。
 *
 *  以前 Card 有陰影、ListCard 只有框，所以首頁的收支卡浮著、底下的收入來源却是貼平的，
 *  同一屏兩種高度。收成這一個 class 之後，要調整陰影改這一行就全部跟著動。
 *
 *  寫成完整的 class 字串而不是色碼常數：Tailwind 是掃原始碼找 class 名稱的，
 *  拼出來的名字掃不到。同 unselectedOption／activeSolid 的做法。 */
export const cardShadow = "shadow-[0_6px_20px_-8px_rgba(111,95,214,0.2)]";

/** 「刪除」「清除」這種會把東西拿掉的文字按鈕的顏色——跟 colors.negative 同一顆珊瑚紅，
 *  這是 class 版。選取列的「刪除／清除預算」跟明細頁篩選列的「清除」是同一種動作，
 *  不該一個紅的、一個紫的。 */
export const dangerText = "text-[#D1517E]";

/** 頁面上「白底、淡紫細框、rounded-2xl」的區塊外觀——選取列、明細頁的搜尋欄都是這一種。
 *  （清單跟卡片不走這條，它們有自己的元件：ListCard／Card，其中的外觀跟這裡一致。）
 *  圓角要改就改這一行，不要讓搜尋欄是膠囊、選取列是圓角方塊這種兩種說法。 */
export const panel = "rounded-2xl border border-[#ECE4FA] bg-white";

/** 字級規範——直接當 className 字串用（比照既有 categoryColorClass 的用法），
 *  避免每個頁面自己決定標題/內文要多大、顏色深淺不一致。 */
export const text = {
  pageTitle: "text-xl font-bold text-[#4A3B7C]",
  sectionHeading: "text-sm font-semibold text-[#4A3B7C]",
  body: "text-sm font-medium text-[#4A3B7C]",
  /** 表單欄位的小標籤（Field 元件用）——跟 muted 同色但字重不同，不要混用。 */
  label: "text-xs font-medium text-[#9C94C4]",
  muted: "text-xs text-[#9C94C4]",
  faint: "text-xs text-[#B3ABD4]",
  statValue: "text-lg font-bold tabular-nums text-[#4A3B7C]",
} as const;

/** 「這個選項沒被選中」的統一表現：選到的那個保持原樣，其他的淡掉成灰灰的一片。
 *
 *  圖示選擇器（category-field-pickers.tsx）跟格子選擇器（option-grid.tsx）共用這一組
 *  class——兩邊都是「一排東西挑一個」，挑的手感要一樣。一個都還沒選的時候不要套，
 *  不然整排都是暗的，看起來像全部不能點。 */
export const unselectedOption = "opacity-40 hover:opacity-70";

/** 「選中／生效中」反白成實心紫底白字。報表頁的支出／收入／淨額／資產分頁、消費紀錄的
 *  篩選膠囊都是同一種狀態，共用這一組 class——以前兩邊各寫一次、色碼還差一階
 *  （#6F5FD6 vs #6F5ED4），同一個 App 裡出現兩種幾乎一樣的紫。要改選中色改這裡一處。 */
export const activeSolid = "bg-[#6F5ED4] text-white";

/** 間距規範——卡片/區塊/欄位之間統一用這幾階，不要每個頁面自己湊 gap-3／gap-4／gap-5。
 *  card：同一張卡片內，標題跟內容、內容跟內容之間的間距。section：頁面裡一個區塊
 *  （一張卡片／一個列表）跟下一個區塊之間的間距。field：表單裡欄位跟欄位之間。
 *  tight：格子選擇器（分類格、帳戶類型格）這種本來就比較密集的排列。 */
export const spacing = {
  tight: "gap-1.5",
  card: "gap-3",
  field: "gap-4",
  section: "gap-4",
  page: "gap-4",
} as const;
