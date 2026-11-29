# 聚會遊戲室 — 設計系統

> **這個工具的樣式唯一依據。** 改任何顏色、字級、間距之前讀這份。
> 2026-11-28 建立，來源是八張設計稿與規劃書 11.2。程式裡的對應實作是
> `components/gamebundle/theme.ts`，共用元件在 `components/gamebundle/`。

規則只有一條：**畫面上不要再出現 token 以外的新數字、新顏色、新字級。**
需要一個現在沒有的樣式時，先問「是不是既有 token 的某一階」，真的沒有才在 `theme.ts`
加一階並寫下理由。

`npm run check:gamebundle` 會把這條規則當測試在驗（見本文最後一節）。

> **這套只給聚會遊戲室用**（`components/gamebundle/**`、`app/party/**`、`app/display/**`）。
> **這是五套裡唯一的深色底**——另外四套（菜鳥買菜記綠、記帳本紫、搭乘車紫、入口那套）
> 全部是淺底深字。互相 import 的結果不是「有點怪」，是整頁看不到字。

---

## 1. 色票

### 1-1 底與線

| token | 色碼 | 用途 |
| --- | --- | --- |
| `bgTop` / `bgBottom` | `#4354EF` / `#05BAF3` | 整頁背景漸層（上靛藍、下天空藍），走 `gradient.page` |
| `outline` | `#17213B` | **所有可點的東西都有的 2px 深色外框**。少了它整個風格就散了 |
| `panel` / `panelSoft` | `#F4FAFF` / `#E8F3FF` | 卡片底／卡片內再一層的淡底 |
| `navy` | `#1B2A5E` | 深藍底：底部導覽、頁首膠囊、投影資訊條 |

### 1-2 文字

| token | 色碼 | 用途 |
| --- | --- | --- |
| `ink` | `#17213B` | 卡片上的主要文字（跟 outline 同色、語意不同） |
| `muted` | `#5A6484` | 次要說明 |
| `faint` | `#8A93AD` | 空狀態、載入中 |
| `navyMuted` | `#AEC0F0` | 深藍底上的次要文字 |
| 白字 | `#FFFFFF` | 藍色背景上的文字一律白字＋深色描邊（`StrokeText`） |

### 1-3 六個品牌色（四色選項與隊伍色共用同一組）

| token | 色碼 | 語意 |
| --- | --- | --- |
| `yellow` | `#FFD329` | 強調、選中、倒數、標題裡那幾個重點字 |
| `purple` | `#A960F2` | 次要行動、抽獎 |
| `green` | `#5ADF35` | 主要行動（開始遊戲、立即加入） |
| `pink` | `#FF547D` | 第四色、紅隊 |
| `blue` | `#16AAFF` | 資訊、選中的導覽格 |
| 橘 | `#FF9F1C` | 第六隊（只在隊伍色盤裡） |

色碼在 `theme.ts` 的 `teamColorHex`，隊伍 id 與預設名稱在 `lib/gamebundle/types.ts` 的
`TEAM_PRESETS`——兩份靠 id 對接（lib 不 import components），`check:gamebundle` 有一條在驗。

### 1-4 語意色

| token | 色碼 | 用途 |
| --- | --- | --- |
| `success` / `successBg` | `#168A48` / `#DDF7E3` | 答對、存活、達成 |
| `danger` / `dangerBg` | `#C92747` / `#FFE2E8` | 答錯、淘汰、刪除 |
| `warning` / `warningBg` | `#E07B16` / `#FFF0D6` | 倒數剩 5 秒、未分組、庫存不足 |

**顏色之外一定要有第二個辨識方式**：選項有 A/B/C/D 字母、隊伍有隊名、狀態有圖示。
色盲、投影色偏、黑白列印都靠那個字母（規劃書 11.3）。

### 1-5 字體：圓體

這套用**圓體**（可愛、圓潤的筆畫），不是系統預設的正黑／黑體。載入方式在
`components/gamebundle/party.css`，分三層由近到遠：

1. `local()`——使用者系統本來就有的圓體先用（macOS／iOS 的「圓體-繁 Yuanti TC」、
   日系的 Zen Maru Gothic／M PLUS Rounded 1c）。零下載、最快。
2. **自帶字體檔**：`public/gamebundle/fonts/party-round.woff2`（**檔案還沒放**；
   `src` 裡找不到的那一項瀏覽器會自己跳過，不會壞）。要補的話建議用開源的
   「jf open 粉圓（jf-openhuninn）」：繁中字集完整、商用授權清楚。
3. 系統無襯線：微軟正黑、蘋方。不是圓體但至少乾淨。

數字與英文另外一層（`PartyRoundLatin`，用 `unicode-range` 只管拉丁字母與數字）：
中文圓體裡的數字偏瘦，倒數與分數看起來不夠圓潤，裝了 Varela Round／Quicksand／Nunito
就優先用那幾套。

字體只掛在 `.pt-app`（手機外框）與 `.pt-display`（投影）底下，**不影響另外四個工具**。

**為什麼不用 next/font/google**：開發機連不上 fonts.googleapis.com（dev log 一直在 warn），
build 期要抓字體會卡住；而且中文字體整包好幾 MB，自托管等於每次 build 都搬一次。
要換成自帶檔案只改 party.css 那一段。

## 2. 字級（兩張表，八階 ＋ 兩個特例）

**同一批元件要同時服務手機與投影**，所以元件吃 `size="mobile" | "display"`，
字級查對應那張表（`text` / `displayText`）。**不要為投影抄一份元件。**

| token | 手機（390×844） | 投影（1920×1080） | 用在什麼 |
| --- | --- | --- | --- |
| `hero` | 28 / 900 | 64 / 900 | 整頁最大的標題 |
| `title` | 22 / 700 | 44 / 700 | 頁面主標、房間代碼、大分數 |
| `card` | 16 / 700 | 32 / 700 | 卡片標題 |
| `body` | 14 / 400 | 24 / 400 | 內文、欄位值、選項文字 |
| `bodyStrong` | 14 / 700 | 24 / 700 | 按鈕文字、要強調的內文 |
| `label` | 12 / 700 | 20 / 700 | 欄位小標、徽章、膠囊 |
| `note` | 12 / 400 | 20 / 400 | 說明句、空狀態、載入中 |
| `micro` | 10 / 400 | 16 / 400 | 頭像下的名字、最末端附註 |
| `prompt`（特例） | 20 / 700 | 40 / 700 | 題目卡的題幹，比內文大一階 |
| `numeric`（特例） | 32 / 900 | 56 / 900 | 倒數與大分數，一律 `tabular-nums` |
| `splash`（特例） | 96 / 900 | 160 / 900 | 3-2-1 開場那個佔滿畫面的數字 |

別名（同一階、語意不同，讀程式時看得出意圖）：`heroTitle`＝hero、`pageTitle`＝title、
`cardTitle`＝card、`badge`＝label、`hint`＝note。

三條規則：

1. **說明文字永遠不會比內文大**（跟另外三個工具同一條）。
2. **投影最小 20px**：手機那張表直接放大，12px 的字在電視上就是一條看不見的灰線。
3. **數字一律 `tabular-nums`**：等寬數字在倒數與計分跳動時整排才不會左右晃。

標題的白字＋深色描邊用 `StrokeText` 元件（`-webkit-text-stroke` ＋ `text-shadow`），
**不切圖**——跨工具規則 5。

## 3. 間距（4 的倍數，不用半階）

| token | 值 | 用在什麼 |
| --- | --- | --- |
| `space.xs` / `gap.xs` | 4px | 圖示跟它的文字、徽章內部 |
| `space.sm` / `gap.sm` | 8px | 密集排列（頭像列、膠囊列、按鈕並排） |
| `space.md` / `gap.md` | 12px | 卡片內部、表單欄位之間、**卡片內距** |
| `space.lg` / `gap.lg` | 16px | 頁面區塊之間 |
| `space.xl` / `gap.xl` | 24px | 大段落之間 |
| `space.xxl` / `gap.xxl` | 32px | 投影版面的分區 |

語意別名（寫版面時用這幾個）：`spacing.tight`＝8、`spacing.card`＝8、`spacing.field`＝12、
`spacing.section`＝16、`spacing.page`＝24。內距用 `pad.sm`（8）／`pad.md`（12）／`pad.lg`（16）。

**不要用 Tailwind 的半階**（`gap-1.5`＝6px、`p-2.5`＝10px）。一旦出現，畫面上就會同時
存在 6／8／10 三種看起來差不多的縫，久了誰也說不出哪個才是對的。
唯一的例外是**描邊 2px 與按鈕厚影 5px**——那是視覺效果不是間距。

元件尺寸也走 4 的倍數：按鈕最小高度 48、輸入框 44、頭像 56／44／40／38、圖示鈕 44／40。

## 4. 圓角、描邊、陰影

| token | 值 | 用在什麼 |
| --- | --- | --- |
| `radius.chip` | 12px | 小方塊（代碼輸入格、題號、圖示鈕） |
| `radius.field` | 16px | 輸入框、清單列、卡片內的區塊 |
| `radius.card` | 20px | 卡片、彈窗（規劃書的 `--party-radius`） |
| `radius.cardLarge` | 24px | 遊戲封面、首頁三入口、抽獎卡 |
| `radius.pill` | 全圓 | 按鈕、徽章、分頁 |
| `border.solid` | `2px solid outline` | 會被點的東西 |
| `border.thin` | `1px rgba(23,33,59,.15)` | 卡片內部的分隔線 |
| `border.dashed` | `2px dashed` | 還沒接上的區塊（上傳圖片） |
| `shadow.buttonDepth` | `0 5px 0 outline` | **按鈕厚底，這套風格的招牌**，按下位移 2px |
| `shadow.card` | `0 6px 0` ＋ 柔影 | 卡片從藍底浮起來 |

漸層：`gradient.page`（整頁）、`primary` 綠（主要行動）、`yellow`（次要）、`blue`（資訊）、
`purple`（抽獎）、`danger`（刪除）、`panel`（卡片亮面）。

## 5. 共用元件

**頁面裡不要自己兜樣式**。所有會在第二頁再出現的東西都已經抽成元件：

| 檔案 | 元件 |
| --- | --- |
| `ui.tsx`（基礎） | `StrokeText`／`SectionTitle`／`PartyButton`／`PartyButtonLink`／`RoundIconButton`／`IconAction`／`PartyCard`／`InsetPanel`／`Pill`／`DemoBadge`／`Field`／`TextInput`／`SelectInput`／`SwitchRow`／`ChoiceGroup`／`Stepper`（＋／−）／`SettingRow`／`ProgressBar`／`EntryTile`／`EmptyState`／`ConnectionBadge` |
| `form-pieces.tsx`（表單） | `CodeInput`（六格房號）／`SegmentedTabs`／`OptionEditorRow`／`OrderedListRow`／`UploadSlot` |
| `room-store.tsx`（狀態） | `RoomStoreProvider`／`useRoom`——同一個房間的成員、主持人、設定、獎池、進度。階段 A 存 localStorage（所以重新整理接得回去），階段 B 換成伺服器快照 |
| `quiz-pieces.tsx`（答題） | `CountdownRing`／`QuestionProgressDots`／`QuestionCard`／`OptionButton`／`RoundMeta`／`WaitingPanel` |
| `room-pieces.tsx`（房間） | `RoomCodePanel`（房號＋複製邀請連結）／`PlayerAvatar`／`TeamCard`／`TeamScorePills`／`SettingChip`／`StatBlock`／`SurvivorBar` |
| `game-pieces.tsx`（遊戲與獎品） | `GameCoverCard`／`GameDetailBar`／`CategoryPills`／`PrizeCard`／`PlayerResultGroup` |
| 外框與基礎 | `PartyMobileShell`／`DisplayShell`／`PartyMobileNav`／`PartyPageHeader`／`ArtImg`／`FaIcon` |

兩個實作上的坑，改的時候不要拿掉：

- **`TextInput` 與 `CodeInput` 的 `min-w-0`**（`CodeInput` 另外還有 `size={1}`）。
  `<input>` 有依 `size` 屬性算出來的固有寬度（預設約 170px），而 flex 子項的
  `min-width` 預設是 `auto`——沒有 `min-w-0` 時輸入框在窄螢幕縮不下去，六格房號會
  直接撐破版面往右溢出（430px 只是有點擠，360／320px 就明顯跑出畫面）。
- **`ArtImg` 的替代樣式**：素材還沒做好時退成「色塊 ＋ Font Awesome 圖示」，
  版位不塌也不會破圖。

## 6. 版面

- **手機框跟另外三個工具對齊**：`h-dvh`、`sm:h-[850px]`、`max-w-[430px]`、`sm:border-[6px]`。
  改任何一邊的數字要四個工具一起改，否則跳頁時外框會晃。
- **投影頁（`/display/[token]`）是全站唯一的全寬版面**，16:9、`aspect-video` 置中，
  螢幕比例不符時留深藍底、不裁切資訊。這條例外要留著，不要哪天「順手統一」掉。
- 底部導覽四格：首頁／房間／題庫／我的。**遊戲進行中（play／result／host）不顯示**
  ——作答到一半誤觸「題庫」會直接離開那一題。
- **沒有骨架（skeleton）**。五個工具裡只有搭乘車還在用。

## 7. 設計稿裡**不照做**的六件事

| 設計稿 | 實作 | 為什麼 |
| --- | --- | --- |
| 頂部「體力 30/30・金幣 1,250・寶石 520・票券 3」 | **整條拿掉**，改成身分／房間資訊 | 沒有貨幣也沒有體力系統，做成假按鈕只會讓人按了沒反應（規劃書 11.2 自己也說是示意） |
| 房間代碼 `A7F9K3` | **一律 6 位數字** | 現場是用唸的，英數有 O/0、I/1 的問題，手機鍵盤還要切換 |
| 「最大人數 2～50 人」 | **2～100**，超過 30 人提示還沒實測 | 依實際需求放寬；30 是規劃書的驗收容量 |
| 手機狀態列（11:31、訊號、電量） | 不做 | 那是設計稿的裝飾，不是介面 |
| 粗圓描邊大標 | CSS 做 | 文字不烘進圖片 |
| QR Code 掃碼加入 | **不做**，改成「複製邀請連結」 | 現場唸六位數字或貼連結就夠；QR 要等房間真的在伺服器上才有意義，階段 A 產的碼會指向不存在的房間 |

## 8. 素材

插畫類素材統一走 `<ArtImg artKey="…">`（清冊在 `lib/gamebundle/art-assets.ts`）。
介面小圖示（返回、設定、音量、複製、QR、鉛筆、垃圾桶、骰子）一律 Font Awesome，
不請美術畫——向量圖示能直接用 color／font-size 控制。

## 9. 這份文件是會被測試驗的

`npm run check:gamebundle` 的「設計系統守則」那一段會掃
`components/gamebundle`、`app/party`、`app/display`：

- 出現半階間距（`gap-1.5`、`p-2.5`…）就算失敗
- 出現 `text-[Npx]` 但那個尺寸不在 `theme.ts` 兩張表裡就算失敗
  （**允許清單是從 theme 自己算出來的**，要加新尺寸得先加進 theme）
- 間距階不是 4 的倍數、兩張字級表的 key 對不起來，也都會紅
