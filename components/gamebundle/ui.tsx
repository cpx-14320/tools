"use client";

import type { ButtonHTMLAttributes, CSSProperties, InputHTMLAttributes, ReactNode } from "react";
import Link from "next/link";
import { border, colors, displayText, gradient, motion, radius, shadow, spacing, text } from "./theme";
import { FaIcon } from "./fa-icon";
import { Dropdown } from "./dropdown";

/** 手機還是投影。**同一批元件兩種尺寸**，不要為投影另外抄一份（見 theme.ts 的說明）。 */
export type Size = "mobile" | "display";

export function scale(size: Size) {
  return size === "display" ? displayText : text;
}

// ── 標題文字 ────────────────────────────────────────────────────────────

/** 這套風格的招牌：白字 ＋ 深色描邊 ＋ 下方厚影。**用 CSS 做，不切圖**
 *  （跨工具規則 5：文字一律由 HTML 呈現）。 */
export function StrokeText({
  children,
  size = "mobile",
  level = "pageTitle",
  className = "",
  accent,
}: {
  children: ReactNode;
  size?: Size;
  /** 字級表的階。hero/title/card 是正式名稱，後三個是別名（見 theme.ts） */
  level?: "hero" | "title" | "card" | "heroTitle" | "pageTitle" | "cardTitle";
  className?: string;
  /** 設計稿裡標題會有一兩個字是黃色的（「今天**玩**什麼？」），傳色碼就會套在 accent slot */
  accent?: string;
}) {
  const strokeWidth = level === "hero" || level === "heroTitle" ? 2 : 1.5;
  return (
    <span
      className={`${scale(size)[level]} ${className}`}
      style={{
        color: accent ?? "#FFFFFF",
        WebkitTextStroke: `${strokeWidth}px ${colors.outline}`,
        paintOrder: "stroke fill",
        textShadow: `0 3px 0 rgba(23,33,59,0.45)`,
      }}
    >
      {children}
    </span>
  );
}

/** 區塊標題（設計稿裡兩側有短線與小皇冠那種）。 */
export function SectionTitle({
  children,
  size = "mobile",
  icon,
}: {
  children: ReactNode;
  size?: Size;
  icon?: string;
}) {
  return (
    <div className="flex items-center justify-center gap-2">
      <span className="h-[2px] flex-1" style={{ background: "rgba(255,255,255,0.45)" }} />
      {icon ? <FaIcon icon={icon} size={size === "display" ? 24 : 14} color={colors.yellow} /> : null}
      <StrokeText size={size} level="cardTitle">
        {children}
      </StrokeText>
      <span className="h-[2px] flex-1" style={{ background: "rgba(255,255,255,0.45)" }} />
    </div>
  );
}

// ── 按鈕 ────────────────────────────────────────────────────────────────

export type ButtonTone = "primary" | "yellow" | "blue" | "purple" | "danger" | "ghost";

const TONE_BG: Record<ButtonTone, string> = {
  primary: gradient.primary,
  yellow: gradient.yellow,
  blue: gradient.blue,
  purple: gradient.purple,
  danger: gradient.danger,
  ghost: "rgba(255,255,255,0.18)",
};

const TONE_FG: Record<ButtonTone, string> = {
  primary: colors.outline,
  yellow: colors.outline,
  blue: "#FFFFFF",
  purple: "#FFFFFF",
  danger: "#FFFFFF",
  ghost: "#FFFFFF",
};

function buttonStyle(tone: ButtonTone, size: Size): CSSProperties {
  return {
    background: TONE_BG[tone],
    color: TONE_FG[tone],
    border: border.solid,
    boxShadow: shadow.buttonDepth,
    paddingInline: size === "display" ? 28 : 18,
    paddingBlock: size === "display" ? 16 : 10,
  };
}

/**
 * 主要按鈕。厚底陰影 ＋ 按下位移 2px 是這套風格的核心互動，所有可點的東西都走這支，
 * 不要在頁面裡自己兜一個 `<button className="bg-yellow-400">`。
 *
 * 高度：手機版最小 48px（規劃書 11.3 的點擊區要求），所以 padding 給得比一般大。
 */
export function PartyButton({
  children,
  tone = "primary",
  size = "mobile",
  icon,
  block,
  className = "",
  ...rest
}: {
  children: ReactNode;
  tone?: ButtonTone;
  size?: Size;
  icon?: string;
  block?: boolean;
  className?: string;
} & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      {...rest}
      className={`inline-flex min-h-[48px] items-center justify-center gap-2 ${radius.pill} ${scale(size).bodyStrong} ${motion.tapScale} transition-transform disabled:opacity-50 ${block ? "w-full" : ""} ${className}`}
      style={buttonStyle(tone, size)}
    >
      {icon ? <FaIcon icon={icon} size={size === "display" ? 24 : 16} color={TONE_FG[tone]} /> : null}
      {children}
    </button>
  );
}

/** 按鈕外觀的連結。導頁用這個，不要用 onClick + router.push（右鍵開新分頁、鍵盤操作都要能用）。 */
export function PartyButtonLink({
  children,
  href,
  tone = "primary",
  size = "mobile",
  icon,
  block,
  className = "",
}: {
  children: ReactNode;
  href: string;
  tone?: ButtonTone;
  size?: Size;
  icon?: string;
  block?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`inline-flex min-h-[48px] items-center justify-center gap-2 ${radius.pill} ${scale(size).bodyStrong} ${motion.tapScale} transition-transform ${block ? "w-full" : ""} ${className}`}
      style={buttonStyle(tone, size)}
    >
      {icon ? <FaIcon icon={icon} size={size === "display" ? 24 : 16} color={TONE_FG[tone]} /> : null}
      {children}
    </Link>
  );
}

/** 圓形小按鈕（返回、設定、音量）。 */
export function RoundIconButton({
  icon,
  label,
  onClick,
  href,
  size = 44,
}: {
  icon: string;
  /** 螢幕閱讀器要唸的字。這種按鈕沒有可見文字，一定要給 */
  label: string;
  onClick?: () => void;
  href?: string;
  size?: number;
}) {
  const style: CSSProperties = {
    width: size,
    height: size,
    background: colors.navy,
    border: border.solid,
    boxShadow: shadow.buttonDepth,
  };
  const content = <FaIcon icon={icon} size={Math.round(size * 0.42)} color="#FFFFFF" />;

  if (href) {
    return (
      <Link
        href={href}
        aria-label={label}
        className={`inline-flex items-center justify-center ${radius.field} ${motion.tapScale} transition-transform`}
        style={style}
      >
        {content}
      </Link>
    );
  }
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={`inline-flex items-center justify-center ${radius.field} ${motion.tapScale} transition-transform`}
      style={style}
    >
      {content}
    </button>
  );
}

// ── 卡片 ────────────────────────────────────────────────────────────────

export type CardTone = "panel" | "yellow" | "purple" | "green" | "pink" | "blue" | "navy";

const CARD_BG: Record<CardTone, string> = {
  panel: gradient.panel,
  yellow: "linear-gradient(180deg, #FFE27A 0%, #FFC02E 100%)",
  purple: "linear-gradient(180deg, #CFA2FA 0%, #A163ED 100%)",
  green: "linear-gradient(180deg, #A5F08A 0%, #5ADF35 100%)",
  pink: "linear-gradient(180deg, #FF9DB4 0%, #FF547D 100%)",
  blue: "linear-gradient(180deg, #7FD4FF 0%, #16AAFF 100%)",
  navy: `linear-gradient(180deg, #27397A 0%, ${colors.navy} 100%)`,
};

/** 卡片。深色描邊 ＋ 厚影，從藍色背景上浮起來。 */
export function PartyCard({
  children,
  tone = "panel",
  className = "",
  padded = true,
  onClick,
}: {
  children: ReactNode;
  tone?: CardTone;
  className?: string;
  padded?: boolean;
  onClick?: () => void;
}) {
  const style: CSSProperties = {
    background: CARD_BG[tone],
    border: border.solid,
    boxShadow: shadow.card,
    color: tone === "panel" || tone === "yellow" || tone === "green" ? colors.ink : "#FFFFFF",
  };
  const cls = `${radius.card} ${padded ? "p-3" : ""} ${className}`;

  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={`${cls} ${motion.tapScale} w-full text-left transition-transform`} style={style}>
        {children}
      </button>
    );
  }
  return (
    <div className={cls} style={style}>
      {children}
    </div>
  );
}

/** 卡片裡再一層的淡底區塊（題目列、分數列）。 */
export function InsetPanel({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`${radius.field} p-2 ${className}`}
      style={{ background: "rgba(255,255,255,0.75)", border: border.thin, color: colors.ink }}
    >
      {children}
    </div>
  );
}

// ── 膠囊、徽章 ──────────────────────────────────────────────────────────

export function Pill({
  children,
  tone = "navy",
  size = "mobile",
  icon,
  className = "",
}: {
  children: ReactNode;
  tone?: "navy" | "white" | "yellow" | "danger" | "success";
  size?: Size;
  icon?: string;
  className?: string;
}) {
  const map = {
    navy: { bg: colors.navy, fg: "#FFFFFF" },
    white: { bg: "#FFFFFF", fg: colors.ink },
    yellow: { bg: colors.yellow, fg: colors.outline },
    danger: { bg: colors.danger, fg: "#FFFFFF" },
    success: { bg: colors.success, fg: "#FFFFFF" },
  } as const;
  const { bg, fg } = map[tone];
  return (
    <span
      className={`inline-flex items-center gap-2 ${radius.pill} px-3 py-1 ${scale(size).badge} ${className}`}
      style={{ background: bg, color: fg, border: border.solid }}
    >
      {icon ? <FaIcon icon={icon} size={size === "display" ? 18 : 12} color={fg} /> : null}
      {children}
    </span>
  );
}

/** 「本機試玩」這種狀態標記。階段 A 每一頁都要掛一個，**不可以讓人誤會這是真的多人連線**
 *  （規劃書 19）。 */
export function DemoBadge({ size = "mobile" }: { size?: Size }) {
  return (
    <Pill tone="danger" size={size} icon="flask">
      本機試玩
    </Pill>
  );
}

// ── 表單 ────────────────────────────────────────────────────────────────

export function Field({
  label,
  icon,
  children,
  hint,
  error,
}: {
  label: string;
  icon?: string;
  children: ReactNode;
  hint?: string;
  error?: string | null;
}) {
  return (
    <label className="flex flex-col gap-2">
      <span className={`flex items-center gap-2 ${text.label}`} style={{ color: colors.ink }}>
        {icon ? <FaIcon icon={icon} size={13} color={colors.purple} /> : null}
        {label}
      </span>
      {children}
      {error ? (
        <span className={text.note} style={{ color: colors.danger }}>
          {error}
        </span>
      ) : hint ? (
        <span className={text.note} style={{ color: colors.muted }}>
          {hint}
        </span>
      ) : null}
    </label>
  );
}

/** 文字輸入。`min-w-0` 不能拿掉：`<input>` 有依 size 屬性算出來的固有寬度（約 170px），
 *  flex 子項的 min-width 預設是 auto，沒有這個 class 時輸入框在窄螢幕縮不下去，
 *  會把整列往右撐破（跟 form-pieces.tsx 的 CodeInput 同一個坑）。 */
export function TextInput({ className = "", ...rest }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...rest}
      className={`min-h-[44px] w-full min-w-0 ${radius.field} px-3 ${text.body} outline-none ${className}`}
      style={{ background: "#FFFFFF", border: border.solid, color: colors.ink }}
    />
  );
}

/** 進度條（主持台的作答進度、之後的庫存與活動進度）。 */
export function ProgressBar({ value, max, tone = colors.green }: { value: number; max: number; tone?: string }) {
  const percent = max > 0 ? Math.min(Math.max((value / max) * 100, 0), 100) : 0;
  return (
    <div
      className="h-3 w-full overflow-hidden rounded-full"
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={max}
    >
      <div className="h-full w-full" style={{ background: "#D9E4F5", border: border.thin, borderRadius: 999 }}>
        <div className="h-full rounded-full transition-all" style={{ width: `${percent}%`, background: tone }} />
      </div>
    </div>
  );
}

/** 清單列尾端的小圖示動作（上移、下移、刪除）。點擊區維持 32px，手指按得到。 */
export function IconAction({ icon, label, onClick, tone = colors.purple }: { icon: string; label: string; onClick: () => void; tone?: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="flex h-8 w-8 items-center justify-center rounded-full transition-transform active:translate-y-[2px]"
    >
      <FaIcon icon={icon} size={14} color={tone} />
    </button>
  );
}

/** ＋／− 數字調整（設計稿 P02、P09 的題數、秒數、人數、生命）。
 *  邊界由呼叫端傳進來的 onStep 決定（那些 clamp 都在 lib/gamebundle/game-config.ts），
 *  這支只負責畫。 */
export function Stepper({
  value,
  unit,
  onStep,
  canDecrease = true,
  canIncrease = true,
  label,
}: {
  value: number | string;
  unit?: string;
  onStep: (delta: number) => void;
  canDecrease?: boolean;
  canIncrease?: boolean;
  label: string;
}) {
  const btn = `flex h-9 w-11 items-center justify-center ${radius.chip} transition-transform active:translate-y-[2px] disabled:opacity-40`;
  const btnStyle: CSSProperties = { background: gradient.yellow, border: border.solid, boxShadow: "0 4px 0 #17213B" };

  return (
    <div className="flex items-center gap-2">
      <button type="button" aria-label={`${label}減少`} onClick={() => onStep(-1)} disabled={!canDecrease} className={btn} style={btnStyle}>
        <FaIcon icon="minus" size={14} color={colors.outline} />
      </button>
      <span className={`min-w-[72px] text-center ${text.title} tabular-nums`} style={{ color: colors.ink }}>
        {value}
        {unit ? <span className={text.label}> {unit}</span> : null}
      </span>
      <button type="button" aria-label={`${label}增加`} onClick={() => onStep(1)} disabled={!canIncrease} className={btn} style={btnStyle}>
        <FaIcon icon="plus" size={14} color={colors.outline} />
      </button>
    </div>
  );
}

/** 設定頁的一列：左邊圖示＋名稱，右邊控制項（設計稿 P09 的版型）。 */
export function SettingRow({
  icon,
  label,
  note,
  children,
}: {
  icon: string;
  label: string;
  note?: string;
  children: ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-3 border-t py-2 first:border-t-0 first:pt-0" style={{ borderColor: "rgba(23,33,59,0.12)" }}>
      <span className="flex min-w-0 items-center gap-2">
        <FaIcon icon={icon} size={18} color={colors.purple} />
        <span className="flex min-w-0 flex-col">
          <span className={text.bodyStrong} style={{ color: colors.ink }}>
            {label}
          </span>
          {note ? (
            <span className={text.micro} style={{ color: colors.muted }}>
              {note}
            </span>
          ) : null}
        </span>
      </span>
      <span className="shrink-0">{children}</span>
    </div>
  );
}

/** 首頁那三個大方塊（建立房間／輸入代碼加入／快速試玩）。
 *  給 href 是連結，給 onClick 是按鈕（「快速試玩」要先建一間房才知道要去哪個房號）。 */
export function EntryTile({
  href,
  onClick,
  icon,
  artSlot,
  label,
  tone,
  note,
}: {
  href?: string;
  onClick?: () => void;
  icon: string;
  /** 插畫（用 ArtImg 傳進來，這支不直接依賴素材清冊） */
  artSlot?: ReactNode;
  label: string;
  tone: "yellow" | "purple" | "green";
  note?: string;
}) {
  const bg = {
    yellow: "linear-gradient(180deg, #FFE27A 0%, #FFB300 100%)",
    purple: "linear-gradient(180deg, #CFA2FA 0%, #9140E6 100%)",
    green: "linear-gradient(180deg, #A5F08A 0%, #3FC91F 100%)",
  }[tone];

  const className = `flex flex-col items-center gap-1 ${radius.cardLarge} px-2 py-3 text-center transition-transform active:translate-y-[2px]`;
  const style = { background: bg, border: border.solid, boxShadow: "0 6px 0 rgba(23,33,59,0.3)" };
  const inner = (
    <>
      <span className="relative">
        {artSlot}
        <span className="absolute -right-1 -top-1">
          <FaIcon icon={icon} size={14} color={colors.outline} />
        </span>
      </span>
      <span className={text.bodyStrong} style={{ color: colors.outline }}>
        {label}
      </span>
      {note ? (
        <span className={text.micro} style={{ color: colors.outline }}>
          {note}
        </span>
      ) : null}
    </>
  );

  if (!href) {
    return (
      <button type="button" onClick={onClick} className={className} style={style}>
        {inner}
      </button>
    );
  }

  return (
    <Link href={href} className={className} style={style}>
      {inner}
    </Link>
  );
}

/**
 * 下拉選單。**不是原生 `<select>`**——原生的選單由作業系統畫（Windows 灰方塊、
 * iOS 底部滾輪），跟這套的深色描邊＋厚底完全不搭，在深藍底上還常常看不見。
 * 實作在 `dropdown.tsx`，這裡只是沿用舊名字的薄包裝，呼叫端不用改。
 */
export function SelectInput({
  value,
  onChange,
  options,
  className = "",
  placeholder,
  label,
}: {
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string; icon?: string; note?: string; disabled?: boolean }[];
  className?: string;
  placeholder?: string;
  label?: string;
}) {
  return (
    <Dropdown value={value} onChange={onChange} options={options} className={className} placeholder={placeholder} label={label} />
  );
}

/** 開關（主持人參賽、是否開啟密碼）。 */
export function SwitchRow({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`relative h-[32px] w-[58px] shrink-0 ${radius.pill} transition-colors`}
      style={{ background: checked ? colors.green : "#C8D2E8", border: border.solid }}
    >
      <span
        className="absolute top-[2px] h-[24px] w-[24px] rounded-full bg-white transition-all"
        style={{ left: checked ? 30 : 2, border: border.thin }}
      />
    </button>
  );
}

/** 兩選一（個人賽／團體賽）。選中的那個要有勾勾，**不能只靠顏色區分**。 */
export function ChoiceGroup<T extends string>({
  value,
  onChange,
  options,
  size = "mobile",
}: {
  value: T;
  onChange: (next: T) => void;
  options: { value: T; label: string; icon?: string }[];
  size?: Size;
}) {
  return (
    <div className={`flex ${spacing.tight}`}>
      {options.map((o) => {
        const active = o.value === value;
        return (
          <button
            key={o.value}
            type="button"
            onClick={() => onChange(o.value)}
            className={`relative flex min-h-[44px] flex-1 items-center justify-center gap-2 ${radius.pill} ${scale(size).bodyStrong} ${motion.tapScale} transition-transform`}
            style={{
              background: active ? gradient.purple : "#FFFFFF",
              color: active ? "#FFFFFF" : colors.muted,
              border: border.solid,
              boxShadow: active ? shadow.buttonDepth : "none",
            }}
          >
            {o.icon ? <FaIcon icon={o.icon} size={14} color={active ? "#FFFFFF" : colors.muted} /> : null}
            {o.label}
            {active ? (
              <span className="absolute -right-1 -top-1">
                <FaIcon icon="circle-check" size={16} color={colors.yellow} />
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

// ── 狀態 ────────────────────────────────────────────────────────────────

export function EmptyState({ icon, title, note }: { icon: string; title: string; note?: string }) {
  return (
    <div className="flex flex-col items-center gap-2 py-8 text-center">
      <FaIcon icon={icon} size={36} color="rgba(255,255,255,0.75)" />
      <span className={text.bodyStrong} style={{ color: "#FFFFFF" }}>
        {title}
      </span>
      {note ? (
        <span className={text.hint} style={{ color: "rgba(255,255,255,0.8)" }}>
          {note}
        </span>
      ) : null}
    </div>
  );
}

/** 連線狀態。真的接上即時連線之後這顆會動，階段 A 固定顯示「本機」。 */
export function ConnectionBadge({ state }: { state: "online" | "reconnecting" | "offline" | "local" }) {
  const map = {
    online: { icon: "wifi", label: "已連線", tone: "success" as const },
    reconnecting: { icon: "rotate", label: "重新連線中", tone: "yellow" as const },
    offline: { icon: "plug-circle-xmark", label: "連線中斷", tone: "danger" as const },
    local: { icon: "flask", label: "本機試玩", tone: "danger" as const },
  };
  const { icon, label, tone } = map[state];
  return (
    <Pill tone={tone} icon={icon}>
      {label}
    </Pill>
  );
}
