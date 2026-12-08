import { recordMonthBounds } from "../lib/expenses/month-records";
import assert from "node:assert/strict";
import { ObjectId, type Db } from "mongodb";
import { accountBalance, accountActiveOn, netWorthAt, sumByAccountType, transactionBalancesByAccount, type AccountDTO } from "../lib/expenses/accounts";
import type { AccountTypeDTO } from "../lib/expenses/account-types";
import type { CategoryDTO } from "../lib/expenses/categories";
import type { TransactionDTO } from "../lib/expenses/transactions";
import type { TransferDTO } from "../lib/expenses/transfers";
import { createExpenseBatch, expenseFetch, ExpenseRequestError } from "../lib/expenses/request";
import { executeMutationOnce } from "../lib/expenses/mutation.server";
import { parseWithOpenAI, validateModelResponse, AiParseError } from "../lib/expenses/ai-openai.server";

let passed = 0;
async function test(name: string, run: () => unknown | Promise<unknown>) { await run(); passed++; console.log(`通過：${name}`); }
const categories: CategoryDTO[] = [{ id: "income", name: "薪資", icon: "", color: "a", kind: "收入" }, { id: "food", name: "飲食", icon: "", color: "a", kind: "支出" }];
const types: AccountTypeDTO[] = [{ id: "asset", name: "錢包", kind: "asset", color: "a", icon: "" }, { id: "debt", name: "信用卡", kind: "liability", color: "a", icon: "" }];
const account: AccountDTO = { id: "a", name: "測試錢包", accountTypeId: "asset", openingBalance: 1000, openingBalanceDate: "2026-06-01" };
const txs: TransactionDTO[] = [{ id: "1", accountId: "a", categoryId: "income", amount: 500, date: "2026-05-31" }, { id: "2", accountId: "a", categoryId: "food", amount: 100, date: "2026-06-01" }, { id: "3", accountId: "a", categoryId: "income", amount: 200, date: "2026-06-02" }];
const transfers: TransferDTO[] = [{ id: "4", fromAccountId: "a", toAccountId: "other", amount: 50, date: "2026-06-02" }];

await test("開始日期前為零，當日含期初及當日紀錄", () => { assert.equal(accountBalance(account, types, txs, categories, transfers, "2026-05-31"), 0); assert.equal(accountBalance(account, types, txs, categories, transfers, "2026-06-01"), 900); assert.equal(accountBalance(account, types, txs, categories, transfers, "2026-06-02"), 1050); });
await test("舊帳戶不補日期，維持原算法", () => { assert.equal(accountBalance({ ...account, openingBalanceDate: undefined }, types, txs, categories, transfers), 1550); assert.equal(accountBalance({ ...account, openingBalanceDate: undefined }, types, txs, categories, transfers, "2026-05-31"), 1500); });
await test("歷史淨資產與配置不提早出現新帳戶", () => { assert.equal(netWorthAt([account], types, txs, categories, transfers, "2026-05-31"), 0); assert.equal(sumByAccountType([account], types, txs, categories, transfers, "2026-05-31").size, 0); assert.equal(accountActiveOn(account, "2026-06-01"), true); });
await test("交易後餘額略過開始日期前紀錄，保留原始收支資料", () => { const balances = transactionBalancesByAccount([account], types, txs, categories, transfers); assert.equal(balances.has("tx:1"), false); assert.equal(balances.get("tx:2"), 900); assert.equal(balances.get("transfer:4"), 1050); assert.equal(txs.length, 3); });
await test("負債帳戶仍使用正確的收支方向", () => { assert.equal(accountBalance({ ...account, accountTypeId: "debt" }, types, txs, categories, [], "2026-06-02"), 900); });
await test("未到開始日期的帳戶目前餘額為零", () => { assert.equal(accountBalance({ ...account, openingBalanceDate: "2999-01-01" }, types, [], categories, []), 0); });


await test("月份範圍取所有資料首尾，不受排序及無效日期影響", () => {
  assert.deepEqual(recordMonthBounds([{date:"2026-12-08"},{date:"2020-03-04"},{date:"invalid"},{date:"2026-02-30"}]), {earliestDate:"2020-03-04",latestDate:"2026-12-08",firstMonth:"2020-03",lastMonth:"2026-12"});
});
await test("無紀錄與新增較早紀錄會重新推導月份範圍", () => {
  assert.equal(recordMonthBounds([]).earliestDate,null);
  assert.equal(recordMonthBounds([{date:"2026-12-01"},{date:"2012-01-02"}]).firstMonth,"2012-01");
});

const originalFetch = globalThis.fetch;
const json = (data: unknown, status = 200, headers?: HeadersInit) => new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json", ...headers } });
try {
  await test("HTTP 與非 JSON 錯誤不當成成功", async () => {
    globalThis.fetch = async () => new Response("<html>server error</html>", { status: 500 });
    await assert.rejects(expenseFetch("/api/expenses/accounts"), ExpenseRequestError);
    globalThis.fetch = async () => json({ error: "API Key 無效" }, 401);
    await assert.rejects(expenseFetch("/api/expenses/ai/parse"), /API Key 無效/);
    globalThis.fetch = async () => json({ ok: true });
    await assert.rejects(expenseFetch("/api/expenses/accounts"), /回應不完整/);
  });
  await test("回應遺失後使用同一操作編號，成功後新操作換編號", async () => {
    const keys: (string | null)[] = []; let calls = 0;
    globalThis.fetch = async (_url, init) => { keys.push(new Headers(init?.headers).get("Idempotency-Key")); if (++calls === 1) throw new TypeError("network"); return json({ accounts: [] }); };
    const init = { method: "POST", body: JSON.stringify({ name: "retry-test" }) };
    await assert.rejects(expenseFetch("/api/expenses/accounts", init)); assert.equal(calls, 1);
    await expenseFetch("/api/expenses/accounts", init); await expenseFetch("/api/expenses/accounts", init);
    assert.equal(keys[0], keys[1]); assert.notEqual(keys[1], keys[2]); assert.ok(keys[0]);
  });
  await test("僅允許刪除使用中資料的確認衝突繼續處理", async () => {
    globalThis.fetch = async () => json({ inUseCount: 2 }, 409);
    assert.equal((await expenseFetch("/api/expenses/categories", { allowConflict: true })).status, 409);
    await assert.rejects(expenseFetch("/api/expenses/categories"));
  });
  await test("批次部分成功重試不重建已完成資料", async () => {
    const batch = createExpenseBatch(); const calls: string[] = []; let fail = true;
    globalThis.fetch = async (_url, init) => { const name = String(init?.body); calls.push(name); if (name === "second" && fail) return json({ error: "中斷" }, 503); return json({ categories: [{ name }] }); };
    await batch.fetch("/api/expenses/categories", { method: "POST", body: "first" });
    await assert.rejects(batch.fetch("/api/expenses/categories", { method: "POST", body: "second" }), /已有 1 筆完成/);
    fail = false;
    await batch.fetch("/api/expenses/categories", { method: "POST", body: "first" }); await batch.fetch("/api/expenses/categories", { method: "POST", body: "second" });
    assert.deepEqual(calls, ["first", "second", "second"]); assert.ok(await batch.latest()); batch.clear(); assert.equal(await batch.latest(), undefined);
  });
} finally { globalThis.fetch = originalFetch; }

// 只模擬操作收據集合；不連正式資料庫。
type Receipt = { _id: string; userId: ObjectId; fingerprint: string; state: string; response?: unknown; expiresAt?: Date };
const receipts = new Map<string, Receipt>();
const fakeDb = { collection: () => ({
  async insertOne(doc: Receipt) { if (receipts.has(doc._id)) throw Object.assign(new Error("duplicate"), { code: 11000 }); receipts.set(doc._id, doc); },
  async findOne(query: { _id: string }) { return receipts.get(query._id); },
  async updateOne(query: { _id: string }, update: { $set: Partial<Receipt> }) { Object.assign(receipts.get(query._id)!, update.$set); },
  async deleteOne(query: { _id: string }) { receipts.delete(query._id); },
}) } as unknown as Db;
const uid = new ObjectId();
await test("完成回應遺失後重試只回放，不重複寫入", async () => { let writes = 0; const action = async () => { writes++; return json({ accounts: ["created"] }); }; await executeMutationOnce(fakeDb, uid, "done", "same", action); const replay = await executeMutationOnce(fakeDb, uid, "done", "same", action); assert.equal(writes, 1); assert.equal(replay.headers.get("Idempotency-Replayed"), "true"); assert.deepEqual(await replay.json(), { accounts: ["created"] }); });
await test("同編號不同內容與不確定寫入結果阻擋重送", async () => { assert.equal((await executeMutationOnce(fakeDb, uid, "done", "different", async () => json({}))).status, 409); let writes = 0; const action = async () => { writes++; throw new Error("after write"); }; await executeMutationOnce(fakeDb, uid, "unknown", "same", action); assert.equal((await executeMutationOnce(fakeDb, uid, "unknown", "same", action)).status, 409); assert.equal(writes, 1); });
await test("並發的同筆操作只執行一次", async () => { let release!: () => void; const waiting = new Promise<void>(resolve => { release = resolve; }); const first = executeMutationOnce(fakeDb, uid, "pending", "same", async () => { await waiting; return json({ ok: true }); }); await new Promise(resolve => setTimeout(resolve, 0)); assert.equal((await executeMutationOnce(fakeDb, uid, "pending", "same", async () => json({}))).status, 409); release(); await first; });
await test("驗證錯誤及尚未寫草稿的模型錯誤可以重試", async () => { for (const [key, status] of [["invalid", 400], ["provider", 504]] as const) { await executeMutationOnce(fakeDb, uid, key, "same", async () => json({ error: "retry" }, status, { "Idempotency-Safe-Retry": "true" })); assert.equal((await executeMutationOnce(fakeDb, uid, key, "same", async () => json({ ok: true }))).status, 200); } });
await test("操作編號按帳號隔離", async () => { let writes = 0; await executeMutationOnce(fakeDb, new ObjectId(), "done", "same", async () => { writes++; return json({ ok: true }); }); assert.equal(writes, 1); });

const output = (items: unknown) => ({ status: "completed", output: [{ content: [{ type: "output_text", text: JSON.stringify({ items }) }] }] });
const valid = { categoryId: "food", accountId: "a", amount: 120, date: "2026-12-08", note: "午餐" };
await test("模型輸出只接受有效金額日期與現有分類帳戶", () => { const result = validateModelResponse(output([valid, { ...valid, categoryId: "foreign", accountId: "foreign" }]), new Set(["food"]), new Set(["a"])); assert.equal(result[0].amount, 120); assert.equal(result[0].state, "pending"); assert.equal(result[1].categoryId, null); assert.equal(result[1].accountId, undefined); for (const change of [{ amount: 0 }, { date: "2026-02-30" }, { amount: 1e13 }]) assert.throws(() => validateModelResponse(output([{ ...valid, ...change }]), new Set(["food"]), new Set(["a"])), AiParseError); });
await test("拒答、不完整與錯誤 JSON 不產生草稿", () => { for (const payload of [{ status: "incomplete", output: [] }, { status: "completed", output: [null] }, { status: "completed", output: [{ content: [{ type: "refusal" }] }] }, { status: "completed", output: [{ content: [{ type: "output_text", text: "{broken" }] }] }]) assert.throws(() => validateModelResponse(payload, new Set(), new Set()), AiParseError); });
await test("BYOK 僅送出已同意資料，Key 僅位於驗證標頭", async () => {
  const fakeKey = "unit-test-placeholder-not-a-real-key";
  const fetcher: typeof fetch = async (url, init) => {
    assert.equal(url, "https://api.openai.com/v1/responses"); assert.equal(new Headers(init?.headers).get("Authorization"), `Bearer ${fakeKey}`);
    const body = JSON.parse(String(init?.body)); const input = JSON.parse(body.input);
    assert.equal(body.store, false); assert.ok(body.text.format.strict); assert.equal(String(init?.body).includes(fakeKey), false);
    assert.deepEqual(Object.keys(input).sort(), ["accounts", "categories", "text", "timezone", "today"]);
    assert.deepEqual(input.accounts, [{ id: "a", name: "測試錢包" }]); assert.equal(input.text, "午餐120");
    return json(output([valid]));
  };
  const result = await parseWithOpenAI({ text: "午餐120", apiKey: fakeKey, categories, accounts: [account], today: "2026-12-08", fetcher }); assert.equal(result.items.length, 1);
});
await test("BYOK 額度、Key 與網路錯誤保留可讀訊息，不自動改內建", async () => { for (const status of [401, 403, 429, 500]) await assert.rejects(parseWithOpenAI({ text: "午餐120", apiKey: "test-placeholder", categories, accounts: [account], today: "2026-12-08", fetcher: async () => json({ error: "provider" }, status) }), AiParseError); await assert.rejects(parseWithOpenAI({ text: "午餐120", apiKey: "test-placeholder", categories, accounts: [], today: "2026-12-08", fetcher: async () => { throw new TypeError("network"); } }), /輸入已保留/); });
console.log(`全部通過：${passed} 組行為檢查（純函式與模擬回應；無真實 Key、外部模型請求或正式帳戶寫入）`);
