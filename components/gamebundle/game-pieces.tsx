"use client";

import { GAME_STATUS_LABELS, type GameMeta } from "@/lib/gamebundle/games";
import { border, colors, radius, text } from "./theme";
import { FaIcon } from "./fa-icon";
import { ArtImg } from "./art-img";
import { PartyCard, Pill, type Size, scale } from "./ui";

/** 遊戲封面卡（設計稿 01 的熱門遊戲、04 的 2 欄清單）。
 *  **文字一律用 DOM 畫在圖上**，不要把字烘進封面圖（跨工具規則 5）——
 *  封面只有插畫，遊戲名稱是 HTML。 */
export function GameCoverCard({
  game,
  selected,
  onSelect,
}: {
  game: GameMeta;
  selected?: boolean;
  onSelect?: () => void;
}) {
  const unavailable = game.status === "planned";

  return (
    <button
      type="button"
      onClick={unavailable ? undefined : onSelect}
      disabled={unavailable}
      aria-pressed={selected}
      className={`relative flex flex-col overflow-hidden ${radius.cardLarge} text-left transition-transform active:translate-y-[2px]`}
      style={{
        border: selected ? `3px solid ${colors.yellow}` : border.solid,
        boxShadow: selected ? "0 0 0 3px rgba(255,211,41,0.45), 0 6px 0 rgba(23,33,59,0.25)" : "0 6px 0 rgba(23,33,59,0.25)",
        background: "linear-gradient(180deg, #7FD4FF 0%, #16AAFF 100%)",
        opacity: unavailable ? 0.65 : 1,
      }}
    >
      <ArtImg artKey={game.coverKey} alt="" className="h-[92px] w-full" rounded={false} />
      <span
        className={`flex items-center justify-center px-2 py-2 text-center ${text.cardTitle}`}
        style={{ background: "rgba(23,33,59,0.78)", color: "#FFFFFF" }}
      >
        {game.name}
      </span>
      {selected ? (
        <span className="absolute right-1.5 top-1.5">
          <FaIcon icon="circle-check" size={22} color={colors.green} />
        </span>
      ) : null}
      {unavailable ? (
        <span className="absolute left-1.5 top-1.5">
          <Pill tone="danger">{GAME_STATUS_LABELS[game.status]}</Pill>
        </span>
      ) : null}
    </button>
  );
}

/** 選到的遊戲的詳情條（設計稿 04 最下面那張）。 */
export function GameDetailBar({ game, onApply }: { game: GameMeta; onApply?: () => void }) {
  return (
    <PartyCard tone="panel" className="flex items-center gap-2">
      <ArtImg artKey={game.coverKey} alt="" size={60} />
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <span className={text.cardTitle} style={{ color: colors.ink }}>
          {game.name}
        </span>
        <span className={text.note} style={{ color: colors.muted }}>
          {game.tagline}
        </span>
        <Pill tone="white" icon="users">
          建議人數：{game.minPlayers}～{game.maxPlayers} 人
        </Pill>
      </div>
      {onApply ? (
        <button
          type="button"
          onClick={onApply}
          className={`flex min-h-[48px] flex-col items-center justify-center gap-1 ${radius.field} px-3`}
          style={{ background: "linear-gradient(180deg, #FFE066, #FFC700)", border: border.solid, boxShadow: "0 5px 0 #17213B" }}
        >
          <FaIcon icon="play" size={16} color={colors.outline} />
          <span className={text.badge} style={{ color: colors.outline }}>
            套用到本輪
          </span>
        </button>
      ) : null}
    </PartyCard>
  );
}

/** 分類膠囊（設計稿 04：全部／問答／團隊／派對）。 */
export function CategoryPills({
  categories,
  value,
  onChange,
}: {
  categories: readonly { id: string; name: string }[];
  value: string;
  onChange: (id: string) => void;
}) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-1">
      {categories.map((c) => {
        const active = c.id === value;
        return (
          <button
            key={c.id}
            type="button"
            onClick={() => onChange(c.id)}
            className={`shrink-0 ${radius.pill} px-3 py-2 ${text.badge}`}
            style={{
              background: active ? "linear-gradient(180deg, #FFE066, #FFC700)" : "rgba(255,255,255,0.22)",
              color: active ? colors.outline : "#FFFFFF",
              border: border.solid,
              boxShadow: active ? "0 4px 0 #17213B" : "none",
            }}
          >
            {c.name}
          </button>
        );
      })}
    </div>
  );
}

/** 獎品卡（設計稿 07 的紫色抽獎區）。 */
export function PrizeCard({
  prizeName,
  prizeArtKey = "prize-ticket",
  winner,
  size = "mobile",
}: {
  prizeName: string;
  prizeArtKey?: string;
  winner?: { nickname: string; avatarId: string } | null;
  size?: Size;
}) {
  return (
    <PartyCard tone="purple" className="flex items-center gap-3">
      <div className="flex flex-1 flex-col items-center gap-1">
        <ArtImg artKey={prizeArtKey} alt="" size={size === "display" ? 120 : 72} />
        <span
          className={`${radius.pill} px-2 py-1 ${scale(size).badge}`}
          style={{ background: colors.yellow, color: colors.outline, border: border.solid }}
        >
          {prizeName}
        </span>
      </div>

      <FaIcon icon="caret-right" size={size === "display" ? 32 : 20} color={colors.yellow} />

      <div className="flex flex-1 flex-col items-center gap-1">
        <span
          className={`${radius.pill} px-2 py-1 ${scale(size).badge}`}
          style={{ background: colors.yellow, color: colors.outline, border: border.solid }}
        >
          本關幸運得主！
        </span>
        {winner ? (
          <div className="flex flex-col items-center gap-1">
            <ArtImg artKey={winner.avatarId} alt="" size={size === "display" ? 110 : 64} />
            <span className={scale(size).badge} style={{ color: "#FFFFFF" }}>
              {winner.nickname}
            </span>
          </div>
        ) : (
          <span className={scale(size).note} style={{ color: "#FFFFFF" }}>
            還沒抽
          </span>
        )}
      </div>
    </PartyCard>
  );
}

/** 答對／答錯分組（設計稿 07 的綠紅兩區）。 */
export function PlayerResultGroup({
  tone,
  title,
  players,
}: {
  tone: "correct" | "wrong";
  title: string;
  players: { memberId: string; nickname: string; avatarId: string }[];
}) {
  const correct = tone === "correct";
  return (
    <div
      className={`flex flex-1 flex-col gap-2 ${radius.card} p-2`}
      style={{
        background: correct ? "linear-gradient(180deg, #BDF5A8, #7FE45C)" : "linear-gradient(180deg, #FFB3C4, #FF7D9B)",
        border: border.solid,
      }}
    >
      <span className={`flex items-center gap-1 ${text.badge}`} style={{ color: colors.outline }}>
        <FaIcon icon={correct ? "crown" : "circle-xmark"} size={13} color={correct ? colors.yellow : colors.danger} />
        {title}（{players.length} 人）
      </span>
      <div className="flex flex-wrap gap-1">
        {players.map((p) => (
          <div key={p.memberId} className="flex flex-col items-center gap-1" style={{ width: 54 }}>
            <ArtImg artKey={p.avatarId} alt="" size={40} />
            <span
              className={`max-w-full truncate ${radius.pill} px-2 ${text.micro}`}
              style={{ background: colors.navy, color: "#FFFFFF" }}
            >
              {p.nickname}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
