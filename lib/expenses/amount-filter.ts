/** 金額篩選的草稿驗證；空白代表不限，不改變有效條件或交易原值。 */
export function amountRangeError(min: string, max: string): string | null {
  const hasMin = min.trim() !== "", hasMax = max.trim() !== "";
  const lower = Number(min), upper = Number(max);
  if ((hasMin && (!Number.isFinite(lower) || lower < 0)) || (hasMax && (!Number.isFinite(upper) || upper < 0))) return "請輸入大於或等於 0 的金額";
  if (hasMin && hasMax && lower > upper) return "最低金額不能大於最高金額";
  return null;
}
