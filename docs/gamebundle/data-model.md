# 聚會遊戲室 — 接資料庫要建哪些欄位

> 這份回答一個問題：**現在這些畫面要接上真的資料，MongoDB 要長什麼樣子。**
> 索引已經先建在 `lib/mongodb.ts`（階段 A 就加了），欄位則是這一份。
> 規則面（什麼不能外流、誰說了算）在 [rules.md](rules.md)，不重複。

共通約定（跟另外四個工具一樣）：

- 資料庫是 `Tools`，集合一律 `gamebundle.*` 前綴。
- **使用者自己的東西用 `userId`**（不是 `ownerId`）——`lib/admin.ts` 的 `deleteUserCascade`
  是用同一個欄位名一次刪掉所有工具的資料，名字不一樣就刪不到。
- 時間一律存 `Date`（UTC），不要存字串。
- 會過期的東西給 `expiresAt` ＋ TTL index，不要自己寫排程清。

---

## 1. `gamebundle.rooms` — 房間

一場活動一份。**成員與隊伍內嵌在這裡**（永遠一起讀，分開存只會多兩次查詢）。

| 欄位 | 型別 | 說明 |
| --- | --- | --- |
| `_id` | ObjectId | |
| `code` | string | **6 位數字，unique**。房間關閉後代碼可以再被用，所以歷史紀錄不能拿它當 key |
| `name` | string | 房間名稱，1–40 字 |
| `userId` | ObjectId \| null | 建房的帳號。訪客開房時是 null |
| `ownerMemberId` | string | 房主的席位 id（**不是帳號 id**） |
| `cohostMemberIds` | string[] | 協同主持。可以有很多位 |
| `mode` | `"solo" \| "team"` | |
| `capacity` | number | 2–100 |
| `passwordHash` | string \| null | 選填密碼，**雜湊存**（bcrypt，跟 `lib/auth.ts` 同一套） |
| `joinLocked` | boolean | 比賽中要不要擋新加入 |
| `hostCompetes` | boolean | 主持人要不要參賽 |
| `status` | `"LOBBY" \| "IN_GAME" \| "CLOSED"` | |
| `members[]` | 見下 | 席位 |
| `teams[]` | 見下 | 隊伍 |
| `bankId` | ObjectId | 這一場選的題庫 |
| `config` | GameConfig | 題數、秒數、生命、計分方式…（`lib/gamebundle/types.ts` 的 `GameConfig`） |
| `stateVersion` | number | **樂觀鎖**。每次寫入帶 `expectedVersion`，不符就回 `STALE_VERSION` |
| `createdAt` / `updatedAt` | Date | |
| `expiresAt` | Date | 閒置關閉（建議 2 小時）。TTL index 自動清 |

`members[]` 的每一筆：

| 欄位 | 型別 | 說明 |
| --- | --- | --- |
| `id` | string | 席位 id。**玩家的身分就是這個**，不是暱稱 |
| `userId` | ObjectId \| null | 有登入才有 |
| `guestId` | ObjectId \| null | 訪客身分（對到 `gamebundle.guests`） |
| `nickname` / `avatarId` | string | 1–24 字／頭像 key |
| `role` | `"host" \| "cohost" \| "player" \| "spectator"` | |
| `teamId` | string \| null | |
| `competing` | boolean | 純主持人是 false：不占名額、不計分 |
| `ready` / `connection` | boolean／`"online" \| "offline"` | |
| `manual` | boolean | 現場沒手機、由主持人代答的人 |
| `joinedAt` | Date | |

`teams[]` 的每一筆：`id`、`name`（1–12 字、同房不重複）、`colorId`（同房不重複）、
`iconId`、`captainMemberId`、`order`。

## 2. `gamebundle.guests` — 訪客身分

玩家不用註冊就能玩，所以要有一份「這支手機是誰」。

| 欄位 | 說明 |
| --- | --- |
| `_id` | |
| `tokenHash` | **unique**。cookie 裡放原始 token，資料庫只存雜湊 |
| `nickname` / `avatarId` | 預設暱稱與頭像，下次加入直接帶入 |
| `linkedUserId` | 之後註冊了就綁上去（訪客轉會員） |
| `createdAt` / `expiresAt` | TTL index 自動清 |

重連就是「拿 token 找回席位」——**不可以靠暱稱認人**，不然同名的人會互相頂掉。

## 3. `gamebundle.sessions` — 一場遊戲

同一批人可以連玩好幾場，所以房間與場次分開。

| 欄位 | 說明 |
| --- | --- |
| `_id`、`roomId` | |
| `gameType` | quiz / survival / consensus / … |
| `configSnapshot` | **開局當下的設定快照**。之後改設定不影響進行中的場次 |
| `questionSnapshot[]` | 開局抽好的題目（含選項順序）。**題庫之後被編輯也不會變** |
| `teamsSnapshot[]` / `playersSnapshot[]` | 開局名單。比例制的分母固定用這個 |
| `livesByMember` | `{ memberId: number }`，生存賽用 |
| `status` | DRAFT / READY / RUNNING / FINISHED / CANCELLED |
| `startedAt` / `finishedAt` | |
| `version` | 同樣是樂觀鎖 |

## 4. `gamebundle.rounds` — 每一題

| 欄位 | 說明 |
| --- | --- |
| `_id`、`sessionId` | |
| `roundIndex` | 第幾題。**`(sessionId, roundIndex, attempt)` 要 unique** |
| `attempt` | 第幾次玩這一題（主持人跳回來重玩就 +1，**舊的那筆留著**） |
| `questionId` / `questionSnapshot` | |
| `phase` | PREPARE / OPEN / PAUSED / LOCKED / REVEALED / REWARD_PENDING / COMPLETE |
| `opensAt` / `deadlineAt` | **伺服器時間**。前端只拿來算倒數，截止判定在伺服器 |
| `pausedRemainingMs` | 暫停時存剩餘毫秒，恢復時換算新的截止時間 |
| `answers[]` | 見下 |
| `settledAt` | |

`answers[]`：`memberId`、`optionIds[]`、`submittedAt`（伺服器收件時間）、
`state`（submitted/correct/wrong/timeout）、`points`、`submittedBy`（代答時記是誰代的）。

**`(roundId, memberId)` 必須 unique**——這是「重複送出只算一次」的那道鎖，
不是靠前端把按鈕 disable。

## 5. `gamebundle.prizes` — 房間的獎池

**獎池掛在房間底下**，這場聚餐的獎品跟下一場無關。

| 欄位 | 說明 |
| --- | --- |
| `_id`、`roomId` | |
| `name` / `note` / `mediaId` | |
| `tier` | grand / second / third / normal |
| `quantityTotal` / `quantityRemaining` | **剩餘不得為負**（寫入條件帶 `quantityRemaining: { $gte: 1 }`） |
| `eligibleRounds[]` | 空陣列＝不限關卡 |

抽獎設定（時機、對象、每次幾位、可否重複中獎）放在 `rooms.config.rewards`，
跟獎品清單分開——設定只有一份，獎品有很多樣。

## 6. `gamebundle.lotteries` / `gamebundle.lotteryWinners` — 抽獎

| 欄位 | 說明 |
| --- | --- |
| `_id`、`sessionId`、`roundId`、`prizeId` | |
| `idempotencyKey` | **unique**。連按兩下「開始抽獎」只會產生一筆 |
| `eligibleSnapshot[]` | 抽之前凍結的資格名單與原因 |
| `operatorId` / `createdAt` | 誰按的 |
| `status` | PENDING / DRAWN / CONFIRMED |

得主另一張表：`drawId`、`memberId`、`status`、`claimedAt`、`voidReason`。
**作廢要回補庫存，但原紀錄不刪**（扣庫存與寫紀錄要在同一個交易裡）。

## 7. `gamebundle.ties` — 同分決勝

`sessionId`、`purpose`（冠軍／抽獎資格）、`candidatesSnapshot[]`、`status`、`winnerIds[]`，
每一輪的出拳另存 `moves[]`：`attempt`、`candidateId`、`hand`、`submittedAt`。
**`(tieId, attempt, candidateId)` unique**，而且揭曉之前不可以把別人的手勢送給任何人。

## 8. `gamebundle.banks` — 題庫

| 欄位 | 說明 |
| --- | --- |
| `_id`、`userId` | 擁有者 |
| `name` / `description` / `category` | |
| `visibility` | private / link / public |
| `schemaVersion` | 目前 1 |
| `questions[]` | 內嵌。題目不多（幾百題），一次讀整份最省 |
| `deletedAt` | **軟刪除** |
| `updatedAt` | |

`questions[]`：`id`、`type`（single/boolean/vote/drawing）、`prompt`、`options[]`
（`{id, text}`，**比對正解用 optionId 不用索引**，因為選項順序會被打亂）、
`correctOptionIds[]`（投票題是空的）、`explanation`、`durationSeconds`、`points`、
`mediaId`、`tags[]`、`enabled`。

## 9. `gamebundle.media` — 上傳的圖

`_id`、`userId`、`storageKey`、`mime`、`size`、`width`/`height`、`createdAt`。
限 PNG/JPEG/WebP、5MB 以內（前端已經擋了一層，伺服器要再擋一次）。
檔案本身不進 Mongo，放物件儲存。

## 10. `gamebundle.events` — 這一場發生過什麼

主持台的「紀錄」分頁與之後的稽核都讀這張。

`_id`、`roomId`、`sessionId`、`at`、`actorMemberId`、`type`
（round-open / round-jump / round-reveal / lottery-draw / host-change / …）、`note`、`metadata`。

**跳題、代答、提早結算、作廢重抽一定要留一筆**——現場一定會有人問「分數怎麼變了」。

## 11. `appSettings`（共用，不帶前綴）

`_id: "gamebundle"`、`access`（play / host / banks 三個閘門）、`updatedAt`、`updatedBy`。
**不要塞進 `toolsRegistry`**：那個集合每次 `getDb()` 都會被 `TOOLS_REGISTRY` 的 seed 蓋掉。

---

## 已經建好的索引（`lib/mongodb.ts`）

```
rooms:      code unique / expiresAt TTL / userId+createdAt
guests:     tokenHash unique / expiresAt TTL
sessions:   roomId+startedAt
rounds:     sessionId+roundIndex unique        ← 要改成 +attempt
strokes:    roundId+sequence unique / expiresAt TTL   ← 你畫我猜之後才會用
ties:       sessionId
lotteries:  idempotencyKey unique / sessionId+createdAt
prizes:     roomId
banks:      userId+deletedAt+updatedAt
audit:      roomId+createdAt                   ← 對應上面的 events
```

接伺服器時要補的兩件事：

1. `rounds` 的 unique 要加上 `attempt`（現在是 `(sessionId, roundIndex)`，
   主持人跳回去重玩會撞到）。
2. `answers` 內嵌在 round 裡，所以「同一個人只能答一次」要用
   `updateOne({ _id: roundId, "answers.memberId": { $ne: memberId } }, { $push: ... })`
   這種條件寫入來保證，不是另外查一次再寫。

## 寫入時一定要做的四件事

1. **帶 `expectedVersion`**：`findOneAndUpdate({ _id, stateVersion: expected }, { $inc: { stateVersion: 1 }, ... })`，
   沒更新到就回 `STALE_VERSION`。兩台主持裝置同時按「下一關」只會有一台成功。
2. **抽獎用交易**：扣庫存 ＋ 寫得主 ＋ 寫事件要一起成功或一起失敗。
3. **回應依角色過濾**：同一個 round，玩家拿到的沒有 `correctOptionIds`，
   投影拿到的連「誰答了什麼」都沒有。過濾在伺服器做，不是前端藏起來。
4. **限流**：房號猜測、加入、提交答案、抽獎各自獨立計算。
