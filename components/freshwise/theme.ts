// FreshWise（菜鳥買菜記）的設計系統定義：色票、字級、間距、圓角、陰影、文案用詞。
//
// 結構刻意跟 components/transit/theme.ts 一模一樣（同一組 token 名稱、同一套字級階層、
// 同一份文案用詞表），這樣三個工具的程式碼讀起來是同一個手感，改一個工具學到的規則在
// 另一個工具也成立。**但色票是獨立的一份**：搭乘車是紫、記帳本是紫、這個工具是綠。
//
// 不要 import components/transit/theme.ts 或 components/expenses/theme.ts，也不要讓它們
// import 這裡。三份的 ink／muted 根本不是同一個顏色，混用的結果是「看起來幾乎一樣但就
// 是哪裡怪」的畫面，而且改錯了很難發現。
//
// 規則只有一條：**畫面上不要出現 token 以外的新數字、新顏色、新字級。** 需要一個現在
// 沒有的樣式時，先問「是不是既有 token 的某一階」，真的沒有才在這裡加一階並寫下理由。

/**
 * 把 class 串成一個字串，空的段落直接丟掉。
 *
 * 原本到處都是 `` className={`fw-badge ${sm ? "fw-badge-sm" : ""} ${className}`} ``，
 * 條件沒中、或呼叫端沒傳 className 的時候就留下 `class="fw-badge  "` 這種尾巴。功能上
 * 沒差，但看 DOM 的時候每個元件都掛著多餘的空格，要數清楚它到底有哪幾個 class 得瞇著
 * 眼睛看；複製一段 DOM 出來問「這個長得怎樣」的時候也會連著那兩個空格一起貼。
 *
 * 用法：`cx("fw-badge", size === "sm" && "fw-badge-sm", className)`。
 */
export function cx(...parts: (string | false | null | undefined)[]): string {
  return parts.filter(Boolean).join(" ");
}

export const colors = {
  /** 主要文字、標題、價格數字 */
  ink: "#624839",
  /** 次要說明文字、欄位小標 */
  muted: "#836A54",
  /** 更淡的輔助文字：空狀態、載入中、列表附註 */
  faint: "#8C7864",
  /** placeholder、箭頭等「還沒填 / 純裝飾」的文字 */
  placeholder: "#B3A081",
  /** 一般邊框（輸入框、選擇器、彈窗標題列分隔線） */
  border: "#D7C3A0",
  /** 卡片內部的淡分隔線 */
  borderSoft: "#E9DFC8",
  /** 虛線「新增」按鈕的邊框 */
  borderDashed: "#B3A081",
  /** 淡綠底：pill 選單底、hover 底、列尾小按鈕底 */
  surfaceSoft: "#F6EEDB",
  /** 選中態底色 */
  surfaceActive: "#E1EDC4",
  /** 更淡的 hover 底（清單列） */
  surfaceHover: "#FCF7EB",
  /** 品牌綠 */
  brand: "#6E8C41",
  /** 品牌綠漸層亮端 */
  brandLight: "#ADC774",
  /** 骨架色塊 */
  skeleton: "#DCECE1",

  /** 漲價——台灣看盤習慣漲紅跌綠，買菜的人看到紅色就知道「這個今天貴」。刻意不用正紅，
   *  用偏磚紅的橘紅，跟底下的刪除紅（negative）分得開。 */
  up: "#B5503E",
  upBg: "#FBE9DE",
  /** 跌價——對買菜的人是好消息。這個綠比品牌綠更深、彩度更低，不會跟按鈕的品牌綠搞混。 */
  down: "#4F762F",
  downBg: "#E9F0D3",

  /** 提醒：當季標籤、休市公告、估算值說明。 */
  warning: "#92611D",
  warningBg: "#FFF0C7",
  /** 破壞性操作（刪除分類／項目）與錯誤訊息。 */
  negative: "#AE4F4A",
  negativeBg: "#FBE9DF",
} as const;

/* ───────────────────── 插畫皮膚的 CSS 變數 ─────────────────────
 *
 * game.css 的 `.fw-app,.fw-modal` 定義了一組 `--fw-*`，那裡是**唯一**的色碼與字級來源。
 * 這裡只是把變數名字抄成可以在 TSX 裡用的字串，值不重複定義——以前元件用 Tailwind 的
 * `bg-[#F6EEDB]` 寫死一份、game.css 再用 `!important` 蓋掉換成另一份，同一顆按鈕有兩個
 * 顏色定義在打架，那是 36 個 `!important` 的來源。
 *
 * 用法：`style={{ background: v.paper, borderColor: v.lineField }}`。
 * 上面的 `colors` 留給**必須是真的色碼**的地方（SVG 圖表的 fill／stroke），畫面樣式一律用
 * 這裡的變數。
 */
export const v = {
  ink: "var(--fw-ink)",
  muted: "var(--fw-muted)",
  placeholder: "var(--fw-placeholder)",
  inkActive: "var(--fw-ink-active)",
  inkDone: "var(--fw-ink-done)",

  paperHi: "var(--fw-paper-hi)",
  paperCard: "var(--fw-paper-card)",
  paper: "var(--fw-paper)",
  paperSunk: "var(--fw-paper-sunk)",
  paperDeep: "var(--fw-paper-deep)",
  sand: "var(--fw-sand)",
  sandPale: "var(--fw-sand-pale)",
  butter: "var(--fw-butter)",
  gold: "var(--fw-gold)",
  /** 提醒色（當季、估算說明、「還沒加進菜籃」）。跟 colors.warning 是同一個色，
   *  差別只在這裡是 CSS 變數、那裡是真的色碼（給 SVG 用）。 */
  warning: "var(--fw-warning)",

  peachHi: "var(--fw-peach-hi)",
  peach: "var(--fw-peach)",
  peachLine: "var(--fw-peach-line)",

  lineSoft: "var(--fw-line-soft)",
  line: "var(--fw-line)",
  lineCard: "var(--fw-line-card)",
  lineWood: "var(--fw-line-wood)",
  lineField: "var(--fw-line-field)",
  lineStrong: "var(--fw-line-strong)",
  lineDeep: "var(--fw-line-deep)",

  shadowPaper: "var(--fw-shadow-paper)",
  shadowCard: "var(--fw-shadow-card)",

  leafPale: "var(--fw-leaf-pale)",
  leafBg: "var(--fw-leaf-bg)",
  leafSoft: "var(--fw-leaf-soft)",
  btnHi: "var(--fw-btn-hi)",
  btnLo: "var(--fw-btn-lo)",
  btnShadow: "var(--fw-btn-shadow)",
  leafBright: "var(--fw-leaf-bright)",
  leafLine: "var(--fw-leaf-line)",
  green: "var(--fw-green)",

  fsMicro: "var(--fw-fs-micro)",
  fsMeta: "var(--fw-fs-meta)",
  fsNote: "var(--fw-fs-note)",
  fsLabel: "var(--fw-fs-label)",
  fsBody: "var(--fw-fs-body)",
  fsLead: "var(--fw-fs-lead)",
  fsSection: "var(--fw-fs-section)",
  fsPage: "var(--fw-fs-page)",
  fsPrice: "var(--fw-fs-price)",
} as const;

export const gradient = {
  /** 主要行動按鈕的漸層 */
  primary: "linear-gradient(180deg, #E7EFBF, #C7DA91)",
  /** 首頁主視覺卡（今日快報）的底色 */
  hero: "linear-gradient(135deg, #4FB278 0%, #6E8C41 52%, #2F7F55 100%)",
} as const;

export const shadow = {
  /** 清單卡片 */
  card: "0 6px 20px -8px rgba(60,154,98,0.22)",
  /** 價格卡（比清單卡再深一點） */
  cardStrong: "0 6px 20px -8px rgba(60,154,98,0.28)",
  /** 主要行動按鈕 */
  cta: "0 8px 20px -6px rgba(60,154,98,0.55)",
  /** 分頁選中態的小陰影 */
  pill: "0 2px 8px -2px rgba(60,154,98,0.35)",
  /** 浮起的圓形小按鈕（回到頂部） */
  float: "0 4px 12px -4px rgba(60,154,98,0.45)",
} as const;

export const radius = {
  /** 輸入框、選擇器、清單卡片 */
  field: "rounded-2xl",
  /** 價格卡、彈窗外框 */
  card: "rounded-[1.5rem]",
  /** 膠囊（按鈕、徽章、分頁） */
  pill: "rounded-full",
} as const;

/**
 * 字級規範——直接當 className 用。同一個層級的資訊永遠同一個大小。
 *
 * | token        | 大小        | 用在什麼 |
 * | ------------ | ----------- | -------- |
 * | heroTitle    | 24px bold   | 首頁主視覺的建議句 |
 * | pageTitle    | 20px bold   | 每一頁最上方的 h1 |
 * | priceBig     | 28px bold   | 詳情頁的今日價 |
 * | priceRow     | 17px bold   | 清單每一列的價格 |
 * | sectionTitle | 14px semi   | 區塊標題、卡片主要內容 |
 * | body         | 14px        | 清單主要內容、欄位裡選到的值 |
 * | label        | 12px medium | 欄位小標 |
 * | note         | 12px        | 備註說明 |
 * | hint         | 12px faint  | 空狀態、載入中、查無資料 |
 * | meta         | 11px        | 列表列的附註（市場、單位、產季） |
 * | badge        | 11px medium | 徽章（漲跌、划算、當季） |
 * | micro        | 10px        | 徽章裡最末端的附註 |
 *
 * 比搭乘車多出 `priceBig` 與 `priceRow` 兩階，因為這個工具的主角就是價格數字——清單列
 * 的價格如果跟品名一樣 14px，整頁看起來就是一片文字，看不出重點在哪。這兩階只准用在
 * 價格數字上，不要拿去放別的東西。
 *
 * **備註說明永遠不會比內文大。**
 */
export const text = {
  heroTitle: "text-2xl font-bold leading-snug",
  pageTitle: "text-[26px] font-bold leading-snug text-[#624839]",
  priceBig: "text-[38px] font-bold leading-none text-[#624839]",
  priceRow: "text-[22px] font-bold leading-none text-[#624839]",
  sectionTitle: "text-[20px] font-semibold text-[#624839]",
  cardTitle: "text-base font-semibold text-[#624839]",
  body: "text-base text-[#624839]",
  /** body 小一階。給「清單本身就是附註」的地方用，例如設定頁的資料來源清單。 */
  bodySm: "text-sm text-[#624839]",
  bodyStrong: "text-base font-medium text-[#624839]",
  label: "text-[13px] font-medium text-[#836A54]",
  note: "text-[13px] text-[#836A54]",
  hint: "text-[13px] text-[#8C7864]",
  error: "text-xs text-[#AE4F4A]",
  /** 文字型的次要動作（區塊標題右邊的「總覽 →」）。跟設定頁「登出」(DangerButton md)
   *  同一個形狀——14px、weight 500——只有顏色換成品牌綠；同一列裡兩顆文字按鈕字級不同
   *  很明顯。區塊標題是 semibold，這顆要自己把 weight 壓回 500，不然會被繼承成粗體。 */
  linkAction: "text-sm font-medium text-[#6E8C41]",
  meta: "text-xs text-[#836A54]",
  badge: "text-xs font-medium",
  micro: "text-[11px]",
  placeholder: "text-sm text-[#B3A081]",
} as const;

/** 間距規範——不要每個頁面自己湊 gap-2／gap-3／gap-5。 */
export const spacing = {
  /** 圖示格、徽章這種本來就密集的排列 */
  tight: "gap-2",
  /** 清單卡片之間 */
  list: "gap-2.5",
  /** 表單欄位之間 */
  field: "gap-3",
  /** 頁面區塊之間 */
  section: "gap-5",
} as const;

/**
 * 文案用詞表——同一件事在不同畫面要用同一個詞。
 *
 * 這個工具最容易長出同義詞的地方是「場所」與「我的菜籃」：價格來自哪裡可以被講成
 * 市場／通路／管道／場所，收藏可以被講成最愛／追蹤／常買／菜籃。先在這裡定死：
 *   - 三種價格來源統稱「場所」，個別名稱是傳統市場／超市量販／批發行情。
 *   - 使用者收藏的那一頁叫「我的菜籃」，第一層是「分類」，第二層是「項目」。
 */
export const copy = {
  /** 工具名稱。中文名在畫面上用，英文名只出現在網址與程式碼裡。 */
  appName: "菜鳥買菜記",
  appNameEn: "FreshWise",

  loading: "載入中…",
  searching: "搜尋中…",
  queryFailed: "查詢失敗，請稍後再試",
  failed: (what: string) => `${what}查詢失敗，請稍後再試`,

  save: "儲存",
  cancel: "取消",
  confirm: "確定",
  delete: "刪除",
  saved: "儲存成功",
  created: "新增成功",
  deleted: "刪除成功",
  addedToBasket: "已加入菜籃",
  removedFromBasket: "已從菜籃移除",

  /** 物件名稱（同一個東西只有一個叫法）。 */
  basket: "我的菜籃",
  group: "分類",
  entry: "項目",
  venue: "場所",
  market: "市場",

  /** 資料相關的固定句型。 */
  estimatedNote: "超市量販沒有公開訪價資料，這個數字是依零售價推估的參考值。",
  /** 批發行情的日期落後時。**不要斷言是休市**——落後的原因可能是週一休市、連假，也
   *  可能只是今天的資料還沒公布完整（農業部是整個上午陸續補的）。以前寫死「週一休市」，
   *  星期六顯示星期六的資料時也會跳出這句，變成明顯的錯話。 */
  closedNote: "批發市場休市或當天行情還沒公布完整時，顯示的是上一個交易日的資料。",
  /** 每一頁底部都放一次，讓使用者知道數字是誰訪的價。 */
  sourceNote: "行情來自農業部蔬果、漁產、家禽、糧價與標章行情，以及臺中市公有零售市場訪價，依各來源更新。",
  /** 「最便宜」只在消費者真的買得到的場所之間比。批發永遠最低，但一般人不能去批發
   *  市場買一顆高麗菜——不講清楚的話，畫面上同時出現「傳統市場 50 最便宜」與「批發
   *  18」會看起來自相矛盾。 */
  cheapestNote: "「最便宜」是在你買得到的地方之間比。批發價是菜販的進貨成本，不是你付的錢。",
  /** 零售訪價只有臺中市公開完整資料，這件事要在設定頁與詳情頁說清楚。 */
  // 只留會改變使用者怎麼讀數字的兩句。「糧食另有 20 個縣市」是我們的資料覆蓋率細節，
  // 買菜的人不會因為知道它而做出不同的決定。
  retailCoverageNote: "零售訪價以臺中市的公有市場為主。標示「估算」的是依批發價推算的區間，不是實際報價。",
} as const;
