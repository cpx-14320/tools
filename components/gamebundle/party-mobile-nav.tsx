"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { border, colors, radius, text } from "./theme";
import { ArtImg } from "./art-img";

/** 底部四格導覽（設計稿每一張手機稿的最下面那條）。深藍底、選中格亮藍。
 *
 *  四格是刻意的：首頁（建房／加入）、房間（目前這一場）、題庫、我的。**歷史紀錄放在
 *  「我的」底下**，不另外占一格——現場最常按的是前兩格，格子愈少愈好按。 */
const ITEMS = [
  { href: "/party", label: "首頁", icon: "house", artKey: "nav-home", exact: true },
  { href: "/party/rooms", label: "房間", icon: "users", artKey: "nav-room", exact: false },
  { href: "/party/banks", label: "題庫", icon: "book", artKey: "nav-bank", exact: false },
  { href: "/party/me", label: "我的", icon: "user", artKey: "nav-me", exact: false },
];

export function PartyMobileNav() {
  const pathname = usePathname() ?? "/party";

  return (
    <nav
      className="absolute inset-x-0 bottom-0 z-20 flex items-stretch justify-around gap-1 px-2 pb-[max(8px,env(safe-area-inset-bottom))] pt-2"
      style={{ background: colors.navy, borderTop: border.solid }}
    >
      {ITEMS.map((item) => {
        const active = item.exact ? pathname === item.href : pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={`flex flex-1 flex-col items-center gap-1 ${radius.field} py-2`}
            style={{
              background: active ? colors.blue : "transparent",
              border: active ? border.solid : "2px solid transparent",
              color: active ? "#FFFFFF" : colors.navyMuted,
            }}
          >
            <span className="flex h-7 items-center justify-center">
              <ArtImg artKey={item.artKey} alt="" size={26} rounded={false} />
            </span>
            <span className={text.badge}>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

/** 遊戲進行中不顯示底部導覽（設計稿 06 的答題頁底下是存活列不是導覽列）——
 *  作答到一半誤觸「題庫」會直接離開那一題。 */
export function shouldHideNav(pathname: string): boolean {
  return /\/room\/[^/]+\/(play|result|host)/.test(pathname);
}
