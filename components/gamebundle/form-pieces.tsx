"use client";

import { useRef, useState, type ReactNode } from "react";
import { border, colors, gap, gradient, optionLetters, radius, text } from "./theme";
import { FaIcon } from "./fa-icon";
import { TextInput } from "./ui";

/**
 * 表單類的共用元件。頁面裡不要再自己兜一份——這幾個都是「會在第二頁、第三頁再出現」的
 * 東西（代碼輸入在加入房間與掃碼頁都會用、選項列在題庫編輯與主持代答都會用）。
 */

/**
 * 六格房間代碼輸入。
 *
 * **`min-w-0` ＋ `size={1}` 是這個元件的重點**：`<input>` 有「依 size 屬性算出來的
 * 固有寬度」（預設 size=20，大約 170px），而 flex 子項的 `min-width` 預設是 `auto`
 * ——固有寬度會變成縮不下去的下限，六格相加遠超過手機寬度，整條就撐破版面往右溢出。
 * 這在 430px 看起來只是「有點擠」，到 360／320px 就是明顯跑出畫面。
 *
 * 行為：打一個字自動跳下一格、退格回上一格、貼上整串自動分配。
 */
export function CodeInput({
  value,
  onChange,
  idPrefix = "code",
}: {
  /** 每一格一個字元的陣列，長度就是代碼長度 */
  value: string[];
  onChange: (next: string[]) => void;
  /** 同一頁出現兩組時要給不同的前綴，不然 focus 會跳到另一組 */
  idPrefix?: string;
}) {
  const length = value.length;

  function focusAt(index: number) {
    if (index < 0 || index >= length) return;
    (document.getElementById(`${idPrefix}-${index}`) as HTMLInputElement | null)?.focus();
  }

  function setDigit(index: number, raw: string) {
    const next = [...value];
    next[index] = raw.replace(/\D/g, "").slice(-1);
    onChange(next);
    if (next[index]) focusAt(index + 1);
  }

  return (
    <div className={`flex w-full ${gap.sm}`}>
      {value.map((digit, index) => (
        <input
          key={index}
          id={`${idPrefix}-${index}`}
          value={digit}
          inputMode="numeric"
          autoComplete="one-time-code"
          // size=1 把 input 的固有寬度縮到一個字元，min-w-0 讓 flex 真的縮得下去
          size={1}
          maxLength={1}
          aria-label={`房間代碼第 ${index + 1} 位`}
          onChange={(e) => setDigit(index, e.target.value)}
          onPaste={(e) => {
            const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, length);
            if (!pasted) return;
            e.preventDefault();
            const next = Array<string>(length).fill("");
            pasted.split("").forEach((d, i) => (next[i] = d));
            onChange(next);
            focusAt(Math.min(pasted.length, length - 1));
          }}
          onKeyDown={(e) => {
            if (e.key === "Backspace" && !value[index]) focusAt(index - 1);
            if (e.key === "ArrowLeft") focusAt(index - 1);
            if (e.key === "ArrowRight") focusAt(index + 1);
          }}
          className={`h-[48px] min-w-0 flex-1 ${radius.chip} px-0 text-center ${text.title} tabular-nums outline-none`}
          style={{ background: "#FFFFFF", border: border.solid, color: colors.ink }}
        />
      ))}
    </div>
  );
}

/** 分頁列（題庫的題目列表／新增題目／匯入匯出，之後主持台的分頁也走這個）。 */
export function SegmentedTabs<T extends string>({
  value,
  onChange,
  tabs,
}: {
  value: T;
  onChange: (next: T) => void;
  tabs: { id: T; label: string; icon?: string }[];
}) {
  return (
    <div className={`flex ${gap.sm}`} role="tablist">
      {tabs.map((tab) => {
        const active = tab.id === value;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(tab.id)}
            className={`flex min-h-[44px] flex-1 items-center justify-center ${gap.xs} ${radius.pill} px-2 ${text.label}`}
            style={{
              background: active ? gradient.yellow : gradient.purple,
              color: active ? colors.outline : "#FFFFFF",
              border: border.solid,
              boxShadow: active ? "0 4px 0 #17213B" : "none",
            }}
          >
            {tab.icon ? <FaIcon icon={tab.icon} size={13} color={active ? colors.outline : "#FFFFFF"} /> : null}
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}

/** 一個選項的編輯列：A/B/C/D 彩色字母 ＋ 文字輸入。題庫編輯、主持代答都會用。 */
export function OptionEditorRow({
  index,
  value,
  onChange,
  placeholder,
}: {
  index: number;
  value: string;
  onChange: (next: string) => void;
  placeholder?: string;
}) {
  const letterColors = [colors.yellow, colors.blue, colors.green, colors.purple, colors.pink, "#FF9F1C"];
  const letter = optionLetters[index % optionLetters.length];

  return (
    <div className={`flex items-center ${gap.sm}`}>
      <span
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-black"
        style={{ background: letterColors[index % letterColors.length], border: border.solid, color: colors.outline }}
      >
        {letter}
      </span>
      <TextInput value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder ?? `選項 ${letter}`} />
    </div>
  );
}

/** 有編號的清單列（題庫的題目列表；之後獎品清單、活動流程也會用）。 */
export function OrderedListRow({
  index,
  children,
  actions,
}: {
  index: number;
  children: ReactNode;
  actions?: ReactNode;
}) {
  const numberColors = [colors.pink, colors.blue, colors.green, colors.yellow];
  return (
    <div
      className={`flex items-center ${gap.sm} ${radius.field} p-2`}
      style={{ background: "rgba(255,255,255,0.75)", border: border.thin }}
    >
      <span
        className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-black"
        style={{ background: numberColors[index % numberColors.length], border: border.solid, color: colors.outline }}
      >
        {index + 1}
      </span>
      <div className="flex min-w-0 flex-1 items-center gap-2">{children}</div>
      {actions ? <div className={`flex shrink-0 items-center ${gap.sm}`}>{actions}</div> : null}
    </div>
  );
}

/**
 * 上傳圖片。點一下會開**作業系統的檔案選擇視窗**（隱藏的 `<input type="file">`），
 * 選完就在原地預覽，可以換一張或清掉。
 *
 * 階段 A 把圖讀成 data URL 留在記憶體裡（重新整理就沒了）；接上伺服器之後改成
 * 先丟 `POST /api/gamebundle/media`、拿回 mediaId 再存。**檔案大小與格式的檢查現在就做**，
 * 不然之後接上傳時會冒出一堆 5MB 的 PNG（規劃書 10.2：PNG/JPEG/WebP ≤ 5MB）。
 */
export function UploadSlot({
  icon,
  label,
  note,
  value,
  onChange,
  accept = "image/png,image/jpeg,image/webp",
  maxBytes = 5 * 1024 * 1024,
}: {
  icon: string;
  label: string;
  note?: string;
  /** 已經選好的圖（data URL 或之後的 media 路徑） */
  value?: string | null;
  onChange?: (dataUrl: string | null, file: File | null) => void;
  accept?: string;
  maxBytes?: number;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string | null>(null);

  function openPicker() {
    setError(null);
    inputRef.current?.click();
  }

  function onPick(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    // 同一個檔案連選兩次也要觸發 onChange，所以選完就把 input 清空
    event.target.value = "";
    if (!file) return;

    if (!accept.split(",").includes(file.type)) {
      setError("只收 PNG、JPEG、WebP");
      return;
    }
    if (file.size > maxBytes) {
      setError(`檔案太大了（上限 ${Math.round(maxBytes / 1024 / 1024)}MB）`);
      return;
    }

    const reader = new FileReader();
    reader.onload = () => onChange?.(String(reader.result), file);
    reader.onerror = () => setError("讀不到這個檔案，換一張試試");
    reader.readAsDataURL(file);
  }

  return (
    <div className={`flex flex-col ${gap.xs}`}>
      <input ref={inputRef} type="file" accept={accept} onChange={onPick} className="hidden" aria-hidden="true" tabIndex={-1} />

      {value ? (
        <div className={`flex items-center ${gap.sm} ${radius.field} p-2`} style={{ background: "rgba(255,255,255,0.8)", border: border.thin }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- 使用者剛選的檔案是 data URL，不走 next/image */}
          <img src={value} alt="已選擇的圖片" className={`h-[64px] w-[64px] object-cover ${radius.chip}`} style={{ border: border.thin }} />
          <span className={`flex-1 ${text.note}`} style={{ color: colors.ink }}>
            已選擇圖片
          </span>
          <button type="button" onClick={openPicker} className={`${radius.pill} px-3 py-1 ${text.micro}`} style={{ background: colors.panelSoft, border: border.thin, color: colors.ink }}>
            換一張
          </button>
          <button type="button" onClick={() => onChange?.(null, null)} aria-label="移除圖片">
            <FaIcon icon="trash" size={14} color={colors.danger} />
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={openPicker}
          className={`flex h-[84px] w-full flex-col items-center justify-center ${gap.xs} ${radius.field}`}
          style={{ border: border.dashed, color: colors.muted, background: "rgba(255,255,255,0.45)" }}
        >
          <FaIcon icon={icon} size={20} color={colors.purple} />
          <span className={text.note}>{label}</span>
          {note ? <span className={text.micro}>{note}</span> : null}
        </button>
      )}

      {error ? (
        <span className={text.micro} style={{ color: colors.danger }}>
          {error}
        </span>
      ) : null}
    </div>
  );
}
