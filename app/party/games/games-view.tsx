"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { GAME_CATEGORIES, gamesInCategory } from "@/lib/gamebundle/games";
import type { GameId } from "@/lib/gamebundle/types";
import { applyGame, lastRoomCode } from "@/components/gamebundle/room-store";
import { CategoryPills, GameCoverCard, GameDetailBar } from "@/components/gamebundle/game-pieces";
import { PartyPageHeader } from "@/components/gamebundle/page-header";
import { spacing, text } from "@/components/gamebundle/theme";
import { PartyCard } from "@/components/gamebundle/ui";

/** 設計稿 04：分類膠囊 → 2 欄封面（選中描邊）→ 底部詳情條「套用到本輪」。 */
export function GamesView() {
  const router = useRouter();
  const [category, setCategory] = useState("all");
  const [selected, setSelected] = useState<GameId>("quiz");

  const games = gamesInCategory(category);
  const detail = games.find((g) => g.id === selected) ?? games[0];

  return (
    <div className={`flex flex-col ${spacing.section} pb-2`}>
      <PartyPageHeader title="選擇" accent="本輪遊戲" subtitle="歡樂聚會小遊戲，炒熱氣氛、增進感情！" />

      <CategoryPills categories={GAME_CATEGORIES} value={category} onChange={setCategory} />

      <div className="grid grid-cols-2 gap-2">
        {games.map((game) => (
          <GameCoverCard key={game.id} game={game} selected={game.id === selected} onSelect={() => setSelected(game.id)} />
        ))}
      </div>

      {detail ? (
        <>
          <GameDetailBar
            game={detail}
            onApply={() => {
              // 套用到「這台裝置最後碰過的房間」。還沒有房間就先去建一間
              // （不要導到一個不存在的房號）
              const code = lastRoomCode();
              if (!code) {
                router.push("/party/rooms");
                return;
              }
              applyGame(code, detail.id);
              router.push(`/party/room/${code}/lobby`);
            }}
          />
          <PartyCard tone="navy" className="flex flex-col gap-1">
            {detail.rules.map((rule) => (
              <span key={rule} className={text.note} style={{ color: "#FFFFFF" }}>
                ・{rule}
              </span>
            ))}
          </PartyCard>
        </>
      ) : null}
    </div>
  );
}
