"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { DEMO_BANKS, DEMO_PLAY } from "@/lib/gamebundle/mock-data";
import { applyLives, roundPoints } from "@/lib/gamebundle/scoring";
import { settleRound, setPhase } from "@/lib/gamebundle/session-flow";
import { isHost } from "@/lib/gamebundle/hosts";
import { findGame } from "@/lib/gamebundle/games";
import type { Question } from "@/lib/gamebundle/types";
import { useRoom } from "@/components/gamebundle/room-store";
import { FaIcon } from "@/components/gamebundle/fa-icon";
import { ArtImg } from "@/components/gamebundle/art-img";
import { CountdownRing, OptionButton, QuestionCard, QuestionProgressDots, RoundMeta, WaitingPanel } from "@/components/gamebundle/quiz-pieces";
import { TeamScorePills } from "@/components/gamebundle/room-pieces";
import { border, colors, gap, radius, spacing, text } from "@/components/gamebundle/theme";
import { InsetPanel, PartyButton, PartyCard, Pill, ProgressBar, RoundIconButton } from "@/components/gamebundle/ui";

/**
 * 作答中（設計稿 P10）與等待作答（P11）。兩個狀態同一頁，用狀態切換不換路由——
 * 換路由會讓倒數重新掛載、瞬間跳一下。
 *
 * **題目與第幾題都從房間狀態讀**（room-store），所以：
 * - 主持人在控制台按「跳到第 5 題」，這一頁跟著換題。
 * - 重新整理之後還在同一題，不會回到第 1 題。
 *
 * 換題時要把倒數與已選的答案清掉。這裡**用 key 讓 React 重新掛載**而不是在 effect 裡
 * setState——後者是串聯更新（eslint 的 react-hooks/set-state-in-effect 會擋），
 * 而且換題的瞬間會先閃一次上一題的秒數。
 */
export default function PlayPage() {
  const router = useRouter();
  const { state, update } = useRoom();

  const bank = DEMO_BANKS.find((b) => b.id === state.bankId) ?? DEMO_BANKS[0];
  const roundIndex = Math.max(state.progress?.roundIndex ?? 1, 1);
  const question = bank.questions[(roundIndex - 1) % bank.questions.length];
  const attempt = state.progress?.records.filter((r) => r.roundIndex === roundIndex).length ?? 1;

  const game = findGame(state.config.gameId);
  // 默契大考驗沒有正解：跟多數派一樣就得分，所以作答頁不講「答對」
  const isVote = state.config.gameId === "consensus";
  // 生存淘汰賽才有生命
  const survival = state.config.lives > 0;
  const myLives = state.lives[state.meId] ?? state.config.lives;
  const eliminated = survival && myLives <= 0;


  // 被淘汰的人不作答、改看觀戰（規劃書 6.3：淘汰後可以觀戰，但不計分）
  if (eliminated) {
    return (
      <div className={`flex flex-col ${spacing.section} pb-2`}>
        <PartyCard tone="panel" className={`flex flex-col items-center ${gap.sm}`}>
          <ArtImg artKey="mascot-eliminated" alt="" size={72} rounded={false} />
          <span className={text.card} style={{ color: colors.ink }}>
            你已經被淘汰了
          </span>
          <span className={text.note} style={{ color: colors.muted }}>
            還是可以留在房間裡看完這一場。
          </span>
        </PartyCard>
        <PartyButton tone="purple" icon="tv" block onClick={() => router.push(`/party/room/${state.code}/spectate`)}>
          去觀戰模式
        </PartyButton>
      </div>
    );
  }

  return (
    <RoundPlay
      key={`${roundIndex}-${attempt}-${state.config.durationSeconds}`}
      question={question}
      roundIndex={roundIndex}
      totalRounds={state.config.questionCount}
      duration={state.config.durationSeconds}
      speedBonus={state.config.speedBonus}
      gameName={game?.name ?? "問答遊戲"}
      isVote={isVote}
      lives={survival ? myLives : null}
      maxLives={state.config.lives}
      code={state.code}
      canHost={isHost(state.hostCtx, state.meId)}
      history={(state.progress?.records ?? []).map((r) => r.correctMemberIds.length >= r.wrongMemberIds.length)}
      onLock={() =>
        update((prev) => {
          if (!prev.progress) return {};
          return { progress: setPhase(prev.progress, "LOCKED", { actor: prev.meId }).progress };
        })
      }
      onSettle={(correct) => {
        update((prev) => {
          if (!prev.progress) return {};
          // 示範用的結算：這台裝置答對就算答對，其他人用假資料湊。
          // 接上伺服器後這一段整個不見——答對名單由後端判定。
          const correctIds = correct ? [prev.meId, "member-2", "member-3"] : ["member-2", "member-3"];
          const wrongIds = correct ? ["member-5"] : [prev.meId, "member-5"];
          const locked = prev.progress.phase === "OPEN" ? setPhase(prev.progress, "LOCKED", { actor: prev.meId }).progress : prev.progress;
          const settled = settleRound(locked, { correctMemberIds: correctIds, wrongMemberIds: wrongIds }, { actor: prev.meId }).progress;

          // 生存賽才扣命。**全員答錯時不扣**（applyLives 內建那條例外）。
          if (prev.config.lives <= 0) return { progress: settled };
          const players = prev.members
            .filter((m) => m.role === "player" || m.competing)
            .map((m) => ({
              memberId: m.id,
              nickname: m.nickname,
              avatarId: m.avatarId,
              teamId: m.teamId,
              lives: prev.lives[m.id] ?? prev.config.lives,
              score: 0,
              streak: 0,
              eliminatedAtRound: (prev.lives[m.id] ?? prev.config.lives) <= 0 ? settled.roundIndex : null,
            }));
          const { lives } = applyLives({ players, correctIds, wrongIds });
          return { progress: settled, lives: { ...prev.lives, ...lives } };
        });
        router.push(`/party/room/${state.code}/result`);
      }}
      onBack={() => router.push(`/party/room/${state.code}/lobby`)}
    />
  );
}

function RoundPlay({
  question,
  roundIndex,
  totalRounds,
  duration,
  speedBonus,
  gameName,
  isVote,
  lives,
  maxLives,
  code,
  canHost,
  history,
  onLock,
  onSettle,
  onBack,
}: {
  question: Question;
  roundIndex: number;
  totalRounds: number;
  duration: number;
  speedBonus: boolean;
  gameName: string;
  /** 默契大考驗：沒有正解 */
  isVote: boolean;
  /** 生存賽剩幾條命；不是生存賽傳 null */
  lives: number | null;
  maxLives: number;
  code: string;
  canHost: boolean;
  history: boolean[];
  onLock: () => void;
  onSettle: (correct: boolean) => void;
  onBack: () => void;
}) {
  const [seconds, setSeconds] = useState(duration);
  const [picked, setPicked] = useState<string | null>(null);
  const [locked, setLocked] = useState(false);
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    if (locked || seconds <= 0) return;
    const timer = setInterval(() => setSeconds((s) => Math.max(s - 1, 0)), 1000);
    return () => clearInterval(timer);
  }, [locked, seconds]);

  const timeUp = seconds <= 0;
  const correct = picked ? question.correctOptionIds.includes(picked) : false;
  const answered = Math.min(DEMO_PLAY.answered + (locked ? 1 : 0), DEMO_PLAY.eligible);

  // 這一題的預估得分。算繪期間不呼叫 Date.now()，用「已經過幾秒」這個相對量即可
  // （正式版在伺服器端用收件時間算）。
  const points = picked
    ? roundPoints({
        correct,
        speedBonus,
        submittedAt: (duration - seconds) * 1000,
        opensAt: 0,
        deadlineAt: duration * 1000,
      })
    : 0;

  function submit() {
    if (!picked) return;
    setLocked(true);
    onLock();
  }

  return (
    <div className={`flex flex-col ${spacing.card} pb-2`}>
      <header className="flex items-center justify-between gap-2">
        <RoundIconButton icon="chevron-left" label="返回大廳" onClick={onBack} />
        <Pill tone="navy" icon={isVote ? "heart" : "lightbulb"}>
          {gameName}
        </Pill>
        <div className="flex gap-2">
          <RoundIconButton icon={muted ? "volume-xmark" : "volume-high"} label="音效開關" onClick={() => setMuted(!muted)} size={40} />
          {canHost ? <RoundIconButton icon="sliders" label="主持控制台" href={`/party/room/${code}/host`} size={40} /> : null}
        </div>
      </header>

      <TeamScorePills teams={DEMO_PLAY.teamScores} />

      {lives !== null ? (
        <div className={`flex items-center justify-center ${gap.xs}`}>
          {Array.from({ length: maxLives }, (_, i) => (
            <FaIcon key={i} icon="heart" size={18} color={i < lives ? colors.pink : "rgba(255,255,255,0.35)"} />
          ))}
          <span className={text.micro} style={{ color: "#FFFFFF" }}>
            剩 {lives} 條命
          </span>
        </div>
      ) : null}

      {isVote ? (
        <InsetPanel className="flex items-center justify-center">
          <span className={text.note} style={{ color: colors.muted }}>
            這一題沒有正解——跟最多人選一樣的就得分。
          </span>
        </InsetPanel>
      ) : null}

      <div className="flex items-center justify-between gap-2">
        <RoundMeta roundIndex={roundIndex} totalRounds={totalRounds} answered={answered} eligible={DEMO_PLAY.eligible} />
      </div>

      <div className="flex justify-center">
        <CountdownRing seconds={seconds} />
      </div>

      <QuestionProgressDots history={history} total={totalRounds} />

      <QuestionCard prompt={question.prompt} mediaKey="mascot-thinking" />

      {locked ? (
        <>
          <WaitingPanel answered={answered} eligible={DEMO_PLAY.eligible} />
          <PartyCard tone="panel" className={`flex flex-col ${gap.sm}`}>
            <div className="flex items-center justify-between">
              <span className={text.note} style={{ color: colors.muted }}>
                作答進度
              </span>
              <span className={`${text.label} tabular-nums`} style={{ color: colors.ink }}>
                {answered} / {DEMO_PLAY.eligible}
              </span>
            </div>
            <ProgressBar value={answered} max={DEMO_PLAY.eligible} />
            <div className="flex items-center justify-between">
              <span className={text.note} style={{ color: colors.muted }}>
                {isVote ? "多數派才有分，等大家投完" : `這一題預估得分${speedBonus ? "（含速度加成）" : ""}`}
              </span>
              <span className={`${text.card} tabular-nums`} style={{ color: colors.success }}>
                {isVote ? "？" : points}
              </span>
            </div>
            <span className={`flex items-center ${gap.xs} ${text.micro}`} style={{ color: colors.muted }}>
              <FaIcon icon="lock" size={11} color={colors.muted} /> 答案已送出，無法再修改。
            </span>
          </PartyCard>
        </>
      ) : (
        <div className={`flex flex-col ${gap.sm}`}>
          {question.options.map((option, index) => (
            <OptionButton
              key={option.id}
              index={index}
              label={option.text}
              state={timeUp ? "disabled" : picked === option.id ? "selected" : "idle"}
              onClick={() => setPicked(option.id)}
            />
          ))}
        </div>
      )}

      {locked ? null : (
        <PartyButton tone="primary" icon="paper-plane" block onClick={submit} disabled={!picked || timeUp}>
          {timeUp ? "時間到" : picked ? "送出並鎖定" : "選一個答案"}
        </PartyButton>
      )}

      {timeUp && !locked ? (
        <div className={`flex items-center ${gap.sm} ${radius.field} p-2`} style={{ background: "rgba(255,255,255,0.75)", border: border.thin }}>
          <ArtImg artKey="mascot-wrong" alt="" size={36} rounded={false} />
          <span className={text.note} style={{ color: colors.ink }}>
            這一題超時了，依設定視為答錯。
          </span>
        </div>
      ) : null}

      <div className="flex items-center justify-between">
        <PartyButton tone="ghost" icon="forward" onClick={() => onSettle(correct)}>
          看回合結果
        </PartyButton>
      </div>
    </div>
  );
}
