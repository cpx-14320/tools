"use client";

import type { GateResult } from "@/lib/gamebundle/access";
import { GAMES } from "@/lib/gamebundle/games";
import { DEMO_ROOM_CODE } from "@/lib/gamebundle/mock-data";
import { ArtImg } from "@/components/gamebundle/art-img";
import { FaIcon } from "@/components/gamebundle/fa-icon";
import { GameCoverCard } from "@/components/gamebundle/game-pieces";
import { colors, spacing, text } from "@/components/gamebundle/theme";
import { EntryTile, PartyCard, SectionTitle, StrokeText } from "@/components/gamebundle/ui";

/**
 * 首頁（設計稿 01）：品牌 → 三個大入口 → 熱門遊戲 2×2。
 *
 * **頂部不放任何身分列**：設計稿那排體力／金幣／寶石／票券是風格示意（沒有貨幣系統），
 * 而「你是誰」屬於「我的」那一頁，首頁只留品牌與三個入口——這一頁的工作是讓人在三秒內
 * 按到「建立房間」或「加入房間」。
 */
export function HomeView({ hostGate }: { hostGate: GateResult }) {
  const hotGames = GAMES.slice(0, 4);

  return (
    <div className={`flex flex-col ${spacing.section} pb-2`}>
      {/* 品牌 */}
      <div className="flex flex-col items-center gap-1">
        <div className="flex items-end gap-1">
          <ArtImg artKey="mascot-main" alt="" size={64} rounded={false} />
          <ArtImg artKey="logo" alt="聚會遊戲室" size={150} rounded={false} className="!h-14 !w-auto" />
          <ArtImg artKey="mascot-slime" alt="" size={52} rounded={false} />
        </div>
        <h1 className="text-center">
          <StrokeText level="heroTitle">今天</StrokeText>
          <StrokeText level="heroTitle" accent={colors.yellow}>
            玩
          </StrokeText>
          <StrokeText level="heroTitle">什麼？</StrokeText>
        </h1>
        <p className={text.body} style={{ color: "#FFFFFF" }}>
          多人同樂・派對聚會遊戲平台
        </p>
      </div>

      {/* 三個大入口 */}
      <div className="grid grid-cols-3 gap-2">
        <EntryTile
          href={hostGate === "allow" ? "/party/rooms" : "/login?next=/party/rooms"}
          icon="house-chimney-crack"
          artSlot={<ArtImg artKey="mascot-main" alt="" size={48} rounded={false} />}
          label="建立房間"
          tone="yellow"
          note={hostGate === "allow" ? undefined : "要先登入"}
        />
        <EntryTile
          href="/party/rooms"
          icon="keyboard"
          artSlot={<ArtImg artKey="mascot-slime" alt="" size={48} rounded={false} />}
          label="輸入代碼加入"
          tone="purple"
        />
        <EntryTile
          href={`/party/room/${DEMO_ROOM_CODE}/lobby`}
          icon="rocket"
          artSlot={<ArtImg artKey="mascot-champion" alt="" size={48} rounded={false} />}
          label="快速試玩"
          tone="green"
        />
      </div>

      {/* 熱門遊戲 */}
      <div className={`flex flex-col ${spacing.card}`}>
        <SectionTitle icon="crown">熱門遊戲</SectionTitle>
        <div className="grid grid-cols-2 gap-2">
          {hotGames.map((game) => (
            <GameCoverCard key={game.id} game={game} />
          ))}
        </div>
      </div>

      <PartyCard tone="navy" className="flex items-center gap-2">
        <FaIcon icon="circle-info" size={16} color={colors.yellow} />
        <span className={text.note} style={{ color: "#FFFFFF" }}>
          目前是版面試玩階段：房間、題目與分數都是假資料，還沒有真的跨裝置連線。
        </span>
      </PartyCard>
    </div>
  );
}
