"use client";

import { useState } from "react";
import { formatRoomCode } from "@/lib/gamebundle/room";
import { border, colors, displayText, radius, text } from "./theme";
import { FaIcon } from "./fa-icon";
import { ArtImg } from "./art-img";
import { InsetPanel, PartyCard, Pill, type Size, scale } from "./ui";

/**
 * 房間代碼卡（設計稿 P04 的第一張卡）。
 *
 * **沒有掃碼加入**：設計稿上那個 QR 不做。現場唸六位數字或把連結貼到群組就夠了，
 * 而 QR 要等房間真的在伺服器上才有意義——階段 A 產出來的碼會指向一個不存在的房間，
 * 掃了沒反應比沒有這顆按鈕更糟。所以這裡放「複製邀請連結」。
 */
export function RoomCodePanel({
  code,
  playerCount,
  capacity,
  inviteUrl,
}: {
  code: string;
  playerCount: number;
  capacity: number;
  /** 要複製的邀請連結。不給就只複製房號 */
  inviteUrl?: string;
}) {
  const [copied, setCopied] = useState<"code" | "link" | null>(null);

  async function copy(kind: "code" | "link") {
    try {
      await navigator.clipboard.writeText(kind === "code" ? code : (inviteUrl ?? code));
      setCopied(kind);
      setTimeout(() => setCopied(null), 2000);
    } catch {
      // 複製失敗（權限、非 HTTPS）就算了——代碼本來就看得見，現場用唸的也可以
      setCopied(null);
    }
  }

  return (
    <PartyCard tone="yellow" className="flex items-center justify-between gap-2">
      <button type="button" onClick={() => copy("code")} className="flex items-center gap-2 text-left" aria-label="複製房間代碼">
        <FaIcon icon="house" size={24} color={colors.pink} />
        <span className="flex flex-col">
          <span className={text.label} style={{ color: colors.outline }}>
            房間代碼
          </span>
          <span className={`${text.hero} tabular-nums tracking-widest`} style={{ color: colors.outline }}>
            {formatRoomCode(code)}
          </span>
        </span>
        <FaIcon icon={copied === "code" ? "check" : "copy"} size={14} color={copied === "code" ? colors.success : colors.outline} />
      </button>

      <span className="flex flex-col items-end gap-1">
        <span className={`${text.label} tabular-nums`} style={{ color: colors.outline }}>
          {playerCount} / {capacity} 人
        </span>
        <button
          type="button"
          onClick={() => copy("link")}
          className={`flex items-center gap-1 ${radius.field} px-3 py-2`}
          style={{ background: "#FFFFFF", border: border.solid, boxShadow: "0 4px 0 #17213B" }}
        >
          <FaIcon icon={copied === "link" ? "check" : "link"} size={14} color={copied === "link" ? colors.success : colors.purple} />
          <span className={text.micro} style={{ color: colors.outline }}>
            {copied === "link" ? "已複製" : "複製邀請連結"}
          </span>
        </button>
      </span>
    </PartyCard>
  );
}

/** 玩家頭像（圓形頭像 ＋ 名字 ＋ 狀態標記）。
 *  狀態**不能只靠顏色**：已淘汰加叉、離線加插頭、已作答加勾。 */
export function PlayerAvatar({
  nickname,
  avatarId,
  size = 56,
  state,
  textSize = "mobile",
}: {
  nickname: string;
  avatarId: string;
  size?: number;
  state?: "ready" | "answered" | "eliminated" | "offline" | "waiting";
  textSize?: Size;
}) {
  const badge = {
    ready: { icon: "check", bg: colors.success },
    answered: { icon: "paper-plane", bg: colors.blue },
    eliminated: { icon: "xmark", bg: colors.danger },
    offline: { icon: "plug-circle-xmark", bg: colors.muted },
    waiting: { icon: "ellipsis", bg: colors.warning },
  } as const;
  const mark = state ? badge[state] : null;
  const dimmed = state === "eliminated" || state === "offline";

  return (
    <div className="flex flex-col items-center gap-1" style={{ width: size + 8 }}>
      <div className="relative" style={{ opacity: dimmed ? 0.55 : 1 }}>
        <span
          className="block overflow-hidden rounded-full"
          style={{ width: size, height: size, border: border.solid, background: "#FFFFFF" }}
        >
          <ArtImg artKey={avatarId} alt="" size={size} rounded={false} />
        </span>
        {mark ? (
          <span
            className="absolute -bottom-0.5 -right-0.5 flex h-5 w-5 items-center justify-center rounded-full"
            style={{ background: mark.bg, border: border.solid }}
          >
            <FaIcon icon={mark.icon} size={10} color="#FFFFFF" />
          </span>
        ) : null}
      </div>
      <span
        className={`max-w-full truncate ${radius.pill} px-2 py-1 ${scale(textSize).micro}`}
        style={{ background: colors.navy, color: "#FFFFFF" }}
      >
        {nickname}
      </span>
    </div>
  );
}

/** 隊伍卡（設計稿 03 的三張彩色長條）。 */
export function TeamCard({
  name,
  colorId,
  members,
  score,
  alive,
  onOpen,
}: {
  name: string;
  colorId: string;
  members: { memberId: string; nickname: string; avatarId: string }[];
  score?: number;
  alive?: { alive: number; total: number };
  onOpen?: () => void;
}) {
  const tone = (["yellow", "purple", "green", "pink", "blue"].includes(colorId) ? colorId : "blue") as
    | "yellow"
    | "purple"
    | "green"
    | "pink"
    | "blue";

  return (
    <PartyCard tone={tone} onClick={onOpen} className="flex items-center gap-2">
      <div className="flex flex-col items-center gap-1">
        <ArtImg artKey={`team-${colorId}`} alt="" size={40} />
        <span className={`${radius.pill} px-2 py-1 ${text.badge}`} style={{ background: "#FFFFFF", color: colors.ink }}>
          {name}
        </span>
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <div className="flex items-center gap-2">
          <FaIcon icon="users" size={13} color="#FFFFFF" />
          <span className={text.badge} style={{ color: "#FFFFFF" }}>
            {members.length} 人
          </span>
          {alive ? (
            <span className={text.badge} style={{ color: "#FFFFFF" }}>
              ・存活 {alive.alive}/{alive.total}
            </span>
          ) : null}
          {typeof score === "number" ? (
            <span className={`ml-auto ${text.badge} tabular-nums`} style={{ color: "#FFFFFF" }}>
              {score.toLocaleString()} 分
            </span>
          ) : null}
        </div>
        <div className="flex gap-1 overflow-x-auto">
          {members.slice(0, 5).map((m) => (
            <PlayerAvatar key={m.memberId} nickname={m.nickname} avatarId={m.avatarId} size={38} />
          ))}
          {members.length > 5 ? (
            <span className={`self-center ${text.badge}`} style={{ color: "#FFFFFF" }}>
              +{members.length - 5}
            </span>
          ) : null}
        </div>
      </div>

      {onOpen ? <FaIcon icon="chevron-right" size={18} color="#FFFFFF" /> : null}
    </PartyCard>
  );
}

/** 答題頁最上面那排隊伍分數膠囊（設計稿 06）。 */
export function TeamScorePills({
  teams,
  size = "mobile",
}: {
  teams: { teamId: string; name: string; colorId: string; score: number }[];
  size?: Size;
}) {
  return (
    <div className="flex gap-2">
      {teams.map((t, index) => (
        <div
          key={t.teamId}
          className={`flex flex-1 items-center justify-center gap-2 ${radius.pill} px-2 py-1`}
          style={{ background: colors.navy, border: border.solid }}
        >
          {index === 0 ? <FaIcon icon="crown" size={size === "display" ? 20 : 12} color={colors.yellow} /> : null}
          <span className={scale(size).micro} style={{ color: "#FFFFFF" }}>
            {t.name}
          </span>
          <span className={`${scale(size).badge} tabular-nums`} style={{ color: colors.yellow }}>
            {t.score.toLocaleString()}
          </span>
        </div>
      ))}
    </div>
  );
}

/** 一個設定值的小晶片（題數 10、每題 20 秒、生命 2）。大廳、主持台、遊戲設定頁共用。 */
export function SettingChip({ icon, label, value }: { icon: string; label: string; value: string }) {
  return (
    <span className="flex items-center gap-1">
      <FaIcon icon={icon} size={13} color={colors.purple} />
      <span className={text.micro} style={{ color: colors.muted }}>
        {label}
      </span>
      <span className={text.label} style={{ color: colors.ink }}>
        {value}
      </span>
    </span>
  );
}

/** 一組「標籤 ＋ 大數字」。投影的隊伍卡、之後的個人統計都用這個，
 *  數字一律 tabular-nums——等寬數字才不會在倒數或計分跳動時整排左右晃。 */
export function StatBlock({
  icon,
  iconColor,
  label,
  value,
  suffix,
  size = "mobile",
}: {
  icon: string;
  iconColor?: string;
  label: string;
  value: string | number;
  /** 接在數字後面的小字（例如 /6） */
  suffix?: string;
  size?: Size;
}) {
  const big = size === "display";
  return (
    <span className="flex flex-col items-center">
      <span className={`flex items-center gap-1 ${scale(size).note}`} style={{ color: colors.muted }}>
        <FaIcon icon={icon} size={big ? 18 : 12} color={iconColor ?? colors.purple} />
        {label}
      </span>
      <span
        className={big ? displayText.title : text.title}
        style={{ color: colors.ink }}
      >
        {value}
        {suffix ? <span style={{ color: colors.muted }}>{suffix}</span> : null}
      </span>
    </span>
  );
}

/** 答題頁最下面那條（設計稿 06）：團隊模式 ＋ 存活成員 ＋ 頭像列。 */
export function SurvivorBar({
  mode,
  alive,
  total,
  members,
}: {
  mode: "solo" | "team";
  alive: number;
  total: number;
  members: { memberId: string; nickname: string; avatarId: string; eliminated: boolean }[];
}) {
  return (
    <InsetPanel className="flex items-center gap-2">
      <Pill tone="navy" icon={mode === "team" ? "users" : "user"}>
        {mode === "team" ? "團隊模式" : "個人賽"}
      </Pill>
      <span className={text.badge} style={{ color: colors.ink }}>
        存活成員：
        <span className="tabular-nums" style={{ color: colors.success }}>
          {alive}
        </span>
        <span style={{ color: colors.muted }}> / {total}</span>
      </span>
      <div className="ml-auto flex gap-1">
        {members.slice(0, 6).map((m) => (
          <span key={m.memberId} style={{ opacity: m.eliminated ? 0.35 : 1 }}>
            <ArtImg artKey={m.avatarId} alt={m.nickname} size={26} />
          </span>
        ))}
      </div>
    </InsetPanel>
  );
}
