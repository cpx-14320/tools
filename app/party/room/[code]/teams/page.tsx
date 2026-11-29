"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { isHost } from "@/lib/gamebundle/hosts";
import { assignTeamsRandom, assignTeamsRoundRobin } from "@/lib/gamebundle/room";
import {
  TEAM_NAME_MAX,
  addTeam,
  assignMember,
  recolorTeam,
  removeTeam,
  renameTeam,
  setCaptain,
  smallestTeam,
  teamBalance,
} from "@/lib/gamebundle/teams";
import { LIMITS, TEAM_PRESETS } from "@/lib/gamebundle/types";
import { useRoom } from "@/components/gamebundle/room-store";
import { PartyPageHeader } from "@/components/gamebundle/page-header";
import { FaIcon } from "@/components/gamebundle/fa-icon";
import { ArtImg } from "@/components/gamebundle/art-img";
import { border, colors, gap, radius, spacing, teamColorHex, text } from "@/components/gamebundle/theme";
import {
  DemoBadge,
  IconAction,
  InsetPanel,
  PartyButton,
  PartyButtonLink,
  PartyCard,
  Pill,
  SectionTitle,
  TextInput,
} from "@/components/gamebundle/ui";

/**
 * 分組管理（設計稿 P05「分組大廳」）。
 *
 * 上一輪只有「平均分隊」一顆按鈕，沒地方建隊伍、改隊名、把特定的人放進特定隊伍——
 * 但現場最常做的就是手動分：「客服部一隊、行銷部一隊」「阿凱要跟他同事同一隊」。
 *
 * 這一頁能做的事：
 * - 建隊（最多 6 隊）、改隊名、換隊色、刪隊（**隊裡的人退回未分組，不會消失**）
 * - 點一個人 → 挑隊伍，或用「放進人最少的隊」一鍵塞
 * - 平均分配／隨機分配（隨機的亂數來源可重現，測試驗得了）
 * - 指定隊長（同分決勝時由隊長代表出拳）
 * - 上方一直顯示分組狀況：誰還沒分組、哪一隊是空的、人數差幾個
 */
export default function TeamsPage() {
  const router = useRouter();
  const { state, update } = useRoom();
  const [error, setError] = useState<string | null>(null);
  const [editingName, setEditingName] = useState<{ id: string; value: string } | null>(null);
  const [picking, setPicking] = useState<string | null>(null);

  const players = state.members.filter((m) => m.role === "player" || m.competing);
  const balance = teamBalance(state.teams, players);
  const canControl = isHost(state.hostCtx, state.meId);

  function apply(result: { teams: typeof state.teams; members: typeof state.members; error: string | null }) {
    setError(result.error);
    if (!result.error) update({ teams: result.teams, members: result.members });
  }

  function distribute(mode: "even" | "random") {
    const ids = players.map((m) => m.id);
    const teamIds = state.teams.map((t) => t.id);
    const map =
      mode === "even"
        ? assignTeamsRoundRobin(ids, teamIds)
        : assignTeamsRandom(ids, teamIds, () => Math.random());
    update((prev) => ({ members: prev.members.map((m) => (map[m.id] ? { ...m, teamId: map[m.id] } : m)) }));
    setError(null);
  }

  function clearAll() {
    update((prev) => ({ members: prev.members.map((m) => (m.role === "host" && !m.competing ? m : { ...m, teamId: null })) }));
  }


  return (
    <div className={`flex flex-col ${spacing.section} pb-2`}>
      <PartyPageHeader
        title="分組"
        accent="管理"
        right={<DemoBadge />}
        info={<Pill tone="white">{state.teams.length} 支隊伍・{players.length} 位參賽者</Pill>}
      />

      {/* 分組狀況 */}
      <InsetPanel className={`flex items-center ${gap.sm}`}>
        <FaIcon
          icon={balance.warning ? "triangle-exclamation" : "circle-check"}
          size={16}
          color={balance.warning ? colors.warning : colors.success}
        />
        <span className={text.note} style={{ color: balance.warning ? colors.warning : colors.success }}>
          {balance.warning ?? "分組完成，可以開始了"}
        </span>
      </InsetPanel>

      {error ? (
        <PartyCard tone="panel" className={`flex items-center ${gap.sm}`}>
          <FaIcon icon="circle-exclamation" size={14} color={colors.danger} />
          <span className={text.note} style={{ color: colors.danger }}>
            {error}
          </span>
        </PartyCard>
      ) : null}

      {/* 隊伍卡：一隊一張，裡面是成員 */}
      <div className={`flex flex-col ${gap.sm}`}>
        {state.teams.map((team) => {
          const members = players.filter((m) => m.teamId === team.id);
          const tone = (["yellow", "purple", "green", "pink", "blue"].includes(team.colorId) ? team.colorId : "blue") as
            | "yellow"
            | "purple"
            | "green"
            | "pink"
            | "blue";

          return (
            <PartyCard key={team.id} tone={tone} className={`flex flex-col ${gap.sm}`}>
              <div className={`flex items-center ${gap.sm}`}>
                <ArtImg artKey={`team-${team.colorId}`} alt="" size={36} />

                {editingName?.id === team.id ? (
                  <>
                    <TextInput
                      value={editingName.value}
                      maxLength={TEAM_NAME_MAX}
                      onChange={(e) => setEditingName({ id: team.id, value: e.target.value })}
                      autoFocus
                    />
                    <IconAction
                      icon="check"
                      label="儲存隊名"
                      tone={colors.success}
                      onClick={() => {
                        apply(renameTeam(state.teams, state.members, team.id, editingName.value));
                        setEditingName(null);
                      }}
                    />
                  </>
                ) : (
                  <>
                    <span className={`flex-1 ${radius.pill} px-3 py-1 ${text.bodyStrong}`} style={{ background: "#FFFFFF", color: colors.ink }}>
                      {team.name}
                    </span>
                    <Pill tone="navy">{members.length} 人</Pill>
                    {canControl ? (
                      <>
                        <IconAction
                          icon="pen"
                          label={`改 ${team.name} 的名稱`}
                          tone="#FFFFFF"
                          onClick={() => setEditingName({ id: team.id, value: team.name })}
                        />
                        <IconAction
                          icon="trash"
                          label={`刪除 ${team.name}`}
                          tone="#FFFFFF"
                          onClick={() => apply(removeTeam(state.teams, state.members, team.id))}
                        />
                      </>
                    ) : null}
                  </>
                )}
              </div>

              {/* 換色 */}
              {canControl ? (
                <div className={`flex ${gap.xs}`}>
                  {TEAM_PRESETS.map((preset) => {
                    const taken = state.teams.some((t) => t.id !== team.id && t.colorId === preset.colorId);
                    const active = team.colorId === preset.colorId;
                    return (
                      <button
                        key={preset.colorId}
                        type="button"
                        aria-label={`${team.name} 換成${preset.name}的顏色`}
                        disabled={taken}
                        onClick={() => apply(recolorTeam(state.teams, state.members, team.id, preset.colorId))}
                        className="h-7 w-7 rounded-full disabled:opacity-30"
                        style={{
                          background: teamColorHex[preset.colorId],
                          border: active ? `3px solid ${colors.outline}` : border.thin,
                          boxShadow: active ? "0 0 0 2px #FFFFFF" : "none",
                        }}
                      />
                    );
                  })}
                </div>
              ) : null}

              {/* 成員 */}
              <div className="flex flex-wrap gap-2">
                {members.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    disabled={!canControl}
                    onClick={() => setPicking(picking === m.id ? null : m.id)}
                    className={`flex items-center ${gap.xs} ${radius.pill} py-1 pl-1 pr-2`}
                    style={{ background: "rgba(255,255,255,0.9)", border: border.thin }}
                  >
                    <ArtImg artKey={m.avatarId} alt="" size={24} />
                    <span className={text.micro} style={{ color: colors.ink }}>
                      {m.nickname}
                    </span>
                    {team.captainMemberId === m.id ? <FaIcon icon="crown" size={11} color={colors.warning} /> : null}
                  </button>
                ))}
                {members.length === 0 ? (
                  <span className={text.micro} style={{ color: "#FFFFFF" }}>
                    還沒有人，點下面「未分組」的名字把人放進來
                  </span>
                ) : null}
              </div>

              {/* 選了某個人之後出現的操作列 */}
              {picking && members.some((m) => m.id === picking) ? (
                <InsetPanel className={`flex flex-wrap items-center ${gap.xs}`}>
                  <span className={text.micro} style={{ color: colors.muted }}>
                    {players.find((m) => m.id === picking)?.nickname}：
                  </span>
                  <PartyButton
                    tone="yellow"
                    onClick={() => {
                      apply(setCaptain(state.teams, state.members, team.id, picking));
                      setPicking(null);
                    }}
                  >
                    設為隊長
                  </PartyButton>
                  <PartyButton
                    tone="ghost"
                    onClick={() => {
                      apply(assignMember(state.teams, state.members, picking, null));
                      setPicking(null);
                    }}
                  >
                    移出隊伍
                  </PartyButton>
                </InsetPanel>
              ) : null}
            </PartyCard>
          );
        })}

        {canControl ? (
          <PartyButton
            tone="blue"
            icon="plus"
            block
            disabled={state.teams.length >= LIMITS.maxTeams}
            onClick={() => apply(addTeam(state.teams, state.members))}
          >
            新增隊伍（最多 {LIMITS.maxTeams} 隊）
          </PartyButton>
        ) : null}
      </div>

      {/* 未分組 */}
      <div className={`flex flex-col ${gap.sm}`}>
        <SectionTitle icon="user-plus">未分組（{balance.ungrouped.length}）</SectionTitle>
        <PartyCard tone="panel" className="flex flex-col gap-2">
          {balance.ungrouped.length === 0 ? (
            <span className={text.hint} style={{ color: colors.muted }}>
              所有人都分好了
            </span>
          ) : (
            balance.ungrouped.map((m) => (
              <div key={m.id} className={`flex items-center ${gap.sm}`}>
                <ArtImg artKey={m.avatarId} alt="" size={28} />
                <span className={`min-w-0 flex-1 truncate ${text.body}`} style={{ color: colors.ink }}>
                  {m.nickname}
                </span>
                {canControl ? (
                  <>
                    <select
                      value=""
                      aria-label={`把 ${m.nickname} 放進隊伍`}
                      onChange={(e) => apply(assignMember(state.teams, state.members, m.id, e.target.value))}
                      className={`h-9 ${radius.chip} px-2 ${text.micro}`}
                      style={{ background: "#FFFFFF", border: border.solid, color: colors.ink }}
                    >
                      <option value="" disabled>
                        選隊伍
                      </option>
                      {state.teams.map((t) => (
                        <option key={t.id} value={t.id}>
                          {t.name}
                        </option>
                      ))}
                    </select>
                    <PartyButton
                      tone="primary"
                      onClick={() => {
                        const target = smallestTeam(state.teams, players);
                        if (target) apply(assignMember(state.teams, state.members, m.id, target.id));
                      }}
                    >
                      放進最少的隊
                    </PartyButton>
                  </>
                ) : null}
              </div>
            ))
          )}
        </PartyCard>
      </div>

      {canControl ? (
        <div className="grid grid-cols-3 gap-2">
          <PartyButton tone="yellow" icon="scale-balanced" onClick={() => distribute("even")}>
            平均分配
          </PartyButton>
          <PartyButton tone="purple" icon="shuffle" onClick={() => distribute("random")}>
            隨機分配
          </PartyButton>
          <PartyButton tone="ghost" icon="eraser" onClick={clearAll}>
            全部清空
          </PartyButton>
        </div>
      ) : null}

      <PartyButton tone="primary" icon="check" block onClick={() => router.push(`/party/room/${state.code}/lobby`)}>
        完成分組，回大廳
      </PartyButton>
      <PartyButtonLink href={`/party/room/${state.code}/host`} tone="ghost" icon="sliders" block>
        主持控制台
      </PartyButtonLink>
    </div>
  );
}
