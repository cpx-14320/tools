import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isValidRoomCode } from "@/lib/gamebundle/room";
import { RoomStoreProvider } from "@/components/gamebundle/room-store";
import { DisplayView } from "./display-view";

export const metadata: Metadata = { title: "投影畫面" };
export const dynamic = "force-dynamic";

/**
 * 公開投影（設計稿 08）。**這一頁不在 /party 底下，也不需要登入**——電視、投影機
 * 不會有人的帳號。它靠網址裡那段可撤銷的展示權杖授權；**階段 A 先用房號佔位**，
 * 所以這裡就是把那個房號的房間狀態接上（版面與安全規則寫在 display-view.tsx）。
 */
export default async function DisplayPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  // 階段 A 的權杖就是房號；階段 B 換成獨立的展示權杖，這裡改成去伺服器換房間 id
  if (!isValidRoomCode(token)) notFound();

  return (
    <RoomStoreProvider code={token}>
      <DisplayView />
    </RoomStoreProvider>
  );
}
