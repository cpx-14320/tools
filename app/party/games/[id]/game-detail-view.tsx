"use client";

import { useRouter } from "next/navigation";
import { defaultConfig, estimateMinutes } from "@/lib/gamebundle/game-config";
import { GAME_STATUS_LABELS, type GameMeta } from "@/lib/gamebundle/games";
import { applyGame, lastRoomCode } from "@/components/gamebundle/room-store";
import { PartyPageHeader } from "@/components/gamebundle/page-header";
import { ArtImg } from "@/components/gamebundle/art-img";
import { FaIcon } from "@/components/gamebundle/fa-icon";
import { border, colors, gap, radius, spacing, text } from "@/components/gamebundle/theme";
import { PartyButton, PartyCard, Pill, SettingRow, StrokeText } from "@/components/gamebundle/ui";

/** 設計稿 P06 的版型：封面標題條 → 遊戲規則／推薦人數／遊戲時間／遊戲特色 → 套用此遊戲。 */
export function GameDetailView({ game }: { game: GameMeta }) {
  const router = useRouter();
  const estimate = estimateMinutes(defaultConfig(game.id), false);
  const unavailable = game.status === "planned";

  return (
    <div className={`flex flex-col ${spacing.section} pb-2`}>
      <PartyPageHeader title="遊戲" accent="介紹" />

      <div className="flex items-center justify-center gap-2">
        <ArtImg artKey="mascot-slime" alt="" size={48} rounded={false} />
        <ArtImg artKey={game.coverKey} alt="" size={96} />
        <ArtImg artKey="mascot-main" alt="" size={48} rounded={false} />
      </div>

      <div className={`mx-auto ${radius.pill} px-6 py-2`} style={{ background: "linear-gradient(180deg, #FFE066, #FFC700)", border: border.solid, boxShadow: "0 5px 0 #17213B" }}>
        <StrokeText level="title">{game.name}</StrokeText>
      </div>

      <PartyCard tone="panel" className="flex flex-col">
        <SettingRow icon="book-open" label="遊戲規則">
          <span className={`block max-w-[190px] text-right ${text.note}`} style={{ color: colors.ink }}>
            {game.tagline}
          </span>
        </SettingRow>
        <SettingRow icon="users" label="推薦人數">
          <Pill tone="white">
            {game.minPlayers} – {game.maxPlayers} 人
          </Pill>
        </SettingRow>
        <SettingRow icon="clock" label="遊戲時間">
          <Pill tone="white">
            約 {estimate.min} – {estimate.max} 分鐘
          </Pill>
        </SettingRow>
        <SettingRow icon="star" label="遊戲特色">
          <span className="flex flex-col items-end gap-1">
            {game.rules.map((rule) => (
              <span key={rule} className={`flex items-center ${gap.xs} ${text.micro}`} style={{ color: colors.ink }}>
                <FaIcon icon="circle-check" size={12} color={colors.success} />
                {rule}
              </span>
            ))}
          </span>
        </SettingRow>
      </PartyCard>

      <PartyCard tone="navy" className="flex items-center justify-between">
        <span className={text.note} style={{ color: "#FFFFFF" }}>
          目前狀態
        </span>
        <Pill tone={game.status === "ready" ? "success" : game.status === "preview" ? "yellow" : "danger"}>
          {GAME_STATUS_LABELS[game.status]}
        </Pill>
      </PartyCard>

      <PartyButton
        tone="yellow"
        icon="gamepad"
        block
        disabled={unavailable}
        onClick={() => {
          const code = lastRoomCode();
          if (!code) {
            router.push("/party/rooms");
            return;
          }
          applyGame(code, game.id);
          router.push(`/party/room/${code}/lobby`);
        }}
      >
        {unavailable ? "這款還沒開放" : "套用此遊戲"}
      </PartyButton>

      {unavailable ? (
        <span className={text.note} style={{ color: "#FFFFFF" }}>
          這一期先把答題類做完（知識大挑戰、生存淘汰、默契大考驗），你畫我猜等即時連線接上之後再做。
        </span>
      ) : null}
    </div>
  );
}
