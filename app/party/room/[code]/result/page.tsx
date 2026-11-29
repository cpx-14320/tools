"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { DEMO_BANKS } from "@/lib/gamebundle/mock-data";
import { eligibleFor, type LotteryCandidate } from "@/lib/gamebundle/lottery";
import { drawFromPool } from "@/lib/gamebundle/rewards";
import { nextRound, recordLotteryWinner } from "@/lib/gamebundle/session-flow";
import { useRoom } from "@/components/gamebundle/room-store";
import { PartyPageHeader } from "@/components/gamebundle/page-header";
import { FaIcon } from "@/components/gamebundle/fa-icon";
import { ArtImg } from "@/components/gamebundle/art-img";
import { PrizeCard } from "@/components/gamebundle/game-pieces";
import { border, colors, gap, radius, spacing, text } from "@/components/gamebundle/theme";
import { DemoBadge, InsetPanel, PartyButton, PartyCard, Pill, SectionTitle, StrokeText } from "@/components/gamebundle/ui";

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

  function draw() {
    if (!progress || !record) return;
    setDrawing(true);

    const candidates: LotteryCandidate[] = state.members
      .filter((m) => m.role === "player")
      .map((m) => ({
        memberId: m.id,
        nickname: m.nickname,
        teamId: m.teamId,
        correct: correctIds.includes(m.id),
        score: correctIds.includes(m.id) ? 1000 : 0,
        alive: true,
        wonBefore: state.winners.some((w) => w.memberId === m.id && !w.voidReason),
        eliminated: false,
      }));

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
    update({ progress: next });
    router.push(next.finished ? `/party/room/${state.code}/final` : `/party/room/${state.code}/play`);
  }

  return (
    <div className={`flex flex-col ${spacing.section} pb-2`}>
      <PartyPageHeader title="回合" accent="結果" right={<DemoBadge />} info={<Pill tone="white">第 {roundIndex} 題・結果</Pill>} />

      {/* 正解 */}
      <PartyCard tone="panel" className={`flex flex-col ${gap.sm}`}>
        <span className={`flex items-center ${gap.xs} ${text.label}`} style={{ color: colors.muted }}>
          <FaIcon icon="circle-question" size={14} color={colors.blue} /> {question.prompt}
        </span>
        <div
          className={`flex items-center ${gap.sm} ${radius.field} px-3 py-2`}
          style={{ background: "linear-gradient(180deg, #BDF5A8, #7FE45C)", border: border.solid }}
        >
          <FaIcon icon="circle-check" size={20} color={colors.success} />
          <span className={text.card} style={{ color: colors.outline }}>
            {correctOption?.text ?? "—"}
          </span>
        </div>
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
        <CountCard tone="correct" count={correctIds.length} />
        <CountCard tone="wrong" count={wrongIds.length} />
      </div>

      <div className="flex gap-2">
        <NameList title="答對名單" tone="correct" ids={correctIds} nameOf={nameOf} avatarOf={avatarOf} />
        <NameList title="答錯名單" tone="wrong" ids={wrongIds} nameOf={nameOf} avatarOf={avatarOf} />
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

      <PartyButton tone="yellow" icon="forward" block onClick={goNext}>
        下一關
      </PartyButton>
    </div>
  );
}

function CountCard({ tone, count }: { tone: "correct" | "wrong"; count: number }) {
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
        <StrokeText level="card">{isCorrect ? "答對" : "答錯"}</StrokeText>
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
