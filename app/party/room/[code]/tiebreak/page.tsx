"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { HAND_LABELS, reachedReplayLimit, resolveTieRound, type Hand, type TieCandidate } from "@/lib/gamebundle/tie-break";
import { isHost } from "@/lib/gamebundle/hosts";
import { LIMITS } from "@/lib/gamebundle/types";
import { useRoom } from "@/components/gamebundle/room-store";
import { PartyPageHeader } from "@/components/gamebundle/page-header";
import { FaIcon } from "@/components/gamebundle/fa-icon";
import { ArtImg } from "@/components/gamebundle/art-img";
import { border, colors, gap, radius, spacing, text } from "@/components/gamebundle/theme";
import { InsetPanel, PartyButton, PartyButtonLink, PartyCard, Pill, SectionTitle, StrokeText } from "@/components/gamebundle/ui";

const HAND_ICONS: Record<Hand, string> = { rock: "rps-rock", paper: "rps-paper", scissors: "rps-scissors" };
const HAND_FALLBACK: Record<Hand, string> = { rock: "hand-back-fist", paper: "hand", scissors: "hand-scissors" };
const HANDS: Hand[] = ["rock", "paper", "scissors"];

/**
 * 同分決勝：剪刀石頭布（規劃書第 9 章）。最終結算前兩隊同分時走這一頁。
 *
 * 兩種現場做法共用同一套判定（lib/gamebundle/tie-break.ts）：
 * - **線下**：主持人替每位代表登記他實際出的拳。
 * - **線上**：候選人各自在自己的手機上出拳，**全部交完才一起揭曉**。
 *
 * 階段 A 做線下登記（一台裝置就能走完）；線上提交要等即時連線。
 * 不論哪一種，**都不可以用亂數代替現場真的出拳**——那是「系統幫你們猜拳」，不是猜拳。
 */
export default function TieBreakPage() {
  const router = useRouter();
  const { state } = useRoom();

  // 候選人：示範用取前兩隊的隊長（沒有隊長就取第一位成員）
  const candidateMembers = state.teams
    .map((team) => {
      const members = state.members.filter((m) => m.teamId === team.id);
      const captain = members.find((m) => m.id === team.captainMemberId) ?? members[0];
      return captain ? { team, member: captain } : null;
    })
    .filter((x): x is { team: (typeof state.teams)[number]; member: (typeof state.members)[number] } => x !== null);

  const [hands, setHands] = useState<Record<string, Hand | null>>({});
  const [revealed, setRevealed] = useState(false);
  const [attempt, setAttempt] = useState(1);
  const canControl = isHost(state.hostCtx, state.meId);

  const candidates: TieCandidate[] = candidateMembers.map(({ member }) => ({
    id: member.id,
    name: member.nickname,
    hand: hands[member.id] ?? null,
  }));

  const allIn = candidates.length > 0 && candidates.every((c) => c.hand !== null);
  const outcome = revealed ? resolveTieRound(candidates) : null;
  const atLimit = reachedReplayLimit(attempt);

  function replay() {
    setHands({});
    setRevealed(false);
    setAttempt((n) => n + 1);
  }

  return (
    <div className={`flex flex-col ${spacing.section} pb-2`}>
      <PartyPageHeader title="同分" accent="決勝" info={<Pill tone="white">第 {attempt} 輪・剪刀石頭布</Pill>} />

      <PartyCard tone="navy" className={`flex items-center ${gap.sm}`}>
        <FaIcon icon="circle-info" size={16} color={colors.yellow} />
        <span className={text.note} style={{ color: "#FFFFFF" }}>
          {revealed
            ? outcome?.message
            : "主持人替每位代表登記實際出的拳，全部登記完才一起揭曉。"}
        </span>
      </PartyCard>

      {/* 候選人 ＋ 出拳 */}
      <div className={`flex flex-col ${gap.sm}`}>
        <SectionTitle icon="hand-back-fist">各隊代表</SectionTitle>

        {candidateMembers.length === 0 ? (
          <PartyCard tone="panel">
            <span className={text.hint} style={{ color: colors.muted }}>
              還沒有隊伍與成員，先去分組管理。
            </span>
          </PartyCard>
        ) : null}

        {candidateMembers.map(({ team, member }) => {
          const picked = hands[member.id] ?? null;
          const isWinner = outcome?.winnerIds.includes(member.id) ?? false;

          return (
            <PartyCard
              key={member.id}
              tone="panel"
              className={`flex flex-col ${gap.sm}`}
            >
              <div className={`flex items-center ${gap.sm}`}>
                <ArtImg artKey={member.avatarId} alt="" size={36} />
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className={text.bodyStrong} style={{ color: colors.ink }}>
                    {member.nickname}
                  </span>
                  <span className={text.micro} style={{ color: colors.muted }}>
                    {team.name} 代表
                  </span>
                </span>
                {revealed ? (
                  <Pill tone={isWinner ? "success" : "white"}>{isWinner ? "晉級" : "淘汰"}</Pill>
                ) : (
                  <Pill tone={picked ? "success" : "white"}>{picked ? "已登記" : "未登記"}</Pill>
                )}
              </div>

              <div className={`flex ${gap.sm}`}>
                {HANDS.map((hand) => {
                  const active = picked === hand;
                  // 揭曉之前不顯示別人出了什麼（規劃書 9：不得提前看到其他人的手勢）
                  const hidden = !revealed && !active;
                  return (
                    <button
                      key={hand}
                      type="button"
                      disabled={revealed || !canControl}
                      aria-label={`${member.nickname} 出${HAND_LABELS[hand]}`}
                      aria-pressed={active}
                      onClick={() => setHands((prev) => ({ ...prev, [member.id]: hand }))}
                      className={`flex flex-1 flex-col items-center ${gap.xs} ${radius.field} py-2 disabled:opacity-60`}
                      style={{
                        background: active ? "rgba(255,211,41,0.45)" : "rgba(255,255,255,0.8)",
                        border: active ? `3px solid ${colors.outline}` : border.thin,
                      }}
                    >
                      <ArtImg artKey={HAND_ICONS[hand]} alt="" size={36} />
                      <span className={text.micro} style={{ color: hidden ? colors.muted : colors.ink }}>
                        {HAND_LABELS[hand]}
                      </span>
                      {active ? <FaIcon icon={HAND_FALLBACK[hand]} size={12} color={colors.success} /> : null}
                    </button>
                  );
                })}
              </div>
            </PartyCard>
          );
        })}
      </div>

      {/* 揭曉／重賽 */}
      {revealed ? (
        <>
          <PartyCard tone="yellow" className="flex flex-col items-center gap-2">
            <StrokeText level="card">{outcome?.message}</StrokeText>
            <span className={text.note} style={{ color: colors.outline }}>
              晉級：
              {outcome && outcome.winnerIds.length > 0
                ? outcome.winnerIds.map((id) => state.members.find((m) => m.id === id)?.nickname).join("、")
                : "沒有人"}
            </span>
          </PartyCard>

          {outcome?.replay ? (
            <>
              <PartyButton tone="purple" icon="rotate" block onClick={replay} disabled={!canControl || atLimit}>
                再賽一輪
              </PartyButton>
              {atLimit ? (
                <InsetPanel>
                  <span className={text.note} style={{ color: colors.danger }}>
                    已經打了 {LIMITS.maxTieRounds} 輪。到這裡要由主持人決定：繼續再賽，或是判並列同名次。
                    <strong>系統不會偷偷用隨機決定。</strong>
                  </span>
                </InsetPanel>
              ) : null}
            </>
          ) : (
            <PartyButton tone="primary" icon="flag-checkered" block onClick={() => router.push(`/party/room/${state.code}/final`)}>
              帶著結果回最終結算
            </PartyButton>
          )}
        </>
      ) : (
        <PartyButton tone="yellow" icon="eye" block onClick={() => setRevealed(true)} disabled={!allIn || !canControl}>
          {allIn ? "一起揭曉" : "等所有代表都登記完"}
        </PartyButton>
      )}

      <InsetPanel>
        <span className={text.micro} style={{ color: colors.muted }}>
          規則：石頭勝剪刀、剪刀勝布、布勝石頭。只出現兩種手勢時，勝出那邊全部晉級；
          只有一種或三種手勢都重賽。超時沒出拳的人預設失去這一輪資格。
        </span>
      </InsetPanel>

      <PartyButtonLink href={`/party/room/${state.code}/host`} tone="ghost" icon="sliders" block>
        回主持控制台
      </PartyButtonLink>
    </div>
  );
}
