"use client";

import { useEffect, useId, useRef, useState } from "react";
import { border, colors, radius, shadow, text } from "./theme";
import { FaIcon } from "./fa-icon";

/**
 * 下拉選單。**不是原生 `<select>`**。
 *
 * 原生 select 的選單是作業系統畫的：Windows 是灰色方塊、iOS 是底部滾輪、Android 又另一種。
 * 這套風格的其他東西全都有 2px 深色描邊與厚底，中間夾一個系統灰框會很突兀，
 * 而且在深藍底上常常整個看不見。
 *
 * 所以自己做：按鈕 ＋ 彈出清單。該有的無障礙行為都補上——
 * `role="listbox"`、上下鍵移動、Enter／空白選取、Esc 關閉、點外面關閉、焦點回到按鈕。
 */
export interface DropdownOption<T extends string = string> {
  value: T;
  label: string;
  /** 選項左邊的小圖示（Font Awesome 名稱） */
  icon?: string;
  /** 說明文字，會顯示在標籤下面一行 */
  note?: string;
  disabled?: boolean;
}

export function Dropdown<T extends string = string>({
  value,
  onChange,
  options,
  placeholder = "請選擇",
  label,
  className = "",
  align = "left",
}: {
  value: T | "";
  onChange: (value: T) => void;
  options: DropdownOption<T>[];
  placeholder?: string;
  /** 螢幕閱讀器用的名稱（外面通常已經有 Field 的標籤，這裡再講一次比較保險） */
  label?: string;
  className?: string;
  /** 清單要靠左還是靠右對齊按鈕 */
  align?: "left" | "right";
}) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const listId = useId();

  const selected = options.find((o) => o.value === value) ?? null;

  // 點外面、按 Esc 都要關掉。綁在 document 上而不是用 blur——
  // blur 在點清單裡的選項時也會觸發，會變成「還沒選到就關了」。
  useEffect(() => {
    if (!open) return;
    function onPointerDown(event: MouseEvent | TouchEvent) {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) setOpen(false);
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("touchstart", onPointerDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("touchstart", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function pick(option: DropdownOption<T>) {
    if (option.disabled) return;
    onChange(option.value);
    setOpen(false);
  }

  function onButtonKeyDown(event: React.KeyboardEvent) {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!open) {
        setOpen(true);
        setActive(Math.max(options.findIndex((o) => o.value === value), 0));
        return;
      }
      const dir = event.key === "ArrowDown" ? 1 : -1;
      setActive((prev) => (prev + dir + options.length) % options.length);
    }
    if (open && (event.key === "Enter" || event.key === " ")) {
      event.preventDefault();
      const option = options[active];
      if (option) pick(option);
    }
  }

  return (
    <div ref={rootRef} className={`relative ${className}`}>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-label={label}
        onClick={() => {
          setOpen((prev) => !prev);
          setActive(Math.max(options.findIndex((o) => o.value === value), 0));
        }}
        onKeyDown={onButtonKeyDown}
        className={`flex min-h-[44px] w-full items-center justify-between gap-2 ${radius.field} px-3 ${text.body}`}
        style={{ background: "#FFFFFF", border: border.solid, color: selected ? colors.ink : colors.muted }}
      >
        <span className="flex min-w-0 items-center gap-2">
          {selected?.icon ? <FaIcon icon={selected.icon} size={14} color={colors.purple} /> : null}
          <span className="truncate">{selected?.label ?? placeholder}</span>
        </span>
        <FaIcon icon={open ? "caret-up" : "caret-down"} size={16} color={colors.purple} />
      </button>

      {open ? (
        <ul
          id={listId}
          role="listbox"
          aria-label={label}
          className={`absolute z-30 mt-1 max-h-[260px] w-full min-w-[160px] overflow-y-auto ${radius.field} p-1`}
          style={{
            background: "#FFFFFF",
            border: border.solid,
            boxShadow: shadow.modal,
            [align === "right" ? "right" : "left"]: 0,
          }}
        >
          {options.map((option, index) => {
            const isSelected = option.value === value;
            const isActive = index === active;
            return (
              <li key={option.value}>
                <button
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  disabled={option.disabled}
                  onMouseEnter={() => setActive(index)}
                  onClick={() => pick(option)}
                  className={`flex w-full items-center gap-2 ${radius.chip} px-3 py-2 text-left disabled:opacity-40`}
                  style={{
                    background: isSelected ? "rgba(255,211,41,0.35)" : isActive ? colors.panelSoft : "transparent",
                    color: colors.ink,
                  }}
                >
                  {option.icon ? <FaIcon icon={option.icon} size={14} color={colors.purple} /> : null}
                  <span className="flex min-w-0 flex-1 flex-col">
                    <span className={`truncate ${text.body}`}>{option.label}</span>
                    {option.note ? (
                      <span className={text.micro} style={{ color: colors.muted }}>
                        {option.note}
                      </span>
                    ) : null}
                  </span>
                  {isSelected ? <FaIcon icon="check" size={14} color={colors.success} /> : null}
                </button>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
