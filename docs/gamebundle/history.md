# 聚會遊戲室 — 已完成紀錄

> 只記「為什麼當初這樣決定」。規則本身在 [rules.md](rules.md)，不要來這裡查規則。

## 2026-11-28 ｜階段 A：設計系統、共用元件、八張設計稿對應的頁面

第五個小工具。需求來自一份 670 行的規劃書（Party Together SPEC v1.0）與八張高擬真設計稿。

### 為什麼不照規劃書第 15 章的技術架構做

規劃書建議 Vue 3 + Vite + Pinia + Express + Socket.IO + PostgreSQL + Supabase。那是寫給
**獨立新專案**的；這裡是 cpx-tools 的第五個工具，照抄等於在同一個 repo 裡養第二套前端
框架、第二套登入、第二個資料庫。所以全部沿用既有的那套：Next 16 App Router、React 19、
Tailwind v4、MongoDB、`lib/auth.ts` 的 session cookie、`scripts/*-check.mts` 的自寫斷言腳本。

**Socket.IO 這一項是硬的不能照做**：部署在 Vercel，沒有常駐行程，跑不起 Socket.IO server。
即時連線方案延到階段 B 之前再決定（候選是 Pusher Channels／Ably／純輪詢）。

### 為什麼路由樹在 `/party` 而不是 `/tools/gamebundle`

第一版規劃是「主持端放 `/tools/gamebundle`、玩家端放 `/party`」。但後來確認「要不要經過
tools 由管理後台決定」，那樣切就錯了——開關一改就要搬路由。

改成單一路由樹 `/party/**`，權限由 `lib/gamebundle/access.ts` 的 `checkGate` 判，
`/tools/gamebundle` 只留一行 `redirect("/party")` 讓入口頁的工具卡照常運作。
這樣「要不要經過 tools」才真的只是 `appSettings` 裡的一個欄位。

### 為什麼設定不放 toolsRegistry

`lib/mongodb.ts` 的 `ensureIndexes` 每次 `getDb()` 都把 `lib/tools-registry.ts` 整包
`$set` 回 `toolsRegistry`。管理員在後台改的值放那裡，下一個請求就被 seed 蓋掉，
而且**不會有任何錯誤訊息**。所以另開 `appSettings` 集合，一個工具一份文件。

### 為什麼「改設定不踢人」要寫成規則

最早的實作是每個請求都跑 `checkGate`。那表示活動進行到一半、管理員把 `play` 從「免登入」
改成「要登入」，現場十二個人會同時被踢出房間。所以加入（join）才走 `checkGate`，
已經在房間裡的人只驗席位權杖。

### 為什麼投影頁破例不用 430px 手機框

另外四個工具都是置中的手機框，這是全站第一個全寬版面。投影是放在電視或布幕上給三公尺外
的一群人看的，塞進 430px 等於把 55 吋電視當手機用。所以 `components/gamebundle/` 有兩個
shell，字級也有兩張表（`text` 與 `displayText`），元件用 `size` prop 切——
**不為投影抄第二份元件**。

### 為什麼素材用「清冊 ＋ 自動替代樣式」

八張設計稿的插畫（吉祥物、遊戲封面、獎品、頭像）總共 51 個素材，階段 A 一個都還沒有。
如果畫面直接寫死 `/gamebundle/xxx.webp`，現在整頁是破圖。

所以做了 `lib/gamebundle/art-assets.ts` 清冊 ＋ `<ArtImg>`：`status: "pending"` 的自動
退成「色塊 ＋ Font Awesome 圖示」，版位不塌、看得出這裡本來要放什麼。補圖只要放檔案、
把 status 改成 `"ready"`。回歸測試**兩邊都驗**——ready 的檔案一定要存在（少一張是破圖），
pending 的一定要不存在（存在代表圖做好了卻忘了改 status，畫面還在顯示替代色塊，
這種錯沒有任何錯誤訊息）。

### 設計稿沒有照做的部分

頂部的體力／金幣／寶石／票券整條拿掉（沒有貨幣系統，做成假按鈕只會讓人按了沒反應，
規劃書 11.2 自己也說那是示意）；房間代碼不用稿上的 `A7F9K3` 而是 6 位數字（現場用唸的）；
人數上限依需求從稿上的 50 放寬到 100，但超過 30 人會提示還沒實機測過。完整清單在
[design.md](design.md) 第 6 節。

### 階段 A 的範圍與沒做的事

做了：設計系統（第五套 token）、兩個 shell、約 30 個共用元件、八張稿對應的頁面
＋ 主持台與「我的」（這兩頁沒有稿，但不做的話沒人推得動遊戲、導覽第四格是空的）、
純函式（入口管制、房間、計分、狀態機、猜拳、抽獎、題庫、倒數）、215 項回歸測試、四份文件。

沒做：真的房間（全部是假資料，每頁都掛「本機試玩」徽章）、即時連線、你畫我猜、
QR Code 產碼、題庫雲端保存。

## 2026-11-28（同日，第二輪）｜設計系統正式化、共用元件抽出、代碼輸入溢出

### 六格房間代碼為什麼會撐破版面

`<input>` 有「依 `size` 屬性算出來的固有寬度」（預設 size=20，大約 170px），而 flex 子項的
`min-width` 預設是 `auto`——那個固有寬度就變成縮不下去的下限，六格相加遠超過手機寬度。
在 430px 看起來只是有點擠，到 360／320px 就明顯跑出畫面。

修法是 `min-w-0` ＋ `size={1}`，同時把 `TextInput` 也補上 `min-w-0`（同一個坑，暱稱欄
旁邊有骰子按鈕時會踩到）。

### 間距改成 4 的倍數

原本混用了 Tailwind 的半階（`gap-1.5`＝6px、`p-2.5`＝10px、`p-3.5`＝14px），同一個畫面上
同時有 6／8／10／12 四種縫，誰也說不出哪個才是對的。全部掃過一遍（47 處）改成
4／8／12／16／24／32 六階，描邊 2px 與按鈕厚影 5px 是刻意的例外。

### 字級收斂成八階＋兩個特例

原本還有 13px、11px、18px（text-lg）、34px 這些臨時尺寸。收成 hero/title/card/body/
bodyStrong/label/note/micro 八階，加上題幹（prompt）與大數字（numeric）兩個特例，
手機與投影各一張表、key 一一對應。

**守則本身寫成測試**：`check:gamebundle` 會掃三個資料夾，出現半階間距、或出現不在
`theme.ts` 裡的 `text-[Npx]` 就算失敗。允許清單是從 theme 自己算出來的，不是在測試裡
抄一份數字——要加新尺寸就得先加進 theme，不然測試不會放行。

### 把頁面裡自己兜的東西抽成共用元件

抽出：`CodeInput`、`SegmentedTabs`、`OptionEditorRow`、`OrderedListRow`、`UploadSlot`
（新的 `form-pieces.tsx`）、`ProgressBar`、`IconAction`、`EntryTile`（`ui.tsx`）、
`SettingChip`、`StatBlock`（`room-pieces.tsx`），隨機暱稱搬到 `lib/gamebundle/nicknames.ts`。

判斷標準是「會不會在第二頁再出現」：代碼輸入之後掃碼加入頁要用、選項列主持代答要用、
編號清單獎品與活動流程要用、進度條庫存與活動進度要用。只出現一次而且不會再用的
（例如結算頁的 VS 那一塊）就留在頁面裡，不為了抽而抽。

## 2026-11-29 ｜圓體字、房間獎池、秒數自訂、多位主持人、跳題與重整恢復

設計稿從 8 張擴充到 25 張（`PartyTogether_UI_P21-P25_HD` 是最後版本，初版另外有主持台與
獎池那幾張）。這一輪照新版的排版把流程補完。

### 字體為什麼用 CSS 堆疊而不是 next/font

這個工具要圓體。`next/font/google` 在這台開發機抓不到（dev log 一直在 warn
fonts.googleapis.com 連不上），而且中文字體整包好幾 MB，自托管等於每次 build 都搬一次。
所以改成 `@font-face` 三層：`local()` 先用系統既有的圓體 → 自帶 woff2（檔案還沒放，
找不到瀏覽器會跳過）→ 系統無襯線。之後要換成自帶檔案只改 `party.css` 那一段。

### 為什麼這一輪要先做「房間狀態」這層

上一輪每頁各自拿假資料，所以「改了設定、開始遊戲、跳到第 5 題」彼此不連動，也不可能
驗「重新整理接不接得回去」。這一輪加了 `room-store.tsx`（一個房間一份狀態，
存 localStorage），整條流程才真的跑得起來。

**那層刻意做得很薄**：所有規則都在 `lib/gamebundle/*` 的純函式（session-flow、rewards、
hosts、game-config），store 只負責「讀出來、丟進函式、存回去」。階段 B 換成伺服器時，
純函式一行都不用改。

用 `useSyncExternalStore` 而不是 useState＋useEffect：localStorage 是外部狀態，
用 effect 同步會多一次串聯更新（eslint 的 `react-hooks/set-state-in-effect` 會擋），
而且同頁兩個元件會各走各的。

### 主持人為什麼要能有很多位

原本只有一個 owner。現場的實際風險是「主控的手機沒電／瀏覽器當掉／人離開現場」，
整場就卡住。所以加了 cohost：**同時可以有很多位**，誰在線上誰就能操作。
兩個刻意的限制：房主不能被別人解除（不然會互相拔權限），只有房主能結束整場。

### 跳題為什麼不覆蓋舊紀錄

主持人跳回第 3 題重玩時，如果直接改掉那一筆紀錄，「這一場發生過什麼」就查不回來了
（現場一定會有人問「我剛剛那題明明答對」）。所以改成每次開一題就 append 一筆
`attempt+1` 的紀錄，舊的留著；主持台的「紀錄」分頁直接讀 events 與 records。

### 不做的事

- **掃碼加入**：改成複製邀請連結。QR 要等房間真的在伺服器上才有意義。
- **你畫我猜**：這一期只做答題類。筆畫是唯一真的需要低延遲的玩法，等即時連線接上再做。
- **圖示**：還是走 `ArtImg` 的替代樣式。之後補圖只要把檔案放進 `public/gamebundle/`、
  把清冊那一項的 status 改成 `ready`，**不用改任何頁面**——所以不急著這一輪處理。

## 2026-11-29（同日補）｜分組管理頁

上一輪漏了設計稿 P05：有「平均分隊」但沒有地方建隊伍、改隊名、把特定的人放進特定隊伍。
現場其實最常手動分（依部門、依熟人），所以補了 `/party/room/[code]/teams`。

兩個刻意的決定：

- **刪隊不刪人**：隊裡的人退回未分組。按錯一下就讓三個人從名單上消失，是現場最不能接受的。
- **顏色不給兩隊用**：顏色是三公尺外唯一分得出隊伍的東西，重複就失去意義。
  隊名重複同理（會喊錯隊）。

另外把房間狀態補了 `mode`（個人賽／團體賽）與 `capacity`，建房頁現在真的會把設定寫進房間
（`initRoom`），團體賽直接導到分組管理。大廳的「分隊概況」整塊可以點進分組管理。

順手修掉主持台／作答／分組三頁在 SSR 時回傳 null 的問題——`useSyncExternalStore` 本來就會
先用伺服器快照算繪、hydration 後再換成 localStorage 那份，自己多加 `if (hydrating) return null`
反而讓第一次畫面整片空白。
