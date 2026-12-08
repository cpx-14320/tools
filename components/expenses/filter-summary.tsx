"use client";

import { statusPanel, panelShadow, text, dangerText } from "./theme";

/** 保留生效條件、結果數與清除入口；分類與收支清單共用。 */
export function FilterSummary({ summary, count, unit = "筆", onClear }: {
  summary: string;
  count: number;
  unit?: string;
  onClear: () => void;
}) {
  return (
    <div className={`flex flex-wrap items-center gap-x-2 gap-y-1 px-4 py-2.5 ${statusPanel} ${panelShadow}`}>
      <span className="shrink-0 text-xs text-[#9C94C4]">篩選中</span>
      <span className={`min-w-0 flex-1 ${text.muted}`}>{summary}</span>
      <span className={`shrink-0 tabular-nums ${text.muted}`}>{count} {unit}</span>
      <button type="button" onClick={onClear} className={`shrink-0 text-xs ${dangerText}`}>清除</button>
    </div>
  );
}
