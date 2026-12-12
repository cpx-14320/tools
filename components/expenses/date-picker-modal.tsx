"use client";

import { datePickerYearBounds, type DatePickerPurpose } from "@/lib/expenses/month-records";
import { useOptionalDateFilter } from "./date-filter-context";
import { todayInTaipei } from "@/lib/expenses/date-filter";
import { useState } from "react";
import { Modal, ModalFooter } from "./modal";
import {
  CalendarGrid,
  CalendarHeader,
  MonthGrid,
  YearGrid,
  dayButtonClass,
  daysInMonth,
  pad2,
  parseISO,
  shiftMonth,
  toISO,
} from "./calendar";

export type DateGranularity = "day" | "month" | "year";
export type { DatePickerPurpose } from "@/lib/expenses/month-records";

type View = "year" | "month" | "day";

/** 記帳本共用日期／月份選擇器——標題列的「年」「月」都可以個別點開單獨切換（年份跳
 *  列表選、月份跳 12 格選），不用只能靠 ‹ › 一格一格翻；年/月/日都是圖形選擇，沒有
 *  原生數字輸入框。月曆本身的零件（年份格、月份格、標題列、日期格）跟區間選擇器
 *  共用同一份，見 calendar.tsx。 */
export function DatePickerModal({
  open,
  granularity = "day",
  purpose = "entry",
  initial,
  onClose,
  onSave,
  earliestRecordDate,
  earliestRecordLabel = "最早收支紀錄",
  emptyRecordLabel = "目前尚無收支紀錄",
}: {
  open: boolean;
  granularity?: DateGranularity;
  purpose?: DatePickerPurpose;
  initial: string;
  earliestRecordDate?: string | null;
  earliestRecordLabel?: string;
  emptyRecordLabel?: string;
  onClose: () => void;
  onSave: (value: string) => void;
}) {
  const parsed = parseISO(initial);
  const [year, setYear] = useState(parsed.year);
  const [month, setMonth] = useState(parsed.month);
  const [day, setDay] = useState(parsed.day);
  const [view, setView] = useState<View>(granularity);

  const context = useOptionalDateFilter();
  const firstRecord = earliestRecordDate === undefined ? context?.earliestRecordDate ?? null : earliestRecordDate;
  const yearBounds = datePickerYearBounds(purpose, firstRecord);
  const minSelectableYear = yearBounds.minYear;
  const todayStr = todayInTaipei();

  function changeMonth(delta: number) {
    const next = shiftMonth(year, month, delta);
    if (next.year < minSelectableYear || next.year > yearBounds.maxYear) return;
    setYear(next.year);
    setMonth(next.month);
    // 原本選的是 31 號、翻到只有 30 天的月份時要往回夾，不然會產生不存在的日期。
    setDay((d) => Math.min(d, daysInMonth(next.year, next.month)));
  }

  function pickYear(y: number) {
    setYear(y);
    setDay(d => Math.min(d, daysInMonth(y, month)));
    setView(granularity);
  }

  function pickMonth(m: number) {
    setMonth(m);
    setDay((d) => Math.min(d, daysInMonth(year, m)));
    setView(granularity === "month" ? "month" : "day");
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={granularity === "year" ? "選擇年份" : granularity === "month" ? "選擇月份" : "選擇日期"}
      footer={
        <ModalFooter
          onClose={onClose}
          onConfirm={() => onSave(granularity === "year" ? String(year) : granularity === "month" ? `${year}-${pad2(month)}` : toISO(year, month, day))}
        />
      }
    >
      <div className="flex flex-col items-center gap-4">
        {view === "year" ? (
          <YearGrid year={year} onSelect={pickYear} {...yearBounds} scrollToBottom={purpose === "entry"} />
        ) : granularity === "month" || view === "month" ? (
          <MonthGrid year={year} month={month} onSelectYear={() => setView("year")} onSelectMonth={pickMonth} />
        ) : (
          <>
            <CalendarHeader
              year={year}
              month={month}
              prevDisabled={shiftMonth(year, month, -1).year < minSelectableYear}
              nextDisabled={shiftMonth(year, month, 1).year > yearBounds.maxYear}
              onPrev={() => changeMonth(-1)}
              onNext={() => changeMonth(1)}
              onSelectYear={() => setView("year")}
              onSelectMonth={() => setView("month")}
            />
            <CalendarGrid
              year={year}
              month={month}
              renderDay={(d, iso) => (
                <button type="button" onClick={() => setDay(d)} className={dayButtonClass({ selected: d === day, today: iso === todayStr })}>
                  {d}
                </button>
              )}
            />
          </>
        )}
      </div>
      {granularity === "month" && (
        <div className="flex items-center justify-between gap-2 text-xs text-[#9C94C4]">
          {(earliestRecordDate !== undefined || context) && <span className="whitespace-nowrap">{firstRecord ? `${earliestRecordLabel}：${firstRecord.slice(0, 7).replace("-", "/")}` : emptyRecordLabel}</span>}
          <div className="ml-auto flex shrink-0 items-center gap-2">
            {firstRecord ? <button type="button" className="underline underline-offset-2" onClick={() => { const first = parseISO(firstRecord); setYear(first.year); setMonth(first.month); setDay(first.day); setView("month"); }}>最早月份</button> : <span />}
            <button type="button" className="shrink-0 underline underline-offset-2" onClick={() => { const current = parseISO(todayInTaipei()); setYear(current.year); setMonth(current.month); setDay(current.day); setView("month"); }}>當前月份</button>
          </div>
        </div>
      )}
    </Modal>
  );
}
