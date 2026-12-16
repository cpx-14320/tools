"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";
import { petIllustrated } from "./pet-help-theme";
import { modalLayout } from "./theme";

/** 尺寸與靠下定位沿用一般功能彈窗；插畫外觀獨立，只有中段內容捲動。 */
export function PetIllustratedModal({ open, onClose, title, headerIcon, subtitle, children, footer }: {
  open: boolean;
  onClose: () => void;
  title: string;
  headerIcon?: string;
  subtitle?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
}) {
  const titleId = useId();
  const subtitleId = useId();
  const panelRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement;
    panelRef.current?.focus();
    return () => {
      if (previous instanceof HTMLElement && previous.isConnected) previous.focus();
    };
  }, [open]);

  if (!open) return null;

  return (
    // 與現行 PetModal 相同，以 APP 的 transform 外框作為 fixed 定位範圍。
    <div className={modalLayout.overlay} onClick={onClose}>
      <div aria-hidden className="absolute inset-0 bg-[#2B1B46]/55" />
      <div className={modalLayout.placement}>
      <section
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={subtitle ? subtitleId : undefined}
        tabIndex={-1}
        className={`${modalLayout.panel} ${modalLayout.standard} outline-none ${petIllustrated.frame}`}
        onClick={(event) => event.stopPropagation()}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.stopPropagation();
            onClose();
          }
          if (event.key !== "Tab") return;
          // 商店數量視窗嵌在商店內，避免外層再次攔截內層的焦點循環。
          event.stopPropagation();
          const controls = panelRef.current?.querySelectorAll<HTMLElement>('button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href], [tabindex="0"]');
          const first = controls?.[0];
          const last = controls?.[controls.length - 1];
          if (!first || !last) { event.preventDefault(); return; }
          if (event.shiftKey && (document.activeElement === first || document.activeElement === panelRef.current)) {
            event.preventDefault();
            last.focus();
          } else if (!event.shiftKey && (document.activeElement === last || document.activeElement === panelRef.current)) {
            event.preventDefault();
            first.focus();
          }
        }}
      >
        <div className={petIllustrated.panel}>
          <header className={petIllustrated.header}>
            {headerIcon && <span aria-hidden className="size-11 shrink-0 bg-contain bg-center bg-no-repeat" style={{ backgroundImage: `url("${headerIcon}")` }} />}
            <h2 id={titleId} className={petIllustrated.title}>{title}</h2>
            <button type="button" onClick={onClose} aria-label="關閉" className={petIllustrated.close}>
              <svg aria-hidden viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"><path d="m6 6 12 12M18 6 6 18" /></svg>
            </button>
          </header>
          <div className={`${petIllustrated.body} ${footer ? petIllustrated.bodyBottom : petIllustrated.safeBottom}`}>
            {subtitle && <p id={subtitleId} className={petIllustrated.subtitle}>{subtitle}</p>}
            {children}
          </div>
          {footer && <footer className={petIllustrated.footer}><div className="w-full">{footer}</div></footer>}
        </div>
      </section>
      </div>
    </div>
  );
}
