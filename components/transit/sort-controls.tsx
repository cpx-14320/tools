"use client";

import { FaIcon } from "./fa-icon";

export function SortToggle({ sorting, disabled, onToggle }: { sorting: boolean; disabled?: boolean; onToggle: () => void }) {
  return (
    <button type="button" onClick={onToggle} disabled={disabled} aria-pressed={sorting}
      className={`inline-flex h-9 shrink-0 items-center gap-1 rounded-full border px-3.5 text-xs transition-colors disabled:opacity-50 ${sorting ? "border-transparent bg-[#8A7CEE] text-white" : "border-[#D5C7ED] bg-white text-[#9C94C4] hover:bg-[#F3EFFC]"}`}>
      {sorting ? "完成" : "排序"}
    </button>
  );
}

export function SortArrows({ onUp, onDown, canUp, canDown, label }: { onUp: () => void; onDown: () => void; canUp: boolean; canDown: boolean; label: string }) {
  return (
    <span className="flex shrink-0 items-center gap-1">
      <button type="button" onClick={onUp} disabled={!canUp} aria-label={`${label} 往上移一格`} className="grid size-8 place-items-center rounded-full text-[#9A82C8] hover:bg-[#F3EFFC] disabled:text-[#DCD5F0] disabled:hover:bg-transparent">
        <FaIcon icon="chevron-up" size={12} className="text-current" />
      </button>
      <button type="button" onClick={onDown} disabled={!canDown} aria-label={`${label} 往下移一格`} className="grid size-8 place-items-center rounded-full text-[#9A82C8] hover:bg-[#F3EFFC] disabled:text-[#DCD5F0] disabled:hover:bg-transparent">
        <FaIcon icon="chevron-down" size={12} className="text-current" />
      </button>
    </span>
  );
}
