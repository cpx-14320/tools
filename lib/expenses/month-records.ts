import { isValidISODate } from "./csv";

/** 以實際載入的全部收支判定首尾，不依目前篩選或輸入順序。 */
export function recordMonthBounds(records: readonly { date: string }[]) {
  const dates = records.map(record => record.date).filter(date => isValidISODate(date)).sort();
  const earliestDate = dates[0] ?? null;
  const latestDate = dates[dates.length - 1] ?? null;
  return { earliestDate, latestDate, firstMonth: earliestDate?.slice(0, 7) ?? null, lastMonth: latestDate?.slice(0, 7) ?? null };
}
