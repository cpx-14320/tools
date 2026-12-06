/** CSV 純函式回歸：不連資料庫、不讀寫正式帳號。 */
import assert from "node:assert/strict";
import { transactionsToCSV, parseTransactionsCSV, type CategoryLookupItem } from "../lib/expenses/csv";

const categories: CategoryLookupItem[] = [
  { id: "expense-other", name: "其他", kind: "支出" },
  { id: "income-other", name: "其他", kind: "收入" },
  { id: "expense-food", name: "飲食", kind: "支出" },
  { id: "expense-lunch", name: "午餐", parentId: "expense-food", kind: "支出" },
  { id: "expense-parent", name: "同名主類", kind: "支出" },
  { id: "expense-child", name: "同名細項", parentId: "expense-parent", kind: "支出" },
  { id: "income-parent", name: "同名主類", kind: "收入" },
  { id: "income-child", name: "同名細項", parentId: "income-parent", kind: "收入" },
];
const accounts = [{ id: "cash", name: "測試錢包" }];
const header = "日期,分類,金額,備註,明細,帳戶,收支類型\n";
const oldHeader = "日期,分類,金額,備註,明細,帳戶\n";
const parse = (csv: string) => parseTransactionsCSV(csv, categories, accounts);
let passed = 0;
function check(label: string, run: () => void) { run(); passed++; console.log("通過：" + label); }

check("同名收入與支出匯出後能回讀原分類", () => {
  const csv = transactionsToCSV([
    { date: "2026-12-07", categoryId: "expense-other", amount: 12 },
    { date: "2026-12-07", categoryId: "income-other", amount: 25 },
  ], categories);
  const result = parse(csv);
  assert.equal(result.validCount, 2);
  assert.deepEqual(result.results.map(r => r.transaction?.categoryId), ["expense-other", "income-other"]);
});
check("收入與支出完整路徑也同名時仍能對應", () => {
  const csv = transactionsToCSV([
    { date: "2026-12-07", categoryId: "expense-child", amount: 12 },
    { date: "2026-12-07", categoryId: "income-child", amount: 25 },
  ], categories);
  assert.deepEqual(parse(csv).results.map(r => r.transaction?.categoryId), ["expense-child", "income-child"]);
});
check("舊六欄 CSV 的唯一分類仍可匯入", () => {
  assert.equal(parse(oldHeader + "2026-12-07,飲食 › 午餐,12,午餐,,").results[0].transaction?.categoryId, "expense-lunch");
});
check("舊四欄 CSV 仍可匯入", () => {
  assert.equal(parse("日期,分類,金額,備註\n2026-12-07,午餐,12,舊檔").validCount, 1);
});
check("舊同名主分類不隨機對應，提示補收支類型", () => {
  const result = parse(oldHeader + "2026-12-07,其他,12,,,");
  assert.equal(result.invalidCount, 1);
  assert.match(result.results[0].error ?? "", /收支類型/);
});
check("舊同名完整路徑不會默默匯到第一個", () => {
  const result = parse(oldHeader + "2026-12-07,同名主類 › 同名細項,12,,,");
  assert.equal(result.invalidCount, 1);
  assert.match(result.results[0].error ?? "", /收支類型/);
});
check("不接受錯誤收支類型", () => {
  assert.equal(parse(header + "2026-12-07,午餐,12,,,,轉帳").invalidCount, 1);
});
check("收支類型不符時不匯入其他種類", () => {
  assert.equal(parse(header + "2026-12-07,午餐,12,,,,收入").invalidCount, 1);
});
check("空白類型欄維持舊檔相容", () => {
  assert.equal(parse(header + "2026-12-07,午餐,12,,,,").validCount, 1);
});
check("逗號、引號與換行備註完整往返", () => {
  const note = '備註,"引號"\n第二行';
  const csv = transactionsToCSV([{ date: "2026-12-07", categoryId: "expense-lunch", amount: 12, note }], categories);
  assert.equal(parse(csv).results[0].transaction?.note, note);
});
check("錯誤日期不阻擋其他正常列", () => {
  const result = parse(header + "2026-12-07,午餐,12,,,,支出\n2026-99-99,午餐,12,,,,支出");
  assert.equal(result.validCount, 1);
  assert.equal(result.invalidCount, 1);
});
check("拒絕 Infinity 金額", () => {
  assert.equal(parse(header + "2026-12-07,午餐,Infinity,,,,支出").invalidCount, 1);
});
check("帳戶與明細淨額完整往返", () => {
  const breakdown = [{ label: "原額", kind: "加項" as const, amount: 6 }, { label: "折扣", kind: "扣項" as const, amount: 1 }];
  const csv = transactionsToCSV([{ date: "2026-12-07", categoryId: "expense-lunch", amount: 5, accountId: "cash", breakdown }], categories, accounts);
  const result = parse(csv).results[0];
  assert.equal(result.transaction?.accountId, "cash");
  assert.deepEqual(result.transaction?.breakdown, breakdown);
});
console.log(`CSV 回歸：${passed} 項通過`);
