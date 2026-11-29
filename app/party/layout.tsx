import type { Metadata } from "next";
import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth";
import { checkGate, loginRedirectFor } from "@/lib/gamebundle/access";
import { getGamebundleSettings } from "@/lib/gamebundle/settings.server";
import { ToolAccessDenied } from "@/components/tool-access-denied";
import { PartyMobileShell } from "@/components/gamebundle/party-mobile-shell";

export const metadata: Metadata = { title: "聚會遊戲室" };

/** 聚餐現場的人不會先註冊，所以這棵路由樹**預設不擋**。要不要擋由管理後台決定
 *  （appSettings.access.play：免登入／要登入／要權限），邏輯在 lib/gamebundle/access.ts。
 *
 *  這裡只擋畫面。**API route 要各自再擋一次**——只擋畫面等於沒擋。
 *
 *  建立房間與題庫是另外兩個入口（access.host / access.banks），在那幾頁各自檢查，
 *  不在這一層，不然「玩家免登入」就會被「建房要登入」連坐。 */
export default async function PartyLayout({ children }: { children: ReactNode }) {
  const [{ access }, user] = await Promise.all([getGamebundleSettings(), getSessionUser()]);
  const gate = checkGate(access.play, user);

  if (gate === "need-login") redirect(loginRedirectFor("/party"));
  if (gate === "need-permission") return <ToolAccessDenied toolName="聚會遊戲室" />;

  return <PartyMobileShell>{children}</PartyMobileShell>;
}
