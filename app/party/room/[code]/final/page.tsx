"use client";

import { useRouter } from "next/navigation";
import { summarizeProgress } from "@/lib/gamebundle/session-flow";
import { useRoom } from "@/components/gamebundle/room-store";
import { PartyPageHeader } from "@/components/gamebundle/page-header";
import { ArtImg } from "@/components/gamebundle/art-img";
import { FaIcon } from "@/components/gamebundle/fa-icon";
import { border, colors, gap, radius, spacing, text } from "@/components/gamebundle/theme";
import { PartyButton, PartyButtonLink, PartyCard, Pill, SectionTitle, StrokeText } from "@/components/gamebundle/ui";

/** 最終結算（設計稿 P16）：頒獎台 → 隊伍排名表 → MVP → 返回大廳。 */
export default function FinalPage() {
  const router = useRouter();
  const { state, update } = useRoom();

  const progress = state.progress;
  const summary = progress ? summarizeProgress(progress) : null;

  // 示範用的排名：用每一題的答對次數累計
  const scoreByMember = new Map<string, number>();
  for (const record of progress?.records ?? []) {
    for (const id of record.correctMemberIds) scoreByMember.set(id, (scoreByMember.get(id) ?? 0) + 1000);
  }

  const teamRows = state.teams
    .map((team) => {
      const members = state.members.filter((m) => m.teamId === team.id);
      const score = members.reduce((sum, m) => sum + (scoreByMember.get(m.id) ?? 0), 0);
      return { team, members, score };
    })
    .sort((a, b) => b.score - a.score);

  // 第一名同分就要加賽（規劃書 9：只有真正同分的候選人進加賽）
  const topScore = teamRows[0]?.score ?? 0;
  const tiedAtTop = teamRows.filter((row) => row.score === topScore);
  const needsTieBreak = state.config.tieBreak === "rps" && tiedAtTop.length > 1;

  const mvpId = [...scoreByMember.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] ?? null;
  const mvp = state.members.find((m) => m.id === mvpId) ?? null;

  return (
    <div className={`flex flex-col ${spacing.section} pb-2`}>
      <PartyPageHeader title="最終" accent="結算" />

      {/* 頒獎台 */}
      <div className="flex items-end justify-center gap-2">
        {[1, 0, 2].map((position) => {
          const row = teamRows[position];
          if (!row) return null;
          const heights = [96, 128, 80];
          const tones = ["#C9D6EA", "#FFD329", "#E0A96D"];
          return (
            <div key={row.team.id} className="flex flex-1 flex-col items-center gap-1">
              <ArtImg artKey={position === 0 ? "mascot-champion" : "mascot-main"} alt="" size={position === 0 ? 64 : 48} rounded={false} />
              <div
                className={`flex w-full items-start justify-center ${radius.field} pt-2`}
                style={{ height: heights[position], background: tones[position], border: border.solid }}
              >
                <span className={`${text.hero} tabular-nums`} style={{ color: colors.outline }}>
                  {position + 1}
                </span>
              </div>
              <span className={text.label} style={{ color: "#FFFFFF" }}>
                {row.team.name}
              </span>
            </div>
          );
        })}
      </div>

      {/* 排名表 */}
      <PartyCard tone="panel" className={`flex flex-col ${gap.xs}`}>
        <div className="flex items-center justify-between">
          <span className={text.label} style={{ color: colors.muted }}>
            名次 ／ 隊伍
          </span>
          <span className={text.label} style={{ color: colors.muted }}>
            最終總分
          </span>
        </div>
        {teamRows.map((row, index) => (
          <div
            key={row.team.id}
            className={`flex items-center ${gap.sm} ${radius.field} px-2 py-2`}
            style={{
              background: index === 0 ? "linear-gradient(90deg, #FFE27A, #FFC02E)" : "rgba(255,255,255,0.8)",
              border: index === 0 ? border.solid : border.thin,
            }}
          >
            <span
              className="flex h-7 w-7 items-center justify-center rounded-full text-xs font-black"
              style={{ background: index === 0 ? colors.yellow : colors.panelSoft, border: border.thin, color: colors.outline }}
            >
              {index + 1}
            </span>
            <span className={`min-w-0 flex-1 truncate ${text.bodyStrong}`} style={{ color: colors.ink }}>
              {row.team.name}
              <span className={text.micro} style={{ color: colors.muted }}>
                （{row.members.length} 人）
              </span>
            </span>
            <span className={`${text.card} tabular-nums`} style={{ color: colors.ink }}>
              {row.score.toLocaleString()}
            </span>
          </div>
        ))}
      </PartyCard>

      {needsTieBreak ? (
        <PartyCard tone="pink" className={`flex items-center ${gap.sm}`}>
          <FaIcon icon="hand-back-fist" size={20} color="#FFFFFF" />
          <span className={`flex-1 ${text.note}`} style={{ color: "#FFFFFF" }}>
            {tiedAtTop.map((row) => row.team.name).join("、")} 同分，要先猜拳決勝才算冠軍。
          </span>
          <PartyButtonLink href={`/party/room/${state.code}/tiebreak`} tone="yellow" icon="play">
            去猜拳
          </PartyButtonLink>
        </PartyCard>
      ) : null}

      {/* MVP */}
      {mvp ? (
        <PartyCard tone="purple" className={`flex items-center ${gap.sm}`}>
          <span className={`${radius.pill} px-3 py-1`} style={{ background: colors.yellow, border: border.solid }}>
            <StrokeText level="card">MVP</StrokeText>
          </span>
          <span className={`flex-1 ${text.bodyStrong}`} style={{ color: "#FFFFFF" }}>
            本場 MVP：{mvp.nickname}
          </span>
          <ArtImg artKey={mvp.avatarId} alt="" size={44} />
        </PartyCard>
      ) : null}

      {/* 這一場的紀錄摘要 */}
      {summary ? (
        <PartyCard tone="navy" className="flex items-center justify-around">
          {[
            { label: "玩過的題", value: summary.playedRounds },
            { label: "重玩的題", value: summary.replayedRounds },
            { label: "答對人次", value: summary.totalCorrect },
            { label: "發出獎品", value: summary.prizesGiven },
          ].map((stat) => (
            <span key={stat.label} className="flex flex-col items-center">
              <span className={`${text.card} tabular-nums`} style={{ color: colors.yellow }}>
                {stat.value}
              </span>
              <span className={text.micro} style={{ color: "#FFFFFF" }}>
                {stat.label}
              </span>
            </span>
          ))}
        </PartyCard>
      ) : null}

      {/* 獎品發放清單 */}
      <div className={`flex flex-col ${gap.sm}`}>
        <SectionTitle icon="gift">獎品發放</SectionTitle>
        <PartyCard tone="panel" className={`flex flex-col ${gap.xs}`}>
          {state.winners.length === 0 ? (
            <span className={text.hint} style={{ color: colors.muted }}>
              這一場沒有抽獎
            </span>
          ) : (
            state.winners.map((w) => (
              <div key={w.id} className="flex items-center justify-between">
                <span className={text.note} style={{ color: colors.ink }}>
                  第 {w.roundIndex} 關・{w.nickname}
                </span>
                <Pill tone={w.voidReason ? "danger" : "success"}>{w.voidReason ? "已作廢" : w.prizeName}</Pill>
              </div>
            ))
          )}
        </PartyCard>
      </div>

      <div className={`flex ${gap.sm}`}>
        <PartyButton
          tone="yellow"
          icon="house"
          block
          onClick={() => {
            update({ progress: null });
            router.push(`/party/room/${state.code}/lobby`);
          }}
        >
          返回大廳
        </PartyButton>
        <PartyButtonLink href={`/party/room/${state.code}/host`} tone="ghost" icon="clipboard-list" block>
          看紀錄
        </PartyButtonLink>
      </div>

      <span className={`flex items-center ${gap.xs} ${text.micro}`} style={{ color: "#FFFFFF" }}>
        <FaIcon icon="circle-info" size={11} color="#FFFFFF" /> 回大廳會清掉這一場的進度，但獎池庫存與得獎紀錄留著。
      </span>
    </div>
  );
}
