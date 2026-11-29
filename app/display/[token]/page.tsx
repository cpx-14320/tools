import type { Metadata } from "next";
import { DEMO_DISPLAY } from "@/lib/gamebundle/mock-data";
import { DisplayShell } from "@/components/gamebundle/display-shell";
import { ArtImg } from "@/components/gamebundle/art-img";
import { FaIcon } from "@/components/gamebundle/fa-icon";
import { CountdownRing, QuestionCard } from "@/components/gamebundle/quiz-pieces";
import { StatBlock } from "@/components/gamebundle/room-pieces";
import { border, colors, displayText, radius } from "@/components/gamebundle/theme";
import { DemoBadge, PartyCard, Pill, StrokeText } from "@/components/gamebundle/ui";

export const metadata: Metadata = { title: "投影畫面" };
export const dynamic = "force-dynamic";

/**
 * 公開投影（設計稿 08）。**這一頁不在 /party 底下，也不需要登入**——電視、投影機
 * 不會有人的帳號。它靠網址裡那段可撤銷的展示權杖授權（階段 A 先用房號佔位）。
 *
 * 三條安全規則（規劃書 12.2），接上伺服器時一定要守住：
 * 1. 展示權杖是獨立的，**不可以把主持人的 token 當公開網址分享**。
 * 2. 公開快照由伺服器產生，**不能把正解、畫家的秘密題目、密碼先送下來再用 CSS 藏起來**。
 * 3. 作答期間只顯示題目、可公開的選項、倒數與作答總數；正解要到 REVEALED 之後才出現。
 */
export default async function DisplayPage({ params }: { params: Promise<{ token: string }> }) {
  await params;
  const d = DEMO_DISPLAY;

  return (
    <DisplayShell>
      {/* 頂部：品牌 ／ 活動名 ／ 倒數 */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-2">
          <ArtImg artKey="mascot-main" alt="" size={64} rounded={false} />
          <ArtImg artKey="logo" alt="聚會遊戲室" size={200} rounded={false} className="!h-16 !w-auto" />
        </div>

        <div className="flex flex-col items-center gap-1">
          <h1>
            <StrokeText size="display" level="heroTitle">
              {d.eventName}
            </StrokeText>
          </h1>
          <span className={`${radius.pill} px-5 py-1`} style={{ background: colors.purple, border: border.solid }}>
            <StrokeText size="display" level="cardTitle">
              第 {d.roundIndex} 關
            </StrokeText>
          </span>
        </div>

        <div className="flex flex-col items-center gap-1">
          <Pill tone="danger" size="display" icon="stopwatch">
            作答倒數
          </Pill>
          <CountdownRing seconds={d.remainingSeconds} size="display" />
        </div>
      </div>

      {/* 題目（作答期間不顯示正解） */}
      <div className="flex items-center gap-4">
        <PartyCard tone="panel" className="flex flex-col items-center gap-1 px-6">
          <span className={displayText.note} style={{ color: colors.muted }}>
            當前回合
          </span>
          <span className={displayText.pageTitle} style={{ color: colors.ink }}>
            第 <span style={{ color: colors.warning }}>{d.sessionRound}</span> 回合
          </span>
        </PartyCard>
        <div className="flex-1">
          <QuestionCard prompt={d.question.prompt} size="display" />
        </div>
      </div>

      {/* 隊伍 */}
      <div className="grid flex-1 grid-cols-3 gap-4">
        {d.teams.map((team) => (
          <PartyCard
            key={team.teamId}
            tone={team.colorId === "yellow" ? "yellow" : team.colorId === "purple" ? "purple" : "green"}
            className="flex flex-col items-center justify-center gap-2"
          >
            <div className="flex items-center gap-2">
              <ArtImg artKey={`team-${team.colorId}`} alt="" size={56} />
              <span className={displayText.pageTitle} style={{ color: colors.outline }}>
                {team.name}
              </span>
            </div>
            <div className="flex w-full items-center justify-around rounded-[16px] px-3 py-2" style={{ background: "rgba(255,255,255,0.65)" }}>
              <StatBlock icon="trophy" iconColor={colors.warning} label="分數" value={team.score.toLocaleString()} size="display" />
              <StatBlock icon="users" label="存活成員" value={team.alive} suffix={`/${team.total}`} size="display" />
            </div>
          </PartyCard>
        ))}
      </div>

      {/* 底部資訊條 */}
      <div
        className="flex items-center justify-between gap-6 rounded-[20px] px-5 py-3"
        style={{ background: colors.navy, border: border.solid }}
      >
        <span className="flex items-center gap-2">
          <FaIcon icon="gamepad" size={24} color={colors.blue} />
          <span className={displayText.label} style={{ color: "#FFFFFF" }}>
            當前遊戲
          </span>
          <span className={displayText.cardTitle} style={{ color: colors.yellow }}>
            {d.gameName}
          </span>
        </span>
        <span className="flex items-center gap-2">
          <FaIcon icon="bullseye" size={24} color={colors.pink} />
          <span className={displayText.label} style={{ color: "#FFFFFF" }}>
            進度
          </span>
          <span className={displayText.cardTitle} style={{ color: colors.yellow }}>
            第 {d.roundIndex} / {d.totalRounds} 關
          </span>
        </span>
        <span className="flex items-center gap-2">
          <FaIcon icon="users" size={24} color={colors.purple} />
          <span className={displayText.label} style={{ color: "#FFFFFF" }}>
            已作答
          </span>
          <span className={displayText.cardTitle} style={{ color: colors.yellow }}>
            {d.answered} / {d.eligible}
          </span>
        </span>
        <DemoBadge size="display" />
      </div>
    </DisplayShell>
  );
}
