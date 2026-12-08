"use client";

import { useRef, type ReactNode } from "react";
import type { TrendPoint } from "@/lib/expenses/transactions";
import { categoryColorHex } from "@/lib/expenses/categories";
import { colors, deltaDirectionColor } from "./theme";

const CHART_HEIGHT = 160;
/** 每一期（一根長條＋底下的標籤）至少佔多寬。
 *
 *  近 12／24 期時六分之一的寬度只剩十幾 px，底下的「▲225%」「2026/08」會被截成
 *  「▲2…」，等於那一行白寫了。給每一欄一個下限、整張圖改成可以左右捲，期數再多也
 *  讀得完整——48px 是 text-[10px] 裝得下「▲225%」的寬度（五個字元 + 箭頭）。 */
const MIN_COLUMN_WIDTH = 48;

/** 圖表的捲動外殼：期數多到塞不下就左右捲，塞得下時 `min-w-full` 讓它照常撐滿整列
 *  （不會因為改成 inline 排版就縮成內容寬度）。長條那排跟底下的標籤排在同一個捲動容器
 *  裡，兩排才會一起移動、永遠對齊。 */
function ChartScroller({ children }: { children: ReactNode }) {
  const drag = useRef({ pointer: -1, startX: 0, scrollLeft: 0, moved: false });
  return (
    <div className="no-scrollbar -mx-1 cursor-grab overflow-x-auto px-1 select-none active:cursor-grabbing"
      onPointerDown={(event) => {
        if (event.pointerType !== "mouse" || event.button !== 0) return;
        drag.current = { pointer: event.pointerId, startX: event.clientX, scrollLeft: event.currentTarget.scrollLeft, moved: false };
      }}
      onPointerMove={(event) => {
        const state = drag.current;
        if (state.pointer !== event.pointerId) return;
        if (event.buttons !== 1) { state.pointer = -1; return; }
        const distance = event.clientX - state.startX;
        if (!state.moved && Math.abs(distance) < 5) return;
        if (!state.moved) event.currentTarget.setPointerCapture(event.pointerId);
        state.moved = true;
        event.currentTarget.scrollLeft = state.scrollLeft - distance;
      }}
      onPointerUp={() => { drag.current.pointer = -1; }}
      onPointerCancel={() => { drag.current.pointer = -1; drag.current.moved = false; }}
      onClickCapture={(event) => {
        if (!drag.current.moved) return;
        event.preventDefault();
        event.stopPropagation();
        drag.current.moved = false;
      }}
    >
      <div className="w-max min-w-full">
        {children}
      </div>
    </div>
  );
}
// 長條上方那行金額佔掉的高度，長條本身要扣掉這段才不會頂出容器外。
const VALUE_LABEL_HEIGHT = 16;
const BAR_AREA = CHART_HEIGHT - VALUE_LABEL_HEIGHT;

/** 長條上方直接標金額——手機沒有滑鼠可以 hover 看 title，不標的話根本讀不出每根多少。
 *  欄位很窄（六期並排大概一欄 50px），完整的「NT$ 45,000」塞不下，所以萬元以上改用
 *  「4.5萬」這種縮寫，小數點後多餘的 0 去掉。 */
function compactAmount(n: number): string {
  if (n <= 0) return "";
  if (n >= 10000) {
    const wan = n / 10000;
    return `${wan >= 100 ? Math.round(wan) : Number(wan.toFixed(1))}萬`;
  }
  return n.toLocaleString("zh-TW");
}

/** 這一期相對前一期的增減百分比文字——長條的「高度差」在手機上很難目測出是差 8% 還是
 *  15%，標出來才讀得出趨勢。沒有前一期、或前一期是 0（沒有基準可以算比例）就不顯示。 */
function periodDelta(current: number, previous: number | undefined): { text: string; up: boolean } | null {
  if (previous === undefined || previous === 0 || current === previous) return null;
  const pct = Math.round(((current - previous) / Math.abs(previous)) * 100);
  if (pct === 0) return null;
  return { text: `${pct > 0 ? "▲" : "▼"}${Math.abs(pct)}%`, up: current > previous };
}

export interface TrendSeries {
  id: string;
  label: string;
  colorHex: string;
}

/** 堆疊長條圖——用固定高度容器＋像素高度計算每段的高度，不是巢狀百分比（巢狀算起來
 *  容易因為四捨五入兜不整，固定像素高度比較好對齊）。段與段之間留 1px 間隙
 *  （flex gap），整根長條的頂端用 overflow-hidden + rounded-t-md 做出圓角，不用對
 *  每一段分別處理圓角。series 的顏色／順序由呼叫端決定並保持固定，不會因為某一期
 *  缺資料就重新排序——同一個分類在每一根長條裡永遠是同一個顏色、同一個位置。 */
export function TrendBarChart({
  points,
  series,
  formatValue,
  selected,
  onSelect,
}: {
  points: TrendPoint[];
  series: TrendSeries[];
  formatValue: (n: number) => string;
  /** 目前展開細項的那一期（用 TrendPoint.start 當 key）；不傳就整張圖不可點。 */
  selected?: string | null;
  onSelect?: (start: string) => void;
}) {
  const maxTotal = Math.max(1, ...points.map((p) => p.total));

  return (
    <div>
      <ChartScroller>
      <div className="flex items-end gap-2" style={{ height: CHART_HEIGHT }}>
        {points.map((p) => {
          const isSelected = selected === p.start;
          return (
            <button
              key={p.start}
              type="button"
              disabled={!onSelect}
              onClick={() => onSelect?.(p.start)}
              className={`flex flex-1 flex-col items-center justify-end rounded-lg transition-colors ${isSelected ? "bg-[#F3EFFC]" : ""}`}
              style={{ height: CHART_HEIGHT, minWidth: MIN_COLUMN_WIDTH }}
              title={`${p.label}：${formatValue(p.total)}`}
            >
              <span className="mb-0.5 w-full truncate text-center text-[10px] tabular-nums text-[#4A3B7C]">
                {compactAmount(p.total)}
              </span>
              <div
                className="flex w-full flex-col-reverse gap-px overflow-hidden rounded-t-md bg-[#F3EFFC]"
                style={{ height: Math.max(2, Math.round((p.total / maxTotal) * BAR_AREA)) }}
              >
                {series.map((s) => {
                  const amount = p.byCategory.find((b) => b.categoryId === s.id)?.amount ?? 0;
                  if (amount <= 0) return null;
                  return (
                    <div
                      key={s.id}
                      style={{ height: Math.max(2, Math.round((amount / maxTotal) * BAR_AREA)), background: s.colorHex }}
                    />
                  );
                })}
              </div>
            </button>
          );
        })}
      </div>
      {/* 期間標籤底下再標一行「比前一期增減多少」——這是支出趨勢圖，花更多是 ▲（紅），
          花更少是 ▼（綠），跟 KPI 卡片的漲跌配色邏輯一致。 */}
      <div className="mt-2 flex gap-2">
        {points.map((p, i) => {
          const delta = periodDelta(p.total, points[i - 1]?.total);
          return (
            <div key={p.start} className="flex-1 overflow-hidden text-center" style={{ minWidth: MIN_COLUMN_WIDTH }}>
              <span className="block truncate text-[10px] text-[#9C94C4]">{p.label}</span>
              {delta && (
                <span className="block truncate text-[10px] tabular-nums" style={{ color: deltaDirectionColor(delta.up ? 1 : -1) }}>
                  {delta.text}
                </span>
              )}
            </div>
          );
        })}
      </div>
      </ChartScroller>
      <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1.5">
        {series.map((s) => (
          <span key={s.id} className="flex items-center gap-1.5 text-[11px] text-[#4A3B7C]">
            <span className="size-2 shrink-0 rounded-full" style={{ background: s.colorHex }} />
            {s.label}
          </span>
        ))}
      </div>
    </div>
  );
}

// 金額本身保留正負語意色；期間漲跌另走共用方向色。
const POSITIVE = colors.positive;
const NEGATIVE = colors.negative;

/** 收入／支出那兩根長條本身的顏色——用分類色票的淡紫跟粉（跟報表頁淨額圓餅的兩塊、
 *  首頁「薪水」「利息」同一個色號），不是上面的綠／紅。那兩根只是「這一期進來多少、
 *  出去多少」的組成，沒有好壞可言；借用綠紅的話，支出那根看起來會像一個警訊。 */
const INCOME_SERIES = categoryColorHex.a;
const EXPENSE_SERIES = categoryColorHex.c;

/** 淨額用的收入／支出對照長條——故意不跟 TrendBarChart 共用同一個元件：堆疊起來會把
 *  收入＋支出加在一起，數字本身就是誤導的（一個是進帳、一個是花費，不該疊成同一截）。
 *  改用「同一期兩根並排的長條」直接對照，比較符合「淨額＝收入－支出」這個意思。 */
export function NetTrendChart({
  incomePoints,
  expensePoints,
  formatValue,
  selected,
  onSelect,
}: {
  incomePoints: TrendPoint[];
  expensePoints: TrendPoint[];
  formatValue: (n: number) => string;
  /** 目前展開細項的那一期（用 TrendPoint.start 當 key）；不傳就整張圖不可點。 */
  selected?: string | null;
  onSelect?: (start: string) => void;
}) {
  const maxTotal = Math.max(1, ...incomePoints.map((p) => p.total), ...expensePoints.map((p) => p.total));

  return (
    <div>
      <ChartScroller>
      <div className="flex items-end gap-2" style={{ height: CHART_HEIGHT }}>
        {incomePoints.map((inc, i) => {
          const exp = expensePoints[i];
          const net = inc.total - exp.total;
          const isSelected = selected === inc.start;
          return (
            <button
              key={inc.start}
              type="button"
              disabled={!onSelect}
              onClick={() => onSelect?.(inc.start)}
              aria-label={`${inc.label}：收入 ${formatValue(inc.total)}，支出 ${formatValue(exp.total)}，結餘 ${formatValue(net)}`}
              className={`flex flex-1 flex-col items-center justify-end rounded-lg transition-colors ${isSelected ? "bg-[#F3EFFC]" : ""}`}
              style={{ height: CHART_HEIGHT, minWidth: MIN_COLUMN_WIDTH }}
            >
              {/* 兩根並排的欄位太窄，塞不下兩個數字，所以上面只標這一期的淨額
                  （收入－支出），那也正是這張圖真正想表達的東西。 */}
              <span
                className="mb-0.5 w-full truncate text-center text-[10px] tabular-nums"
                style={{ color: net < 0 ? NEGATIVE : POSITIVE }}
              >
                {net === 0 ? "" : `${net < 0 ? "－" : "＋"}${compactAmount(Math.abs(net))}`}
              </span>
              <div className="flex w-full items-end justify-center gap-0.5" style={{ height: BAR_AREA }}>
                <div
                  className="w-1/2 rounded-t-sm"
                  style={{ height: Math.max(2, Math.round((inc.total / maxTotal) * BAR_AREA)), background: INCOME_SERIES }}
                  title={`收入 ${formatValue(inc.total)}`}
                />
                <div
                  className="w-1/2 rounded-t-sm"
                  style={{ height: Math.max(2, Math.round((exp.total / maxTotal) * BAR_AREA)), background: EXPENSE_SERIES }}
                  title={`支出 ${formatValue(exp.total)}`}
                />
              </div>
            </button>
          );
        })}
      </div>
      {/* 期間漲跌統一上升紅、下降綠，與收入、支出及資產相同。 */}
      <div className="mt-2 flex gap-2">
        {incomePoints.map((inc, i) => {
          const net = inc.total - expensePoints[i].total;
          const prev = i > 0 ? incomePoints[i - 1].total - expensePoints[i - 1].total : undefined;
          const delta = periodDelta(net, prev);
          return (
            <div key={inc.start} className="flex-1 overflow-hidden text-center" style={{ minWidth: MIN_COLUMN_WIDTH }}>
              <span className="block truncate text-[10px] text-[#9C94C4]">{inc.label}</span>
              {delta && (
                <span className="block truncate text-[10px] tabular-nums" style={{ color: deltaDirectionColor(delta.up ? 1 : -1) }}>
                  {delta.text}
                </span>
              )}
            </div>
          );
        })}
      </div>
      </ChartScroller>
      <div className="mt-3 flex gap-3">
        <span className="flex items-center gap-1.5 text-[11px] text-[#4A3B7C]">
          <span className="size-2 rounded-full" style={{ background: INCOME_SERIES }} />
          收入
        </span>
        <span className="flex items-center gap-1.5 text-[11px] text-[#4A3B7C]">
          <span className="size-2 rounded-full" style={{ background: EXPENSE_SERIES }} />
          支出
        </span>
      </div>
    </div>
  );
}

/** 淨資產版的「比前一期增減」。不能直接用 periodDelta：那個算的是 (今-昨)/昨，昨天是
 *  負數時分母的負號會把方向整個顛倒過來——淨資產從 -8 萬變成 -5.1 萬明明是變好，卻會
 *  算出 -36% 而標成下降。這裡方向只看「數字有沒有變大」，百分比用絕對值當分母。 */
function netWorthDelta(current: number, previous: number | undefined): { text: string; up: boolean } | null {
  if (previous === undefined || previous === 0 || current === previous) return null;
  const pct = Math.round(((current - previous) / Math.abs(previous)) * 100);
  if (pct === 0) return null;
  return { text: `${pct > 0 ? "▲" : "▼"}${Math.abs(pct)}%`, up: current > previous };
}

export interface AssetTrendPoint {
  label: string;
  /** 這一期的起訖（`YYYY-MM-DD`）——點開長條時要顯示這一期涵蓋哪幾天，而且 start 同時
   *  當作「選中的是哪一根」的 key，跟收支那兩張圖一致。 */
  start: string;
  end: string;
  /** 這一期結束那天當時的淨資產，可能是負的（負債大於資產）。 */
  value: number;
}

/** 淨資產趨勢——跟收支的長條圖長得一樣（同樣高度、同樣的金額標示、同樣的「比前一期
 *  增減」那一行），但不是堆疊圖，而且必須處理負值：淨資產是「某一刻的存量」，負債比
 *  資產多的時候就是負的，從 0 往上長的長條畫不出來。
 *
 *  做法是把零線放在「正負兩邊各自需要多少空間」的比例位置上：全部都是正的時候零線就在
 *  最底下，長得跟收支那張圖一模一樣；出現負值才會把零線往上抬，負的長條從零線往下長。 */
export function AssetTrendChart({
  points,
  formatValue,
  selected,
  onSelect,
}: {
  points: AssetTrendPoint[];
  formatValue: (n: number) => string;
  /** 目前展開細項的那一期（用 start 當 key）；不傳就整張圖不可點。 */
  selected?: string | null;
  onSelect?: (start: string) => void;
}) {
  const maxValue = Math.max(0, ...points.map((p) => p.value));
  const minValue = Math.min(0, ...points.map((p) => p.value));
  const span = maxValue - minValue || 1;
  const positiveArea = Math.round((maxValue / span) * BAR_AREA);
  const negativeArea = BAR_AREA - positiveArea;

  return (
    <div>
      <ChartScroller>
      <div className="flex gap-2" style={{ height: CHART_HEIGHT }}>
        {points.map((p) => {
          const negative = p.value < 0;
          const height = Math.max(2, Math.round((Math.abs(p.value) / span) * BAR_AREA));
          const isSelected = selected === p.start;
          return (
            <button
              key={p.start}
              type="button"
              disabled={!onSelect}
              onClick={() => onSelect?.(p.start)}
              className={`flex flex-1 flex-col rounded-lg transition-colors ${isSelected ? "bg-[#F3EFFC]" : ""}`}
              style={{ height: CHART_HEIGHT, minWidth: MIN_COLUMN_WIDTH }}
              title={`${p.label}：${formatValue(p.value)}`}
            >
              {/* 上半部（零線以上）：金額標示貼著長條頂端，長條本身從零線往上長。 */}
              <div className="flex w-full flex-col justify-end" style={{ height: VALUE_LABEL_HEIGHT + positiveArea }}>
                {!negative && (
                  <>
                    <span className="mb-0.5 w-full truncate text-center text-[10px] tabular-nums text-[#4A3B7C]">
                      {compactAmount(p.value)}
                    </span>
                    <div className="w-full rounded-t-md" style={{ height, background: categoryColorHex.a }} />
                  </>
                )}
              </div>
              {/* 下半部（零線以下）：負的長條往下長，金額標在長條底下。 */}
              <div className="flex w-full flex-col justify-start" style={{ height: negativeArea }}>
                {negative && (
                  <>
                    <div className="w-full rounded-b-md" style={{ height, background: categoryColorHex.a }} />
                    <span className="mt-0.5 w-full truncate text-center text-[10px] tabular-nums" style={{ color: NEGATIVE }}>
                      －{compactAmount(Math.abs(p.value))}
                    </span>
                  </>
                )}
              </div>
            </button>
          );
        })}
      </div>
      <div className="mt-2 flex gap-2">
        {points.map((p, i) => {
          // 淨資產的漲跌沿用所有報表的共同方向色。
          const delta = netWorthDelta(p.value, points[i - 1]?.value);
          return (
            <div key={p.start} className="flex-1 overflow-hidden text-center" style={{ minWidth: MIN_COLUMN_WIDTH }}>
              <span className="block truncate text-[10px] text-[#9C94C4]">{p.label}</span>
              {delta && (
                <span className="block truncate text-[10px] tabular-nums" style={{ color: deltaDirectionColor(delta.up ? 1 : -1) }}>
                  {delta.text}
                </span>
              )}
            </div>
          );
        })}
      </div>
      </ChartScroller>
    </div>
  );
}
