"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { colors, gradient } from "./theme";
import "./party.css";
import { PartyMobileNav, shouldHideNav } from "./party-mobile-nav";

/**
 * 手機外框。寬螢幕時是置中的 430px 手機框——**外框數字刻意跟另外三個工具對齊**
 * （h-dvh、sm:h-[850px]、max-w-[430px]、sm:border-[6px]），從入口頁跳進來時外框不會晃。
 * 改任何一邊的數字要四個工具一起改。
 *
 * 跟另外三個工具唯一的差別是底色：那三套是淺底，這套是靛藍 → 天空藍的漸層。
 *
 * h-dvh 而不是 h-screen、transform: translateZ(0) 讓 fixed 子孫貼齊卡片——這兩個細節
 * 的理由見 components/transit/transit-mobile-shell.tsx 的註解，那裡寫得最完整，
 * 這裡不重抄一遍。
 */
export function PartyMobileShell({ children }: { children: ReactNode }) {
  const pathname = usePathname() ?? "/party";
  const hideNav = shouldHideNav(pathname);

  return (
    <div className="flex min-h-dvh justify-center px-0 py-0 sm:px-4 sm:py-6" style={{ background: "#CFE8FB" }}>
      <div
        className="pt-app relative flex h-dvh w-full max-w-[430px] flex-col overflow-hidden sm:h-[850px] sm:rounded-[2.25rem] sm:border-[6px] sm:border-white sm:shadow-2xl"
        style={{ background: gradient.page, color: colors.ink, transform: "translateZ(0)" }}
      >
        {/* 背景圖樣：低透明度的星星／盾牌。素材還沒做好時這層就是單純的漸層，
            不會有破圖（ArtImg 的替代樣式不適合當背景，所以這裡直接用 CSS 判斷）。 */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.18]"
          style={{ backgroundImage: "url(/gamebundle/bg-pattern.webp)", backgroundSize: "260px" }}
        />
        <main className={`relative z-10 min-h-0 flex-1 overflow-y-auto px-3 pt-3 ${hideNav ? "pb-4" : "pb-24"}`}>
          {children}
        </main>
        {hideNav ? null : <PartyMobileNav />}
      </div>
    </div>
  );
}
