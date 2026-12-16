import type { CSSProperties } from "react";

// 記帳本自己的一份色票／字級規範，比照「搭乘車」工具實際用的色碼跟排版比例抽出來的——
// 搭乘車本身沒有共用 tokens 檔（刻意逐檔內嵌，不跨頁面 import 常數，見 home-view.tsx 的
// 說明），所以這裡另外為記帳本建一份，不是從搭乘車那邊 import。
// 只給記帳本模組（components/expenses/**、app/tools/expenses/**）用，不要讓登入／註冊／
// 管理後台／搭乘車去 import 這裡——那些共用 components/ui.tsx 那一套舊色票。

/** 一般與夥伴彈窗共用App內靠下定位、寬度及高度上限；色彩另由各外觀管理。 */
export const modalLayout = {
  overlay: "ex-modal fixed inset-0 z-50",
  placement: "relative flex h-full w-full items-end justify-center",
  panel: "flex min-h-0 w-full max-w-[430px] flex-col overflow-hidden",
  standard: "max-h-[80%] rounded-t-[1.75rem]",
  fullHeight: "h-full max-h-full",
} as const;

export const colors = {
  ink: "#4A3B7C", // 主要文字／標題
  muted: "#9C94C4", // 次要說明文字
  faint: "#9C94C4", // 輔助文字（與次要說明統一色碼）
  border: "#ECE4FA", // 一般邊框
  borderSoft: "#F2EEFA", // 卡片內部分隔線
  surfacePaper: "#FCFBFE", // 年度對照固定月份欄與手帳對話框的不透明紙底
  surfaceSoft: "#F3EFFC", // 淡紫底（pill 選單底、hover 底）
  surfaceActive: "#EFEAFC", // 選中態底色
  brand: "#9A82C8", // 品牌紫
  brandLight: "#8A7CEE", // 主要按鈕漸層起點
  primaryEnd: "#B38CFF", // 儲存／確認等主要按鈕漸層終點
  positive: "#2FAE82",
  positiveBg: "#E3F6EC",
  negative: "#D1517E",
  negativeBg: "#FDEEF0",
} as const;

/** 漲跌方向統一上升紅、下降綠；金額本身的收入／支出語意色維持原規則。 */
export function deltaDirectionColor(delta: number): string {
  return delta > 0 ? colors.negative : delta < 0 ? colors.positive : colors.muted;
}

export const gradient = {
  primary: `linear-gradient(90deg, ${colors.brandLight}, ${colors.primaryEnd})`,
  /** 尚未選用手帳背景的頁面底色；紙感頁面的背景由 notebookTheme 共用。 */
  page: "linear-gradient(180deg, #F9F4FA 0%, #F3E7F3 45%, #F3EEFF 100%)",
};

export const shadow = {
  cta: "0 8px 20px -6px rgba(154,130,200,0.6)",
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
export const cardShadow = "shadow-[0_6px_20px_-8px_rgba(154,130,200,0.2)]";

/** 「刪除」「清除」這種會把東西拿掉的文字按鈕的顏色——跟 colors.negative 同一顆珊瑚紅，
 *  這是 class 版。選取列的「刪除／清除預算」跟明細頁篩選列的「清除」是同一種動作，
 *  不該一個紅的、一個紫的。 */
export const dangerText = "text-[#D1517E]";

/** 搜尋、篩選摘要、選取列與欄位共用紙張的圓角及細框變數；未啟用手帳時沿用原外觀。 */
export const panel = "rounded-[var(--ex-list-radius,1rem)] border border-[var(--ex-line,#ECE4FA)] bg-white";

/** 篩選摘要與選取工具列沿用搜尋框的紙張陰影，不改變一般輸入欄位。 */
/** 篩選摘要與選取操作列共用淡紙底。 */
export const statusPanel = "rounded-[var(--ex-list-radius,1rem)] border border-[var(--ex-line,#ECE4FA)] bg-[#FCFAFE]";

export const panelShadow = "shadow-[var(--ex-list-shadow,none)]";

/** 日期膠囊、圖示按鈕與次要操作共用的外觀：圓角、手帳資料列細框、白底。
 *  尺寸與內距由各元件決定，調整邊框或背景只需要改這一處。 */
/** 年份與指定帳戶篩選共用的柔和選中樣式。 */
export const softSelectedOption = "border-[#9A82C8] bg-[#F3EFFC] text-[#9A82C8]";

export const controlSurface = "rounded-full border border-[var(--ex-line,#D5C7ED)] bg-white";

/** 分段切換沿用選取按鈕的白底與1px細框；內距由4px扣除邊框，維持36px總高度。 */
export const segmentedControlSurface = `${controlSurface} min-h-9 p-[3px]`;

/** 與隱碼按鈕相同的滑入效果；停用的按鈕不反白，也可供按鈕連結使用。 */
export const controlBackgroundHover = "not-disabled:hover:bg-[#F3EFFC]";
export const controlHover = `${controlBackgroundHover} not-disabled:hover:text-[#9A82C8]`;

/** 字級規範——直接當 className 字串用（比照既有 categoryColorClass 的用法），
 *  避免每個頁面自己決定標題/內文要多大、顏色深淺不一致。 */
export const text = {
  pageTitle: "text-xl font-bold text-[#4A3B7C]",
  sectionHeading: "text-sm font-bold [.ex-modal_&]:font-medium text-[#4A3B7C]",
  body: "text-sm text-[#4A3B7C]",
  /** 一般彈窗共用；養成專用彈窗維持自己的視覺規範。 */
  modalTitle: "text-base font-medium text-[#4A3B7C]",
  modalBody: "text-sm font-normal text-[#4A3B7C]",
  modalDescription: "text-sm font-normal text-[#4A3B7C] leading-relaxed",
  /** 問號功能說明獨立歸類；不要與表單下方12px的fieldHint混用。 */
  helpDescription: "text-sm font-normal text-[#4A3B7C] leading-relaxed",
  modalHint: "text-sm font-normal text-[#9C94C4]",
  modalLabel: "text-xs font-medium text-[#4A3B7C]",
  modalLabelMuted: "text-xs font-medium text-[#9C94C4]",
  modalInput: "text-sm font-normal text-[#4A3B7C]",
  /** 輸入欄位下方說明與驗證訊息固定12px，與欄位標題同級。 */
  fieldHint: "text-xs font-normal text-[#9C94C4] leading-relaxed",
  fieldError: "text-xs font-normal text-[#D1517E]",
  /** 主資料列名稱，例如銀行帳戶、定存、現金錢包。 */
  rowTitle: "text-sm font-medium text-[#4A3B7C]",
  /** 表單欄位小標籤；彈窗內採500，頁面外維持原字重。 */
  label: "text-xs [.ex-modal_&]:font-medium text-[#9C94C4]",
  muted: "text-xs text-[#9C94C4]",
  /** 收支、結餘、資產等摘要小標：比說明文字大一級。 */
  kpiLabel: "text-sm text-[#9C94C4]",
  /** 首頁最近消費日期使用的文字樣式。 */
  dateLabel: "text-xs  text-[#9C94C4]",
  faint: "text-xs text-[#9C94C4]",
  statValue: "text-lg font-bold tabular-nums text-[#4A3B7C]",
  /** 首頁收入／支出摘要的固定 16px 金額，保留完整數字與換行。 */
  summaryValue: "text-base font-bold tabular-nums text-[#4A3B7C]",
} as const;

/** 紙張主資料列共用字級與字重；分類／報表細項維持一般字重。 */
export const paperListTitle = `ex-paper-list__title ${text.rowTitle} [.ex-paper-sublist--connected_&]:text-xs [.ex-paper-sublist--detail_&]:text-xs [.ex-paper-sublist--connected_&]:font-normal [.ex-paper-sublist--detail_&]:font-normal`;

/** 「這個選項沒被選中」的統一表現：選到的那個保持原樣，其他的淡掉成灰灰的一片。
 *
 *  圖示選擇器（category-field-pickers.tsx）跟格子選擇器（option-grid.tsx）共用這一組
 *  class——兩邊都是「一排東西挑一個」，挑的手感要一樣。一個都還沒選的時候不要套，
 *  不然整排都是暗的，看起來像全部不能點。 */
export const unselectedOption = "opacity-40 hover:opacity-70";

/** 「選中／生效中」反白成實心紫底白字。報表頁的支出／收入／淨額／資產分頁、收支紀錄的
 *  篩選膠囊都是同一種狀態，共用這一組 class——以前兩邊各寫一次、色碼還差一階
 *  （#9A82C8 vs #6F5ED4），同一個 App 裡出現兩種幾乎一樣的紫。要改選中色改這裡一處。 */
export const activeSolid = "bg-[#6F5ED4] text-white";
/** 頁籤、篩選與取消／完成操作的選中底色。 */
export const tabActiveSolid = "bg-[#8A7CEE] text-white";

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

/** 手帳頁共用色票與尺寸。紙張幾何集中在 globals.css；貼紙與工具造型集中在 notebook.css，
 *  外殼一次注入這組 CSS 變數，設定、分類、資料頁一起使用。 */
export const notebookTheme = {
  "--ex-bg": 'url("/expenses/setting-notebook-bg.png")',
  "--ex-cover": "#EFE5FB",
  "--ex-bg-size": "430px auto",
  "--ex-paper-top": 'url("/expenses/setting-paper-top.png")',
  "--ex-paper-middle": 'url("/expenses/setting-paper-middle.png")',
  "--ex-paper-bottom": 'url("/expenses/setting-paper-bottom.png")',
  "--ex-label-left": 'url("/expenses/setting-label-left.png")',
  "--ex-label-middle": 'url("/expenses/setting-label-middle.png")',
  "--ex-label-right": 'url("/expenses/setting-label-right.png")',
  "--ex-chart-share": "40%",
  "--ex-ink": colors.ink,
  "--ex-muted": "#82729E",
  "--ex-faint": colors.faint,
  "--ex-brand": colors.brand,
  "--ex-line": "#D5C7ED",
  "--ex-hover": colors.surfaceSoft,
  "--ex-danger": colors.negative,
  "--ex-paper": "#FFFFFFA6",
  "--ex-paper-solid": colors.surfacePaper,
  "--ex-header-scene-height": "192px",
  "--ex-header-scene-art-height": "190px",
  "--ex-header-scene-art-width": "100%",
  "--ex-settings-scene-ratio": "2.5",
  "--ex-home-speech-width": "56%",
  "--ex-home-speech-offset": "24px",
  "--ex-header-paper-overlap": "24px",
  "--ex-bubble-max-width": "260px",
  "--ex-sticky": "#F5EFFF",
  "--ex-title": "#665098",
  "--ex-title-outline-width": "5px",
  "--ex-title-outline-color": "#FFFFFF",
  "--ex-title-outline-shadow": "drop-shadow(0 3px 1px #a58cc54d)",
  "--ex-row-icon": "40px",
  // 導覽高度參考菜鳥買菜記：40px圖示、導覽文字列高度、上下8px及3px上邊線。
  "--ex-nav-padding": "8px",
  "--ex-nav-line-width": "3px",
  // 摘要清單與入口工具列表對齊的圓角、間距、陰影，供一般背景頁選用。
  "--ex-list-radius": "12px 13px 14px 12px",
  "--ex-list-padding": "12px",
  "--ex-list-row-height": "66px",
  "--ex-list-compact-row-height": "44px",
  "--ex-list-shadow": "0 3px 0 #DED1F1, 0 7px 14px -9px #7E659C4D",
  "--ex-row-gap": "9px",
  "--ex-section-gap": "16px",
  "--ex-label-cap": "20px",
  "--ex-label-height": "38px",
  "--ex-paper-cap": "24px",
  "--ex-section-label-bg": "#FBF3DE",
  // 首頁書籤標籤：固定剪口深度，文字區隨內容延伸。
  "--ex-heading-offset-x": "-20px",
  "--ex-heading-offset-y": "-2px",
  "--ex-bookmark-height": "30px",
  "--ex-bookmark-cut": "10px",
  "--ex-bookmark-padding-inline": "12px",
  "--ex-bookmark-padding-block": "5px",
} as CSSProperties;

/** 彈窗頁籤專用外觀；頁面上的實心選中狀態仍沿用activeSolid。 */
export const modalTabs = {
  surface: "rounded-full bg-[#F3EFFC] p-1",
  active: "bg-white text-[#6F5FD6] shadow-[0_2px_8px_-2px_rgba(111,95,214,0.4)]",
  inactive: "text-[#9C94C4]",
} as const;

/** 養成商店／背包頁籤專用；白底沿用 Tailwind bg-white，不影響一般彈窗。 */
export const petTabs = {
  surface: "rounded-full bg-white p-1",
  active: "bg-[#9B7BD6] text-white shadow-none",
  inactive: "text-[#9C94C4]",
} as const;

/** 彈窗選項與使用中標記共用的強調色，與頁面品牌紫分開。 */
export const modalAccent = {
  text: "text-[#8A7CEE]",
  solid: "border-[#8A7CEE] bg-[#8A7CEE] text-white",
} as const;
