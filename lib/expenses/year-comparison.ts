/** 每年從零累計；未到月份保留 null，零與負結餘照常計算。 */
export function cumulativeMonthlyValues(values: readonly (number | null)[]): (number | null)[] {
  let total = 0;
  return values.map((value) => value === null ? null : (total += value));
}

/** 累積欄取最後有效值，避免把同一筆結餘重複加總；一般月數字仍逐月加總。 */
export function yearValuesTotal(values: readonly (number | null)[], cumulative = false): number | null {
  const recorded = values.filter((value): value is number => value !== null);
  if (recorded.length === 0) return null;
  return cumulative ? recorded[recorded.length - 1] : recorded.reduce((sum, value) => sum + value, 0);
}
