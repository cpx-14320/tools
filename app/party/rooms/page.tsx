import { getSessionUser } from "@/lib/auth";
import { checkGate } from "@/lib/gamebundle/access";
import { getGamebundleSettings } from "@/lib/gamebundle/settings.server";
import { RoomsView } from "./rooms-view";

/** 建立房間／輸入代碼加入（設計稿 02）。一張稿兩個入口，所以做成同一頁兩張卡——
 *  現場的人多半是「別人已經開好房、我要加入」，把加入藏進第二層會變得很難找。 */
export const dynamic = "force-dynamic";

export default async function RoomsPage() {
  const [{ access }, user] = await Promise.all([getGamebundleSettings(), getSessionUser()]);
  return <RoomsView hostGate={checkGate(access.host, user)} defaultNickname={user?.name ?? ""} />;
}
