import { MongoClient, type Db } from "mongodb";
import { TOOLS_REGISTRY } from "./tools-registry";

const DB_NAME = "Tools";

declare global {
  // 開發模式下 Next.js 熱重載會重新執行這個模組，用 global 快取連線，不然每次重載都會開
  // 一條新的 MongoDB 連線，很快就把連線數用滿；正式環境（Vercel serverless）裡同一個還
  // 熱著的 function instance 處理下一個請求時也能重複用這條連線，不用每次都重新連。
  var _mongoClientPromise: Promise<MongoClient> | undefined;
}

function createClientPromise(): Promise<MongoClient> {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("缺少 MONGODB_URI 環境變數");
  const client = new MongoClient(uri);
  return client.connect().catch(async (error: unknown) => {
    await client.close().catch(() => undefined);
    throw error;
  });
}

// 故意不在模組頂層就建立連線——Next.js build 階段（`next build`）會匯入、分析這個模組
// 所在的 import chain（route handler／layout），如果這裡在頂層就急著連線，build 環境
// 沒有 MONGODB_URI 時會直接整個 build 失敗。改成只有第一次真的呼叫 getDb() 才連線。
function getClientPromise(): Promise<MongoClient> {
  if (!globalThis._mongoClientPromise) {
    globalThis._mongoClientPromise = createClientPromise();
  }
  const pending = globalThis._mongoClientPromise;
  return pending.catch((error: unknown) => {
    // 包含熱重載前留下的 rejected promise；只清除本次失敗的那一份。
    if (globalThis._mongoClientPromise === pending) globalThis._mongoClientPromise = undefined;
    throw error;
  });
}

let indexesReady: Promise<void> | null = null;

// 同一個模組共用一次索引初始化；createIndex 可安全重跑。
// 連線或初始化失敗時保留原錯誤並移除失敗快取，讓下一次請求能重試。
async function ensureIndexes(db: Db): Promise<void> {
  await Promise.all([
    db.collection("expenses.demoTemplates").createIndex({ userId: 1 }),
    db.collection("expenses.demoBooks").createIndex({ ownerId: 1, createdAt: -1 }),
    db.collection("expenses.mutationRequests").createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 }),
    db.collection("users").createIndex({ username: 1 }, { unique: true }),
    db.collection("sessions").createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 }),
    db.collection("toolsRegistry").createIndex({ toolId: 1 }, { unique: true }),
    db.collection("transit.memos").createIndex({ userId: 1, order: 1 }),
    db.collection("transit.frequentTrips").createIndex({ userId: 1, mode: 1, groupId: 1, order: 1 }),
    db.collection("transit.tripGroups").createIndex({ userId: 1, mode: 1, order: 1 }),
    // tdxGet 的持久化快取（見 lib/transit/tdx-client.ts）——TTL index 負責把過期的
    // 快取文件自動清掉，不用另外寫排程清理。
    db.collection("transit.tdxCache").createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 }),

    // 菜鳥買菜記（freshwise.*）——底下的行情類集合**沒有任何使用者資料**，全部是從農業部
    // 與臺中市的開放資料整理出來的公開行情，所以沒有 userId。使用者自己的資料另外兩份，
    // 都用使用者 id 當 _id：freshwise.userData（偏好＋菜籃）與 freshwise.companions
    // （夥伴養成進度）。兩者都是一人一份文件、直接用 _id 查，不需要額外索引。
    //
    // sourceCache 是原始回應的快取，TTL index 負責把過期的自動清掉（跟搭乘車的
    // transit.tdxCache 同一個做法，不用另外寫排程）。
    db.collection("freshwise.sourceCache").createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 }),
    // 一天一個場所一份快照。查詢一律是「某場所、某日期之前最近的一筆」，所以複合索引的
    // 順序是 venue 再 date（date 要能倒序掃）。
    db.collection("freshwise.snapshots").createIndex({ venue: 1, date: -1 }),
    // 走勢是用 `${venue}:${code}` 當 _id 直接查的，不需要額外索引；updatedAt 只是給
    // 人工檢查「資料多久沒更新」用。
    db.collection("freshwise.series").createIndex({ updatedAt: -1 }),

    // 記帳本（expenses.*）——目前是個人範圍（只用 userId 隔離），還沒有帳本／成員共用的概念。
    db.collection("expenses.categories").createIndex({ userId: 1, kind: 1, parentId: 1, order: 1 }),
    db.collection("expenses.transactions").createIndex({ userId: 1, date: 1 }),
    // 固定收支規則自動入帳時寫進來的 sourceRuleId——同一條規則同一天最多只會入帳一次，
    // 擋重複呼叫 autoConfirmDueOccurrences 生出兩筆一樣的交易。partialFilterExpression
    // 只管有 sourceRuleId 的文件，手動新增／CSV 匯入的一般交易（沒有這個欄位）不受影響。
    db.collection("expenses.transactions").createIndex(
      { userId: 1, sourceRuleId: 1, date: 1 },
      { unique: true, partialFilterExpression: { sourceRuleId: { $exists: true } } },
    ),
    db.collection("expenses.goals").createIndex({ userId: 1, createdAt: 1 }),
    // 轉帳類型的固定收支規則入帳時寫進來的 sourceRuleId——跟交易那邊同一個約定：同一條
    // 規則同一天最多入帳一次，擋重複按確認生出兩筆一樣的轉帳。partialFilterExpression
    // 只管有 sourceRuleId 的文件，手動記的轉帳（沒有這個欄位）不受影響。
    db.collection("expenses.transfers").createIndex(
      { userId: 1, sourceRuleId: 1, date: 1 },
      { unique: true, partialFilterExpression: { sourceRuleId: { $exists: true } } },
    ),
    db.collection("expenses.recurringRules").createIndex({ userId: 1, active: 1, createdAt: 1 }),
    db.collection("expenses.accounts").createIndex({ userId: 1, createdAt: 1 }),
    db.collection("expenses.accountTypes").createIndex({ userId: 1, kind: 1, order: 1 }),
    // expenses.meta 一個使用者只該有一筆。這個 unique 不只是防呆，**它是預設資料只建一次
    // 的那道鎖**：seedExpensesPresets 用 `updateOne(..., { upsert: true })` 有沒有插進去
    // 當閘門，而 upsert 在沒有唯一索引時，兩個同時進來的請求可以都判定「找不到」然後各插
    // 一筆、各自拿到 upsertedId，於是預設分類／帳戶類型／帳戶整份建兩遍。新帳號第一次
    // 進記帳本剛好就會併發（layout 跟 page 平行算繪，底部導覽列那五個連結又各自被
    // prefetch，每個都是獨立請求），實際踩過：一個帳號 108 個預設分類、2 筆 meta。
    //
    // 單獨 catch：這個 unique 是後來才加的，資料庫裡可能還留著以前漏出來的重複 meta，
    // 那時候建索引會失敗。失敗了就讓它失敗——這一個索引建不起來不該讓 getDb 整個 reject，
    // 不然每一支 API 都跟著 500。真正的修法是把重複的 meta 清掉（scripts/ 底下有腳本），
    // 清完下一次啟動就會建起來。
    db
      .collection("expenses.meta")
      .createIndex({ userId: 1 }, { unique: true })
      .catch((error: unknown) => {
        console.warn("[mongodb] expenses.meta 的 userId unique index 建不起來，可能有重複的 meta 文件要先清掉：", error);
      }),

    // 聚會遊戲室（gamebundle.*）——目前是階段 A（畫面與純函式），底下這幾個索引先建好，
    // 接上伺服器時就不用再回頭補。幾個關鍵的唯一性（見 docs/gamebundle/rules.md）：
    //
    // - rooms.code：現存房間的代碼不能重複，建房時靠這個 unique 擋掉碰撞後重抽。
    //   房間過期用 expiresAt 的 TTL 自動清，代碼就能被重新使用。
    // - rounds (sessionId, roundIndex)：同一場的同一關只會有一份，重複送出 next 不會
    //   生出第二個第 3 關。
    // - lotteries.idempotencyKey：**連按兩下「開始抽獎」只會產生一筆得主**。這是整個
    //   抽獎功能的那道鎖，跟 expenses.transactions 的 sourceRuleId 同一個套路。
    db.collection("gamebundle.rooms").createIndex({ code: 1 }, { unique: true }),
    db.collection("gamebundle.rooms").createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 }),
    db.collection("gamebundle.rooms").createIndex({ userId: 1, createdAt: -1 }),
    db.collection("gamebundle.guests").createIndex({ tokenHash: 1 }, { unique: true }),
    db.collection("gamebundle.guests").createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 }),
    db.collection("gamebundle.sessions").createIndex({ roomId: 1, startedAt: -1 }),
    db.collection("gamebundle.rounds").createIndex({ sessionId: 1, roundIndex: 1 }, { unique: true }),
    db.collection("gamebundle.strokes").createIndex({ roundId: 1, sequence: 1 }, { unique: true }),
    db.collection("gamebundle.strokes").createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 }),
    db.collection("gamebundle.ties").createIndex({ sessionId: 1 }),
    db.collection("gamebundle.lotteries").createIndex({ idempotencyKey: 1 }, { unique: true }),
    db.collection("gamebundle.lotteries").createIndex({ sessionId: 1, createdAt: 1 }),
    db.collection("gamebundle.prizes").createIndex({ roomId: 1 }),
    db.collection("gamebundle.banks").createIndex({ userId: 1, deletedAt: 1, updatedAt: -1 }),
    db.collection("gamebundle.audit").createIndex({ roomId: 1, createdAt: -1 }),
  ]);

  // toolsRegistry 是目前工具清單的真實來源，用 upsert 寫入 lib/tools-registry.ts 裡
  // 已知的工具，之後首頁要依使用者權限動態列出工具時就是讀這個集合。
  await Promise.all(
    TOOLS_REGISTRY.map((t) => db.collection("toolsRegistry").updateOne({ toolId: t.toolId }, { $set: t }, { upsert: true })),
  );
}

export async function getDb(): Promise<Db> {
  const client = await getClientPromise();
  const db = client.db(DB_NAME);
  const pending = indexesReady ??= ensureIndexes(db);
  try {
    await pending;
  } catch (error) {
    if (indexesReady === pending) indexesReady = null;
    throw error;
  }
  return db;
}
