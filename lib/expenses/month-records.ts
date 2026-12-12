import { isValidISODate } from "./csv";
import { todayInTaipei } from "./date-filter";

/** 以實際載入的全部收支判定首尾，不依目前篩選或輸入順序。 */
export function recordMonthBounds(records: readonly { date: string }[]) {
  const dates = records.map(record => record.date).filter(date => isValidISODate(date)).sort();
  const earliestDate = dates[0] ?? null;
  const latestDate = dates[dates.length - 1] ?? null;
  return { earliestDate, latestDate, firstMonth: earliestDate?.slice(0, 7) ?? null, lastMonth: latestDate?.slice(0, 7) ?? null };
}

/** 查詢年份的唯一規則，以台灣當前年份為基準。 */
export function recordYearBounds(earliestDate?: string | null, today = todayInTaipei()) {
  const currentYear = Number(today.slice(0, 4));
  const maxYear = currentYear + 2;
  const firstYear = earliestDate && isValidISODate(earliestDate) ? Number(earliestDate.slice(0, 4)) : currentYear - 2;
  return { minYear: Math.min(firstYear, maxYear), maxYear };
}

export type DatePickerPurpose = "entry" | "filter";

/** 外觀與選擇方式共用：新增／編輯從2000年起，查詢依最早資料。 */
export function datePickerYearBounds(purpose: DatePickerPurpose, earliestDate?: string | null, today = todayInTaipei()) {
  const bounds = recordYearBounds(earliestDate, today);
  return { ...bounds, minYear: purpose === "entry" ? 2000 : bounds.minYear };
}
