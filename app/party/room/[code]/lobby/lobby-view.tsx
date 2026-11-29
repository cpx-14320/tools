"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { describeConfig } from "@/lib/gamebundle/game-config";
import { findGame } from "@/lib/gamebundle/games";
import { hostLabel, isHost } from "@/lib/gamebundle/hosts";
import { DEMO_BANKS } from "@/lib/gamebundle/mock-data";
import { checkCanStart, eligibleMembers } from "@/lib/gamebundle/room";
import { teamBalance } from "@/lib/gamebundle/teams";
import { initialLives, removeMember, startSession, useRoom } from "@/components/gamebundle/room-store";
import { PartyPageHeader } from "@/components/gamebundle/page-header";
import { FaIcon } from "@/components/gamebundle/fa-icon";
import { ArtImg } from "@/components/gamebundle/art-img";
import { PracticePanel } from "@/components/gamebundle/practice-panel";
import { RoomCodePanel, SettingChip } from "@/components/gamebundle/room-pieces";
import { border, colors, gap, radius, spacing, text } from "@/components/gamebundle/theme";
import { EmptyState, InsetPanel, IconAction, PartyButton, PartyButtonLink, PartyCard, Pill, SectionTitle } from "@/components/gamebundle/ui";

/**
 * 等待大廳（設計稿 P04）：房間代碼 → 遊戲／人數／分隊資訊列 → 玩家列表（準備狀態）
 * ＋ 分隊概況 → 開始遊戲。
 *
 * **玩家列表是真的**：裡面只有建房的房主、自己輸入房號加入的人、主持人加的代答玩家。
 * 所以「人數超過上限」「還有三位沒分組」「至少要兩位參賽者」這些開局檢查看到的
 * 都是現場真的會發生的狀況，不是寫死的假名單。
 *
 * **沒有掃碼加入**：改成「複製邀請連結」（連結會把房號填好）。現場用唸房號或貼連結
 * 就夠了，QR 要等房間真的在伺服器上才有意義（理由寫在 docs/gamebundle/design.md）。
 */
export function LobbyView() {
  const router = useRouter();
  const { state, update, hydrating } = useRoom();
  const [error, setError] = useState<string | null>(null);

  const game = findGame(state.config.gameId);
  const bank = DEMO_BANKS.find((b) => b.id === state.bankId) ?? DEMO_BANKS[0];
  const players = eligibleMembers(state.members);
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

  const inviteUrl =
    typeof window === "undefined"
      ? `/party/rooms?code=${state.code}`
      : `${window.location.origin}/party/rooms?code=${state.code}`;

  function start() {
    if (!startCheck.ok) return;
    update((prev) => ({ progress: startSession(prev), lives: initialLives(prev), answers: {} }));
    router.push(`/party/room/${state.code}/countdown`);
  }

  // 這個房號在這台裝置上沒有房間（直接貼網址、或是別人裝置上的房號）。
  // 階段 A 的房間只存在建房的那個瀏覽器裡，所以這裡要講清楚，不要給一個空的大廳。
  if (!hydrating && !state.createdAt) {
    return (
      <div className={`flex flex-col ${spacing.section} pb-2`}>
        <PartyPageHeader title="找不到" accent="房間" info={<Pill tone="white">房號 {state.code}</Pill>} />
        <EmptyState
          icon="house-circle-xmark"
          title="這個房號沒有房間"
          note="階段 A 的房間只存在建房的那個瀏覽器裡（還沒有伺服器）。請重新建立房間，或輸入正確的房號加入。"
        />
        <PartyButtonLink href="/party/rooms" tone="yellow" icon="house-chimney" block>
          去建立房間／輸入代碼加入
        </PartyButtonLink>
      </div>
    );
  }

  return (
    <div className={`flex flex-col ${spacing.section} pb-2`}>
      <PartyPageHeader
        title="等待"
        accent="大廳"
        info={
          <span className={`flex flex-wrap items-center justify-center ${gap.xs}`}>
            <Pill tone="white">{state.name}</Pill>
            <Pill tone="yellow" icon="user">
              我是 {state.members.find((m) => m.id === state.meId)?.nickname ?? "（還沒入座）"}
            </Pill>
          </span>
        }
      />

      {/* 房間代碼 ＋ 邀請連結（共用元件，主持台之後也會用到同一張） */}
      <RoomCodePanel code={state.code} playerCount={players.length} capacity={state.capacity} inviteUrl={inviteUrl} />

      {/* 遊戲／人數／分隊 */}
      <InsetPanel className={`flex items-center justify-around ${gap.xs}`}>
        <SettingChip icon="gamepad" label="遊戲" value={game?.name ?? "未選"} />
        <SettingChip icon="users" label="人數" value={`${players.length} / ${state.capacity}`} />
        <SettingChip icon="flag" label="分隊" value={teamMode ? `${state.teams.length} 隊` : "個人賽"} />
      </InsetPanel>

      <div className="flex gap-2">
        {/* 玩家列表。**全部列出來**（不截斷）：現場要確認「誰還沒到」就是看這一份 */}
        <PartyCard tone="panel" className={`flex flex-1 flex-col ${gap.sm}`}>
          <span className={text.cardTitle} style={{ color: colors.ink }}>
            玩家列表（{players.length}）
          </span>
          {state.members.length === 0 ? (
            <span className={text.hint} style={{ color: colors.muted }}>
              還沒有人
            </span>
          ) : null}
          <div className={`flex max-h-[260px] flex-col overflow-y-auto ${gap.sm}`}>
            {state.members.map((m) => {
              const label = hostLabel(state.hostCtx, m.id);
              return (
                <div key={m.id} className={`flex items-center ${gap.sm}`}>
                  <ArtImg artKey={m.avatarId} alt="" size={32} />
                  <span className={`min-w-0 flex-1 truncate ${text.body}`} style={{ color: colors.ink }}>
                    {m.nickname}
                    {m.id === state.meId ? "（你）" : ""}
                  </span>
                  {m.manual ? <Pill tone="white">代答</Pill> : null}
                  {label ? <Pill tone="yellow">{label}</Pill> : null}
                  {!label && !m.competing ? <Pill tone="white">不參賽</Pill> : null}
                  {canControl && m.id !== state.hostCtx.ownerMemberId ? (
                    <IconAction
                      icon="user-minus"
                      label={`把 ${m.nickname} 移出房間`}
                      tone={colors.danger}
                      onClick={() => setError(removeMember(state.code, m.id).error)}
                    />
                  ) : null}
                </div>
              );
            })}
          </div>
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

      {error ? (
        <PartyCard tone="panel" className={`flex items-center ${gap.sm}`}>
          <FaIcon icon="circle-exclamation" size={14} color={colors.danger} />
          <span className={text.note} style={{ color: colors.danger }}>
            {error}
          </span>
        </PartyCard>
      ) : null}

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

      <PracticePanel />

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
