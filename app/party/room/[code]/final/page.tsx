"use client";

import { useRouter } from "next/navigation";
import { memberScoreRows, teamScoreRows } from "@/lib/gamebundle/answers";
import { eligibleMembers } from "@/lib/gamebundle/room";
import { summarizeProgress } from "@/lib/gamebundle/session-flow";
import { useRoom } from "@/components/gamebundle/room-store";
import { PartyPageHeader } from "@/components/gamebundle/page-header";
import { ArtImg } from "@/components/gamebundle/art-img";
import { FaIcon } from "@/components/gamebundle/fa-icon";
import { border, colors, gap, radius, spacing, text } from "@/components/gamebundle/theme";
import { EmptyState, PartyButton, PartyButtonLink, PartyCard, Pill, SectionTitle, StrokeText } from "@/components/gamebundle/ui";

/**
 * 最終結算（設計稿 P16）：頒獎台 → 排名表 → MVP → 返回大廳。
 *
 * **個人賽與團體賽同一頁**：排名的單位不一樣（一個是人、一個是隊），但頒獎台、
 * 排名表、同分加賽的判斷都一樣，所以先算成同一份 `rows` 再畫，不要分兩套版面。
 *
 * 分數一律從**已結算的回合紀錄**算（answers.ts 的 memberScores），不另外維護一份
 * 分數表——主持人跳題重玩時兩份一定會對不起來。
 */
export default function FinalPage() {
  const router = useRouter();
  const { state, update } = useRoom();

  const progress = state.progress;
  const summary = progress ? summarizeProgress(progress) : null;
  const records = progress?.records ?? [];
  const survival = state.config.lives > 0;

  const players = eligibleMembers(state.members);
  const soloRows = memberScoreRows({ members: players, records });
  const teamRows = teamScoreRows({ teams: state.teams, members: state.members, records, lives: state.lives, survival });
  const isTeam = state.mode === "team" && state.teams.length > 0;

  /** 頒獎台與排名表共用的一列。個人賽的 artKey 是頭像，團體賽是隊伍圖示。 */
  const rows = isTeam
    ? teamRows.map((row) => ({ id: row.teamId, name: row.name, score: row.score, note: `${row.total} 人`, artKey: `team-${row.colorId}` }))
    : soloRows.map((row) => ({ id: row.member.id, name: row.member.nickname, score: row.score, note: null, artKey: row.member.avatarId }));

  // 第一名同分就要加賽（規劃書 9：只有真正同分的候選人進加賽）
  const topScore = rows[0]?.score ?? 0;
  const tiedAtTop = rows.filter((row) => row.score === topScore);
  const needsTieBreak = state.config.tieBreak === "rps" && rows.length > 1 && tiedAtTop.length > 1;

  const mvpRow = soloRows[0] && soloRows[0].score > 0 ? soloRows[0] : null;

  return (
    <div className={`flex flex-col ${spacing.section} pb-2`}>
      <PartyPageHeader
        title="最終"
        accent="結算"
        info={<Pill tone="white">{isTeam ? "團體賽" : "個人賽"}・{rows.length} 組</Pill>}
      />

      {rows.length === 0 ? (
        <EmptyState icon="ranking-star" title="這一場還沒有成績" note="房間裡還沒有參賽者，或是還沒有公布過任何一題。" />
      ) : null}

      {/* 頒獎台：第 2、1、3 名的順序擺，中間最高 */}
      {rows.length > 0 ? (
        <div className="flex items-end justify-center gap-2">
          {[1, 0, 2].map((position) => {
            const row = rows[position];
            if (!row) return null;
            const heights = [96, 128, 80];
            const tones = ["#C9D6EA", "#FFD329", "#E0A96D"];
            return (
              <div key={row.id} className="flex flex-1 flex-col items-center gap-1">
                <ArtImg artKey={position === 0 ? "mascot-champion" : row.artKey} alt="" size={position === 0 ? 64 : 48} rounded={false} />
                <div
                  className={`flex w-full items-start justify-center ${radius.field} pt-2`}
                  style={{ height: heights[position], background: tones[position], border: border.solid }}
                >
                  <span className={`${text.hero} tabular-nums`} style={{ color: colors.outline }}>
                    {position + 1}
                  </span>
                </div>
                <span className={`max-w-full truncate ${text.label}`} style={{ color: "#FFFFFF" }}>
                  {row.name}
                </span>
              </div>
            );
          })}
        </div>
      ) : null}

      {/* 排名表 */}
      {rows.length > 0 ? (
        <PartyCard tone="panel" className={`flex flex-col ${gap.xs}`}>
          <div className="flex items-center justify-between">
            <span className={text.label} style={{ color: colors.muted }}>
              名次 ／ {isTeam ? "隊伍" : "玩家"}
            </span>
            <span className={text.label} style={{ color: colors.muted }}>
              最終總分
            </span>
          </div>
          {rows.map((row, index) => (
            <div
              key={row.id}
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
                {row.name}
                {row.note ? (
                  <span className={text.micro} style={{ color: colors.muted }}>
                    （{row.note}）
                  </span>
                ) : null}
              </span>
              <span className={`${text.card} tabular-nums`} style={{ color: colors.ink }}>
                {row.score.toLocaleString()}
              </span>
            </div>
          ))}
        </PartyCard>
      ) : null}

      {needsTieBreak ? (
        <PartyCard tone="pink" className={`flex items-center ${gap.sm}`}>
          <FaIcon icon="hand-back-fist" size={20} color="#FFFFFF" />
          <span className={`flex-1 ${text.note}`} style={{ color: "#FFFFFF" }}>
            {tiedAtTop.map((row) => row.name).join("、")} 同分，要先猜拳決勝才算冠軍。
          </span>
          <PartyButtonLink href={`/party/room/${state.code}/tiebreak`} tone="yellow" icon="play">
            去猜拳
          </PartyButtonLink>
        </PartyCard>
      ) : null}

      {/* MVP：答對最多的那個人（沒有人答對過就不頒） */}
      {mvpRow ? (
        <PartyCard tone="purple" className={`flex items-center ${gap.sm}`}>
          <span className={`${radius.pill} px-3 py-1`} style={{ background: colors.yellow, border: border.solid }}>
            <StrokeText level="card">MVP</StrokeText>
          </span>
          <span className={`flex-1 ${text.bodyStrong}`} style={{ color: "#FFFFFF" }}>
            本場 MVP：{mvpRow.member.nickname}（{mvpRow.score.toLocaleString()} 分）
          </span>
          <ArtImg artKey={mvpRow.member.avatarId} alt="" size={44} />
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
            update({ progress: null, answers: {}, lives: {} });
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
