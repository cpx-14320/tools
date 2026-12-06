/** 台北日期邊界回歸，不需要 MongoDB，也不建立或刪除帳號。 */
import assert from "node:assert/strict";
import { todayInTaipei } from "../lib/expenses/date-filter";

const cases: [string, string, string][] = [
  ["午夜前", "2026-12-06T15:59:59Z", "2026-12-06"],
  ["午夜換日", "2026-12-06T16:00:00Z", "2026-12-07"],
  ["凌晨仍是台北當日", "2026-12-06T20:00:00Z", "2026-12-07"],
  ["跨年", "2026-12-31T16:00:00Z", "2027-01-01"],
  ["閏日", "2028-02-28T16:00:00Z", "2028-02-29"],
  ["閏日結束", "2028-02-29T16:00:00Z", "2028-03-01"],
];
for (const [label, instant, expected] of cases) {
  assert.equal(todayInTaipei(new Date(instant)), expected, label);
  console.log("通過：" + label);
}
console.log("台北日期邊界：6 項通過");
