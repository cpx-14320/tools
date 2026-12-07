import { withExpenseMutation } from "@/lib/expenses/mutation.server";
import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { requireTool } from "@/lib/auth";
import { listCategories } from "@/lib/expenses/categories.server";
import { listAccounts } from "@/lib/expenses/accounts.server";
import { commitImportedTransactions, listTransactions } from "@/lib/expenses/transactions.server";
import type { BreakdownItem } from "@/lib/expenses/transactions";

interface ImportRow {
  categoryId: string;
  amount: number;
  date: string;
  note?: string;
  breakdown?: BreakdownItem[];
  accountId?: string;
}

/** 明細是前端從 CSV 的明細欄解析出來的，這裡重新驗證一次型別跟數值，壞掉的項目直接丟掉
 *  （不讓整列進不來），全部都壞掉就當成這筆沒有明細。 */
function sanitizeBreakdown(value: unknown): BreakdownItem[] | undefined {
  if (!Array.isArray(value)) return undefined;
  const items = value.flatMap((raw): BreakdownItem[] => {
    const item = raw as { label?: unknown; kind?: unknown; amount?: unknown };
    const label = typeof item.label === "string" ? item.label.trim() : "";
    const amount = Number(item.amount);
    const kind = item.kind === "扣項" ? "扣項" : "加項";
    if (!label || !Number.isFinite(amount) || amount <= 0) return [];
    return [{ label, kind, amount }];
  });
  return items.length > 0 ? items : undefined;
}

/** 整筆內容完全一樣就視為同一筆——用來跟現有紀錄比對、也用來抓同一份 CSV 裡自己重複
 *  的列，不是比對 _id（匯入的資料本來就沒有 id）。
 *
 *  明細跟帳戶也要算進來：同一天、同一個分類、同一個金額，但一筆有拆明細一筆沒有、或是
 *  記在不同帳戶，那就是兩筆不同的紀錄，不該被當成重複吃掉。明細先照「標籤+正負號+金額」
 *  正規化再排序，順序不同但內容一樣的視為同一組。 */
function dedupeKey(t: Pick<ImportRow, "date" | "categoryId" | "amount" | "note" | "breakdown" | "accountId">): string {
  const breakdown = (t.breakdown ?? [])
    .map((b) => `${b.label}${b.kind === "扣項" ? "-" : "+"}${b.amount}`)
    .sort()
    .join(";");
  return `${t.date}|${t.categoryId}|${t.amount}|${t.note ?? ""}|${breakdown}|${t.accountId ?? ""}`;
}

/** 匯入頁已經用 parseTransactionsCSV 在前端驗證、解析過一次，這裡用使用者自己目前的分類清單
 *  重新核對一次分類 id 真的存在（分類可能在預覽之後、確認匯入之前被刪掉），再批次寫入。
 *  寫入前會跟使用者現有的消費紀錄比對一次，日期/分類/金額/備註完全相同的列視為重複、
 *  略過不新增（同一份 CSV 裡列與列之間重複也會抓出來，只留第一筆）。 */
async function handlePost(request: Request) {
  const user = await requireTool("expenses");
  if (user instanceof NextResponse) return user;

  const body = await request.json().catch(() => null);
  const rows: unknown[] | null = Array.isArray(body?.rows) ? (body.rows as unknown[]) : null;
  if (!rows) return NextResponse.json({ error: "缺少 rows" }, { status: 400 });

  const userId = new ObjectId(user.id);
  const categories = await listCategories(userId);
  const categoryIds = new Set(categories.map((c) => c.id));
  const accountIds = new Set((await listAccounts(userId)).map((a) => a.id));

  const valid = rows.flatMap((row): ImportRow[] => {
    const r = row as { categoryId?: unknown; amount?: unknown; date?: unknown; note?: unknown; breakdown?: unknown; accountId?: unknown };
    const ok =
      typeof r.categoryId === "string" &&
      categoryIds.has(r.categoryId) &&
      Number.isFinite(Number(r.amount)) &&
      Number(r.amount) > 0 &&
      typeof r.date === "string" &&
      /^\d{4}-\d{2}-\d{2}$/.test(r.date);
    if (!ok) return [];
    return [
      {
        categoryId: r.categoryId as string,
        amount: Number(r.amount),
        date: r.date as string,
        note: typeof r.note === "string" && r.note.trim() ? r.note.trim() : undefined,
        breakdown: sanitizeBreakdown(r.breakdown),
        // 帳戶在預覽階段已經用名稱對應過一次，這裡再確認那個 id 真的還在（預覽到確認
        // 之間帳戶可能被刪掉）；對不到就當成不指定帳戶，不要讓整列進不來。
        accountId: typeof r.accountId === "string" && accountIds.has(r.accountId) ? r.accountId : undefined,
      },
    ];
  });

  const existing = await listTransactions(userId);
  const seen = new Set(existing.map(dedupeKey));
  const toInsert: ImportRow[] = [];
  let duplicates = 0;
  for (const row of valid) {
    const key = dedupeKey(row);
    if (seen.has(key)) {
      duplicates++;
      continue;
    }
    seen.add(key);
    toInsert.push(row);
  }

  const count = await commitImportedTransactions(userId, toInsert);
  return NextResponse.json({ count, duplicates });
}


export async function POST(request: Request) {
  return withExpenseMutation(request, () => handlePost(request));
}
