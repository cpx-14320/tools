"use client";

import { useRouter } from "next/navigation";
import { describeConfig } from "@/lib/gamebundle/game-config";
import { findGame } from "@/lib/gamebundle/games";
import { hostLabel, isHost } from "@/lib/gamebundle/hosts";
import { DEMO_BANKS } from "@/lib/gamebundle/mock-data";
import { checkCanStart } from "@/lib/gamebundle/room";
import { teamBalance } from "@/lib/gamebundle/teams";
import { initialLives, startSession, useRoom } from "@/components/gamebundle/room-store";
import { PartyPageHeader } from "@/components/gamebundle/page-header";
import { FaIcon } from "@/components/gamebundle/fa-icon";
import { ArtImg } from "@/components/gamebundle/art-img";
import { RoomCodePanel, SettingChip } from "@/components/gamebundle/room-pieces";
import { border, colors, gap, radius, spacing, text } from "@/components/gamebundle/theme";
import { InsetPanel, PartyButton, PartyButtonLink, PartyCard, Pill, SectionTitle } from "@/components/gamebundle/ui";

/**
 * 等待大廳（設計稿 P04）：房間代碼 → 遊戲／人數／分隊資訊列 → 玩家列表（準備狀態）
 * ＋ 分隊概況 → 開始遊戲。
 *
 * **沒有掃碼加入**：改成「複製邀請連結」。現場用唸房號或貼連結就夠了，
 * QR 要等房間真的在伺服器上才有意義（理由寫在 docs/gamebundle/design.md）。
 */
export function LobbyView() {
  const router = useRouter();
  const { state, update, hydrating } = useRoom();
  const game = findGame(state.config.gameId);
  const bank = DEMO_BANKS.find((b) => b.id === state.bankId) ?? DEMO_BANKS[0];
  const players = state.members.filter((m) => m.role === "player" || m.competing);
  const teamMode = state.mode === "team";
  const balance = teamBalance(state.teams, players);
  const canControl = isHost(state.hostCtx, state.meId);

  const startCheck = checkCanStart({
    mode: teamMode ? "team" : "solo",
    members: state.members,
    teams: state.teams,
    capacity: state.capacity,
    questionsAvailable: bank.questions.length,
    questionCount: state.config.questionCount,
  });

  const inviteUrl = typeof window === "undefined" ? `/party/rooms?code=${state.code}` : `${window.location.origin}/party/rooms?code=${state.code}`;

  function start() {
    if (!startCheck.ok) return;
    update((prev) => ({ progress: startSession(prev), lives: initialLives(prev) }));
    router.push(`/party/room/${state.code}/countdown`);
  }

  return (
    <div className={`flex flex-col ${spacing.section} pb-2`}>
      <PartyPageHeader title="等待" accent="大廳" info={<Pill tone="white">{state.name}</Pill>} />

      {/* 房間代碼 ＋ 邀請連結（共用元件，主持台之後也會用到同一張） */}
      <RoomCodePanel code={state.code} playerCount={players.length} capacity={state.capacity} inviteUrl={inviteUrl} />

      {/* 遊戲／人數／分隊 */}
      <InsetPanel className={`flex items-center justify-around ${gap.xs}`}>
        <SettingChip icon="gamepad" label="遊戲" value={game?.name ?? "未選"} />
        <SettingChip icon="users" label="人數" value={`${players.length} / ${state.capacity}`} />
        <SettingChip icon="flag" label="分隊" value={teamMode ? `${state.teams.length} 隊` : "個人賽"} />
      </InsetPanel>

      <div className="flex gap-2">
        {/* 玩家列表 */}
        <PartyCard tone="panel" className={`flex flex-1 flex-col ${gap.sm}`}>
          <span className={text.cardTitle} style={{ color: colors.ink }}>
            玩家列表（{players.length}）
          </span>
          {players.slice(0, 6).map((m) => {
            const label = hostLabel(state.hostCtx, m.id);
            return (
              <div key={m.id} className={`flex items-center ${gap.sm}`}>
                <ArtImg artKey={m.avatarId} alt="" size={32} />
                <span className={`min-w-0 flex-1 truncate ${text.body}`} style={{ color: colors.ink }}>
                  {m.nickname}
                </span>
                {label ? <Pill tone="yellow">{label}</Pill> : null}
                <Pill tone={m.ready ? "success" : "white"}>{m.ready ? "已準備" : "未準備"}</Pill>
              </div>
            );
          })}
          {players.length > 6 ? (
            <span className={text.micro} style={{ color: colors.muted }}>
              還有 {players.length - 6} 位…
            </span>
          ) : null}
        </PartyCard>

        {/* 分隊概況：整塊可以點，進去就是分組管理 */}
        <PartyCard
          tone="panel"
          className={`flex w-[150px] flex-col ${gap.sm}`}
          onClick={teamMode ? () => router.push(`/party/room/${state.code}/teams`) : undefined}
        >
          <span className={`flex items-center ${gap.xs} ${text.cardTitle}`} style={{ color: colors.ink }}>
            <FaIcon icon="flag" size={14} color={colors.pink} /> 分隊概況
            {teamMode ? <FaIcon icon="chevron-right" size={12} color={colors.muted} /> : null}
          </span>
          {teamMode ? null : (
            <span className={text.micro} style={{ color: colors.muted }}>
              目前是個人賽
            </span>
          )}
          {(teamMode ? state.teams : []).map((team) => {
            const members = players.filter((m) => m.teamId === team.id);
            return (
              <div
                key={team.id}
                className={`flex flex-col ${gap.xs} ${radius.field} p-2`}
                style={{ background: "rgba(255,255,255,0.8)", border: border.thin }}
              >
                <span className={text.label} style={{ color: colors.ink }}>
                  {team.name}（{members.length} 人）
                </span>
                <div className="flex flex-wrap gap-1">
                  {members.slice(0, 4).map((m) => (
                    <ArtImg key={m.id} artKey={m.avatarId} alt="" size={24} />
                  ))}
                </div>
              </div>
            );
          })}
        </PartyCard>
      </div>

      {canControl ? (
        <div className={`flex flex-col ${gap.sm}`}>
          <SectionTitle icon="sliders">開局前設定</SectionTitle>
          <div className="grid grid-cols-2 gap-2">
            <PartyButtonLink href="/party/games" tone="purple" icon="gamepad" block>
              換遊戲
            </PartyButtonLink>
            <PartyButtonLink href={`/party/room/${state.code}/bank`} tone="blue" icon="book" block>
              選題庫
            </PartyButtonLink>
            <PartyButtonLink href={`/party/room/${state.code}/settings`} tone="yellow" icon="stopwatch" block>
              遊戲設定
            </PartyButtonLink>
            <PartyButtonLink href={`/party/room/${state.code}/rewards`} tone="purple" icon="gift" block>
              獎池設定
            </PartyButtonLink>
          </div>
          {teamMode ? (
            <PartyButtonLink href={`/party/room/${state.code}/teams`} tone="blue" icon="flag" block>
              分組管理（建隊伍、分配成員）
            </PartyButtonLink>
          ) : null}
          {teamMode && balance.warning ? (
            <span className={`flex items-center ${gap.xs} ${text.note}`} style={{ color: colors.yellow }}>
              <FaIcon icon="triangle-exclamation" size={12} color={colors.yellow} /> {balance.warning}
            </span>
          ) : null}
        </div>
      ) : null}

      <InsetPanel className="flex items-center justify-between">
        <span className={text.note} style={{ color: colors.muted }}>
          {describeConfig(state.config)}
        </span>
        <span className={text.micro} style={{ color: colors.muted }}>
          題庫：{bank.name}
        </span>
      </InsetPanel>

      {startCheck.reasons.length > 0 ? (
        <PartyCard tone="panel" className="flex flex-col gap-1">
          {startCheck.reasons.map((reason) => (
            <span key={reason} className={text.note} style={{ color: colors.danger }}>
              <FaIcon icon="circle-exclamation" size={12} color={colors.danger} /> {reason}
            </span>
          ))}
        </PartyCard>
      ) : null}

      <PartyButton tone="yellow" icon="play" block onClick={start} disabled={!startCheck.ok || hydrating || !canControl}>
        開始遊戲
      </PartyButton>

      <div className="flex gap-2">
        <PartyButtonLink href={`/party/room/${state.code}/host`} tone="blue" icon="sliders" block>
          主持控制台
        </PartyButtonLink>
        <PartyButtonLink href={`/display/${state.code}`} tone="ghost" icon="tv" block>
          大螢幕模式
        </PartyButtonLink>
      </div>
    </div>
  );
}
