"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { DEMO_BANKS } from "@/lib/gamebundle/mock-data";
import { eligibleFor, type LotteryCandidate } from "@/lib/gamebundle/lottery";
import { consensusWinners } from "@/lib/gamebundle/scoring";
import { memberScores, tallyVotes } from "@/lib/gamebundle/answers";
import { eligibleMembers } from "@/lib/gamebundle/room";
import { findGame } from "@/lib/gamebundle/games";
import { drawFromPool } from "@/lib/gamebundle/rewards";
import { nextRound, recordLotteryWinner } from "@/lib/gamebundle/session-flow";
import { useRoom } from "@/components/gamebundle/room-store";
import { PartyPageHeader } from "@/components/gamebundle/page-header";
import { FaIcon } from "@/components/gamebundle/fa-icon";
import { ArtImg } from "@/components/gamebundle/art-img";
import { PrizeCard } from "@/components/gamebundle/game-pieces";
import { border, colors, gap, radius, spacing, text } from "@/components/gamebundle/theme";
import { InsetPanel, PartyButton, PartyCard, Pill, SectionTitle, StrokeText } from "@/components/gamebundle/ui";

/**
 * 回合結果（設計稿 P12）：正解 → 答對／答錯人數大數字 ＋ 名單 → 本關抽獎 → 下一關。
 *
 * 抽獎用的是**這個房間自己的獎池**（room-store 的 pool）：抽完會扣庫存、寫進得獎紀錄，
 * 獎池頁馬上看得到。得主在動畫播放之前就已經決定——階段 A 用可重現的亂數，
 * 正式版由伺服器用安全亂數決定（規劃書 8.2）。
 */
export default function ResultPage() {
  const router = useRouter();
  const { state, update } = useRoom();
  const [drawing, setDrawing] = useState(false);

  const bank = DEMO_BANKS.find((b) => b.id === state.bankId) ?? DEMO_BANKS[0];
  const progress = state.progress;
  const record = progress?.records[progress.records.length - 1] ?? null;
  const roundIndex = record?.roundIndex ?? 1;
  const question = bank.questions[(roundIndex - 1) % bank.questions.length];
  const correctOption = question.options.find((o) => o.id === question.correctOptionIds[0]);

  const nameOf = (id: string) => state.members.find((m) => m.id === id)?.nickname ?? id;
  const avatarOf = (id: string) => state.members.find((m) => m.id === id)?.avatarId ?? "avatar-01";

  const correctIds = record?.correctMemberIds ?? [];
  const wrongIds = record?.wrongMemberIds ?? [];
  const winnerId = record?.lotteryWinnerId ?? null;

  const shouldDraw = state.pool.trigger === "every" || (state.pool.trigger === "specific" && state.pool.rounds.includes(roundIndex));

  const game = findGame(state.config.gameId);
  const isVote = state.config.gameId === "consensus";
  const survival = state.config.lives > 0;
  const myLives = state.lives[state.meId] ?? state.config.lives;
  const iAmOut = survival && myLives <= 0;
  // 這一關被扣到 0 的人（示範用：直接看目前的生命表）
  const eliminatedNow = survival ? wrongIds.filter((id) => (state.lives[id] ?? state.config.lives) <= 0) : [];

  // 默契大考驗的票數：**真的票數**，從這一題每個人按了什麼算出來
  const eligible = eligibleMembers(state.members);
  const votes = tallyVotes(state.answers, eligible.map((m) => m.id));
  const majority = isVote ? consensusWinners(votes) : [];

  function draw() {
    if (!progress || !record) return;
    setDrawing(true);

    // 抽獎池是**這個房間真的在場的人**（純主持人不算，被淘汰的不算）
    const scores = memberScores(progress.records);
    const candidates: LotteryCandidate[] = eligible.map((m) => {
      const alive = !survival || (state.lives[m.id] ?? state.config.lives) > 0;
      return {
        memberId: m.id,
        nickname: m.nickname,
        teamId: m.teamId,
        correct: correctIds.includes(m.id),
        score: scores[m.id] ?? 0,
        alive,
        wonBefore: state.winners.some((w) => w.memberId === m.id && !w.voidReason),
        eliminated: !alive,
      };
    });

    const pool = eligibleFor(state.pool.eligibility, candidates, { allowRepeatWinners: state.pool.allowRepeatWinners });
    // 可重現的亂數：同一關重抽會抽到同一個人，示範時才看得出「結果在動畫前就定了」
    let seed = roundIndex * 7919 + state.winners.length;
    const random = () => {
      seed = (seed * 1103515245 + 12345) % 2147483648;
      return seed / 2147483648;
    };
    const outcome = drawFromPool({ pool: state.pool, candidates: pool, roundIndex, random });

    setTimeout(() => {
      setDrawing(false);
      if (outcome.error || outcome.winners.length === 0 || !outcome.prize) return;
      const winner = outcome.winners[0];
      const prize = outcome.prize;

      update((prev) => {
        const { progress: nextProgress } = recordLotteryWinner(prev.progress!, winner.memberId, { actor: prev.meId });
        return {
          progress: nextProgress,
          pool: {
            ...prev.pool,
            prizes: prev.pool.prizes.map((p) => (p.id === prize.id ? { ...p, quantityRemaining: p.quantityRemaining - 1 } : p)),
          },
          winners: [
            ...prev.winners,
            {
              id: `w-${Date.now().toString(36)}`,
              prizeId: prize.id,
              prizeName: prize.name,
              memberId: winner.memberId,
              nickname: winner.nickname,
              roundIndex,
              at: Date.now(),
            },
          ],
        };
      });
    }, 1200);
  }

  function goNext() {
    if (!progress) return;
    const questionIds = bank.questions.map((q) => q.id);
    const { progress: next } = nextRound(progress, questionIds, { actor: state.meId });
    // 換題就把上一題的答案清掉（一題一份；留著會讓下一題一開始就顯示「已作答」）
    update({ progress: next, answers: {} });
    router.push(next.finished ? `/party/room/${state.code}/final` : `/party/room/${state.code}/play`);
  }

  return (
    <div className={`flex flex-col ${spacing.section} pb-2`}>
      <PartyPageHeader
        title="回合"
        accent="結果"
        info={
          <Pill tone="white">
            {game?.name ?? "問答"}・第 {roundIndex} 題
          </Pill>
        }
      />

      {/* 正解 */}
      <PartyCard tone="panel" className={`flex flex-col ${gap.sm}`}>
        <span className={`flex items-center ${gap.xs} ${text.label}`} style={{ color: colors.muted }}>
          <FaIcon icon="circle-question" size={14} color={colors.blue} /> {question.prompt}
        </span>
        {isVote ? (
          <div className={`flex flex-col ${gap.xs}`}>
            <span className={text.label} style={{ color: colors.muted }}>
              票數統計（沒有正解，多數派得分）
            </span>
            {question.options.map((option) => {
              const count = votes[option.id] ?? 0;
              const total = Object.values(votes).reduce((sum, n) => sum + n, 0) || 1;
              const isMajority = majority.includes(option.id);
              return (
                <div key={option.id} className={`flex items-center ${gap.sm}`}>
                  <span className={`w-[88px] shrink-0 truncate ${text.body}`} style={{ color: colors.ink }}>
                    {option.text}
                  </span>
                  <span className="h-4 flex-1 overflow-hidden rounded-full" style={{ background: "#D9E4F5", border: border.thin }}>
                    <span
                      className="block h-full rounded-full"
                      style={{ width: `${(count / total) * 100}%`, background: isMajority ? colors.green : colors.blue }}
                    />
                  </span>
                  <span className={`${text.label} tabular-nums`} style={{ color: isMajority ? colors.success : colors.muted }}>
                    {count} 票
                  </span>
                </div>
              );
            })}
          </div>
        ) : (
          <div
            className={`flex items-center ${gap.sm} ${radius.field} px-3 py-2`}
            style={{ background: "linear-gradient(180deg, #BDF5A8, #7FE45C)", border: border.solid }}
          >
            <FaIcon icon="circle-check" size={20} color={colors.success} />
            <span className={text.card} style={{ color: colors.outline }}>
              {correctOption?.text ?? "—"}
            </span>
          </div>
        )}
        {question.explanation ? (
          <InsetPanel>
            <span className={text.note} style={{ color: colors.muted }}>
              <FaIcon icon="lightbulb" size={12} color={colors.yellow} /> {question.explanation}
            </span>
          </InsetPanel>
        ) : null}
      </PartyCard>

      {/* 答對／答錯大數字 */}
      <div className="flex gap-2">
        <CountCard tone="correct" count={correctIds.length} label={isVote ? "多數派" : "答對"} />
        <CountCard tone="wrong" count={wrongIds.length} label={isVote ? "少數派" : "答錯"} />
      </div>

      {survival ? (
        <PartyCard tone="panel" className={`flex items-center ${gap.sm}`}>
          <FaIcon icon="heart-crack" size={18} color={colors.danger} />
          <span className={`flex-1 ${text.note}`} style={{ color: colors.ink }}>
            {eliminatedNow.length > 0
              ? `這一關淘汰：${eliminatedNow.map(nameOf).join("、")}`
              : "這一關沒有人被淘汰"}
          </span>
          <Pill tone={iAmOut ? "danger" : "success"}>你還剩 {Math.max(myLives, 0)} 條命</Pill>
        </PartyCard>
      ) : null}

      <div className="flex gap-2">
        <NameList title={isVote ? "多數派" : "答對名單"} tone="correct" ids={correctIds} nameOf={nameOf} avatarOf={avatarOf} />
        <NameList title={isVote ? "少數派" : "答錯名單"} tone="wrong" ids={wrongIds} nameOf={nameOf} avatarOf={avatarOf} />
      </div>

      {/* 本關抽獎（用這個房間的獎池） */}
      {shouldDraw ? (
        <div className={`flex flex-col ${gap.sm}`}>
          <SectionTitle icon="gift">本關幸運抽獎</SectionTitle>
          <PrizeCard
            prizeName={state.winners.find((w) => w.roundIndex === roundIndex)?.prizeName ?? state.pool.prizes[0]?.name ?? "尚未設定獎品"}
            winner={winnerId ? { nickname: nameOf(winnerId), avatarId: avatarOf(winnerId) } : null}
          />
          {winnerId ? (
            <span className={text.note} style={{ color: "#FFFFFF" }}>
              已從這個房間的獎池扣除庫存，得獎紀錄可在獎池頁查看。
            </span>
          ) : (
            <PartyButton tone="yellow" icon="dice" block onClick={draw} disabled={drawing}>
              {drawing ? "抽獎中…" : "開始抽獎"}
            </PartyButton>
          )}
        </div>
      ) : null}

      <div className={`flex ${gap.sm}`}>
        {iAmOut ? (
          <PartyButton tone="purple" icon="tv" block onClick={() => router.push(`/party/room/${state.code}/spectate`)}>
            去觀戰
          </PartyButton>
        ) : null}
        <PartyButton tone="yellow" icon="forward" block onClick={goNext}>
          下一關
        </PartyButton>
      </div>
    </div>
  );
}

function CountCard({ tone, count, label }: { tone: "correct" | "wrong"; count: number; label: string }) {
  const isCorrect = tone === "correct";
  return (
    <div
      className={`flex flex-1 flex-col items-center ${gap.xs} ${radius.card} p-3`}
      style={{
        background: isCorrect ? "linear-gradient(180deg, #A5F08A, #5ADF35)" : "linear-gradient(180deg, #FFB3C4, #FF7D9B)",
        border: border.solid,
        boxShadow: "0 6px 0 rgba(23,33,59,0.2)",
      }}
    >
      <span className={`flex items-center ${gap.xs}`}>
        <FaIcon icon={isCorrect ? "circle-check" : "circle-xmark"} size={18} color={isCorrect ? colors.success : colors.danger} />
        <StrokeText level="card">{label}</StrokeText>
      </span>
      <span className="text-[40px] font-black tabular-nums" style={{ color: "#FFFFFF", WebkitTextStroke: `2px ${colors.outline}`, paintOrder: "stroke fill" }}>
        {count}
      </span>
      <span className={text.label} style={{ color: colors.outline }}>
        人
      </span>
    </div>
  );
}

function NameList({
  title,
  tone,
  ids,
  nameOf,
  avatarOf,
}: {
  title: string;
  tone: "correct" | "wrong";
  ids: string[];
  nameOf: (id: string) => string;
  avatarOf: (id: string) => string;
}) {
  return (
    <PartyCard tone="panel" className={`flex flex-1 flex-col ${gap.xs}`}>
      <span className={text.label} style={{ color: tone === "correct" ? colors.success : colors.danger }}>
        {title}（{ids.length}）
      </span>
      {ids.length === 0 ? (
        <span className={text.micro} style={{ color: colors.muted }}>
          沒有人
        </span>
      ) : (
        ids.map((id) => (
          <span key={id} className={`flex items-center ${gap.xs}`}>
            <ArtImg artKey={avatarOf(id)} alt="" size={22} />
            <span className={text.micro} style={{ color: colors.ink }}>
              {nameOf(id)}
            </span>
          </span>
        ))
      )}
    </PartyCard>
  );
}
