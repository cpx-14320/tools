import { getSessionUser } from "@/lib/auth";
import { checkGate } from "@/lib/gamebundle/access";
import { getGamebundleSettings } from "@/lib/gamebundle/settings.server";
import { HomeView } from "./home-view";

/** 首頁（設計稿 01）。
 *
 *  force-dynamic：要讀 session 與 appSettings 決定「建立房間」這顆按鈕要不要先登入，
 *  不能被靜態化。 */
export const dynamic = "force-dynamic";

export default async function PartyHomePage() {
  const [{ access }, user] = await Promise.all([getGamebundleSettings(), getSessionUser()]);
  return <HomeView hostGate={checkGate(access.host, user)} signedIn={!!user} displayName={user?.name ?? null} />;
}
