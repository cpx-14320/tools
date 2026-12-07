import { withExpenseMutation } from "@/lib/expenses/mutation.server";
import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { requireTool } from "@/lib/auth";
import { getDb } from "@/lib/mongodb";
import { markDataCleared } from "@/lib/expenses/presets.server";

/** 只清「記帳紀錄」——交易跟轉帳。分類、帳戶、帳戶類型、目標、固定收支、預算都留著，
 *  改完 CSV 可以直接重新匯入，不用從分類開始重建。 */
const RECORD_COLLECTIONS = ["expenses.transactions", "expenses.transfers"];

/** 清全部——連設定類的主檔一起清掉，回到剛開通這個工具的狀態。 */
const ALL_COLLECTIONS = [
  ...RECORD_COLLECTIONS,
  "expenses.categories",
  "expenses.accounts",
  "expenses.accountTypes",
  "expenses.goals",
  "expenses.recurringRules",
  "expenses.budgets",
];

/** 養成進度（星星幣、經驗值、買過的服裝背景、已領的簽到紀錄）。
 *
 *  刻意不放進 ALL_COLLECTIONS：多數人清資料是想重新記帳，不是想放棄養了半年的角色，
 *  預設留著。真的想整個重來的人在確認彈窗勾「一併清除養成進度」，才會連這個一起刪。 */
const PET_COLLECTION = "expenses.pet";

/** 系統預設建立的分類／帳戶類型／帳戶（isPreset: true）不會被「清除全部資料」刪掉——
 *  預設資料是每個人記帳的起點，清空重來的目的是清掉自己記的東西，不是把起點也拆了。
 *  這三個 collection 之外的（交易、轉帳、目標、固定收支、預算）沒有預設資料，整個清掉。
 *  expenses.meta（記錄「預設資料建過了」的標記）刻意不在清除清單裡，清完也不會重建。 */
const COLLECTIONS_WITH_PRESETS = new Set(["expenses.categories", "expenses.accounts", "expenses.accountTypes"]);

/** 清除記帳本資料。只會刪掉目前登入這個使用者自己的資料（每個 collection 都帶 userId
 *  條件），不會動到別人的，也不會動到其他工具（transit.* 那些）。刪掉就沒了，沒有
 *  還原機制，所以畫面上要先讓使用者打字確認過才會呼叫這支。 */
async function handlePost(request: Request) {
  const user = await requireTool("expenses");
  if (user instanceof NextResponse) return user;

  const body = await request.json().catch(() => null);
  const scope = body?.scope === "all" ? "all" : body?.scope === "records" ? "records" : null;
  if (!scope) return NextResponse.json({ error: "scope 只能是 records 或 all" }, { status: 400 });
  // 只有「清除全部資料」才談得上要不要連養成一起清——只清紀錄的那一個本來就不該動它。
  const includePet = scope === "all" && body?.includePet === true;

  const userId = new ObjectId(user.id);
  const db = await getDb();
  const targets = [...(scope === "all" ? ALL_COLLECTIONS : RECORD_COLLECTIONS), ...(includePet ? [PET_COLLECTION] : [])];

  const deleted: Record<string, number> = {};
  for (const name of targets) {
    const filter = COLLECTIONS_WITH_PRESETS.has(name) ? { userId, isPreset: { $ne: true } } : { userId };
    const result = await db.collection(name).deleteMany(filter);
    deleted[name] = result.deletedCount;
  }

  // 不管清的是哪個範圍，都是使用者主動做的清理——首頁那個「目前是示範資料」的提示
  // 不該再出現（見 shouldShowDemoDataNotice）。
  await markDataCleared(userId);

  return NextResponse.json({ scope, deleted, total: Object.values(deleted).reduce((sum, n) => sum + n, 0) });
}


export async function POST(request: Request) {
  return withExpenseMutation(request, () => handlePost(request));
}
