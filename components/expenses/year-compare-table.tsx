"use client";

import { NotebookHeading } from "./notebook";
import { Card, CardBody } from "./card";
import { colors, deltaDirectionColor, text } from "./theme";
import { formatCurrency, formatDate } from "@/lib/format";
import { yearValuesTotal } from "@/lib/expenses/year-comparison";

/** 一欄＝一個年份，values 是 1～12 月的數字；null 代表那個月還沒到，表格上留空白
 *  （跟「那個月是 0」要分得出來）。 */
export interface YearColumn {
  year: number;
  values: (number | null)[];
}

const MONTH_LABELS = Array.from({ length: 12 }, (_, i) => `${i + 1}月`);

/** 差額要寫成金額還是百分比。由 YearPickerModal 決定（見 YearDeltaMode）。 */
export type YearDeltaMode = "amount" | "percent";

/** 同一列、跟基準年那一欄的差額。 */
function DeltaCell({
  current,
  previous,
  mode,
}: {
  current: number | null;
  previous: number | null;
  mode: YearDeltaMode;
}) {
  // 任一邊沒資料就不比：拿「還沒到的月份」當 0 去比，會算出一個看起來很嚇人的跌幅。
  if (current === null || previous === null) return null;
  const diff = current - previous;
  if (diff === 0) return null;
  const isUp = diff > 0;
  // 比較金額為0時不能計算百分比；維持使用者選擇，不混入金額。
  const pct = previous === 0 ? null : (diff / Math.abs(previous)) * 100;
  const label = mode === "percent" ? (pct === null ? "無法計算" : `${Math.abs(pct).toFixed(0)}%`) : formatCurrency(Math.abs(diff));
  return (
    <span className="mt-0.5 block text-[10px] tabular-nums" style={{ color: deltaDirectionColor(diff) }}>
      {isUp ? "▲" : "▼"} {label}
    </span>
  );
}

/** 年度對照表——同一個指標、好幾個年份並排，一格一個數字，差額一律比較基準年。
 *
 *  看哪個指標（支出／收入／結餘／淨資產）由頁面最上面那排分頁決定，表格自己不帶切換。
 *
 *  刻意只有數字、沒有圖：上面的趨勢圖已經負責「看走勢」，這張表負責的是另一件事——
 *  「2025 年 3 月到底是多少、跟今年差多少」。那種問題看長條圖是答不出來的。
 *
 *  差額一律是跟第一欄（基準年）比，不是跟左邊那一欄：挑三年以上時，「每一欄比它左邊
 *  多少」要在腦袋裡連續做兩次減法才知道跟基準差多少，而且基準年自己沒有差額可看。
 *  固定基準之後每一欄講的都是同一件事。基準年是哪一年由 YearPickerModal 決定。
 *
 *  年份一多就左右捲（月份那一欄 sticky 釘在左邊，捲到第四個年份還知道自己在看幾月）。 */
export function YearCompareTable({
  title,
  columns,
  deltaMode,
  onPickYears,
  appearance = "default",
  cumulative = false,
  asOf,
}: {
  title: string;
  /** 第一欄是基準年，後面才是比較年（差額都是跟第一欄比）。 */
  columns: YearColumn[];
  /** 差額寫成金額還是百分比。 */
  deltaMode: YearDeltaMode;
  onPickYears: () => void;
  appearance?: "default" | "paper";
  /** 累積月值的合計取最後有效值；不改變左側月份與合計標題。 */
  cumulative?: boolean;
  /** 累積表的台灣截止日期，說明當月範圍並排除未完整年度的合計比較。 */
  asOf?: string;
}) {
  const cellClass = "whitespace-nowrap px-3 py-2 text-right align-top text-xs tabular-nums text-[#4A3B7C]";
  const totals = columns.map((c) => yearValuesTotal(c.values, cumulative));
  const isCompleteYear = (column: YearColumn) => column.values.every((v) => v !== null)
    && (!cumulative || !asOf || asOf >= `${column.year}-12-31`);

  const header = (
    <div className="flex flex-wrap items-center justify-between gap-2">
      {appearance === "paper" ? <NotebookHeading appearance="bookmark">{title}</NotebookHeading> : <p className={text.sectionHeading}>{title}</p>}
      <button type="button" onClick={onPickYears} className="text-xs text-[#9C94C4]">
        選擇年份
      </button>
    </div>
  );
  const body = (
    <Card appearance={appearance}>
      <CardBody>
        {/* 看哪個指標由頁面最上面那排分頁決定，這裡不再重複一組——同一頁兩組做同一件事
            的切換，只會讓人猜它們是不是各管各的。
            年份收進彈窗裡挑：攤在這裡的話，資料累積幾年之後這一排就會折成兩三排，
            把表格整個推下去（見 YearPickerModal）。 */}
        {appearance !== "paper" && header}
        {cumulative && (
          <p className={`${appearance === "paper" ? "mb-3" : "my-3"} ${text.muted}`}>
            每年重新累計，合計為當年累積結餘{asOf ? `；本月截至 ${formatDate(asOf)}` : ""}
          </p>
        )}

        {columns.length === 0 ? (
          <p className={`mt-4 ${text.muted}`}>還沒有可以比較的年份</p>
        ) : (
          <div className="no-scrollbar overflow-x-auto">
            <table className="w-full min-w-max border-collapse">
              <thead>
                <tr className={appearance === "paper" ? "border-b border-dashed border-[var(--ex-line)]" : "border-b border-[#F2EEFA]"}>
                  {/* sticky：年份多到要捲時，月份這一欄要釘住，不然捲到右邊就不知道
                      自己在看第幾個月；不透明紙底遮住從下方捲過的數字。 */}
                  <th style={{ backgroundColor: colors.surfacePaper }} className="sticky left-0 z-10 px-1 py-2 text-left text-xs text-[#9C94C4]">月份</th>
                  {/* 第一欄就是基準年，標題不再另外寫「基準」兩個字：那是在選擇年份的
                      彈窗裡決定的，使用者剛設完就知道；每次看表都被提醒一次反而是雜訊。 */}
                  {columns.map((c) => (
                    <th key={c.year} className="whitespace-nowrap px-3 py-2 text-right text-xs font-bold tabular-nums text-[#4A3B7C]">
                      {c.year}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {MONTH_LABELS.map((label, i) => (
                  <tr key={label} className={appearance === "paper" ? "border-b border-dashed border-[var(--ex-line)]" : "border-b border-[#F2EEFA]"}>
                    <th style={{ backgroundColor: colors.surfacePaper }} className="sticky left-0 z-10 px-1 py-2 text-left align-top text-xs font-normal text-[#9C94C4]">{label}</th>
                    {columns.map((c, col) => {
                      const v = c.values[i];
                      return (
                        <td key={c.year} className={cellClass}>
                          {/* 還沒到的月份留空白，不要填 0 —— 0 會被讀成「那個月沒花錢」。 */}
                          {v === null ? (
                            <span className="text-[#DDD6F3]">—</span>
                          ) : (
                            <>
                              {formatCurrency(v)}
                              <DeltaCell current={v} previous={col > 0 ? columns[0].values[i] : null} mode={deltaMode} />
                            </>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
                {/* 合計這一列跟上面十二個月之間拉開一點（pt-4），看得出它是結論不是第十三
                    個月；底下不用留白，卡片自己的 padding 就到了。 */}
                <tr>
                  <th style={{ backgroundColor: colors.surfacePaper }} className="sticky left-0 z-10 px-1 pb-0 pt-4 text-left align-top text-xs text-[#4A3B7C]">合計</th>
                  {totals.map((t, col) => (
                    <td key={columns[col].year} className={`${cellClass} px-3 pb-0 pt-4 font-bold`}>
                      {t === null ? (
                        <span className="text-[#DDD6F3]">—</span>
                      ) : (
                        <>
                          {formatCurrency(t)}
                          {/* 合計的差額只在兩邊都已經過完整年時才有意義——今年才過到十月，
                              拿它的合計去比去年整年一定是「少很多」，那不是真的變少。 */}
                          <DeltaCell
                            current={isCompleteYear(columns[col]) ? t : null}
                            previous={col > 0 && isCompleteYear(columns[0]) ? totals[0] : null}

                            mode={deltaMode}
                          />
                        </>
                      )}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </CardBody>
    </Card>
  );
  return appearance === "paper" ? <section className="ex-notebook-section">{header}{body}</section> : body;
}
