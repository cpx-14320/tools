"use client";

import type { ReactNode } from "react";
import { recordYearBounds } from "@/lib/expenses/month-records";
import { tabActiveSolid, modalAccent } from "./theme";

/** 日期選擇器共用的那一套月曆零件——單日選擇（DatePickerModal）跟區間選擇
 *  （DateRangePickerModal）本來各自複製了一份一模一樣的常數、日期算式、年份格、
 *  月份格、月份導覽列跟日期格排版，只有「每一格怎麼上色」不一樣。共用的部分集中在
 *  這裡，不一樣的那一塊交給呼叫端用 renderDay 自己決定。 */

export const WEEKDAYS = ["日", "一", "二", "三", "四", "五", "六"];
export const MONTHS = ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"];

export function pad2(n: number): string {
  return String(n).padStart(2, "0");
}

export function daysInMonth(year: number, month: number): number {
  return new Date(year, month, 0).getDate();
}

/** 該月 1 號是星期幾（0=日...6=六），用來算月曆格子前面要留幾個空白。 */
export function firstWeekday(year: number, month: number): number {
  return new Date(year, month - 1, 1).getDay();
}

export function toISO(year: number, month: number, day: number): string {
  return `${year}-${pad2(month)}-${pad2(day)}`;
}

/** 解析 `YYYY-MM-DD`；空字串或缺的欄位一律退回「今天」。
 *
 *  每一段都要大於 0 才算數，不能只看 Number.isFinite——`Number("")` 是 0 而不是 NaN，
 *  所以空字串（例如存錢目標那種「可不填」的日期）會被當成西元 0 年，年份格就會列出
 *  0 年前後那十幾年。 */
export function parseISO(value: string) {
  const [y, m, d] = value.split("-").map(Number);
  const now = new Date();
  const ok = (n: number) => Number.isFinite(n) && n > 0;
  return {
    year: ok(y) ? y : now.getFullYear(),
    month: ok(m) ? m : now.getMonth() + 1,
    day: ok(d) ? d : now.getDate(),
  };
}

/** 月曆格子的內容：前面補幾個 null 當空白，後面才是 1～月底。 */
export function monthCells(year: number, month: number): (number | null)[] {
  return [...Array(firstWeekday(year, month)).fill(null), ...Array.from({ length: daysInMonth(year, month) }, (_, i) => i + 1)];
}

/** 往前／往後翻一個月，跨年自動進位。 */
export function shiftMonth(year: number, month: number, delta: number): { year: number; month: number } {
  const next = new Date(year, month - 1 + delta, 1);
  return { year: next.getFullYear(), month: next.getMonth() + 1 };
}

/** 所有日期使用同一份年份格；上下限由查詢／新增編輯的共用規則提供。 */
function scrollYearGridToBottom(node: HTMLDivElement | null) {
  if (node) node.scrollTop = node.scrollHeight;
}

export function YearGrid({ year, onSelect, minYear, maxYear, scrollToBottom = false }: { year: number; onSelect: (year: number) => void; minYear?: number; maxYear?: number; scrollToBottom?: boolean }) {
  const fallback = recordYearBounds();
  const start = minYear ?? fallback.minYear;
  const end = maxYear ?? fallback.maxYear;
  const years = Array.from({ length: Math.max(0, end - start + 1) }, (_, i) => start + i);
  return (
    <div className="w-full">
      <div ref={scrollToBottom ? scrollYearGridToBottom : undefined} className="max-h-[320px] overflow-y-auto"><div className="grid grid-cols-4 gap-2">
        {years.map((y) => (
          <button
            key={y}
            type="button"
            onClick={() => onSelect(y)}
            className={`rounded-xl py-2.5 text-sm font-medium transition-colors ${
              y === year ? tabActiveSolid : "text-[#4A3B7C] hover:bg-[#EFEAFC]"
            }`}
          >
            {y}
          </button>
        ))}
      </div></div>
    </div>
  );
}

/** 12 個月份格——月份篩選器跟日期選擇器點月份切換過來的子畫面共用同一個。 */
export function MonthGrid({
  year,
  month,
  onSelectYear,
  onSelectMonth,
}: {
  year: number;
  month: number;
  onSelectYear: () => void;
  onSelectMonth: (month: number) => void;
}) {
  const now = new Date();
  return (
    <>
      <div className="flex w-full items-center justify-center gap-1.5">
        <button type="button" onClick={onSelectYear} className="rounded-full px-3 py-1 text-base font-medium text-[#4A3B7C] hover:bg-[#EFEAFC]">
          {year} ▾
        </button>
      </div>
      <div className="grid w-full grid-cols-4 gap-2">
        {MONTHS.map((label, i) => {
          const m = i + 1;
          const isSelected = m === month;
          const isCurrent = year === now.getFullYear() && m === now.getMonth() + 1;
          return (
            <button
              key={m}
              type="button"
              onClick={() => onSelectMonth(m)}
              className={`rounded-xl py-2.5 text-sm font-medium transition-colors ${
                isSelected ? tabActiveSolid : isCurrent ? `bg-[#EFEAFC] ${modalAccent.text}` : "text-[#4A3B7C] hover:bg-[#EFEAFC]"
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>
    </>
  );
}

/** 月曆標題列：‹ 2026年 10月 ›。年份一定可以點開年份格；月份給了 onSelectMonth 就也能
 *  點開月份格——單日選擇器跟區間選擇器都給，兩邊都靠這一列直接跳到任意年月，不用靠
 *  ‹ › 一格一格翻（區間選擇器因此省掉了上面那條起訖摘要列）。不給就只是純文字。 */
export function CalendarHeader({
  year,
  month,
  onPrev,
  onNext,
  onSelectYear,
  onSelectMonth,
  prevDisabled = false,
  nextDisabled = false,
}: {
  year: number;
  month: number;
  prevDisabled?: boolean;
  nextDisabled?: boolean;
  onPrev: () => void;
  onNext: () => void;
  onSelectYear: () => void;
  onSelectMonth?: () => void;
}) {
  return (
    <div className="flex w-full items-center justify-between">
      <button
        type="button"
        onClick={onPrev}
        disabled={prevDisabled}
        aria-label="上個月"
        className="grid size-8 shrink-0 place-items-center rounded-full text-[#9A82C8] hover:bg-[#F3EFFC] disabled:pointer-events-none disabled:opacity-40"
      >
        ‹
      </button>
      <div className="flex items-center gap-1">
        <button type="button" onClick={onSelectYear} className="rounded-full px-2 py-1 text-base font-medium text-[#4A3B7C] hover:bg-[#EFEAFC]">
          {year}年
        </button>
        {onSelectMonth ? (
          <button type="button" onClick={onSelectMonth} className="rounded-full px-2 py-1 text-base font-medium text-[#4A3B7C] hover:bg-[#EFEAFC]">
            {month}月
          </button>
        ) : (
          <span className="text-base font-medium text-[#4A3B7C]">{month}月</span>
        )}
      </div>
      <button
        type="button"
        onClick={onNext}
        disabled={nextDisabled}
        aria-label="下個月"
        className="grid size-8 shrink-0 place-items-center rounded-full text-[#9A82C8] hover:bg-[#F3EFFC] disabled:pointer-events-none disabled:opacity-40"
      >
        ›
      </button>
    </div>
  );
}

/** 星期標題＋日期格排版。每一格長什麼樣子由 renderDay 決定——單日選擇是一顆圓鈕，
 *  區間選擇要在圓鈕外面再包一層連成色塊的底，兩種差太多，不硬塞成同一套樣式參數。 */
export function CalendarGrid({ year, month, renderDay }: { year: number; month: number; renderDay: (day: number, iso: string) => ReactNode }) {
  return (
    <div className="grid w-full grid-cols-7 gap-y-1.5">
      {WEEKDAYS.map((w) => (
        <span key={w} className="text-center text-xs font-medium text-[#9C94C4]">
          {w}
        </span>
      ))}
      {monthCells(year, month).map((d, i) =>
        d === null ? <span key={`blank-${i}`} className="h-9" /> : <div key={d}>{renderDay(d, toISO(year, month, d))}</div>,
      )}
    </div>
  );
}

/** 共用的「一天」圓鈕樣式——選中紫底白字（跟報表分頁、篩選膠囊同一個 tabActiveSolid）、
 *  今天淡紫底紫字、其他則是一般字色。 */
export function dayButtonClass({ selected, today }: { selected: boolean; today: boolean }): string {
  return `mx-auto grid size-9 place-items-center rounded-full text-sm  transition-colors ${
    selected ? tabActiveSolid : today ? `bg-[#EFEAFC] ${modalAccent.text}` : "text-[#4A3B7C] hover:bg-[#EFEAFC]"
  }`;
}
