import { notFound } from "next/navigation";
import { isValidRoomCode } from "@/lib/gamebundle/room";
import { RoomStoreProvider } from "@/components/gamebundle/room-store";

/** 這一層把同一個房間的所有頁面包在同一份狀態裡（大廳、設定、題庫、獎池、主持台、
 *  作答、結算都在改同一個房間）。階段 A 那份狀態存在 localStorage，
 *  **所以重新整理、換頁、關掉再打開都接得回去**——理由見 room-store.tsx。 */
export default async function RoomLayout({ children, params }: LayoutProps<"/party/room/[code]">) {
  const { code } = await params;
  if (!isValidRoomCode(code)) notFound();
  return <RoomStoreProvider code={code}>{children}</RoomStoreProvider>;
}
