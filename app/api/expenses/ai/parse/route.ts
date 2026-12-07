import { withExpenseMutation } from "@/lib/expenses/mutation.server";
import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { requireTool } from "@/lib/auth";
import { listAccounts } from "@/lib/expenses/accounts.server";
import { AiParseError, parseWithOpenAI } from "@/lib/expenses/ai-openai.server";
import { listCategories } from "@/lib/expenses/categories.server";
import { createAiDraft, findAiDraftByInput, findRecentAiDraft } from "@/lib/expenses/ai-drafts.server";
import { AI_MAX_ITEMS, guessInvoiceCategory, mockParse } from "@/lib/expenses/ai-mock";
import type { InvoiceQrResult } from "@/lib/expenses/invoice-qr";
import { todayInTaipei } from "@/lib/expenses/pet.server";

/** 把一句話解析成一批待確認的收支紀錄。
 *
 *  金鑰由前端隨請求送來、**用完即丟**，伺服器不存（見 use-ai-key.ts）。所以這支 route
 *  絕對不能把 request body 寫進任何 log——金鑰在裡面。
 *
 *  使用者選builtin時走內建規則；選openai時才帶金鑰呼叫Structured Outputs。兩種結果都先進待確認，草稿重用也按模式分開。 */
async function handlePost(request: Request) {
  const user = await requireTool("expenses");
  if (user instanceof NextResponse) return user;

  const body = await request.json().catch(() => null);
  const userId0 = new ObjectId(user.id);

  // ── 掃發票 ────────────────────────────────────────────────────────────────
  // 前端已經在瀏覽器裡把 QR 解完了（見 scan-invoice-qr.ts），送過來的是結構化資料，
  // 不是圖片——照片不會離開使用者的裝置，伺服器也不用處理檔案上傳。
  if (body?.invoice) {
    return handleInvoice(userId0, body.invoice as InvoiceQrResult);
  }

  const text = typeof body?.text === "string" ? body.text.trim() : "";
  const parser = body?.parser ?? "builtin";
  if (parser !== "builtin" && parser !== "openai") return NextResponse.json({ error: "請選擇內建解析或 AI 解析" }, { status: 400 });
  const apiKey = typeof body?.apiKey === "string" ? body.apiKey.trim() : "";
  if (!text) return NextResponse.json({ error: "請先輸入一段文字" }, { status: 400 });
  if (text.length > 4000) return NextResponse.json({ error: "一次最多輸入 4000 字，請分批解析" }, { status: 400 });
  if (parser === "openai" && !apiKey) return NextResponse.json({ error: "使用 AI 解析前，請先設定 OpenAI API Key" }, { status: 400 });
  const userId = userId0;
  const recent = await findRecentAiDraft(userId, text, 10 * 60 * 1000, parser);
  if (recent) return NextResponse.json({ draft: recent, reused: true });
  const categories = await listCategories(userId);
  try {
    const result = parser === "openai"
      ? await parseWithOpenAI({ text, apiKey, categories, accounts: await listAccounts(userId), today: todayInTaipei() })
      : { items: mockParse(text, categories, todayInTaipei()), model: "mock" };
    if (result.items.length === 0) return NextResponse.json({ error: "這段文字裡找不到收支與金額，試試「午餐便當 120」這種寫法" }, { status: 422 });
    const draft = await createAiDraft(userId, { source: "text", inputSummary: text.length > 30 ? `${text.slice(0, 30)}…` : text, inputText: text, model: result.model, parser, items: result.items });
    return NextResponse.json({ draft, maxItems: AI_MAX_ITEMS });
  } catch (error) {
    if (error instanceof AiParseError) return NextResponse.json({ error: error.message }, { status: error.status, headers: { "Idempotency-Safe-Retry": "true" } });
    throw error;
  }
}

/** 一張發票 ＝ 一筆帳，不是一個品項一筆。
 *
 *  去全聯買五樣東西，記帳要的是「全聯 850」一筆，不是五筆各一百多的流水帳——明細塞進
 *  名稱就夠了。品名拿來猜分類（買的是什麼，比店名更能決定歸哪一類）。
 *
 *  分類沿用文字解析那套關鍵字字典，但**每個品名各自判、全部一致才採用**
 *  （見 guessInvoiceCategory）。日期直接用發票的開立日期，不用猜。 */
async function handleInvoice(userId: ObjectId, invoice: InvoiceQrResult) {
  const amount = Number(invoice?.totalAmount);
  if (!invoice?.invoiceNumber || !invoice?.date || !Number.isFinite(amount) || amount <= 0) {
    return NextResponse.json({ error: "這張發票的資料讀不完整，再掃一次或手動輸入" }, { status: 422 });
  }

  // 發票號碼是唯一的，拿它當這一批的識別。同一張掃第二次就擋下來——重複記帳是使用者
  // 很難自己發現的錯（金額對、日期對，只是多了一筆）。
  const inputText = `invoice:${invoice.invoiceNumber}`;
  const existing = await findAiDraftByInput(userId, inputText);
  if (existing) {
    if (existing.status === "pending") return NextResponse.json({ draft: existing, reused: true });
    return NextResponse.json({ error: `發票 ${invoice.invoiceNumber} 已經記過了` }, { status: 409 });
  }

  const categories = await listCategories(userId);
  const names = (invoice.items ?? []).map((i) => i.name).filter(Boolean);

  const draft = await createAiDraft(userId, {
    source: "invoice",
    inputSummary: names.length > 0 ? names.slice(0, 3).join("、") : `發票 ${invoice.invoiceNumber}`,
    inputText,
    model: "invoice-qr",
    items: [
      {
        key: `0-${invoice.invoiceNumber}`,
        ...guessInvoiceCategory(names, categories),
        amount,
        date: invoice.date,
        note: names.length > 0 ? names.join("、") : `發票 ${invoice.invoiceNumber}`,
        state: "pending",
      },
    ],
  });
  return NextResponse.json({ draft });
}


export async function POST(request: Request) {
  return withExpenseMutation(request, () => handlePost(request));
}
