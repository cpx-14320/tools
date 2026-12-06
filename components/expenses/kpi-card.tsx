import type { ReactNode } from "react";
import Link from "next/link";
import { Card, CardBody } from "./card";
import { deltaDirectionColor, spacing, text } from "./theme";
import { InlineIcon } from "./icon-avatar";

/** 摘要小標與首頁共用：圖示固定 24px，置於文字左側。 */
export function KpiLabel({ icon, children }: { icon?: string; children: ReactNode }) {
  return icon ? (
    <p className={`flex min-w-0 items-center whitespace-nowrap ${spacing.tight} ${text.kpiLabel}`}><InlineIcon icon={icon} className="size-6" />{children}</p>
  ) : <p className={text.kpiLabel}>{children}</p>;
}

export const KPI_POSITIVE = "#2FAE82";
export const KPI_NEGATIVE = "#D1517E";

/** 舊版摘要差額同樣沿用上升紅、下降綠的共用方向色。 */
export function DeltaText({ delta, pct }: { delta: number; pct: number | null }) {
  if (pct === null) return null;
  const isUp = delta >= 0;
  return (
    <span className="shrink-0 text-xs font-bold tabular-nums" style={{ color: deltaDirectionColor(delta) }}>
      {isUp ? "▲" : "▼"} {Math.abs(pct).toFixed(0)}%
    </span>
  );
}

/** KPI 卡片：標籤跟漲跌幅同一行（標籤左、漲跌幅右），金額自己獨立一行在下面——
 *  漲跌幅緊貼大數字那排的話，百分比一大（例如 ▲850%）就會跟金額擠在一起、甚至把
 *  數字擠到換行；跟小標題同一排右對齊，不管百分比多長都不影響金額本身的排版，
 *  也統一跟其他小標題區塊（資產/負債小標旁邊放操作、首頁卡片旁邊放「查看全部」）
 *  同一種「小標左、附加資訊右」的版型。總覽頁（本月收入/支出/結餘）跟資產總表
 *  （淨資產/資產/負債）共用同一套樣式，不要兩邊各自手刻。 */
export function KpiCard({
  label,
  icon,
  value,
  valueColor,
  delta,
  action,
  href,
  stackHeader = false,
  deltaPlacement = "header",
  appearance = "default",
}: {
  label: string;
  icon?: string;
  value: ReactNode;
  valueColor: string;
  delta?: ReactNode;
  /** 兩欄資產摘要把漲跌放在金額下方，避免擠壓標題。 */
  deltaPlacement?: "header" | "belowValue";
  /** 小標跟漲跌幅改成上下兩行，不是左右並排。
   *
   *  兩欄並排的窄卡（帳戶明細的「這段期間支出／結餘」）裡，標題本來就長，再跟漲跌幅
   *  擠同一行會被壓到斷行，變成「這段期間」「支出」兩行、右邊的徽章還孤零零吊在上面。
   *  整寬的卡不需要這個，所以是選項不是預設。 */
  stackHeader?: boolean;
  appearance?: "default" | "paper";
  /** 金額右邊的操作按鈕（目前只有首頁結餘卡的隱藏金額眼睛）。跟金額同一行，不是另外
   *  一列，不然這張卡會為了一顆小按鈕多長一截。 */
  action?: ReactNode;
  /** 有給的話整張卡可以點，導去那一頁看明細。 */
  href?: string;
}) {
  const body = (
    <CardBody padding="compact" className={appearance === "paper" ? "ex-paper-kpi" : ""}>
      <div className={`flex gap-2 ${stackHeader ? "flex-col items-start gap-0.5" : icon ? "flex-wrap items-center justify-between" : "items-start justify-between"}`}>
        <KpiLabel icon={icon}>{label}</KpiLabel>
        {deltaPlacement === "header" && delta}
      </div>
      <div className="mt-0.5 flex items-center justify-between gap-2">
        <p className={`${appearance === "paper" ? "ex-paper-kpi__value text-[clamp(0.875rem,10cqi,1.125rem)]" : "text-lg"} font-bold tabular-nums`} style={{ color: valueColor }}>
          {value}
        </p>
        {action}
      </div>
      {deltaPlacement === "belowValue" && delta && <div className="mt-1">{delta}</div>}
    </CardBody>
  );
  // 卡片裡還放著「隱藏金額」那顆按鈕，整張卡包成 <a> 的話按鈕會變成連結的一部分
  // （HTML 不允許 a 裡面有互動元素）。所以連結只包內容、不包按鈕時才用 Link；
  // 有 action 的那張卡（結餘）本來就沒有要連出去。
  return <Card appearance={appearance}>{href && !action ? <Link href={href} className="block">{body}</Link> : body}</Card>;
}
