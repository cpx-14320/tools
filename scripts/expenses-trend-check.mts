/** 純日期／趨勢回歸，不讀寫資料庫。 */
import assert from "node:assert/strict";
import { trendPeriods, trendByPeriod, monthlyTotals, type TransactionDTO } from "../lib/expenses/transactions";
import { cumulativeMonthlyValues, yearValuesTotal } from "../lib/expenses/year-comparison";
import type { CategoryDTO } from "../lib/expenses/categories";
let passed = 0;
const anchor = new Date(2012, 11, 31);
for (const [count, start] of [[3, "2010-01-01"], [5, "2008-01-01"], [10, "2003-01-01"]] as const) {
  const points = trendPeriods("year", count, anchor);
  assert.equal(points[0].start, start);
  assert.equal(points.at(-1)?.end, "2012-12-31");
  assert.equal(points.length, count);
  passed++;
}
const categories = [{ id: "income", kind: "收入", name: "薪水", icon: "", color: "a" }] as CategoryDTO[];
const transactions = [
  { id: "old", categoryId: "income", date: "2012-05-01", amount: 10 },
  { id: "recent", categoryId: "income", date: "2024-05-01", amount: 999 },
] as TransactionDTO[];
const points = trendByPeriod(transactions, categories, "收入", "year", 3, anchor);
assert.equal(points.at(-1)?.total, 10); passed++;
assert.equal(points.reduce((sum, p) => sum + p.total, 0), 10); passed++;
assert.ok(trendByPeriod(transactions.slice(1), categories, "收入", "year", 10, anchor).every(p => p.total === 0 && p.byCategory.length === 0)); passed++;
assert.equal(trendPeriods("month", 3, new Date(2012, 1, 29)).at(-1)?.end, "2012-02-29"); passed++;
assert.equal(trendPeriods("day", 3, new Date(2012, 0, 1))[0].start, "2011-12-30"); passed++;
assert.equal(trendPeriods("week", 1, new Date(2012, 11, 31))[0].end, "2013-01-06"); passed++;
// 累積結餘以交易流量計算；未指定帳戶仍計入，轉帳與期初餘額不屬於此資料集。
const annualCategories = [
  { id: "salary", kind: "收入", name: "薪水" },
  { id: "food", kind: "支出", name: "飲食" },
] as CategoryDTO[];
const annualTransactions = [
  { id: "last", categoryId: "salary", date: "2025-12-01", amount: 9000 },
  { id: "jan", categoryId: "salary", date: "2026-01-02", amount: 1000 },
  { id: "feb", categoryId: "salary", date: "2026-02-02", amount: 2000 },
  { id: "mar", categoryId: "food", date: "2026-03-01", amount: 500 },
  { id: "future-day", categoryId: "salary", date: "2026-03-14", amount: 99999 },
  { id: "future-month", categoryId: "salary", date: "2026-04-01", amount: 88888 },
] as TransactionDTO[];
function annualBalances(year: number, today: string) {
  const income = monthlyTotals(annualTransactions, annualCategories, "收入", year, today);
  const expense = monthlyTotals(annualTransactions, annualCategories, "支出", year, today);
  return income.map((value, i) => value === null ? null : value - (expense[i] ?? 0));
}
const monthly = annualBalances(2026, "2026-03-13");
const cumulative = cumulativeMonthlyValues(monthly);
assert.deepEqual(cumulative, [1000, 3000, 2500, ...Array(9).fill(null)]); passed++;
assert.equal(yearValuesTotal(cumulative, true), 2500); passed++;
assert.equal(yearValuesTotal(monthly), 2500); passed++;
assert.equal(cumulativeMonthlyValues(annualBalances(2025, "2026-03-13"))[11], 9000); passed++;
assert.equal(cumulative[0], 1000); passed++; // 新的一年不帶入前一年9000。
assert.deepEqual(cumulativeMonthlyValues(annualBalances(2027, "2026-03-13")), Array(12).fill(null)); passed++;
assert.equal(yearValuesTotal(Array(12).fill(null), true), null); passed++;
assert.equal(yearValuesTotal([1000, 0, null], true), 0); passed++;
assert.equal(yearValuesTotal([1000, -500, null], true), -500); passed++;
assert.equal(yearValuesTotal(cumulativeMonthlyValues(Array(12).fill(1000)), true), 12000); passed++;
assert.equal(yearValuesTotal(Array(12).fill(1000)), 12000); passed++;
assert.deepEqual(monthlyTotals([], annualCategories, "收入", 2026, "2026-03-13"), [0, 0, 0, ...Array(9).fill(null)]); passed++;
assert.equal(monthlyTotals(annualTransactions, annualCategories, "收入", 2026, "2026-03-14")[2], 99999); passed++;
console.log(`趨勢期間與年度累積結餘：${passed} 項通過`);
