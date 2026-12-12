"use client";

import { useSearchParams } from "next/navigation";
import { createContext, useContext, useState, type ReactNode } from "react";
import { defaultCompareSetting, defaultDateFilter, type CompareSetting, type DateFilter } from "@/lib/expenses/date-filter";
import { isValidYearMonth } from "@/lib/expenses/budgets";

const DateFilterContext = createContext<{
  earliestRecordDate: string | null;
  filter: DateFilter;
  setFilter: (f: DateFilter) => void;
  /** 「跟哪一段比」——跟 filter 分開存，切換看的月份時不會把比較基準也重設掉。 */
  compare: CompareSetting;
  setCompare: (c: CompareSetting) => void;
} | null>(null);

/** 報表／消費紀錄／帳戶明細共用同一個日期篩選器跟比較基準，切一次幾頁都跟著換。
 *
 *  兩個都只在這次造訪期間共用，不跨重新整理記憶：
 *
 *  - 日期：每次重新打開記帳本都從「當月」開始。記帳本問的是「我這個月花得怎麼樣」，
 *    上次臨時切去看 2025/03 或「全部」之後就一直停在那裡的話，下次打開看到的數字不是
 *    當下的狀況，很容易誤判。要回去看別的月份，日期膠囊隨時能切。
 *  - 比較基準：每次重新打開都回到「不比較」。「跟上一期比」是看報表時臨時起意的一個
 *    動作，不是一種長期偏好——記著的話，下次只是想看這個月花多少，畫面上卻又自己冒出
 *    一排 ▲／▼，而且看不出那是上次留下來的設定。要比就按標題旁邊那顆按鈕。
 *
 *  （這裡刻意完全不碰 localStorage：之前比較基準是記起來的，結果就是「改了預設值卻對
 *  已經選過的人沒效果」這種說不清楚的狀態。）
 *
 *  網址上的 ?month=YYYY-MM 是例外，而且刻意在這裡讀、不在用到篩選器的那一頁讀：首頁的
 *  預算卡／收入來源「查看全部」會帶這個參數過去，把篩選器切到跟卡片同一個月，不然首頁
 *  顯示的是 10 月、進去卻停在當月，兩邊數字對不起來。
 *
 *  本來是消費紀錄頁在 useEffect 裡 setFilter，但那是**算繪完才跑**的：伺服器先吐出當月
 *  （11 月）的畫面，瀏覽器接手後才切成 10 月，使用者會實際看到數字閃一次。在這裡當成
 *  useState 的初始值讀，伺服器那一輪就已經是 10 月，從頭到尾只有一個畫面。 */
/** `YYYY-MM` → 那個月的篩選器；不是合法的月份就回 null。 */
function monthFilterOf(yearMonth: string): DateFilter | null {
  if (!isValidYearMonth(yearMonth)) return null;
  const [year, month] = yearMonth.split("-").map(Number);
  return { ...defaultDateFilter(), mode: "month", year, month };
}

export function DateFilterProvider({ children, earliestRecordDate = null }: { children: ReactNode; earliestRecordDate?: string | null }) {
  const requestedMonth = useSearchParams().get("month") ?? "";
  const [filter, setFilter] = useState<DateFilter>(() => monthFilterOf(requestedMonth) ?? defaultDateFilter());

  // 記住「上一次套過的 ?month」，網址換了就再套一次。
  //
  // 上面那個 useState 初始值只在這個 Provider 挂載時跑一次，而它在 (workspace) 的
  // layout 裡（ExpensesShell）——從首頁點「查看全部」跳到明細頁是客戶端路由切換，
  // layout 不會重新挂載，初始值也就不會再跑。結果是首頁翻到 2026/10 、點進去卻
  // 停在 11 月，只有直接輸網址或重新整理才會對——也就是這段註解本來要解決的問題。
  //
  // 修法是在算繪當中比對、當場 setState（React 官方的「依 props 調整 state」寫法），
  // 不是放進 useEffect：effect 是畫完才跑的，使用者會看到數字先出現 11 月再跳成 10 月。
  //
  // 網址沒帶 ?month（底部導覽列切頁、回首頁）時只更新記錄、不動篩選器：幾個頁共用
  // 同一個期間是故意的（見上面的說明）。順便讓下一次帶著同一個月進來時又會生效。
  const [appliedMonth, setAppliedMonth] = useState(requestedMonth);
  if (requestedMonth !== appliedMonth) {
    setAppliedMonth(requestedMonth);
    const requested = monthFilterOf(requestedMonth);
    if (requested) setFilter(requested);
  }
  const [compare, setCompare] = useState<CompareSetting>(defaultCompareSetting);

  return <DateFilterContext.Provider value={{ earliestRecordDate, filter, setFilter, compare, setCompare }}>{children}</DateFilterContext.Provider>;
}

/** 日期欄位也能在獨立展示頁使用；沒有帳本容器時由日期用途決定預設年份範圍。 */
export function useOptionalDateFilter() {
  return useContext(DateFilterContext);
}

export function useDateFilter() {
  const ctx = useOptionalDateFilter();
  if (!ctx) throw new Error("useDateFilter must be used inside DateFilterProvider");
  return ctx;
}
