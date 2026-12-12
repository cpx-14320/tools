/** 工具入口與帳號專用 UI；與記帳本數值對齊，但元件及樣式各自維護。 */
import type { ButtonHTMLAttributes, InputHTMLAttributes, ReactNode } from "react";
import Link from "next/link";
import { PortalPaperSheet } from "./paper-sheet";

export function NotebookHeader({ title, description }: { title: string; description?: ReactNode }) {
  return (
    <header className="portal-notebook-hero">
      <div>
        <h1 className="portal-notebook-title text-3xl font-bold">{title}</h1>
        {description && <p className="portal-notebook-description">{description}</p>}
      </div>
    </header>
  );
}

export function NotebookSheet({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <PortalPaperSheet className={`portal-notebook-paper ${className}`.trim()} classPrefix="portal-notebook-paper">{children}</PortalPaperSheet>;
}

export function FaIcon({ icon, size = 14, className = "" }: { icon: string; size?: number; className?: string }) {
  return <i aria-hidden="true" className={`fa-solid fa-${icon} ${className}`.trim()} style={{ fontSize: size, lineHeight: 1 }} />;
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`portal-notebook-card ${className}`.trim()}>
      {children}
    </div>
  );
}

export function CardBody({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`p-4 ${className}`.trim()}>{children}</div>;
}

export function SectionLabel({ children }: { children: ReactNode }) {
  return <h2 className="portal-notebook-label text-sm font-medium"><span className="portal-notebook-label__middle">{children}</span></h2>;
}

export function ListCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`portal-notebook-card portal-notebook-list ${className}`.trim()}
    >
      {children}
    </div>
  );
}

export function ListRow({
  icon,
  title,
  desc,
  right,
  chevron = false,
  href,
  onClick,
  disabled = false,
  className = "",
}: {

  icon?: ReactNode;
  title: ReactNode;
  desc?: ReactNode;

  right?: ReactNode;
  chevron?: boolean;
  href?: string;
  onClick?: () => void;

  disabled?: boolean;
  className?: string;
}) {
  const base = `portal-notebook-row ${className}`.trim();
  const content = (
    <>
      {icon !== undefined && <span className="shrink-0">{icon}</span>}
      <span className="min-w-0 flex-1">
        <span className="portal-notebook-row__title">{title}</span>
        {desc && <span className="portal-notebook-row__description">{desc}</span>}
      </span>
      {right !== undefined && <span className="shrink-0">{right}</span>}
      {chevron && (
        <span aria-hidden className="shrink-0 text-[#C7BFE6]">
          ›
        </span>
      )}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={`${base} active:bg-surface-2`}>
        {content}
      </Link>
    );
  }
  if (onClick) {
    return (
      <button type="button" onClick={onClick} disabled={disabled} className={`${base} active:bg-surface-2 disabled:opacity-50`}>
        {content}
      </button>
    );
  }
  return <div className={base}>{content}</div>;
}

export function ToolIcon({
  tool,
  size = 44,

  tile = true,

  dim = false,
  illustrationOnly = false,
  responsive = false,
}: {
  tool: { name: string; iconImage?: string; faIcon?: string };
  size?: number;
  tile?: boolean;
  dim?: boolean;

  illustrationOnly?: boolean;

  responsive?: boolean;
}) {
  if (illustrationOnly && tool.iconImage) {
    return <span aria-hidden="true" className={`inline-block shrink-0 bg-contain bg-center bg-no-repeat ${dim ? "opacity-45 grayscale" : ""}`} style={{ width: responsive ? "100%" : size, height: responsive ? undefined : size, maxWidth: responsive ? size : undefined, aspectRatio: responsive ? "1" : undefined, backgroundImage: `url("${tool.iconImage}")` }} />;
  }

  return (
    <span
      className={`relative grid shrink-0 place-items-center rounded-xl ${tile ? "bg-brand-soft" : ""} ${
        dim ? "opacity-45 grayscale" : ""
      }`}
      style={{ width: responsive ? "100%" : size, height: responsive ? undefined : size, maxWidth: responsive ? size : undefined, aspectRatio: responsive ? "1" : undefined }}
    >
      <FaIcon icon={tool.faIcon ?? "shapes"} size={Math.round(size * 0.42)} className="text-brand" />
      {tool.iconImage && (
        <span
          aria-hidden
          className="absolute inset-1 bg-contain bg-center bg-no-repeat"
          style={{ backgroundImage: `url("${tool.iconImage}")` }}
        />
      )}
    </span>
  );
}

export function Badge({
  children,
  tone = "neutral",
}: {
  children: ReactNode;
  tone?: "neutral" | "positive" | "negative" | "brand" | "future";
}) {
  const toneCls: Record<string, string> = {
    neutral: "bg-surface-2 text-muted",
    positive: "bg-positive-soft text-positive",
    negative: "bg-negative-soft text-negative",
    brand: "bg-brand-soft text-brand",
    future: "border border-dashed border-line text-muted",
  };
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ${toneCls[tone]}`}>
      {children}
    </span>
  );
}

type Variant = "primary" | "secondary" | "ghost";

const VARIANT_CLASS: Record<Variant, string> = {
  primary: "rounded-full px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_20px_-6px_rgba(111,95,214,0.6)]",
  secondary: "rounded-full border border-line bg-surface px-5 py-2.5 text-sm font-semibold text-brand hover:bg-surface-2",
  ghost: "rounded-full px-4 py-2 text-sm font-medium text-muted hover:text-ink hover:bg-surface-2",
};

const PRIMARY_BG = "#8A7CEE";

export function Button({
  children,
  variant = "primary",
  className = "",
  type = "button",
  style,
  ...rest
}: {
  children: ReactNode;
  variant?: Variant;
  className?: string;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children">) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-1.5 transition-colors disabled:opacity-50 disabled:pointer-events-none ${VARIANT_CLASS[variant]} ${className}`.trim()}
      style={variant === "primary" ? { background: PRIMARY_BG, ...style } : style}
      {...rest}
    >
      {children}
    </button>
  );
}

export function ButtonLink({
  children,
  href,
  variant = "primary",
  className = "",
}: {
  children: ReactNode;
  href: string;
  variant?: Variant;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center gap-1.5 transition-colors ${VARIANT_CLASS[variant]} ${className}`.trim()}
      style={variant === "primary" ? { background: PRIMARY_BG } : undefined}
    >
      {children}
    </Link>
  );
}

/** 帳號與工具入口專用搜尋欄；不引用記帳本搜尋列。 */
export function SearchField({ label, value, onValueChange, className = "", ...props }: {
  label: string;
  value: string;
  onValueChange: (value: string) => void;
} & Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "value" | "onChange" | "aria-label">) {
  return (
    <div className={`portal-search flex min-w-0 items-center gap-2 px-4 py-2.5 ${className}`.trim()}>
      <FaIcon icon="magnifying-glass" size={14} className="shrink-0 text-[#9C94C4]" />
      <input {...props} type="search" aria-label={label} value={value} onChange={e => onValueChange(e.target.value)} className="portal-search__input min-w-0 w-full bg-transparent text-sm text-[#4A3B7C] outline-none placeholder:text-[#9C94C4]" />
      {value && <button type="button" aria-label="清除搜尋" className="grid size-5 shrink-0 place-items-center text-[#9C94C4]" onClick={() => onValueChange("")}><FaIcon icon="xmark" size={12} /></button>}
    </div>
  );
}
