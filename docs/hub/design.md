# 入口與帳號 — 設計系統

> **入口頁、登入、註冊、管理後台、無權限畫面、圖片壓縮的樣式唯一依據。**
> 2026-11-28 建立，內容整理自 `app/globals.css` 的 `:root` 色票與 `components/ui.tsx`
> 的註解。跟 [rules](rules.md) · [status](status.md) · [history](history.md) 放在一起。

程式裡的對應實作是兩個檔案：

| 檔案 | 內容 |
| --- | --- |
| `app/globals.css` | `:root` 的 CSS 變數 ＋ `@theme inline` 把它們接成 Tailwind 的色名 |
| `components/ui.tsx` | 共用元件（`Button`、`ListCard`、`ListRow`、`IconTile`、`SectionLabel`、`Badge`、`FaIcon`） |

> **這套跟三個工具各自的 `theme.ts` 是不同的東西。** 三者的 `ink`／`muted` 根本不是同一個
> 顏色（雖然色碼有幾個剛好一樣），**不要互相 import**。記帳本改色票不會、也不應該影響登入頁。

---

## 1. 色票（`:root` 的 CSS 變數）

寫在 `globals.css`，經 `@theme inline` 變成 Tailwind 色名，所以畫面上寫的是
`bg-brand-soft text-brand` 這種語意 class，**不要再寫 `bg-[#6F5FD6]` 這種任意值**。

| 變數 | Tailwind | 色碼 | 用途 |
| --- | --- | --- | --- |
| `--bg` | `bg-bg` | `#EFE9FB` | 頁面底（手機框外的桌面底色） |
| `--surface` | `bg-surface` | `#FFFFFF` | 卡片、彈窗白底 |
| `--surface-2` | `bg-surface-2` | `#F3EFFC` | hover 底、次級區塊底 |
| `--ink` | `text-ink` | `#4A3B7C` | 主要文字、標題 |
| `--muted` | `text-muted` | `#9C94C4` | 次要說明文字 |
| `--line` | `border-line` | `#ECE4FA` | 邊框、分隔線 |
| `--brand` / `--brand-soft` / `--brand-fg` | `text-brand` / `bg-brand-soft` | `#6F5FD6` / `#F3EFFC` / `#FFFFFF` | 品牌紫、淡紫底、紫底上的字 |
| `--lavender` / `--pink` / `--violet` | — | `#8B8DD8` / `#F6AECB` / `#C9A6F2` | 裝飾性漸層與插畫配色 |
| `--positive` / `--positive-soft` | `text-positive` | `#2FAE82` / `#E3F6EC` | 成功、已授權 |
| `--negative` / `--negative-soft` | `text-negative` | `#D1517E` / `#FDEEF0` | 刪除、錯誤、未授權 |
| `--icon` | — | `#ada0ff` | 線條圖示的預設色 |

主要按鈕的漸層是 `linear-gradient(90deg, #8A7CEE, #6F5FD6)`（`PRIMARY_BG`）＋
`shadow-[0_8px_20px_-6px_rgba(111,95,214,0.6)]`。

### 分類色票（`--cat-a-*` ～ `--cat-m-*`）

十八組成對的 `-bg`（淡底）／`-fg`（實色）。它們是**記帳本的分類圓點**在用的，放在
`globals.css` 是因為那是全站唯一一份 CSS 變數表。新增要**成對加**，只加一半會讓那個分類的
圓點變透明。

## 2. 按鈕只有三種

| variant | 長相 | 什麼時候用 |
| --- | --- | --- |
| `primary` | 漸層實心 ＋ 陰影 | 送出、主要動作 |
| `secondary` | 白底紫框 | 次要動作 |
| `ghost` | 純文字 | 取消、關閉這類不想搶注意力的 |

**刪除這種警示動作用 `secondary` ＋ `text-negative` 蓋字色，不要另開一個 variant。**
三種樣式刻意比照記帳本的 `Button`，所以從登入頁按進記帳本時按鈕不會換一種長相。

## 3. 圖示一律 Font Awesome

這幾頁用 `components/ui.tsx` 的 `FaIcon`（字型在 `app/layout.tsx` 全站 import），
**不要用表情符號當圖示**：表情符號的長相由作業系統字型決定，大小與基線對不準旁邊的文字，
跟工具自己的插畫（`public/hub/*.png`）也不是同一種畫風。

`lib/tools-registry.ts` 的 `icon`（emoji）只是沒有插畫時的墊底值；有插畫填 `iconImage`，
沒插畫但想指定線條圖示填 `faIcon`。

`public/hub/*.png` 的工具插畫使用透明手繪紙感風格，保留各原圖的主題與配色；網站用圖維持原檔名，完整保留生成原生透明PNG，顯示尺寸由共用元件管理。
完整原稿、網站圖示及生成紀錄與記帳本手帳素材一起統整於
`D:\coding-project\記帳本視覺調整\設定頁-手帳實作素材-20261201` 的對應 `hub` 子資料夾。

記帳本、搭乘車各有一份同名的 `FaIcon`／`BrandMark`，**三邊刻意各自維護**——那是模組邊界。

## 4. 版面：一種版型，不管螢幕多寬

`SiteShell`：不管幾吋都是同一張置中的 **430px App 卡片**。卡片的尺寸／圓角／白邊／陰影／
漸層底**刻意跟 `ExpensesMobileShell` 完全一致**（`h-dvh`、`sm:h-[850px]`、`max-w-[430px]`、
`sm:border-[6px]`、同一條三段漸層），所以從登入頁按進記帳本時外框不會跳動。
兩邊各自維護一份樣式字串，但**數字要對齊**——改一邊就要改另一邊。

一般外觀的 `header` 不在捲動區裡，`main` 才是 `overflow-y-auto`。手帳版移除獨立品牌列，
只保留內容中的主標題；管理後台在底部提供返回工具列表的連結。

`IconTile`（清單列左邊那塊 40px 的圖示底）跟記帳本的 `IconAvatar` 同尺寸，所以兩邊的清單
並排看起來是同一套。`tone` 只有 `brand`（紫）與 `negative`（紅）兩種，紅的給刪除、鎖定那類列。

## 5. 圖片壓縮也走這一套

`app/tools/compress` 只有一頁，沒有自己的 `theme.ts`——它用這份的色票與 `components/ui.tsx`
的元件。**不要為了它開第四套設計系統。**

## 6. 入口、登入註冊與管理後台手帳版

入口、登入、註冊與管理後台使用 `SiteShell` 的 `notebook` 外觀，對齊目前設定頁的紙張堆疊、裝訂環、
淡黃色直線標籤與插畫條列。表單和標籤仍使用 HTML，紙張中段隨內容高度延伸。
共用外殼在桌面會扣除外側留白，讓整張卡片保留在視窗內，內容由 `main` 捲動。

| 維護位置 | 責任 |
| --- | --- |
| `app/globals.css` | hub 自有的手帳色彩、字級、尺寸與素材變數；`hub-notebook-*` 和 `hub-auth-*` 外觀 |
| `components/site-shell.tsx` | 明確選用手帳背景與外殼；其他頁面預設保留一般外觀 |
| `components/auth-panel.tsx` | 登入註冊的表單容器、欄位、提示與切換連結；頁首與紙張使用共用元件 |
| `components/ui.tsx` | `NotebookHeader`、`NotebookSheet` 共用頁首與可延伸紙張；`Card`、`SectionLabel`、`ListCard`、`ListRow` 的可選手帳外觀；`ToolIcon` 可單獨顯示插畫 |

工具清單由 `TOOLS_REGISTRY` 提供，登入註冊與入口頁都採直向條列，列內顯示插畫、名稱與說明。
登入註冊頁是工具預覽；入口頁維持原本的載入中、未登入與工具權限判定，依狀態決定能否點擊。
欄位保留原生輸入框、聚焦樣式、必填、自動填入與原有長度限制，沒有用圖片模擬表單。

手帳封面背景保留 `public/hub/auth-notebook-bg.png`；紙張上、中、下直接使用目前記帳本的 `/expenses/setting-paper-*.png`。
紙張結構由中立的 `components/paper-sheet.tsx` 共用，幾何規則集中在 `app/globals.css` 的 `notebook-paper*`。
Hub與記帳本各自的NotebookSheet只映射紙張素材、高度與內距，不互相匯入工具色票；保留既有類別名稱。
正圓孔洞、孔距、紙張堆疊與接縫共用同一份規則，標籤層級高於孔洞。

管理後台以帳號清單為主要工作區，統計置頂、入口管制放在清單之後。權限選項僅顯示插畫，以彩色代表啟用、灰階代表未啟用，不顯示文字、紫色勾選或啟用外框。
工具名稱與狀態保留在滑入提示及原生 checkbox 的無障礙名稱／勾選值，鍵盤聚焦仍有外框，固定一列六個等寬欄位，圖示隨欄寬縮小，最多維持原尺寸。
`HubNotebookToolbar` 共用搜尋與選取工具列，未固定透明、貼齊捲動區頂端後才加不透明背景；批次操作固定在底部。
搜尋僅在已載入的名稱與帳號中篩選，不更動資料；全選與取消全選只作用於目前結果，保留其他已選帳號並提示隱藏筆數。
刪除前仍列出所有已選帳號名稱，自己不可選取，API 與權限判定沿用原流程。窄螢幕徽章可換行，不擠壓名稱。

手帳版不顯示頂部品牌列與主標題旁的裝飾貼紙；入口不再顯示「一組帳號，一包小工具。」。
背景與紙張內距對齊設定頁的配置，由 hub 自有間距變數管理，保留窄螢幕適配。
入口、登入註冊與後台的共用主標題置中，標題區不設 padding 或固定高度，以共用行高隨文字自然延伸。
頁首膠帶裝飾移除，標題與紙張間距由共用變數控制。

管理後台主標題下不顯示「管理帳號與工具權限。」說明文案。

入口的管理後台與登出列使用 `ToolIcon` 顯示 `/hub/admin.png`、`/hub/logout.png` 紙感插畫。
原稿、網站圖、較大圖示與完整生成提示詞仍統整到既有手帳素材包。

入口帳號卡不顯示「歡迎回來」，保留名稱、帳號與工具權限摘要。
入口已登入時不顯示「工具會陸續增加，沒有權限的項目請找管理者開通。」頁尾文案。
共用 .hub-notebook-label 內距為上下 5px、左右 20px，由同一條 CSS 規則管理。


### 設定與小工具圖示依40px統整

public/hub的admin、compress、expenses、freshwise、gamebundle、logout與transit七張圖示以40px顯示設計；七張皆已完成並套用；expenses、freshwise、logout與transit四張在額度恢復後補完40px線寬校正。已完成圖示依已確認紙感圖示校正實際線寬，統一柔和填色、輕紙感筆觸與薄白色貼紙邊緣。admin使用簡單使用者半身與權限盾牌，表達帳號與權限管理；其餘保留原功能主題。沿原路徑覆蓋完整原生PNG，原稿及網站圖放在同一手帳素材包的hub子資料夾，總覽與40px預覽共同統整。工具清單與權限判斷、灰階狀態及40px共用元件不變。

### 2026-12-06 素材最新版入口

Hub七張圖示仍統整在原素材包網站素材/hub與原始大圖/hub，現用檔、public路徑不變。最新版素材總覽.html與最新版素材清單.json為目前索引；最新生成紀錄集中至生成紀錄/最新版。舊640px輸出及歷史預覽／紀錄移到D:/coding-project/記帳本視覺調整/待確認刪除/20261206，未刪檔，可依移動清單還原。
