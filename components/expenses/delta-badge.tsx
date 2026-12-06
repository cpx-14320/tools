import { formatCurrency } from "@/lib/format";
import { deltaDirectionColor } from "./theme";

/** 期間差額一律上升紅、下降綠；suffix可留空以隱藏比較期間，金額及比例仍保留。 */
export function DeltaBadge({ delta, pct, suffix = "vs 上期", className = "" }: {
  delta: number;
  pct: number | null;
  suffix?: string;
  className?: string;
}) {
  if (delta === 0) return null;
  const isUp = delta > 0;
  return (
    <p className={"text-xs  tabular-nums " + className} style={{ color: deltaDirectionColor(delta) }}>
      {isUp ? "▲" : "▼"} {formatCurrency(Math.abs(delta))}
      {pct !== null && <> ({isUp ? "+" : "－"}{Math.abs(pct).toFixed(1)}%)</>}
      {suffix && <> {suffix}</>}
    </p>
  );
}
