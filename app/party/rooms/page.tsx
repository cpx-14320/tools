import { getSessionUser } from "@/lib/auth";
import { checkGate } from "@/lib/gamebundle/access";
import { getGamebundleSettings } from "@/lib/gamebundle/settings.server";
import { RoomsView } from "./rooms-view";

/** 建立房間／輸入代碼加入（設計稿 02）。一張稿兩個入口，所以做成同一頁兩張卡——
 *  現場的人多半是「別人已經開好房、我要加入」，把加入藏進第二層會變得很難找。 */
export const dynamic = "force-dynamic";

export default async function RoomsPage({ searchParams }: PageProps<"/party/rooms">) {
  const [{ access }, user, query] = await Promise.all([getGamebundleSettings(), getSessionUser(), searchParams]);
  // 邀請連結是 /party/rooms?code=123456（大廳那顆「複製邀請連結」產生的），
  // 帶了房號就把六格填好——現場最常是「點了群組裡的連結」而不是自己打六個數字。
  const invited = typeof query.code === "string" ? query.code.replace(/\D/g, "").slice(0, 6) : "";
  return <RoomsView hostGate={checkGate(access.host, user)} defaultNickname={user?.name ?? ""} defaultCode={invited} />;
}
