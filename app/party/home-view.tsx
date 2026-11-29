"use client";

import Link from "next/link";
import type { GateResult } from "@/lib/gamebundle/access";
import { GAMES } from "@/lib/gamebundle/games";
import { DEMO_ROOM_CODE } from "@/lib/gamebundle/mock-data";
import { ArtImg } from "@/components/gamebundle/art-img";
import { FaIcon } from "@/components/gamebundle/fa-icon";
import { GameCoverCard } from "@/components/gamebundle/game-pieces";
import { border, colors, radius, spacing, text } from "@/components/gamebundle/theme";
import { DemoBadge, EntryTile, PartyCard, Pill, SectionTitle, StrokeText } from "@/components/gamebundle/ui";

/**
 * 首頁（設計稿 01）：品牌 → 三個大入口 → 熱門遊戲 2×2。
 *
 * **設計稿頂部那排體力／金幣／寶石／票券沒有做**，理由寫在 page-header.tsx。
 * 那個位置改成顯示「你現在是誰」：訪客就寫訪客（並給一條註冊的路），登入了就寫名字。
 */
export function HomeView({
  hostGate,
  signedIn,
  displayName,
}: {
  hostGate: GateResult;
  signedIn: boolean;
  displayName: string | null;
}) {
  const hotGames = GAMES.slice(0, 4);

  return (
    <div className={`flex flex-col ${spacing.section} pb-2`}>
      {/* 身分列：取代設計稿的資源列 */}
      <div className="flex items-center justify-between gap-2">
        <Pill tone="navy" icon={signedIn ? "user-check" : "user"}>
          {signedIn ? displayName ?? "已登入" : "訪客"}
        </Pill>
        <div className="flex items-center gap-2">
          <DemoBadge />
          {signedIn ? null : (
            <Link href="/register" className={`${radius.pill} px-3 py-1 ${text.badge}`} style={{ background: colors.yellow, border: border.solid, color: colors.outline }}>
              註冊保留紀錄
            </Link>
          )}
        </div>
      </div>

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
