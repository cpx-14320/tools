import { notFound } from "next/navigation";
import { findGame } from "@/lib/gamebundle/games";
import type { GameId } from "@/lib/gamebundle/types";
import { GameDetailView } from "./game-detail-view";

/** 遊戲介紹（設計稿 P06）：規則、推薦人數、遊戲時間、特色、套用此遊戲。 */
export default async function GameDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const game = findGame(id as GameId);
  if (!game) notFound();
  return <GameDetailView game={game} />;
}
