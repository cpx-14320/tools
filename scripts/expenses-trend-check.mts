/** 純日期／趨勢回歸，不讀寫資料庫。 */
import assert from "node:assert/strict";
import { trendPeriods, trendByPeriod, type TransactionDTO } from "../lib/expenses/transactions";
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
console.log(`趨勢期間：${passed} 項通過`);
