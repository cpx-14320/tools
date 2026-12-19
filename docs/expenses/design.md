# 記帳本 — 設計系統

> **記帳本的樣式唯一依據。** 改這個工具的任何顏色、字級、間距之前讀這份。
> 2026-11-28 建立，內容整理自 `components/expenses/theme.ts` 的註解與實際用法。
> 跟 [rules](rules.md) · [status](status.md) · [history](history.md) 放在一起。

程式裡的對應實作是 `components/expenses/theme.ts`（token）。

手帳頁使用同檔的 `notebookTheme` 注入共用 CSS 變數；紙張、裝訂環、貼紙與互動造型集中在
`components/expenses/notebook.css`，維護方式見下方「手帳頁」。

規則只有一條：**畫面上不要再出現 token 以外的新數字、新顏色、新字級。** 需要一個現在沒有的
樣式時，先問「是不是既有 token 的某一階」，真的沒有才在 `theme.ts` 加一階並寫下理由。

> **這套只給記帳本用**（`components/expenses/**`、`app/tools/expenses/**`）。搭乘車有自己的
> `components/transit/theme.ts`、菜鳥買菜記有 `components/freshwise/theme.ts`，入口／登入／
> 註冊／管理後台走 `components/portal/` 的獨立元件與 CSS。
> **不要互相 import**——記帳本與搭乘車的紫看起來很像但不是同一組，混用的結果是「看起來
> 幾乎一樣但就是哪裡怪」。

---

## 1. 色票

| token | 色碼 | 用途 |
| --- | --- | --- |
| `ink` | `#4A3B7C` | 主要文字、標題、欄位值 |
| `muted` | `#9C94C4` | 次要說明文字、欄位小標 |
| `faint` | `#9C94C4` | 輔助文字（與muted統一色碼） |
| `border` | `#ECE4FA` | 一般邊框（輸入框、下拉選單、彈窗標題列分隔線） |
| `borderSoft` | `#F2EEFA` | 卡片內部的淡分隔線 |
| `surfaceSoft` | `#F3EFFC` | 淡紫底：pill 選單底、hover 底 |
| `surfaceActive` | `#EFEAFC` | 選中態底色 |
| `brand` / `brandLight` | `#9A82C8` / `#8A7CEE` | 品牌紫／主要按鈕漸層起點 |
| `primaryEnd` | `#B38CFF` | 主要按鈕漸層終點 |
| `positive` / `positiveBg` | `#2FAE82` / `#E3F6EC` | 收入、達成、正向數字 |
| `negative` / `negativeBg` | `#D1517E` / `#FDEEF0` | 支出、刪除、錯誤 |

主要行動按鈕用 `gradient.primary`（`#8A7CEE → #B38CFF` 水平漸層）＋ `shadow.cta`。
卡片用 `shadow.card`。

**收入綠、支出紅**——這跟搭乘車的「準時綠／誤點橘」是不同語意，兩邊共用同一組色碼只是巧合，
不要因此把兩個工具的 token 併成一份。

### 分類色票在 `globals.css`

分類的圓點顏色（`--cat-a-bg` ～ `--cat-m-fg`，十八組）定義在 `app/globals.css`，不在
`theme.ts`——那是**使用者自己挑的**分類顏色，不是介面語意色。新增色票要兩邊成對加
（`-bg` 淡底 ＋ `-fg` 實色），只加一半會讓那個分類的圓點變透明。

## 2. 字級

直接當 `className` 字串用（跟 `categoryColorClass` 同一種用法），不要每個頁面自己決定標題
與內文要多大。

| token | class | 用途 |
| --- | --- | --- |
| `text.pageTitle` | `text-xl font-bold` | 頁面主標 |
| `text.sectionHeading` | `text-sm font-bold` | 區塊標題 |
| `text.body` | `text-sm` | 內文、欄位值 |
| `text.rowTitle` | `text-sm font-medium` | 主資料列名稱及設定入口，#4A3B7C |
| `text.label` | `text-xs`（muted 色） | 表單欄位的小標籤（`Field` 元件用） |
| `text.muted` | `text-xs`（muted 色） | 次要說明 |
| `text.kpiLabel` | `text-sm`（muted 色） | 收入、支出、結餘及資產摘要小標 |
| `text.faint` | `text-xs`（faint 色） | 空狀態、載入中 |
| `text.statValue` | `text-lg font-bold tabular-nums` | 統計數字 |
| `text.summaryValue` | `text-base font-bold tabular-nums` | 首頁收入／支出摘要金額，固定 16px |

`label`與`muted`同色；彈窗欄位標籤為500，附帶說明依內容層級選用下列modal tokens。

金額一律 `tabular-nums`——等寬數字才會對齊成一直線，一排金額位數不同時才不會看起來歪斜。

## 3. 間距

卡片／區塊／欄位之間統一用這幾階，不要每頁自己湊 `gap-3`／`gap-4`／`gap-5`：

| token | 值 | 用途 |
| --- | --- | --- |
| `spacing.tight` | `gap-1.5` | 格子選擇器（分類格、帳戶類型格）這種本來就密集的排列 |
| `spacing.card` | `gap-3` | 同一張卡片內：標題跟內容、內容跟內容 |
| `spacing.field` | `gap-4` | 表單裡欄位跟欄位之間 |
| `spacing.section` | `gap-4` | 頁面裡一個區塊跟下一個區塊 |
| `spacing.page` | `gap-4` | 頁面層級 |

## 4. 兩組共用的狀態 class

這兩組是「同一種互動在不同頁面要長一樣」的結果，不要在頁面裡另外寫一次：

| token | 值 | 什麼時候用 |
| --- | --- | --- |
| `unselectedOption` | `opacity-40 hover:opacity-70` | 「一排東西挑一個」裡**沒被選中**的那些（圖示選擇器、格子選擇器）。**一個都還沒選的時候不要套**——整排都是暗的看起來像全部不能點 |
| `activeSolid` | `bg-[#6F5ED4] text-white` | 「選中／生效中」反白成實心紫底白字（消費紀錄的篩選膠囊等實心選中狀態） |

`activeSolid`維持`#6F5ED4`；品牌色依指定改為`#9A82C8`，兩者分別負責選中狀態與一般品牌紫，不互相替換。紙張頁籤的選中外觀以紙底接續內容，使用SegmentedControl的sheet變體。

## 5. 版面

- **只有手機版版面**（寬螢幕是置中的 430px 手機框，`ExpensesMobileShell`）。入口頁與登入頁
  的外框數字刻意跟它對齊（`h-dvh`、`sm:h-[850px]`、`max-w-[430px]`、`sm:border-[6px]`），
  所以跳頁時外框不會晃——改任何一邊的數字要兩邊一起改。
- **骨架（skeleton）已經全部移除**。只有搭乘車還在用。
- 頁面與首頁面板的左右內容內距統一為 16px；手帳外層與紙張內容在窄螢幕也維持左右 16px。首頁出血容器與一般固定工具列的水平負邊距同步抵銷 16px，滿版養成場景維持原布局。
- 釘住的工具列一律走 `StickyToolbar`（細節見 [rules.md](rules.md) 的「操作面的規範」）。

## 6. 共用控制項與背景

- 設定手帳頁，以及首頁、帳戶總表、帳戶明細、報表、明細、固定收支與存錢目標頁共用 `notebookTheme` 的背景圖、底色與尺寸變數；首頁透過共用外殼使用同一張背景。其他頁面的漸層仍由 `gradient.page` 管理。
- `controlSurface` 管理日期膠囊、圖示按鈕與次要按鈕的邊框、白底、圓角；邊框沿用資料列的 `--ex-line`，未啟用手帳的頁面使用相同色碼備援；`controlHover` 管理與隱碼按鈕一致的滑入效果。
- `StickyToolbar` 未釘住時透明，釘住後才加背景。使用 IntersectionObserver 判定上緣，避免尚在畫面下方時提早套底色。

## 7. 手帳頁（2026-12-01）

設定、收支分類、預算設定、帳戶類型與匯出／匯入資料頁共用 `ex-notebook-skin`；由 `ExpensesMobileShell` 的明確路由清單啟用。
首頁、帳戶總表、帳戶明細、報表、明細、固定收支與存錢目標透過 `ex-paper-skin` 共用相同背景與手帳元件；其餘路由維持原外觀。工具之間仍不互相匯入色票或樣式元件。

| 維護位置 | 責任 |
| --- | --- |
| `theme.ts` 的 `notebookTheme` | 手帳主色、次要文字、紙張底與圖片路徑、固定工具列底色、共用字級與主要尺寸；沿用一般色票的語意色 |
| `notebook.css` | 紙張堆疊、裝訂環、頁邊索引、標題、清單、卡片、分頁與窄螢幕排列；以 `--ex-*` 變數共用，不用 `!important` |
| `notebook.tsx` | `NotebookSheet`、`NotebookSection`、`NotebookHeading`、`NotebookLabel`、`NotebookIcon`；圖片負責裝飾，文字都是 HTML |
| `PageHeader`、`Card`、`ListCard`、`ListRow`、`SegmentedControl`、`StickyToolbar` | 透過 `appearance="notebook"` 選用外觀，沿用同一份操作、彈窗及狀態邏輯；未指定時維持原樣 |

標籤預設使用 `setting-label-left / middle / right.png`：左右固定，中段隨 HTML 文字寬度延伸，也可換行。
設定頁的分組標題使用 CSS 淡黃色直線紙標籤，不套用飄帶圖片，也不顯示標題前的圖示；文字維持 HTML。首頁、帳戶總表、報表的分組標題透過 `NotebookHeading plain` 選用相同規則，避免每頁各寫一套標題。設定頁頁首僅保留主標題與主視覺插畫。
紙張使用 `setting-paper-top / middle / bottom.png`：上下固定，中段隨內容高度重複。
長清單的底層紙張只做垂直傾斜，避免整張旋轉後產生橫向溢出；裝訂環使用 CSS 重複背景，沒有固定數量上限。

分類頁的排序、選取與批次操作共用同一個 `StickyToolbar`，放在紙張外，避免紙張容器限制釘選範圍。
釘住後使用不透明背景遮擋下方資訊。主分類使用共用紙張ListRow，同列顯示圖示、一般文字分類名稱及右側紀錄筆數；分類色仍是使用者的分類色。子項目僅顯示名稱、筆數與操作，不渲染圖示容器。
匯入／匯出主模式與資料種類分列，匯入格式提示用 HTML 清單；日期選擇與 CSV 流程仍用原元件。

圖示仍透過 `icon-paths.ts`、預設分類與帳戶素材清單的既有路徑使用。
設定頁所有資料列圖示（含AI、其他小工具與帳號）共用 `IconAvatar`，40px圓角底框、4px內距及32px背景圖片；使用既有bg-cat-a-bg／text-cat-a-fg不透明淡紫色票。結構維持圖示、`ex-notebook-row__copy`、內層標題與右側操作；頁首插畫及裝飾用NotebookIcon不受影響。
`account-*`、`expenses-category-*` 與 `setting-*` 功能圖示使用透明紙感插畫；底部導覽維持 `nav-*-handdrawn.png` 路徑。
僅替換插畫風格與圖檔，不改使用者的分類、帳戶或金額資料。

完整原稿、網站圖、較大圖示、提示詞與檔案校驗紀錄統整在
`D:\coding-project\記帳本視覺調整\設定頁-手帳實作素材-20261201`。

### 摘要資料列與設定子頁共用

首頁、帳戶總表、報表與明細資料列以 `ListCard`／`ListRow`／`ListProgressRow` 的 `paper` 外觀選用手帳邊框、淡色卡片、虛線分隔、
滑入與鍵盤聚焦樣式；`ListItem` 共用整列連結／按鈕的間距與互動，空清單沿用相同外框。
標題與金額同列左右對齊，進度與百分比在下方；最近消費沿用共用交易文字元件。首頁不顯示資料列箭頭。
元件的 `paper` 選項只負責卡片與資料列，不套入整張紙或額外縮排；背景由外殼分開啟用。既有分類顏色、圖示與原連結保留。

預算設定沿用 `NotebookSheet`，每個分類一張 `ListCard appearance="paper"`；主列透過共用 `ListRow` 顯示圖示、分類名稱與當月生效金額，歷史設定以compact列呈現月份、右側金額及獨立刪除按鈕。帳戶類型使用 `NotebookSection` 分資產／負債及同一套清單列。
兩頁都使用共用 `StickyToolbar`，工具列在紙張外，選取與排序不因長清單捲動而離開畫面。

首頁、帳戶總表、報表與明細依最新設計共用完整紙張裝飾，沿用使用者已調整的紙張內容左右 16px 內距，窄螢幕也使用相同水平內距，不另外疊加裝飾性縮排。資料列元件只控制本身的外觀，不自動加入整張紙。

### 共用卡片、內嵌清單與紙感背景

`Card` 與 `ListCard` 的 `paper` 外觀共用 `ex-paper-surface`，邊框、背景、圓角及陰影來自同一組變數。
`KpiCard` 與 `YearCompareTable` 透過同一選項使用共用卡片，年度表格分隔線也採同一套虛線。
卡片內的 `ListCard` 使用 `embedded`，取消第二層外框並抵銷列內距，保留原內容寬度。
帳戶子列與報表子分類使用共用 `ListRow` 的縮排；報表展開子項目透過 `ex-paper-sublist--connected` 保留左側連線，文字與金額沿用 12px 的共用說明字級。虛線只分隔不同主分類，不分隔主分類與子項目或子項目彼此；金額、比例與正負色保留。

明細列透過 `ListItem` 的 `trailing` 放置獨立拆帳按鈕，維持主列編輯／選取及右側展開分工，避免巢狀按鈕。
`TransactionRowLabel` 與 `TransactionBreakdown` 使用同一套紙感文字、分隔線及底色，原拆帳項目與淨額保留。
報表分頁容器不縮窄文字，空間不足時讓比較按鈕自然換行。

首頁、帳戶總表、報表與明細使用設定頁同一張 `setting-notebook-bg.png`，背景位置、底色與大小由 `notebookTheme` 共用；首頁透過相同外殼背景沿用。
這些頁面內容以原有 `NotebookSheet` 包含，重用上／中／下紙張、裝訂環與頁邊索引，底部導覽也共用手帳外觀。日期、頁首、浮動操作與原主視覺維持既有功能。

設定頁 `.ex-notebook-list` 與其他頁 `.ex-paper-surface` 直接共用背景、邊框、圓角及陰影規則，使用原有 `--ex-paper` 半透明白色並疊在同一種紙張底上；不再用額外底色模擬紙張。
列內距與列高使用相同變數。子列及拆帳區塊透出父卡片底色，分隔線、縮排、hover 及語意色保留。

報表分頁／比較、明細選取與批次操作的 `StickyToolbar` 都放在紙張外，維持未釘住透明、釘住後有不透明底色。
圖表標題與年度表格標題放在卡片外，避免直線標籤被卡片邊界裁切；年度數字與差額、圖例、明細內容及原操作不刪減。
`KpiCard` 透過共同字級上限及容器寬度調整字體，首頁雙欄金額使用固定 16px 的 `text.summaryValue`，長金額可換行；報表圓餅圖依可用寬度縮放，期間按鈕保持單行文字並由容器換行。

### 固定收支、存錢目標與帳戶明細

三頁沿用相同背景、`NotebookSheet`、`NotebookHeading plain`、卡片及空清單，不新增 CSS 檔案。固定收支待確認清單使用 `ListCard embedded` 與 `ListItem`，保留整列勾選及確認／略過操作；規則卡保留週期、起訖、已入帳期數、進度與目標連動。
存錢目標以 `ListItem` 共用整張卡的點擊／選取外觀，保留目前及目標金額、剩餘金額、達成比例、帳戶來源、期限與存款步調。金額使用共同容器字級，金額與期數／提示可自然換行。

帳戶明細的餘額摘要與交易清單分別使用紙張區塊，`StickyToolbar` 放在兩張紙之間，篩選、選取及批次操作不受紙張邊界限制，也移除原卡片的強制 overflow 覆寫。日期分組使用 `ListCard`；交易及轉帳使用 `ListItem`，金額與餘額沿用共同附註欄位的寬度規則。
拆帳展開鈕透過 `trailing` 保持獨立，不放進主按鈕。選取模式的轉帳列維持停用，`ListItem` 統一顯示停用淡化，交易列仍有 checkbox 語意。資料、API、計算與確認流程不變。

首頁預算摘要總額使用既有 `text.sectionHeading` 的 14px，金額保留等寬數字；「剩 N 天」與百分比維持相鄰的同一組，天數依所選月份動態計算。

飲食圖示使用原版中紫色輪廓（抽樣代表色約 #7C45B5）加粗，線寬參考薪資圖示，淡紙感紋理參考 /hub/transit.png。薄白邊與透明留白避免主體變小；網站圖的透明留白固定參考錢包：160px 畫布左右各10px、上下各16px，主體範圍為140×128px；640px 版等倍換算為左右各40px、上下各64px，不再用接近滿版的比例。公開路徑仍為 /expenses/expenses-category-food.png，網站圖保留 160px 透明 PNG；同一素材包同步保存 640px、生成原稿、原版線色參考與生成紀錄，其餘圖示維持原檔。


年度對照表的月份欄（含欄名與合計）維持左側固定，使用共用 `colors.surfacePaper`（#FCFBFE）不透明紙底；橫向捲動容器不加額外上邊距、水平內距或負邊距。分類佔比只有可展開的列提供按鈕操作，其餘列以正常顏色呈現靜態資料，不套用停用淡化。

### 首頁手帳頁首

首頁與設定共用 NotebookHeader 的標題、紙膠帶與獨立插畫層。首頁採短版封面，左側透明角色插畫、右側 HTML 對話（尾巴朝左）；標題在上方左側，日期透過共用頁首的 actions 放在「記帳本」標題同列右側，維持原 MonthFilterPicker 外觀及操作。內容沿用外殼左右 16px，不再使用滿版主視覺與向上覆蓋面板。
對話框以既有 notebook.css 描繪細框、紙底、陰影與朝向角色的尾巴，寬高隨 HTML 文字自然延伸。文字保留每 15 秒停留及 400ms 淡出／淡入，句子與種子仍由原流程提供。
首頁固定使用 ICON_PATHS.homeHero（/expenses/main-kv-02.png），依指定遊戲角色圖重新生成左側角色、下方延伸至右側的棋盤、書與馬克杯；上方右側留給 HTML 對話框。頁首透過明確堆疊層級讓插畫覆蓋紙張上緣，對話框的高度及與紙張重疊量集中在 notebookTheme。原隨機選圖、掃目錄模組與對應打包追蹤設定移除；對話句子與伺服器種子仍維持原流程。素材、原稿與提示詞同步於原素材包。


首頁收入／支出文字前使用 InlineIcon 與 ICON_PATHS 的專用透明紙感圖示（錢袋／購物車），參考設定分組金幣圖的原紫色線條、淡色填色與細紙紋；金額與隱碼沿用原元件。首頁與帳戶頁相似的資料區塊標題列不再使用 mb-2，標籤仍保留共用內建間距；備用骨架的對應標題列同步。

首頁收入／支出摘要圖示透過 InlineIcon 的 size-8 固定 32×32px。摘要的 CardBody 使用共用 padding="compact"，只輸出 p-3，不再同時加入 p-4；其餘卡片保留原預設。窄欄標題列允許隱碼按鈕自然換行靠右，保持圖示尺寸與文字單行。

首頁主視覺的角色／沙發、棋盤、書與馬克杯為三組有透明間距的構圖，棋盤與書不覆蓋角色沙發。網站圖直接保留生成原始解析度，與原稿使用相同 PNG，不另縮小或裁切；顯示高度、寬度與紙張疊層仍由既有 notebookTheme 及 CSS 的100%寬度等比例縮放管理。

首頁主視覺構圖持續保留三組透明間距：左側角色／沙發／貓略為放大，棋盤略向右移並與沙發、書本分開。生成原始 PNG 完整使用，未縮放或裁切；顯示仍由既有共用 CSS 控制。

首頁對話的可用最大寬度由 --ex-home-speech-width（56%）與既有 --ex-bubble-max-width 共同限制；對話本體靠此區域左側，文字較短時尾巴也維持靠近角色，不因靠右縮排而遠離。

首頁、報表摘要與帳戶資產／負債摘要的小標共用 KpiLabel：InlineIcon 固定 32×32px、圖示置左並沿用相同間距。KpiCard 接受 icon，依資料意義使用收支、金幣、資產報表、錢包與信用卡等既有素材；比較徽章與原金額保留。KpiCard 沿用 CardBody compact 內距，避免重複 padding class。
首頁頁首高度調為 192px、對話上距 24px，縮短標題與角色間留白；角色與對話仍保持各自層次。設定與首頁共用 --ex-header-paper-overlap（24px）及頁首層級，讓角色插畫覆蓋紙張上緣，內容文字仍在下方。

### 32px 摘要專用圖示

首頁、報表與沿用同一摘要路徑的帳戶卡片改用 side-income／expense／balance／assets／liabilities／net-assets.png。六張圖針對 32px 重新設計：單一主體、少量大型辨識特徵、稍粗紫色輪廓，刪除細碎內線與次要裝飾；保留淡紫、粉色與金色紙感色系。透過原 ICON_PATHS 與 KpiLabel／InlineIcon 使用，顯示仍為 32×32px。原設定及分類素材保留，網站新圖使用完整生成原始 PNG，原稿、網站素材、提示詞及實際 32px 預覽同步至原素材包。

小尺寸摘要圖示維持目前 32px 下約 0.9–1px 的輪廓重量，視覺風格以使用者提供的紙感錢包與月曆貼紙為共同參考：略帶手繪變化的紫色輪廓、淡紫／粉色／奶黃色填色、輕微色鉛筆與水彩紙紋、柔和邊緣明暗及細白色裁切邊。六張保留少量大型辨識特徵，不新增星星或細碎裝飾；以同尺寸的更新前後預覽確認線條與主體大小。沿用原 side- 路徑、KpiLabel／InlineIcon 及 32×32px 尺寸，網站使用完整原生透明 PNG。

### 共用分類、帳戶與導覽圖示紙感統一

account-、category-、expenses-、income- 共 79 個圖示路徑沿用目前 side- 紙感貼紙風格：紫色圓潤輪廓、柔和淡色填色、輕水彩／色鉛筆筆觸及細白色裁切邊。保留各圖示的主要辨識造型，簡化細碎內線，依 32px 檢查。nav- 的 5 種導覽圖以 40px 檢查，每種一般／handdrawn 兩個既有檔名同步同一原稿，共 10 個路徑。NavIcon 的既有 NAV_ICON_SIZE 改為 40，資料列 IconAvatar 仍是 40px 容器與 4px 內距，實際圖示維持 32px。公開路徑、資料庫圖示字串、既有共用元件與分類色塊沿用。圖檔完整保留生成原生 PNG，與 side- 同素材包統整原始大圖、網站素材、提示詞及實際尺寸預覽；不另縮小或裁切生產圖檔。

本輪再依使用者回饋逐張檢查實際頁面線寬，使用已確認的 side-assets.png 作共同筆觸基準。以實際 32px／40px 預覽及輪廓距離分析輔助找出偏粗、偏細的項目，重新生成後覆寫同一檔名；網站與素材包只保存每個路徑的確認後成品，不新增多個版本檔名。維持原圖示的辨識造型、柔和填色、紙感與貼紙白邊。


### 報表與分類的切換及卡片留白

報表的支出／收入／結餘／資產與收支分類的支出／收入，沿用固定收支頁同一個預設 SegmentedControl，容器及按鈕結構、白底淡紫細框與選中實心紫底白字樣式一致；保留原 StickyToolbar 與切換邏輯。報表卡片由 CardBody 統一四周 16px 內距，分類佔比／資產配置的圓餅圖、空狀態文字及趨勢期間切換列不另加上邊距，圖表與下方清單的內容間距維持。


搜尋框、篩選摘要、SelectionBar 的一般與待套用狀態，以及共用輸入／SelectField 欄位，透過 panel 沿用搜尋框的 --ex-list-radius 與 --ex-line。未啟用手帳變數時使用原 16px 圓角與一般邊框色，聚焦邊框維持原品牌紫。篩選摘要左右16px、上下10px，文字、筆數與清除操作保留。

### 設定與小工具圖示依40px統整

setting- 的15張功能圖示依40px顯示重新生成，沿用已確認side-的紙感筆觸、柔和填色、薄白邊與實際頁面線寬；主體維持原辨識造型及足夠透明留白。背景、紙張、三段標籤與角色素材不屬於此輪功能圖示範圍。網站、網站素材與原始大圖依原檔名同步完整原生透明PNG，不另縮小或裁切；同一素材包總覽加入本輪setting與hub圖示、40px預覽及完整提示詞。


### 首頁書籤貼紙標籤

首頁收入來源、預算支出、尚未設定預算、存錢目標及最近消費，透過共用 NotebookHeading／NotebookLabel 的 appearance="bookmark" 使用純 CSS 淡黃色書籤貼紙。造型依使用者指定的 `|=<`：左端平直、右端 V 形內凹剪口，細紫線與輕微疊紙陰影。文字保持 HTML，寬高隨內容自然延伸，剪口深度固定；不載入左右中段標籤圖片。高度、剪口與文字內距集中在 notebookTheme 的 --ex-bookmark-*，填色、線色與字重沿用既有變數，樣式放在原 notebook.css。設定、報表、帳戶總表與帳戶明細亦選用同一書籤外觀，其餘頁面沿用原標籤外觀。


設定、首頁、報表、帳戶總表與帳戶明細的區塊標題統一由 NotebookHeading → NotebookLabel 產生同一份 HTML／class，NotebookSection 也透過 NotebookHeading 輸出。明確以 appearance="bookmark" 選用，避免依頁面外層 CSS 覆寫不同造型。左側位移集中在 --ex-heading-offset-x／y，沿用設定頁原位移；首頁與帳戶標題列移除額外4px縮排。年度對照的紙張標題同樣套用。帳戶明細的「明細」標籤與資料內容放在同一 NotebookSheet 的 body 內；選取／篩選及批次工具列維持紙張外固定。


篩選摘要及SelectionBar的一般／待套用狀態，透過共用panelShadow沿用搜尋框的--ex-list-shadow，陰影強度及色碼由同一變數管理；未啟用手帳變數時不加陰影。原圓角、邊框與左右16px內距保留，一般輸入欄位不額外加上陰影。


帳戶類型的資產／負債、存錢目標、固定收支及匯出／匯入資料的區塊標題，同樣使用共用bookmark外觀與左緣位移。NotebookLabel在bookmark模式不渲染標題前圖示；字級及字重一律沿用相同變數，窄螢幕不另外改大。匯入頁的「選擇CSV檔案」也使用NotebookSection，標題位於外框之外。匯出月份欄位沿用原DateField／SelectField及fieldInputClass，移除頁面專屬小字及窄內距；既有360px斷點下日期欄位改為單欄，保持與彈窗相同字級。


### 首頁與設定頁共用寬幅主視覺

設定頁改用右側紫髮角色整理帳務與筆電、左側書本馬克杯和月曆文具分組的透明寬幅插畫，沿用首頁紙感、柔和填色與貼紙白邊。`setting-hero.png` 保留1983×793原生透明PNG，不裁切或縮小生產圖檔。兩頁均使用 `NotebookHeader` 的 `scene` 選項及相同HTML結構；插畫容器寬高與頁首高度集中在 `--ex-header-scene-art-width`（100%）、`--ex-header-scene-art-height`（190px）與 `--ex-header-scene-height`（192px），原首頁同值變數改為共用名稱。沿用 `--ex-header-paper-overlap` 的24px疊層與100%寬度等比例顯示。標題、首頁右側日期及輪替對話保持HTML，首頁角色固定與對話邏輯不變。樣式維護在原notebook.css，未新增CSS檔或使用!important。


寬幅頁首插畫的背景圖明確使用 `background-size: 100% auto`，與共用100%寬容器一致，高度依原圖比例縮放；紙張上緣疊層及原生PNG不變。


### 頁面主標題白色文字外框

PageHeader及NotebookHeader的h1共用ex-page-title-outline，包含報表、明細、帳戶總表、帳戶名稱（如現金錢包）、存錢目標、固定收支及設定相關子頁。首頁既有5px白色描邊、stroke fill繪製順序及淡紫陰影集中在原notebook.css，寬度、顏色與陰影以notebookTheme的--ex-title-outline-width／color／shadow維護；未啟用手帳變數的記帳本頁面沿用相同備援值。只調整文字繪製，不設定字級、字重、顏色、行高、間距或定位；區塊書籤標籤及彈窗標題不受影響。


### 分段切換與選取按鈕共用外框

預設SegmentedControl的容器改由segmentedControlSurface維護，直接沿用controlSurface的白底、圓角及1px淡紫邊線（--ex-line，備援#D5C7ED），與SelectionToggle／PillButton的「選取」一致。容器內距由4px減為3px抵銷邊框，預設總高度維持36px，字級及選項間距不變。明細收支、報表主頁籤及趨勢期間、帳戶明細全部／只看轉帳，以及其他使用預設共用元件的切換同步套用；選中狀態一律使用activeSolid（bg-[#6F5ED4] text-white），不再提供activeTone分歧；appearance="notebook"保留手帳形狀與邊線，但選中底色也沿用同一activeSolid，滑入不覆蓋選中底色。


所有SegmentedControl選中項目直接使用theme.ts的activeSolid，明細支出／收入、報表主頁籤與趨勢、帳戶明細全部／只看轉帳及手帳模式沿用相同#6F5ED4實心紫底白字。原activeTone選項與各頁重複指定值移除，避免預設白底與頁面紫底分歧；外框白底淡紫細線、尺寸、字級、aria-pressed及資料切換邏輯不變。


### 報表漲跌方向及資產長條共用色

報表差額徽章、年度對照與趨勢漲跌統一透過theme.ts的deltaDirectionColor判斷：上升#D1517E紅色、下降#2FAE82綠色，取消依收入／支出好壞反轉的goodWhenUp參數。金額本身的收入、支出及正負語意色保留。結餘趨勢遇負基期以絕對值分母計算，避免上升誤標下降。資產單色長條不論正負值均沿用categoryColorHex.a（#A9A5FF），與結餘收入長條相同色票，維持負值向下及零線計算。資產分頁三張摘要卡保留比較差額與比例，suffix留空，不顯示vs期間；其他分頁保留比較期間說明。

### 預算獨立卡片與緊湊月份列

每個分類保留獨立紙張清單卡片，使用原ListCard／ListRow／ListItem的paper外觀。主列維持66px，歷史月份列使用compact選項，--ex-list-compact-row-height為44px、--ex-list-compact-gap為6px；月份左對齊、金額靠右、刪除為獨立兄弟按鈕，不把按鈕巢狀放入編輯按鈕。原分類色與圖示、當月金額、未設定／停止狀態、所有生效月份及歷史金額、改版前沿用中標記、選取及批次設定保留。月份列單筆刪除需先經既有ConfirmModal確認，失敗保留視窗並回報錯誤。字級沿用共用列，不另新增CSS檔。


### 收支分類主列與子項目

收支分類每個主分類沿用ListCard／ListRow的paper結構，圖示、分類名稱、總筆數放在同一列，不使用標籤背景。子項目使用預算設定相同的compact ListRow與ex-paper-sublist，取消圖示縮排；主列66px、子列44px，子項目名稱及筆數沿用報表細項的共用12px／400，名稱為主要文字色、筆數為faint，使用相同透明紙張底與淡紫虛線分隔，不另建分類專用子清單樣式。新增子項目維持原本卡片下方的位置及操作。原系統標記、筆數、分類色、編輯、排序、選取及固定工具列保留；其他文字維持既有共用字級，無新增CSS檔。


預算設定、帳戶類型、收支分類與匯出／匯入資料的頁首，沿用固定收支同一個PageHeader預設外觀及flush結構，不再選用notebook標題外觀。主標均為既有text.pageTitle（20px／700）及共用白色描邊；返回設定裝飾及頁首插畫不再由這些標題產生，各頁說明、篩選與選取操作保留。匯入匯出頁外層沿用flex-col gap-4處理區塊間距。說明按鈕直接使用與選擇期間相同的LineIconButton，32px圓形、20px問號SVG及1.8線寬，說明彈窗行為不變。

設定主頁標題直接沿用首頁相同NotebookHeader及ex-settings__title，維持共用32px／800（窄螢幕沿用既有35px）與白色描邊。設定頁首以同一grid格讓標題與插畫靠上對齊，不在標題下方另留視覺間距；插畫仍以原圖2.5比例參與排版，使用--ex-settings-scene-ratio維護，保留100%寬度與24px紙張重疊，首頁場景及其他PageHeader頁面不受影響。

帳戶類型頁不顯示「共N種類型」摘要；PageHeader的actions放置原SortToggle及SelectionToggle，標題與兩個操作維持同列，連同下方選取工具列由既有StickyToolbar固定。排序與選取互斥、字級及按鈕樣式維持共用設定，無新增CSS。

共用PageHeader的標題與說明問號容器統一使用flex items-center gap-2（8px）；所有引用頁面同步套用，問號本身樣式及說明彈窗維持。

PageHeader的標題／問號容器新增共用ex-page-header__heading，以padding: 0 0 0 var(--ex-title-inset, 6px)補償白色文字描邊，視覺上對齊下方內容；保留flex items-center gap-2及原問號樣式。預算歷史列的獨立刪除按鈕移除px-3，金額與刪除間距由共用操作列及主按鈕的gap-3（12px）控制，不另加按鈕水平內距；資料列外側留白、44px高度與刪除確認保留。

固定收支的待確認說明不加mt-1；待確認CardBody沿用p-4並加pb-0，嵌入式資料列以自身內距收尾。待確認與固定規則各自以ex-notebook-section包住標題列及內容，標題列沿用相同flex排列與NotebookHeading，避免紙張body的section-gap被套在規則標題與資料列之間。支出／收入／轉帳及空規則狀態共用此結構，規則卡片內距與資料資訊維持。

紙張內容與資料列表區塊統一16px：notebookTheme的--ex-section-gap由23px改為16px，供NotebookSheet及匯出／匯入區塊共用。首頁、收支分類、預算設定、帳戶類型、帳戶總表、明細及報表原本12px／20px的直向卡片或日期群組清單改用既有spacing.section（gap-4）；專案預設--spacing為0.25rem、根字級16px，因此gap-4實際為16px。卡片內部內容、圖示文字、分隔線及緊湊子列維持原有間距。

存錢目標的「目標進度」標籤與資料卡片改用固定收支相同的ex-notebook-section及標題列結構，使紙張區塊gap不再插入標籤與資料間；標籤下方距離沿用NotebookHeading共用樣式，卡片之間維持gap-4。空清單也放在同一section，保留原文字、進度、帳戶綁定與操作。

PageHeader說明問號直接使用與選擇期間相同的LineIconButton及新增help圖示，沿用controlSurface／controlHover的白底、1px共用--ex-line邊線、預設#9C94C4及滑入淡紫底／#9A82C8；按鈕32px、SVG20px、線寬1.8，保留原說明彈窗操作。

設定功能入口的原圖片路徑維持，圖示外層沿用IconAvatar的grid size-10 shrink-0 place-items-center rounded-xl p-1 text-lg，內層為size-full bg-contain bg-center bg-no-repeat；不另外建立圖示元件或CSS覆蓋。

收支分類子項目使用ex-paper-sublist--detail，與報表分類佔比的connected細項共用同一文字樣式：字級沿用--ex-description-size（12px）、字重400，名稱沿用--ex-ink（#4A3B7C），筆數沿用--ex-faint（colors.faint／#9C94C4）。不套用報表連線縮排，保留分類44px高度、虛線及原操作。所有ListProgressRow的進度列上邊距統一mt-1（4px），適用首頁、帳戶與報表等共用列，原gap-2及進度計算維持。

報表三種趨勢圖（收支堆疊、結餘、資產）的日期標籤維持原10px、#9C94C4及原字重。資產與收支趨勢CardBody不加pb-0，恢復四周16px內距。結餘趨勢點選長條後仍顯示原收入／支出金額小標及分類清單，小標使用text.label，金額來自被選取期間的資料。所有記帳本頁面的導覽列共用ex-mobile-nav，移除上方圓角及虛線偽元素；高度參考菜鳥買菜記，以40px圖示、19.2px文字列、上下8px及3px上邊線組成，365px以下文字列改17.6px。尺寸由--ex-nav-*變數維護，保留安全區底距、紫色色系、原導覽文字字級及圖示／文字的選中狀態；不跨工具import或修改菜鳥買菜記。

帳戶頁資產清單以共用ListCard的ex-paper-list--stacked選項呈現：類型名稱與金額上下排列並靠右，長金額可使用整個內容寬度；旗下帳戶子列同樣名稱／金額各一列靠右。沿用ListProgressRow、ListRow、原圖示、進度條及跳轉，不改其他頁面或負債區塊。轉帳明細每筆金額使用主要文字色#4A3B7C，取代原品牌紫色，保留金額及點選編輯行為。

導覽列選中連結不加背景、邊框或陰影；移除原ex-notebook-nav的aria-current卡片效果，僅以圖示透明度及文字顏色／字重辨識目前頁面。鍵盤focus-visible外框維持可及性。

固定收支待確認的嵌入清單選用ex-paper-list--flush，以Tailwind既有--spacing的4倍抵銷外層CardBody的p-4左右內距，列內水平padding同步補為4倍，保留原圖示／文字起點。hover及分隔線延伸到卡片內緣，由外卡片裁切圓角；一般embedded清單預設不變。列高度、說明、勾選及確認／略過邏輯維持。


## 元件對照與樣式盤點頁

新增 /tools/expenses/components 作為獨立、可並排比較的元件展示頁，沿用記帳本登入與工具權限，不放入一般底部導覽列。正式頁面、共用元件與 notebook.css 均不因盤點而重構。預覽直接引用既有共用元件，使用固定展示資料及本頁狀態；16個頁面的代表區塊不等於完整頁面複製，預覽下方列出實際來源檔、直接 JSX 引用與結構摘要，專屬內容另行標示。

盤點快照由 app/tools/expenses/components/audit-data.ts 維護，範圍為16個頁面直接引用的81個共用元件，以及 notebook.css 與 theme.ts 的字級、padding／margin及色碼；新增或調整正式頁面後應同步重新盤點。字級與間距依本機 Tailwind 4.3.3、根字級16px及一般畫面變數換算；窄螢幕、CSS覆蓋與safe-area另列，不把換算候選視為已套用的樣式。色碼定義與直接引用數不等於目前畫面所有巢狀DOM或可見色彩。

分析建議依同用途共用結構、明確變體、分組間距、文字層級、完全相同／近似色與固定／動態樣式分開列出，保留使用者決策；尚未合併色票、移除原CSS或轉換正式頁面的inline style。展示頁自身未新增CSS檔或inline style，共用元件原有的主題變數及動態樣式維持。

來源差異補充：帳戶類型目前以NotebookSection作列表外框並共用ListRow；最近刪除、AI待確認、AI解析明細尚未使用NotebookSheet。對照預覽依是否直接使用NotebookSheet區分紙張與一般卡片外框；代表區塊與實際來源結構摘要分開標示。view分頁、left／right對照及q間距搜尋可保存在網址，不依賴即時互動即可重新取得對照結果。

## 2026-12-05 字級、字重與間距class搬移（目前依據）

notebook.css不再定義font-size、line-height及font-weight，也不再覆寫分類頁的text-xs。字級直接由共用元件Tailwind class負責；使用者已確認15px採text-base（16px）、13px採text-xs（12px）。一般資料列維持text-sm、子列與說明維持text-xs；32px主標採text-3xl、360px以下35px分支採text-4xl；23px採text-2xl、31px返回符號採text-3xl；9／10／11px改用text-xs。摘要金額保留14–18px容器自適應，使用text-[clamp(0.875rem,10cqi,1.125rem)]。27px先保留text-[27px]，它只在收支分類的備用notebook頁首、360px以下分支使用；現行default頁首不觸發。

記帳本範圍移除font-medium，既有600／650／750／800／900粗體統一font-bold（700）；一般文字在需要避免繼承粗體的節點使用font-normal（400）。自訂行高全部移除，不另用leading class保留原值，由各字級class使用Tailwind預設行高；導覽文字亦不保留原19.2px／17.6px行高。

Padding／margin共43筆搬移或去重。外層py-5 px-4、紙張內容px-6、主列p-3、compact列py-0、標題描邊補償pl-1.5、紙張工具列-m-4 py-3 px-5等直接放在既有共用元件；窄螢幕用max-[360px]變體。h1／h2／p已由Tailwind Preflight歸零的margin不另加m-0。保留18筆CSS間距，用於標籤外觀覆寫、embedded／flush出血、安全區、插畫疊紙與資料頁條件選擇器，避免把變數換算為固定px破壞響應或增加無效class。

/tools/expenses/components?view=styles已同步現況快照，顯示本輪字級差異、43筆處理記錄及18筆保留規則；CSS文字宣告盤點為0。沒有新增CSS檔或important，色票、資料結構與操作維持。

### 共用書籤字級與元件庫使用頁面

NotebookLabel的appearance=bookmark統一text-sm font-medium（14px／500），適用首頁最近消費、收入來源與其他共用書籤標籤；plain仍為text-xs font-normal，原預設外觀分支保留。行高使用text-sm預設，不在notebook.css另設字級或行高。樣式分析頁同步標示此後續例外，不再將書籤寫為12px。

元件庫各展示區塊列出正式頁面直接引用的元件名稱、可開啟的頁面連結與來源檔。資料取自原componentAudit／pageAudit；外殼與元件內部的間接引用不假裝為直接頁面引用。導覽列另說明由ExpensesMobileShell套用於全部記帳本工作頁。

日期區塊直接使用MonthFilterPicker與DateFilterPicker：首頁月份獨立，其餘報表、帳戶、帳戶明細與收支明細透過DateFilterContext共用期間，兩者內部共用PeriodNav及controlSurface／controlHover。展示月份使用本頁state，期間選擇器另包獨立DateFilterProvider與Suspense，不影響正式頁面的日期狀態。未新增CSS或改動正式日期元件。

### 主資料列與設定入口標題共用

銀行帳戶、定存、現金錢包等主列名稱，與設定頁收支分類、預算設定等入口標題，統一沿用theme.ts的text.rowTitle：text-sm font-medium text-[#4A3B7C]（14px／500）。ListProgressRow、ListRow、TransactionRowLabel主列及紙張列標題共用此文字角色，paperListTitle集中維護紙張主列與分類／報表細項的例外。分類與報表細項維持12px／400，說明文字維持原字級與一般字重，金額字重不受此標題規則影響。

設定入口原16px／400的ex-notebook-row__title改引用text.rowTitle，包含AI設定、其他工具與帳號區域，不再另寫一套字級或顏色；危險操作既有紅色語意規則保留。元件庫設定預覽、主列示例與字級差異表同步更新。NotebookLabel書籤本身仍維持先前確認的14px／500，與資料列名稱是兩種不同結構。

### 摘要小標放大一級

KpiLabel統一使用text.kpiLabel（text-sm、14px、#9C94C4），取代原text.muted的text-xs／12px。適用首頁收入／支出、報表支出／收入／結餘／淨資產／資產／負債，以及帳戶頁共用摘要；有圖示與無圖示兩種分支一致。原字重、圖示32px、金額字級及比較文字維持，未改動一般說明文字的text.muted。元件庫新增摘要小標與金額實際展示及引用頁面，樣式分析同步列12px→14px差異。

### 2026-12-05 紙張間距、交易副標與報表摘要

NotebookSheet的body直接使用gap-6（24px），移除notebook.css的gap:var(--ex-section-gap)；其他卡片群組與資料頁panels仍沿用各自的16px設定，不一起調大。TransactionRowLabel及ListRow說明文字統一mt-1（4px）；首頁存錢目標的ListProgressRow進度列原已mt-1，不重複加。元件庫樣式頁增加gap-0至gap-8常用對照、實際間距示意、17筆CSS gap／row-gap盤點，以及覆蓋規則檢查。

報表摘要的DeltaBadge均傳suffix空字串，保留升降箭頭、差額、百分比與原上升紅／下降綠；比較計算與ComparePicker選擇基準維持。KpiCard新增deltaPlacement=belowValue，僅報表資產與負債兩張卡選用，將完整升降資訊移到總金額下一行；其他摘要維持原位置。帳戶總表KpiLabel僅顯示淨資產，不加asOf日期，餘額仍按原選定日期計算。

報表各分頁圓餅圖沿用120外徑，thickness統一36，SVG內圈直徑48；無資料圓環亦支援相同厚度。未改色票或資料比例。

CSS去重：移除紙張列標題重複的color，由text.rowTitle負責；移除舊手帳名稱內標籤重複的width:fit-content，由基礎標籤提供。頁首場景、bookmark／plain、connected／stacked／compact、embedded／flush、滑入焦點與窄螢幕均屬必要變體覆蓋，保留並在分析頁列原因。同一規則內沒有重複屬性；未新增CSS檔或important。

### 2026-12-05 色碼與紙張列最新調整

記帳本程式範圍（app/tools/expenses、components/expenses、lib/expenses）將#B3ABD4統一為#9C94C4、#6F5FD6統一為#9A82C8，相應品牌紫陰影RGB亦同步。activeSolid的#6F5ED4保持獨立；不更動Hub、全域色票或PNG像素。colors.faint保留語意名稱，但與muted共用色碼。

ListItem紙張巢狀列以p-0 pl-4提供0 0 0 16px內距，不再套一般p-3、max-[360px]:px-2或connected條件p-0，避免覆寫16px縮排。ListProgressRow名稱／金額容器使用gap-1（4px），移除CSS原8px與stacked的6px覆蓋。預算compact且帶trailing的操作列及內層ex-paper-list__main使用gap-3（12px）；其他compact列維持6px。一般手寫設定列以class沿用--ex-row-gap，不因移除CSS基礎gap失去間距。

ListRow／ListProgressRow新增titleClassName選項；帳戶總表資產的類型與帳戶名稱使用text-sm font-normal text-[#4A3B7C]，保留分列靠右、進度條、金額及所有資訊。負債及其他主列維持原text.rowTitle。帳戶明細的帳戶概況以ex-notebook-section共同包住標籤與卡片，與其他分組結構一致。

匯出／匯入模式沿用與報表相同的SegmentedControl預設外觀，置於NotebookSheet外上方；白底、淡紫細框與圓角容器，選中activeSolid紫底白字。外層gap-4處理間距，不使用-mb-3疊紙或ml-6偏移。資料種類切換留在紙張內。主要匯出／匯入按鈕使用彈窗確認的共用Button，移除專用ex-notebook-action外框，次要操作保留語意。

報表點選趨勢長條後的兩種明細卡（資產、收支／結餘）僅CardBody追加pb-0，得到p-4 pb-0；趨勢圖本身保持p-4。元件庫補紙張頁籤展示，趨勢展示同步點選明細；樣式快照更新為18筆CSS padding／margin、17筆gap宣告、52種CSS／主題色。notebook.css文字屬性仍為0；未新增CSS檔或important。

### 2026-12-05 主要按鈕漸層與彈窗頁籤

主要按鈕的gradient.primary統一為linear-gradient(90deg, #8A7CEE, #B38CFF)，相當於rgb(138,124,238)至rgb(179,140,255)。終點色由colors.primaryEnd獨立維護，品牌紫#9A82C8不變；共用Button、ButtonLink及沿用此漸層的主要操作同步套用。

彈窗內的SegmentedControl明確指定appearance=modal，容器使用bg-[#F3EFFC] p-1、選中按鈕bg-white text-[#6F5FD6]與0 2px 8px -2px rgba(111,95,214,.4)陰影，未選中text-[#9C94C4]、hover:text-[#6F5FD6]，按鈕字重font-medium。外觀集中在theme.ts的modalTabs；帳戶、分類、批次、目標、固定收支、交易（含日期及拆項）、年度對照等彈窗沿用同一變體。養成商店／背包PetTabs亦轉用此共用變體，保留等寬及窄版內距。彈窗外所有原default／notebook／sheet頁籤外觀維持，不新增CSS檔、不以CSS跨層覆蓋。元件庫展示彈窗同步提供可操作的頁籤範例。

### 2026-12-05 淨資產條與趨勢間距、橫向捲動

帳戶總表的淨資產進度條一般色改為bg-[#A9A5FF]，負值警示紅及百分比計算保留。報表兩個趨勢標題列（資產、收支／結餘）新增mb-3（12px），與日／週／月／年切換同列，僅增加此列到下方卡片的距離。元件庫報表預覽同步。

TrendBarChart、NetTrendChart及AssetTrendChart原已共用ChartScroller的overflow-x-auto及no-scrollbar；沿用既有全域隱藏捲軸規則，保留左右滑動與長條／日期一起捲動，不重複加CSS或改成overflow-hidden。內層固定max-content寬度由inline style轉為w-max min-w-full，保留每期48px下限與原圖表高度、日期及點擊明細。

### 2026-12-05 下方導覽列文字

ExpensesMobileNav所有標籤統一text-xs font-semibold（600），選中text-[#665098]、未選中text-[#9C94C4]。移除notebook.css原一般／手帳／aria-current的四層文字顏色規則，避免覆蓋Tailwind。保留圖示選中辨識、aria-current與原導覽列高度、背景、鍵盤焦點外框。元件庫導覽展示與色票盤點同步。

### 2026-12-05 清單勾選色

共用SelectionDot已勾選狀態的背景沿用activeSolid（bg-[#6F5ED4] text-white），邊框同步border-[#6F5ED4]。未勾選白底與原細框、20px尺寸、白色勾號及整列點擊邏輯不變。各頁既有SelectionDot引用同步生效；不改品牌色、一般選項膠囊或其他按鈕。元件庫「清單空狀態與選取列」新增未勾選／已勾選對照並列出共用元件的使用頁面。

### 2026-12-05 趨勢期間按鈕內距

報表「近3月／近6月／近12月／近24月」等共用ChoiceChip，垂直內距由py-1改為py-1.5（上下各6px），左右px-3與字級、色彩、選中及切換行為維持。此元件正式使用處僅報表的資產及收支／結餘趨勢，日／週／月／年對應的其他期數亦同步；其他按鈕不受影響。元件庫新增可切換的期間按鈕展示與引用頁面。

### 2026-12-05 設定資料列說明間距

設定頁MoreView及共用AiSettingsSection的ex-notebook-row__description使用mt-1 text-xs font-normal，讓主標題與說明間隔4px；保留待確認數量徽章既有獨立間距。元件庫設定頁預覽同步。未改其他頁面、列內距、字級或說明色。

### 2026-12-06 彈窗標題與強調色、待確認操作及百分比

共用Modal與PetModal標題改font-medium，並以ex-modal標示作用域。text.label及text.sectionHeading增加[.ex-modal_&]:font-medium，涵蓋分類等共用Field欄位、獨立小標及說明分組；頁面外原字重保留。掃統一發票、語音輸入、養成彈窗的說明分組／商品名稱與日期選擇器年月／星期標題採500；金額、警示及確認按鈕不跟著改。所有變更以Tailwind class處理，不新增CSS或important。

比較基準與日期範圍彈窗的選項名稱（上一期、去年同期、今日、昨日、本週等）採font-medium；選中名稱及使用中標記改用modalAccent.text（#6F5FD6），基準年標題亦同。共用OptionChip的選中背景／邊框改為modalAccent.solid（#6F5FD6白字），適用基準年與其他彈窗選項；頁面tabs及SelectionDot的#6F5ED4維持。月曆今日／本月提示亦沿用彈窗強調色。

固定收支待確認的全部略過／全部確認（含勾選後的筆數文字）都使用bg-white py-1.5，保留左右12px、原文字色及原操作。帳戶總表淨資產百分比固定text-xs text-[#9C94C4]，移除粗體與正負條件色，金額及進度條不受影響。元件庫日期展示加入真正的ComparePicker並使用獨立日期狀態，樣式盤點同步。

### 2026-12-06 清除條件按鈕內距

共用Button將外觀與VARIANT_PADDING分開，新增padding=none供無內距文字操作使用。ModalFooter的secondary（清除條件）選用此設定，HTML不再輸出px-4 py-2，不以p-0疊加覆蓋。其他Button與ButtonLink沿用原內距；元件庫補上相同清除條件展示。

### 2026-12-06 對話、輔助文字與圓餅圖

首頁PetOsBubble文字改text-sm（14px），原字重及輪替／淡入淡出行為保留；ex-pet-os__body::after的top改15px。帳戶明細「核對餘額／欠款」文字改#9C94C4。首頁四處查看全部、共用ExpandToggle的顯示全部／收合，以及YearCompareTable的選擇年份改#9C94C4。ex-notebook-row__description與ex-notebook-row__chevron依指定在原CSS使用color:#9C94C4；不全域修改--ex-muted或其他品牌色。

報表支出／收入、結餘與資產共用REPORT_DONUT_SIZE=120、REPORT_DONUT_THICKNESS=36，SVG內圈直徑48px（原結餘與資產為36px）；響應式比例、資料、色彩及外徑保持。一般DonutChart預設值仍保留供其他用途，元件展示引用相同報表常數。

### 2026-12-06 色碼來源與頁面對照

/tools/expenses/components?view=styles將原定義色票擴充為ColorUsage：126個靜態色碼依紫、粉、紅、黃橙棕、綠、藍青、白灰透明共7組排列，並可依頁面、直接寫入／僅定義、色系及關鍵字篩選。每筆列出頁面連結、直接或共用／條件來源，以及檔案行號、樣式用途；來源展開分開列出主題定義與CSS候選。色塊以完整Tailwind class展示，透明色疊在深淺底比較，不新增inline style。

產生器scripts/expenses-color-audit.mts沿16個頁面引用宣告、共用元件與外殼追蹤；靜態掃描不執行UI資料流程。排除註解、展示頁、圖片像素及外部套件；RGB/RGBA與短HEX正規化，透明度保留。同色系僅供比較，不自動合併。CSS以可達class推估來源，可能包含未同時成立的hover／停用／彈窗／資料及響應分支，並非computed style或實際可見頁面驗證。主題物件注入不將全部定義顏色算成每頁使用；動態自訂色與匯入可能有漏項。重新盤點指令：npx tsx scripts/expenses-color-audit.mts，輸出color-usage-data.ts；原padding／margin、gap及字級盤點維持。

### 2026-12-06 最新素材包整理

最新版入口維持D:/coding-project/記帳本視覺調整/設定頁-手帳實作素材-20261201，開啟最新版素材總覽.html；網站素材保存117個圖示檔名（112種圖、5個導覽別名）、2張角色主視覺與11份背景／紙張／標籤基礎素材。原始大圖保存完整原生PNG，5份最新版生成紀錄集中在生成紀錄/最新版；背景、標籤及紙張高解析切片來源另存原始大圖/基礎素材來源，風格參考另存風格參考。最新版素材清單.json列每檔SHA-256、原生尺寸、網站路徑與紀錄。

162份舊版（640px衍生圖、早期導覽、停用角色輪替稿、階段預覽與歷史生成／驗證紀錄）移到同根目錄待確認刪除/20261206，保留原相對路徑；移動清單.json可查原路徑、現位置、SHA-256與原因。本輪沒有刪除檔案，517份原檔均逐一驗證仍存在且內容不變；網站public/expenses與public/hub共204份檔案完整未變。早期完整設計稿、背景提案與其他養成素材不屬於本次過期圖示清理範圍，本輪未移動或刪除。

### 2026-12-06 彈窗刪除與紅色表示法

ModalFooter與儲存同列的刪除按鈕沿用Button padding=none，移除HTML中的px-4 py-2；紅色、刪除前確認與原按鈕排列保持。已查記帳本原始碼中沒有rgb(209,81,126)的直接色碼，dangerText、colors.negative與KPI_NEGATIVE均為#D1517E。瀏覽器可能把HEX的style屬性序列化成等值RGB，這是瀏覽器表示方式，不是另一套色票。後續樣式微調以型別／lint及針對性檢查為主，不每次執行資料功能回歸測試。


### 2026-12-06 手機操作與共用外觀
移除手帳資料列與警示列hover底色，保留focus-visible；導覽列圓角歸零。KpiLabel摘要圖示共用24px。彈窗ModalFooter儲存使用Button confirm變體純色#6F5ED4，頁面主要按鈕維持漸層。新增明細、子項目、全選與AI金鑰入口使用#9C94C4；設定重複收支文案移除轉帳字樣，頁首新增共用PetOsBubble單行提示。紙張左孔由橢圓漸層改正圓；頂端原圖960×108以原比例顯示，避免固定24px高度壓扁紙角。

浮動新增與AI採floating-add.png／floating-ai.png，共用ICON_PATHS、InlineIcon size-8；完整原生透明PNG以32px顯示，44px按鈕點擊範圍保留。兩張放入既有素材包網站素材、原始大圖與生成紀錄/最新版，更新清單與總覽。


### 2026-12-06 列表互動與輔助文字色
固定收支全部確認（含選取後確認N筆）與明細篩選摘要「篩選中」統一#9C94C4，元件展示同步。再次檢查報表分類佔比ListProgressRow／ListItem、設定資料列與AiSettingsSection，原始碼已無資料列hover底色或透明度變化規則，保留點擊展開和focus-visible。此次為文字色微調與原始碼確認，不執行資料功能回歸。


### 2026-12-06 頁首對齊與標籤層級
共用PageHeader外層使用px-2（左右8px），一般與備用手帳頁首一致，沿用標題原字級與pl-1.5白框補償。NotebookLabel層級改z-index:3，高於紙張孔洞z-index:2，保留標籤不透明紙底。

日期膠囊PeriodNavigator的年月文字（button與span兩種）統一font-medium。浮動新增與AI的PNG已含深紫圓底，圖面32px、按鈕點擊區44px；AI使用FloatingSecondaryButton appearance=art，移除重複白底框，轉帳次要鈕維持原外觀。素材原檔名覆蓋，舊圖及原生成紀錄集中待確認刪除/20261206/浮動動作底色調整前；最新版清單、總覽、生成規格同步。AI名稱分析：目前無Key以關鍵字規則解析；有Key分支回501，真實模型尚未串接，建議對外稱文字記帳，名稱尚未自動更改。


### 2026-12-06 恢復CSS浮動按鈕
依使用者調整，FloatingAddButton恢復44px紫色漸層圓底、shadow.cta與FaIcon plus白色18px；AiEntryButton恢復FloatingSecondaryButton白底細框與AI文字。移除圖片專用appearance=art與未使用的floating圖示路徑，兩張生成素材保留於public及素材包，不再由浮動按鈕引用；其他介面調整保持。


### 2026-12-06 計算鍵、徽章與窄螢幕簡化
金額鍵盤等號以Tailwind bg-[#6F5ED4]取代inline漸層；OptionChip虛線新增字色改#9C94C4。設定頁待確認徽章使用mt-1 px-3 py-1.5。移除記帳本TSX中max-[360px]變體與notebook.css 360px媒體區塊，維持一般版型尺寸；max-w-[360px]彈窗寬度上限並非斷點，保留。


### 2026-12-06 彈窗與報表互動修正
AI金鑰入口改前往設定API Key並加底線，AI解析／寫入與金鑰儲存採confirm純色#6F5ED4。選取列刪除移除font-bold，待確認徽章px-3 py-1 mt-2。共用問號24px、內圖16px。SegmentedControl／ChoiceChip移除文字hover，比較PillButton保留背景hover而不改字色。圖表共用捲動容器補滑鼠拖曳，5px門檻避免誤觸長條選取；觸控原生捲動保留。年度對照百分比遇比較值0改無法計算，不回退金額，顯示方式明確標差額。趨勢點選日期移至明細卡片外、text-xs #9C94C4，與卡片gap-2。紙張上下統一--ex-paper-cap高度，頂部border-image左右固定切片減少紙角變形；孔距88px、起點80px，標籤維持較高層級。定存／對帳因固定小鍵盤與表單空間維持滿版。


### 2026-12-06 最早收支月份提示
月份選擇彈窗新增帳本最早收支年月與前往最早月份捷徑；只更新彈窗選擇，按儲存才套用。無紀錄顯示目前尚無收支紀錄，不依賴測試資料；不更動原可選年份、月份、翻頁及日期上下限。日期由伺服器依帳號查最早交易（非目前分類／搜尋篩選），共用DateFilterProvider傳遞；新增表單日期選擇器不受影響。

最早收支提示與前往捷徑移至月份選擇格下方，維持共用彈窗gap-4間距；選擇範圍與套用行為不變。


### 2026-12-06 頁首與輔助操作列
PageHeader共用左右內距改px-1。新增statusPanel供篩選摘要及SelectionBar共用#FCFAFE背景，保留一般panel白底，避免影響其他輸入控制項。元件展示日期範例補獨立DateFilterProvider與Suspense，修復MonthFilterPicker讀取Context錯誤，最早收支以展示資料2020/03說明。


### 2026-12-06 紙張上緣接縫修正
移除上緣固定18px的border-image左右切片：切片縮放率與中段100%全寬背景不同，導致邊框橫向錯位。上緣恢復使用var(--ex-paper-top)全寬背景，與中段、下緣採相同水平縮放座標；上下沿用--ex-paper-cap 24px。素材原檔不變，本輪不重新生圖。


### 2026-12-06 圖片WebP與可重用轉檔
首頁使用main-kv-01.webp；setting-hero.webp與首頁主視覺等比輸出860px寬（430px頁面約2倍）。public/expenses內1254×1254 PNG圖示以256px WebP提供，保留透明度、比例與原始PNG。共用IconAvatar／PickerIcon／InlineIcon／IconImg透過expenseImageUrl映射舊PNG路徑，不改資料庫或預設分類選取值。新增scripts/optimize-tool-images.mjs、assets:optimize與assets:expenses，明確宣告sharp開發相依。腳本預設僅預覽，--write才寫入，不裁切、不放大，保留PNG供重跑；詳見image-optimization.md。

轉檔結果：110張圖示256×256，main-kv-01為860×358，setting-hero為860×344；總量141,953,902 bytes降為1,746,130 bytes（98.8%）。目前素材包位置為D:/coding-project/小工具素材/記帳本/v2/素材，WebP集中網站素材，完整PNG保存在原始大圖；清單、總覽與WebP轉檔紀錄同步。


### 2026-12-06 移除網站重複PNG
依轉檔清單核對WebP及素材包原始PNG的SHA-256後，移除public/expenses中112份已轉換PNG。保留未轉換的背景、紙張、養成素材。expenseImageUrl繼續支援資料庫舊PNG路徑，next.config.ts以精確轉址相容直接圖片URL。轉檔腳本新增--out-dir；assets:expenses從素材包原始大圖讀取，輸出到public/expenses，避免再把PNG留在網站目錄。


### 2026-12-06 其他小工具總覽
NotebookSection新增選用action欄位，標題與操作沿用首頁flex items-center justify-between排列；無action時結構保持。設定頁其他小工具右側新增總覽連結至https://tools-orpin-seven.vercel.app/，text-xs #9C94C4與首頁查看全部一致，維持同分頁連結。

OpenAI API Key彈窗的顯示／隱藏切換文字統一#9C94C4，切換行為不變。

匯出／匯入資料頁主要Button與完成後ButtonLink共用confirm純色#6F5ED4；重選／重設secondary操作維持次要按鈕樣式。


### 2026-12-06 預算日期與資料匯出入排版
預算歷史日期由ListRow titleClassName指定text-xs（其他主列不變）。DateField將最早日期與標籤傳入共用DatePickerModal；單筆、批次預算可跳到最早實際預算設定月份，排除legacy 0000-01，原可選範圍及儲存時套用不變。0元預算行為與文案本輪不變。分類／預算匯出摘要移除虛線與py-3.5，CardBody gap-3比照完整備份；交易匯出保留既有期間摘要。CSV選檔說明移除圖片、無上方mt-4，刪除失用intro CSS。下載範本CSV字色#9C94C4，按鈕與範本連結字重採font-bold，主要Button／ButtonLink共用confirm與ModalFooter儲存相同。


### 2026-12-06 實心操作鈕與頁首寬度
新增tabActiveSolid #8A7CEE供SegmentedControl、ChoiceChip、PillButton選中使用（包括取消／完成）；原activeSolid保留#6F5ED4供日曆及勾選狀態，開關不變。confirm共用變體改#8A7CEE、font-medium、px-4 py-2，彈窗儲存及匯出入同步；等號按鈕同色。Button／ButtonLink新增pressEffect可選，匯出入頁全數關閉點擊縮放，其餘呼叫維持預設。
頁首來源核對（非瀏覽器computed量測）：外殼所有非養成頁均px-4；一般PageHeader原寬為W-32，固定notebook工具列因-m-4及px-5使內寬W-40，預算／帳戶類型／存錢目標因此較窄8px。工具列改px-4後同為W-32；PageHeader明確w-full min-w-0，px-1與左標題pl-1.5保留，右側日期、排序、選取含在同一寬度，放不下時沿用flex-wrap。首頁與設定NotebookHeader未改。


### 2026-12-06 修正資產趨勢重複key
開發伺服器瀏覽器日誌出現1月至12月重複React key警告；AssetTrendChart底部標籤以p.label當key，跨年月份同名導致碰撞。改為p.start完整起始日期，與長條按鈕相同的穩定識別；不改標籤文案、數據與點選。以跨年24期／36期及縮短期數檢查兄弟節點key唯一。Issues數可能累積同一警告，並非24種獨立故障；既有快取刪除訊息是開發環境歷史警告。


### 2026-12-06 彈窗選項與日期色彩
報表趨勢明細卡上方日期保留text-xs，改#4A3B7C。modalAccent文字及實心底改#8A7CEE，年份基準與比較選項同步；日曆年月日選中改用tabActiveSolid，勾選框activeSolid仍#6F5ED4。confirm共用按鈕預設pressEffect=false，彈窗儲存及其他確認鈕不縮放；一般按鈕仍保留原本效果。OptionGrid上圖下文選項文字統一font-medium，選中使用#4A3B7C，未選透明度表達保留。


### 2026-12-06 提示、分類捲動與搜尋操作
CenterToast背景改Tailwind bg-[#8A7CEE]，淡入淡出與復原行為不變。CategoryGridPicker移除maxHeightClass與獨立overflow-y-auto，固定收支呼叫端同步移除限制，分類及後續欄位統一由Modal內容捲動。搜尋其他日期捷徑改#8A7CEE加底線，摘要採flex-col永遠分列。搜尋原生取消鈕隱藏，HTML清除鈕固定#9C94C4並提供aria-label，清空關鍵字時回本期間。搜尋仍套用既有條件、但目前隱藏篩選摘要；本輪先提供建議、不改篩選顯示條件。年份彈窗基準年標題字色改#9C94C4，年份選項仍#8A7CEE。


### 2026-12-06 結餘趨勢明細統一
支出、收入與結餘點長條的明細共用TrendBreakdownCard（內部沿用Card／CardBody pb-0、右側總額、ListCard embedded mt-4與ListRow）。結餘的收入、支出各用一張同結構紙卡並保留名稱與總額，金額統一#4A3B7C；卡間gap-4，日期維持外層text-xs #4A3B7C與gap-2，不再以小字標題搭配額外虛線分組。資料篩選與點選行為不變。

OptionGrid的新增／全部與一般圖示選項共用OPTION_LABEL_CLASS（text-[11px] font-medium #4A3B7C），未選中及hover仍共同使用unselectedOption透明度效果，避免新增文字保留另一個紫色。

帳戶彈窗手寫的類型欄位標籤補font-medium，與共用Field在彈窗內的標籤字重一致。

AmountKeypad共用文字標籤補font-medium，期初餘額及其他鍵盤欄位名稱字重一致；大金額字級及字重不變。


### 2026-12-06 搜尋持續顯示篩選與新增框色
收支明細只要有分類／金額／帳戶條件就顯示篩選摘要，不再於搜尋中隱藏；筆數仍為目前搜尋加條件的結果，清除條件不清關鍵字。空結果CardBody改py-6。共用BatchDraftList新增一則、OptionChip虛線新增與Button dashed變體的邊線及文字統一#9C94C4。


### 2026-12-06 開關啟用色
共用Switch的peer-checked背景改#8A7CEE，未啟用底色、焦點外框及勾選圓點維持原設定。


### 2026-12-06 空狀態與年份柔和選中
年度對照橫向容器加no-scrollbar，仍可捲動。報表分類佔比空狀態用CardBody py-6 text-center text.muted，分類頁改共用EmptyListCard paper，同為p-4 py-6置中結構並保留各自文案。帳戶挑選資產／負債標題font-medium。softSelectedOption抽出指定帳戶現有淡紫底／紫框／紫字；OptionChip新增appearance=soft，年份基準與比較選項使用，其他預設實心選項不變。固定收支規則名稱改共用text.rowTitle（14px／500）；API Key外部連結改#9C94C4，說明清單、提示段落及強調文字font-medium。


### 2026-12-07 養成入口與元件清理

養成右上方問號下方直排三顆純圖示按鈕（簽到／商店／背包），圖示沿用原素材，視覺文字隱藏但保留 aria-label／title。按鈕 size-12、圖示48px、gap-2，單顆圖示無背景；整組入口加#FFFFFFB3（約70%白色）背景、rounded-2xl（16px）及p-2（8px），入口使用 absolute right-3 top-20、flex-col gap-2；食物列獨立使用 absolute inset-x-3 bottom-24，保留底部導覽空間。食物列一次顯示4.5格，以可視寬度扣除四個gap-2後除以4.5，第五格露出一半提示橫向滑動。服裝／背景／狀態統一從背包進入。

SegmentedControl 目前只保留 default／modal 兩種實際外觀；已刪除無呼叫端的 notebook／sheet 分支及對應 CSS。資料列、頁首、日期、標籤沿用既有共用元件，不另加覆蓋 CSS。元件頁 styles 中目前 spacingAudit／gapAudit 已按現行 notebook.css 更新；spacingMigrationAudit 是歷史搬移紀錄，兩者不要混看。


### 2026-12-07 彈窗文字選項與資產子列
OptionChip統一使用softSelectedOption，與選擇年份的基準年一致：淡紫底、紫框、紫字；子項目、比較基準年份、固定收支關聯目標沿用此元件，不保留無使用處的實心變體。外部SegmentedControl、ChoiceChip與圖片格選擇器不變。資產stacked的子帳戶沿用ListRow，使用gap-1、py-2、pr-3避免文字貼齊卡片邊線，維持名稱與金額分列靠右。

預算歷史列日期、NT$金額與「不編預算」統一text-xs（12px）；分類主列金額維持原級距。


### 2026-12-07 帳戶子列比照報表細項
資產／負債子帳戶共用報表的connected子清單，沿用12px文字、緊湊間距與左側連線，名稱靠左、金額靠右。stacked只作用於資產類型主列的名稱與總額，不影響子列。移除已無使用處的stacked子列字距／內距與靠右分列覆寫；元件展示同步。

帳戶類型與報表分類共用ListExpandIcon：10px、#C7BFE6的▼，展開時rotate-180；ListItem同步aria-expanded，預設展開子帳戶。

帳戶類型的展開箭頭依使用者補充移到文字左側，元件展示同步；報表分類原有位置維持。


## 2026-12-08 開始計算日期與解析模式
帳戶編輯沿用Field／DateField；舊帳戶顯示沿用原本算法，新帳戶預設今天。AI記帳沿用SegmentedControl的modal外觀，顯示內建解析／AI解析（BYOK），原輸入與待確認清單共用；失敗訊息保留重試及手動切回內建入口，不自動替換結果。本輪未新增CSS檔或覆蓋既有字級／色票。

匯出／匯入的長說明以section包覆標題與內文，區塊外層gap-4、內層gap-1分別控制；編號步驟使用ol／li，不設gap，避免全域彈窗間距同時拉開每段文字。

解析批次清單與詳情比照最近刪除：StickyToolbar包住PageHeader及選取列，NotebookSheet內依日期分組，使用ListCard／ListItem paper資料列；空狀態也使用紙張外框。批次依台北解析日期分組，詳情依記帳日期分組。AiDraftList供頁面與快速記帳共用，完整頁面開啟groupByDate，彈窗保留列內日期；編輯與略過是兄弟按鈕。


### 2026-12-09 共用紙張結構

NotebookSheet改由中立的components/paper-sheet.tsx提供上、中、下、正圓孔洞及側標，原ex-notebook-sheet類別保留。幾何規則移至既有app/globals.css的notebook-paper*，notebook.css只映射工具素材變數；紙張內距px-6與gap-6保持。Hub登入、註冊、入口及後台沿用相同紙張切片與幾何，不互相引用工具色票。解析待確認清單及詳情都納入外殼手帳路徑，避免只有列表有主題變數、整張紙張卻沒有背景。


### 虛線新增與APP狀態定位（2026-12-13）

新增一則（分類／帳戶類型）、新增明細項目、虛線新增選項與Button的dashed分支統一使用DashedActionButton。SVG框線從colors.border取#ECE4FA，stroke-dasharray為10px線段／8px間距，普通圓角12px；其他列表分隔線不受影響。元件庫library已新增展示。

ExpensesMobileShell的APP卡片標記data-expenses-app-frame。AppOverlayPortal透過此明確選擇器，將BusyOverlay與CenterToast直接掛到APP卡片；fixed inset-0以外框transform為基準，避開桌面留白與主內容捲動高度。獨立展示沒有APP外框時回退body，SSR不輸出portal。新增／儲存／刪除／還原共用此定位，提示時長、遮罩與還原操作不變。

快速記帳的文字／AI共用輸入框採text-sm（依2026-12-13一般彈窗輸入規範更新）。目標及固定收支說明改用簡短系統操作句，文案以文案完整盤點.csv為準。

### 一般彈窗統一（2026-12-13）

一般彈窗沿用 theme.ts 的既有 ink／muted／negative 色票；養成 PetModal 不受影響。

| Token | Tailwind | 用途 |
| --- | --- | --- |
| text.modalTitle | text-base font-medium text-[#4A3B7C] | 16px／500標題 |
| text.modalBody | text-sm font-normal text-[#4A3B7C] | 14px一般內文 |
| text.modalDescription | 上述內文加leading-relaxed | 問號、首次說明及較長的操作說明 |
| text.modalHint | text-sm font-normal text-[#9C94C4] | 短輔助提示 |
| text.modalLabel | text-xs font-medium text-[#9C94C4] | 12px表單欄位小標 |
| text.modalInput | text-sm font-normal text-[#4A3B7C] | 14px輸入框 |

Modal、BusyOverlay及Toast共用AppOverlayPortal；一般短彈窗於APP內框置中，四周p-4、圓角沿用1.75rem，最大寬度沿用430px；fullHeight表單仍使用整個APP可用高度。獨立展示沒有APP外框時回退body。所有內容只有內文區可捲動，標題、鍵盤及footer固定。

Button新增danger語意變體，取既有negative色：14px／500、px-4 py-2、無陰影及按壓縮放；ConfirmModal與ModalFooter內建刪除確認都使用此變體。一般confirm仍使用既有#8A7CEE。不以跨頁CSS覆蓋不同元件。


### 2026-12-13 年度累積結餘

資產分頁下方沿用YearCompareTable、既有紙張樣式與色票，新增cumulative模式：月列為年初起累積收支差額，合計取最後有效累積值；左側1～12月與合計不變。其他分頁維持逐月數字與加總。截止日說明沿用text.muted與formatDate，金額沿用formatCurrency；資產摘要與趨勢的netWorthAt計算不變。


### 2026-12-13 問號說明與欄位說明分流

新增HelpDescription，PageHeader的問號內容及元件庫共用；樣式由theme.text.helpDescription管理。欄位下方文字以text.fieldHint、驗證以text.fieldError集中管理12px，不修改一般彈窗主要內文。Modal只恢復底部貼齊與頂部圓角，保留APP範圍portal及可捲動內容。DashedActionButton沿用既有圓角、邊色及尺寸，改原生邊線並以solid參數供BatchDraftList使用，避免膠囊SVG rx變形。


### 2026-12-13 欄位區塊與說明

HelpDescription的色彩集中改為#9C94C4；Field維持共用label/input結構，相關欄位與說明包flex-col gap-1.5，消除負margin補償。CategoryGridPicker主分類與子項目為獨立兄弟區塊，保留原選取／新增行為。FilterModalFooter新增取消，條件快照由各篩選頁保存；批次確認完成沿用#8A7CEE，還原字重normal。


### 2026-12-13 FieldLabel共用小標

一般彈窗小標FieldLabel透過as保留span／p／legend語意，固定樣式只由text.modalLabel管理。巡查替換24處手寫小標，Field包裝的所有欄位也同步改用；預設帳戶與指定帳戶共用相同元件。HelpDescription回復深色，ComparePicker的opt.hint單獨採淡色。元件庫library新增正式FieldLabel展示及引用清單。


### 2026-12-16 養成說明採用插畫版彈窗

依已確認示意圖新增 PetModal 的 illustrated 外觀，先只用於 PetHelpModal；classic 預設及商店、背包、簽到、兌換等既有彈窗不變。PetIllustratedModal 將書本圖示、標題、關閉鈕收在框內，移除該外觀的外掛緞帶與九宮格固定高度；以內容決定高度、上限680px且不超過APP外框，標題與footer固定，中段可捲動。支援Escape關閉、Tab焦點循環及關閉後還原焦點。色彩取自現行Pet UI／theme.ts，樣式集中pet-help-theme.ts，不新增全站色票或CSS覆蓋。

三階段圖、三項功能圖與說明書圖使用7張獨立透明WebP；原始生成圖與未縮小裁切PNG備份在素材包的原始大圖／養成說明新版。文字維持HTML，可單獨修改；標題16px粗體、卡片小標14px粗體、說明12px／500，區塊以gap排版。星星數使用千分位；簽到獎勵、7天上限與Lv.10孵化規則仍從正式常數代入，未改遊戲或資料庫邏輯。依使用者要求先不push。

補充：所有說明圖示不使用圓形／橢圓地面陰影；原網站17張素材及3份元件備份至素材包「原始大圖／養成說明新版／調整前網頁備份」，新版使用獨立pet-help-*.webp。檢查：TypeScript與限定變更元件ESLint通過；瀏覽器本機連線失敗，file預覽被瀏覽器URL規則拒絕，尚未完成實際畫面驗證。


### 2026-12-16 每日簽到共用插畫彈窗與固定尺寸

每日簽到與養成說明共用PetModal的illustrated外觀，包含框內標題、圖示、關閉鈕、footer及按鈕。依使用者要求，幾何規則恢復為原版固定的min(540px,78dvh)，由pet-help-theme.ts的petModalHeight集中管理；維持APP內框置中及360px最大寬，外框不再依內容長短變高或移位。內面板及內容區使用flex-1/min-h-0，中段可捲動、標題與底部按鈕固定。舊版彈窗仍採同一個高度token，其他外觀不變。

簽到六格以三欄兩列、今日粉框、已簽到淡紫、未簽到淡底呈現；第七天獨立金色寶箱區。每格金額及回饋讀取signinCoins，使用千分位，不改簽到獎勵與狀態邏輯。新版按鈕的主要、次要與停用態皆集中在petIllustrated，今日已簽到仍使用原生disabled。原元件與六張素材先備份至「原始大圖／每日簽到新版／調整前網頁備份」，日曆與寶箱另存獨立新檔，不覆寫舊素材，不加橢圓陰影。先不commit/push。

本次檢查：限定變更元件ESLint、TypeScript與git diff --check通過；獨立伺服器渲染檢查0／1／6／7／10天狀態、各天獎勵、原生停用按鈕、關閉隱藏及共用高度通過，未登入或修改帳號資料。備份雜湊與六張原圖未覆寫檢查通過；未執行瀏覽器視覺驗證。


### 2026-12-16 商店、背包與序號共用插畫彈窗

商店、背包、序號兌換及商店數量／購買成功視窗改用PetModal illustrated，沿用已確認的min(540px,78dvh)固定框高、360px最大寬與APP內置中，標題、關閉鈕及footer固定，內容區捲動。新圖示獨立pet-dialog-{shop,bag,redeem}.webp，無底部圓形陰影；原圖、原生裁切及調整前網頁檔另存「原始大圖／商店背包與序號新版」。

pet-ui商品格共用petIllustrated的卡片／選中／縮圖／文字token，商品名稱及價格12px，星星圖與千分位沿用新版；頁籤沿用養成專用白底、#9B7BD6 active白字無陰影。已擁有／未達等級opacity-55、Lv.10標記、商店三分類及背包三分類不變。背包空狀態改「目前沒有可使用的{kind}」，避免把狀態頁引導至沒有狀態商品的商店。序號新增可見欄位標籤，保留輸入、Enter、錯誤保留輸入及兌換成功清空等既有處理。新增Tab事件停止冒泡，避免數量子彈窗焦點循環被外層商店再次處理。未修改API、遊戲規則、原動畫／場景檔；先不commit/push。

補充：商店數量視窗移到商店視窗同層，避免被商品捲動區或圓角裁切；重新開啟仍沿用既有qty的key初始化。檢查：TypeScript、限定變更元件ESLint、git diff --check及SSR渲染通過，涵蓋三彈窗固定框高、商店食物頁籤／千分位、背包Lv.1與Lv.10鎖定及擁有背景篩選、狀態頁籤、序號空值停用與不自動兌換、購買結果及關閉隱藏。23份備份與14張原圖雜湊驗證通過。未登入帳號、未寫入資料庫、未完成瀏覽器視覺與實際兌換流程驗證。


### 2026-12-16 養成彈窗70%高度與按鈕寬度

依最新要求，petModalHeight由min(540px,78dvh)改為h-[70dvh]，養成彈窗共用畫面動態高度70%，置中、最大寬與內容捲動規則保留。PetIllustratedModal footer內層移除max-w-[280px]，所有按鈕區使用w-full。footer排版與左右內距集中於petIllustrated；PetModal以footerPadding參數轉交，商店選compact（px-3），其他維持default（px-4），不以全域CSS覆寫。先不commit/push。


### 2026-12-16 夥伴彈窗沿用一般功能定位與尺寸

核對一般Modal的實際值：APP內靠下（items-end）、w-full/max-w-[430px]、最高80%（非滿高變體），未設額外min-width或固定min-height，短內容依內容高度。抽到theme.ts的modalLayout，由一般Modal與PetIllustratedModal共同引用，既有一般Modal產生的class值保持一致。新版夥伴彈窗移除固定70dvh、360px最大寬與外層左右／上下留白，沿用相同80%上限、430px最大寬及頂部28px圓角；插畫內框頂部圓角依邊線與內距扣至22px。仍以APP外框作fixed基準，內容中段捲動、標題與footer固定。商店footer px-3與全寬按鈕保留。舊緞帶相容外觀的70dvh常數改名petLegacyModalHeight，正式頁面均選用illustrated。

底部導覽僅將「養成」改「夥伴」，仍連到/tools/expenses/pet，既有選中、圖示及其他養成文案不變。未新增品牌色、未改資料邏輯，先不commit/push。

驗證：TypeScript、限定變更元件ESLint、git diff --check通過。以僅替換Portal的SSR展示比對重構前後一般Modal，普通／滿高兩種標記輸出完全相同；夥伴說明、序號、商店均確認產生同組靠下、80%高度上限與430px寬度上限，且不含新版舊有70dvh／360px／280px限制。導覽標籤為夥伴，路由維持。尚未進行瀏覽器視覺驗證。


### 2026-12-17 夥伴商品三欄與底部彈窗收邊

商店與背包改用共用PetItemGrid，固定grid-cols-3/gap-2。商店維持食物／服裝／背景，背包維持服裝／背景／狀態，不新增已移除的商店狀態分類。卡片內距由8px改6px、1px外框；選中態以內側ring加強，不改卡片尺寸，縮圖不再疊額外內框。名稱與價錢保持12px、單行名稱，保留既有已擁有／使用中／等級與停用行為。

新版底部彈窗去除雙層外框、底邊線及外框4px內墊，保留單層上緣與左右1px淡紫邊線。頂部圓角及裁切由共用modalLayout管理，不再另外設定內框圓角。標題／內容／footer水平內距統一px-3（12px），移除多餘footerPadding變體；footer上方保留分隔線、按鈕全寬，底部至少12px並保留safe-area-inset-bottom。沒有footer的背包由內容區補安全底距。背包預覽外框同步改單線。一般頁面彈窗不受這次插畫收邊調整影響，80%高度上限及430px最大寬仍共用。

沒有改圖檔／購買／換裝／序號／簽到邏輯；修改前6份元件另存素材包「原始大圖／夥伴三欄與底部樣式-20261217／調整前網頁備份」。本次沒有改文案，先不commit/push。

檢查：TypeScript、限定變更元件ESLint及git diff --check通過；核對商店與背包均改用同一個PetItemGrid，未保留兩欄分支；未執行瀏覽器視覺驗證。


### 2026-12-17 每日簽到1至6天卡片緊湊化

dayTile移除aspect-square與垂直置中，由內容高度決定，不再隨欄寬增加上下空白。三欄兩列及8px卡片外間距維持；卡片內距水平／垂直皆8px，內部三行間距6px。獎勵數字由14px調16px並避免斷行，星星由20px調24px，突出主要獎勵。日期與狀態字級、今日／已簽到／未簽到色彩、第7天寶箱、正式signinCoins與簽到流程皆保留。沒有圖檔或文案異動，先不commit/push。


### 2026-12-17 夥伴彈窗三區統一20px內距

依最新要求，petIllustrated標題區改p-5，內容區px-5/pt-5/pb-5，footer區px-5/pt-5及底部max(20px,safe-area-inset-bottom)；無footer時內容區同樣補至少20px安全底距。所有夥伴新版彈窗同步套用，取代此前12px及商店footer px-3設定。一般功能Modal不改；三欄格線、卡片內容高度與字級、80%高度上限及最大430px保留。前六天卡片水平內距微縮至6px，以容納320px窄版在20px內容內距下的星星與千分位獎勵數字，垂直仍8px。沒有文案、圖檔或規則異動，先不commit/push。


### 2026-12-17 夥伴標題內距、背包預覽及序號精簡

header上下改py-2（8px），左右沿用px-5（20px）；內容與footer仍20px。背包背景與角色預覽使用Tailwind既有max-h-37.5限制150px（37.5×4px），保留16:9比例與130px角色，不新增inline尺寸或自訂CSS。已以專案安裝的Tailwind編譯確認max-h-37.5、px-5及py-2有正確產生宣告。後續夥伴版面調整優先使用現有Tailwind utilities與共用元件，不新增固定inline style。既有背景／精靈圖的動態URL與動畫樣式不屬本次新增。

序號兌換移除「輸入序號，領取獎勵」副標、標題票券圖及內容裝飾票券圖，保留文字標題、活動序號欄位、兌換按鈕及錯誤／成功提示；文案盤點同步標記移除。原素材仍保存，未刪除或覆寫；沒有改兌換或資料邏輯，先不commit/push。


### 2026-12-17 餵食動畫往右下避開角色

FoodBite由角色框left 58%／top 42%改用既有Tailwind class left-3/4 top-1/2 translate-y-2，移除inline left／top及對應常數。以場景180px角色計算，食物約右移31px、下移22px；大小仍46%，精靈圖、播放速度、餵食及扣庫存流程不變。沒有新增CSS或inline style，沒有文案／圖檔異動，先不commit/push。


## 其他小工具圖示獨立

記帳本設定頁的搭乘車、菜鳥買菜記、聚會遊戲室、圖片壓縮圖示自原圖另存至 public/expenses/tool-*.webp（192×192，透明），由 EXPENSE_TOOL_ICONS 依工具ID引用，其他工具的權限、名稱、路由仍沿用工具清單。登入、註冊與後台維持原本的 public/hub 路徑。原始素材與轉檔記錄備份在記帳本 v2/素材/原始大圖/其他小工具獨立版，網站用圖另存 v2/素材/網站素材/其他小工具獨立版。
