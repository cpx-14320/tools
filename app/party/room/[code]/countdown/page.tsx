"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { DEMO_BANKS } from "@/lib/gamebundle/mock-data";
import { jumpToRound } from "@/lib/gamebundle/session-flow";
import { LIMITS } from "@/lib/gamebundle/types";
import { startSession, useRoom } from "@/components/gamebundle/room-store";
import { ArtImg } from "@/components/gamebundle/art-img";
import { border, colors, gap, radius, text } from "@/components/gamebundle/theme";
import { DemoBadge, StrokeText } from "@/components/gamebundle/ui";

/** 3-2-1 開場（設計稿 P08）。數到 0 就進第一題。
 *
 *  **這一頁不能按返回回到大廳再按一次開始**——那會變成同一場開兩次。
 *  所以倒數結束一律用 replace 導頁，返回鍵回到的是大廳而不是這裡。 */
export default function CountdownPage() {
  const router = useRouter();
  const { state, update, hydrating } = useRoom();
  const [count, setCount] = useState<number>(LIMITS.startCountdownSeconds);

  const bank = DEMO_BANKS.find((b) => b.id === state.bankId) ?? DEMO_BANKS[0];
  const questionIds = bank.questions.map((q) => q.id);

  useEffect(() => {
    if (hydrating) return;
    if (count <= 0) {
      update((prev) => {
        const base = prev.progress ?? startSession(prev);
        const { progress } = jumpToRound(base, 1, questionIds, { actor: prev.hostCtx.ownerMemberId });
        return { progress };
      });
      router.replace(`/party/room/${state.code}/play`);
      return;
    }
    const timer = setTimeout(() => setCount((c) => c - 1), 1000);
    return () => clearTimeout(timer);
    // questionIds 每次算繪都是新陣列，放進相依會讓 effect 每秒重跑——這裡只看 count
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [count, hydrating]);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-6">
      <ArtImg artKey="logo" alt="聚會遊戲室" size={180} rounded={false} className="!h-16 !w-auto" />

      <div
        key={count}
        className={`pt-pop flex h-[180px] w-[180px] items-center justify-center rounded-full`}
        style={{
          background: "linear-gradient(180deg, #FFE066 0%, #FFB300 100%)",
          border: border.solid,
          boxShadow: "0 10px 0 rgba(23,33,59,0.3)",
        }}
      >
        <span className={text.splash} style={{ color: "#FFFFFF", WebkitTextStroke: `3px ${colors.outline}`, paintOrder: "stroke fill" }}>
          {Math.max(count, 1)}
        </span>
      </div>

      <div className={`${radius.pill} px-6 py-2`} style={{ background: colors.purple, border: border.solid }}>
        <StrokeText level="title">即將開始！</StrokeText>
      </div>

      <div className={`flex ${gap.sm} items-center`}>
        <ArtImg artKey="mascot-slime" alt="" size={48} rounded={false} />
        <ArtImg artKey="mascot-champion" alt="" size={64} rounded={false} />
        <ArtImg artKey="mascot-main" alt="" size={48} rounded={false} />
      </div>

      <span className={text.note} style={{ color: "#FFFFFF" }}>
        第 1 題・每題 {state.config.durationSeconds} 秒
      </span>
      <DemoBadge />
    </div>
  );
}
