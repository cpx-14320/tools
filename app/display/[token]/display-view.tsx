"use client";

import { teamScoreRows, memberScoreRows } from "@/lib/gamebundle/answers";
import { findGame } from "@/lib/gamebundle/games";
import { eligibleMembers } from "@/lib/gamebundle/room";
import { DEMO_BANKS } from "@/lib/gamebundle/mock-data";
import { aliveMembers, useRoom } from "@/components/gamebundle/room-store";
import { DisplayShell } from "@/components/gamebundle/display-shell";
import { ArtImg } from "@/components/gamebundle/art-img";
import { FaIcon } from "@/components/gamebundle/fa-icon";
import { CountdownRing, QuestionCard } from "@/components/gamebundle/quiz-pieces";
import { StatBlock } from "@/components/gamebundle/room-pieces";
import { border, colors, displayText, radius } from "@/components/gamebundle/theme";
import { PartyCard, Pill, StrokeText } from "@/components/gamebundle/ui";

/**
 * 公開投影（設計稿 08）的內容。**資料跟手機端是同一份房間**（同一個瀏覽器的
 * localStorage），所以在另一個分頁開著這一頁，主持人按「公布」、有人送出答案，
 * 這裡會自己更新——不是另外一份假資料。
 *
 * 三條安全規則（規劃書 12.2），接上伺服器時一定要守住：
 * 1. 展示權杖是獨立的，**不可以把主持人的 token 當公開網址分享**（階段 A 先用房號佔位）。
 * 2. 公開快照由伺服器產生，**不能把正解、畫家的秘密題目、密碼先送下來再用 CSS 藏起來**。
 * 3. 作答期間只顯示題目、可公開的選項、倒數與作答總數；**正解要到 REVEALED 之後才出現**
 *    ——這一頁現在就是這樣做的（`revealed` 為 false 時連正解那一行都不算繪）。
 *
 * 倒數為什麼不是真的在跑：階段 A 沒有伺服器時間（`serverNow`／`deadlineAt`），
 * 投影自己算一份倒數一定會跟手機差幾秒，比不顯示更糟。所以先顯示「每題秒數」，
 * 等階段 B 有校正過的時鐘（lib/gamebundle/clock.ts）再換成真的倒數。
 */
export function DisplayView() {
  const { state, hydrating } = useRoom();

  const bank = DEMO_BANKS.find((b) => b.id === state.bankId) ?? DEMO_BANKS[0];
  const progress = state.progress;
  const roundIndex = progress?.roundIndex ?? 0;
  const question = roundIndex > 0 ? bank.questions[(roundIndex - 1) % bank.questions.length] : null;
  const attempt = progress?.records.filter((r) => r.roundIndex === roundIndex).length ?? 0;
  const revealed = progress?.phase === "REVEALED" || progress?.phase === "COMPLETE";
  const correctOption = question?.options.find((o) => o.id === question.correctOptionIds[0]) ?? null;

  const game = findGame(state.config.gameId);
  const survival = state.config.lives > 0;
  const alive = aliveMembers(state);
  const answered = alive.filter((m) => state.answers[m.id]).length;

  const teams = teamScoreRows({
    teams: state.teams,
    members: state.members,
    records: progress?.records ?? [],
    lives: state.lives,
    survival,
  });
  const soloRows = memberScoreRows({ members: eligibleMembers(state.members), records: progress?.records ?? [] }).slice(0, 6);

  if (!hydrating && !state.createdAt) {
    return (
      <DisplayShell>
        <div className="flex h-full flex-col items-center justify-center gap-4">
          <ArtImg artKey="mascot-main" alt="" size={160} rounded={false} />
          <StrokeText size="display" level="heroTitle">
            等待房間
          </StrokeText>
          <span className={displayText.cardTitle} style={{ color: colors.ink }}>
            房號 {state.code} 在這台裝置上還沒有房間。請在手機端建立房間後，再從大廳的「大螢幕模式」打開這一頁。
          </span>
        </div>
      </DisplayShell>
    );
  }

  return (
    <DisplayShell>
      {/* 頂部：品牌 ／ 活動名 ／ 每題秒數 */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-2">
          <ArtImg artKey="mascot-main" alt="" size={64} rounded={false} />
          <ArtImg artKey="logo" alt="聚會遊戲室" size={200} rounded={false} className="!h-16 !w-auto" />
        </div>

        <div className="flex flex-col items-center gap-1">
          <h1>
            <StrokeText size="display" level="heroTitle">
              {state.name}
            </StrokeText>
          </h1>
          <span className={`${radius.pill} px-5 py-1`} style={{ background: colors.purple, border: border.solid }}>
            <StrokeText size="display" level="cardTitle">
              {roundIndex > 0 ? `第 ${roundIndex} 關` : "等待開始"}
            </StrokeText>
          </span>
        </div>

        <div className="flex flex-col items-center gap-1">
          <Pill tone="danger" size="display" icon="stopwatch">
            每題秒數
          </Pill>
          <CountdownRing seconds={state.config.durationSeconds} size="display" />
        </div>
      </div>

      {/* 題目（**作答期間不顯示正解**，公布之後才出現） */}
      <div className="flex items-center gap-4">
        <PartyCard tone="panel" className="flex flex-col items-center gap-1 px-6">
          <span className={displayText.note} style={{ color: colors.muted }}>
            {attempt > 1 ? "這一題第幾次" : "參賽人數"}
          </span>
          <span className={displayText.pageTitle} style={{ color: colors.ink }}>
            <span style={{ color: colors.warning }}>{attempt > 1 ? attempt : alive.length}</span>
            {attempt > 1 ? " 次" : " 人"}
          </span>
        </PartyCard>
        <div className="flex-1">
          {question ? (
            <QuestionCard prompt={question.prompt} size="display" />
          ) : (
            <QuestionCard prompt={`房號 ${state.code}・等主持人開始`} size="display" />
          )}
        </div>
      </div>

      {revealed && correctOption ? (
        <div
          className="flex items-center justify-center gap-3 rounded-[20px] px-6 py-3"
          style={{ background: "linear-gradient(180deg, #BDF5A8, #7FE45C)", border: border.solid }}
        >
          <FaIcon icon="circle-check" size={28} color={colors.success} />
          <span className={displayText.pageTitle} style={{ color: colors.outline }}>
            正解：{correctOption.text}
          </span>
        </div>
      ) : null}

      {/* 隊伍（團體賽）／ 個人排行（個人賽） */}
      {teams.length > 0 ? (
        <div className="grid flex-1 gap-4" style={{ gridTemplateColumns: `repeat(${Math.min(teams.length, 3)}, minmax(0, 1fr))` }}>
          {teams.slice(0, 6).map((team) => (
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
                <StatBlock icon="users" label={survival ? "存活成員" : "成員"} value={team.alive} suffix={`/${team.total}`} size="display" />
              </div>
            </PartyCard>
          ))}
        </div>
      ) : (
        <PartyCard tone="panel" className="flex flex-1 flex-col justify-center gap-2">
          {soloRows.length === 0 ? (
            <span className={displayText.cardTitle} style={{ color: colors.muted }}>
              還沒有人加入這個房間
            </span>
          ) : (
            soloRows.map((row, index) => (
              <div key={row.member.id} className="flex items-center gap-3">
                <span
                  className="flex h-10 w-10 items-center justify-center rounded-full"
                  style={{ background: index === 0 ? colors.yellow : colors.panelSoft, border: border.solid }}
                >
                  <span className={displayText.label} style={{ color: colors.outline }}>
                    {index + 1}
                  </span>
                </span>
                <ArtImg artKey={row.member.avatarId} alt="" size={44} />
                <span className={`min-w-0 flex-1 truncate ${displayText.cardTitle}`} style={{ color: colors.ink }}>
                  {row.member.nickname}
                </span>
                <span className={displayText.pageTitle} style={{ color: colors.ink }}>
                  {row.score.toLocaleString()}
                </span>
              </div>
            ))
          )}
        </PartyCard>
      )}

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
            {game?.name ?? "未選"}
          </span>
        </span>
        <span className="flex items-center gap-2">
          <FaIcon icon="bullseye" size={24} color={colors.pink} />
          <span className={displayText.label} style={{ color: "#FFFFFF" }}>
            進度
          </span>
          <span className={displayText.cardTitle} style={{ color: colors.yellow }}>
            第 {roundIndex} / {state.config.questionCount} 關
          </span>
        </span>
        <span className="flex items-center gap-2">
          <FaIcon icon="users" size={24} color={colors.purple} />
          <span className={displayText.label} style={{ color: "#FFFFFF" }}>
            已作答
          </span>
          <span className={displayText.cardTitle} style={{ color: colors.yellow }}>
            {answered} / {alive.length}
          </span>
        </span>
      </div>
    </DisplayShell>
  );
}
