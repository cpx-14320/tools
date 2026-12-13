import { feeBankAccountId } from "@/lib/expenses/fee-defaults.server";
import { withExpenseMutation } from "@/lib/expenses/mutation.server";
import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { getSessionUser, requireTool } from "@/lib/auth";
import { DemoDataConflict, clearDemoAddedData, restoreDemoSystemData } from "@/lib/expenses/demo-data.server";
import { expenseBookMode } from "@/lib/expenses/book-source.server";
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
  "expenses.aiDrafts",
  "expenses.trash",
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

  const owner = await getSessionUser();
  if (!owner) return NextResponse.json({ error: "請先登入" }, { status: 401 });
  const body = await request.json().catch(() => null);
  const mode = await expenseBookMode(new ObjectId(owner.id));
  if (body?.expectedBook !== mode) return NextResponse.json({ error: "帳本已切換，請重新開啟資料管理再確認" }, { status: 409 });
  if (body?.scope === "demo-added" || body?.scope === "demo-restore") {
    if (mode !== "demo" || owner.id === user.id) return NextResponse.json({ error: "請先切換為範例帳本" }, { status: 403 });
    try {
      const total = body.scope === "demo-added" ? await clearDemoAddedData(new ObjectId(user.id)) : await restoreDemoSystemData(new ObjectId(user.id));
      return NextResponse.json({ scope: body.scope, total });
    } catch (cause) {
      if (cause instanceof DemoDataConflict) return NextResponse.json({error:cause.message},{status:409});
      throw cause;
    }
  }
  if (mode !== "personal" || owner.id !== user.id) return NextResponse.json({ error: "個人資料只能在個人帳本清除" }, { status: 403 });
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

  if (scope === "all") {
    // 保留預設結構但清掉金額與自訂帳戶連結，避免清空後仍有資產或失效參照。
    const types = await db.collection("expenses.accountTypes").find({ userId, isPreset: true }).toArray();
    const ids = types.map(type => type._id);
    const fallback = types.find(type => type.kind === "asset") ?? types[0];
    if (fallback) await db.collection("expenses.accounts").updateMany(
      { userId, isPreset: true, accountTypeId: { $nin: ids } },
      { $set: { accountTypeId: fallback._id } },
    );
    await db.collection("expenses.accounts").updateMany(
      { userId, isPreset: true },
      { $set: { openingBalance: 0 }, $unset: { openingBalanceDate: "" } },
    );
    await db.collection("expenses.categories").updateMany(
      { userId, isPreset: true },
      { $unset: { defaultAccountId: "", budgetAmount: "" } },
    );
    // 清除自訂連結後，系統手續費仍沿用目前的預設銀行帳戶。
    const bankAccountId = await feeBankAccountId(userId);
    if (bankAccountId) await db.collection("expenses.categories").updateMany(
      { userId, isFee: true }, { $set: { defaultAccountId: bankAccountId } },
    );
  }

  // 不管清的是哪個範圍，都是使用者主動做的清理——首頁那個「目前是示範資料」的提示
  // 不該再出現（見 shouldShowDemoDataNotice）。
  await markDataCleared(userId);

  return NextResponse.json({ scope, deleted, total: Object.values(deleted).reduce((sum, n) => sum + n, 0) });
}


export async function POST(request: Request) {
  const owner = await getSessionUser();
  if (!owner) return NextResponse.json({ error: "請先登入" }, { status: 401 });

  return withExpenseMutation(request, () => handlePost(request));
}
