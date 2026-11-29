"use client";

import { formatCountdown } from "@/lib/gamebundle/clock";
import { border, colors, displayText, motion, optionLetters, radius, text } from "./theme";
import { FaIcon } from "./fa-icon";
import { ArtImg } from "./art-img";
import { PartyCard, type Size, scale } from "./ui";

/** 倒數大圓（設計稿 06 中間那顆黃圓、08 右上角那條）。
 *  最後 5 秒換成紅底加抖動；`prefers-reduced-motion` 開啟時只換色不抖
 *  （globals 沒有統一規則，所以用 motion-safe: 前綴處理）。 */
export function CountdownRing({
  seconds,
  size = "mobile",
  warnAt = motion.countdownWarnAtSec,
}: {
  seconds: number;
  size?: Size;
  warnAt?: number;
}) {
  const warning = seconds <= warnAt;
  const box = size === "display" ? 150 : 86;

  return (
    <div
      className={`flex items-center justify-center rounded-full ${warning ? "motion-safe:animate-pulse" : ""}`}
      style={{
        width: box,
        height: box,
        background: warning
          ? "linear-gradient(180deg, #FF8FA8 0%, #E02E55 100%)"
          : "linear-gradient(180deg, #FFE066 0%, #FFC700 100%)",
        border: border.solid,
        boxShadow: "0 6px 0 rgba(23,33,59,0.25)",
      }}
      role="timer"
      aria-live="off"
    >
      <span
        className={size === "display" ? displayText.numeric : text.numeric}
        style={{
          color: warning ? "#FFFFFF" : colors.outline,
          WebkitTextStroke: `1.5px ${colors.outline}`,
          paintOrder: "stroke fill",
        }}
      >
        {size === "display" ? formatCountdown(seconds) : seconds}
      </span>
    </div>
  );
}

/** 每一題的進度點（設計稿 06 題號下方那排圓點）。答對綠勾、答錯紅叉、未到灰點。 */
export function QuestionProgressDots({ history, total }: { history: boolean[]; total: number }) {
  return (
    <div
      className={`flex items-center justify-center gap-1 ${radius.pill} px-2 py-1`}
      style={{ background: "rgba(23,33,59,0.35)", border: border.thin }}
    >
      {Array.from({ length: total }, (_, i) => {
        const done = i < history.length;
        const correct = history[i];
        return (
          <span
            key={i}
            className="flex h-4 w-4 items-center justify-center rounded-full"
            style={{
              background: !done ? "rgba(255,255,255,0.35)" : correct ? colors.green : colors.danger,
              border: border.thin,
            }}
          >
            {done ? <FaIcon icon={correct ? "check" : "xmark"} size={8} color="#FFFFFF" /> : null}
          </span>
        );
      })}
    </div>
  );
}

/** 題目卡。長題目要能換行，媒體有最大高度（規劃書 11.2）。 */
export function QuestionCard({
  prompt,
  mediaKey,
  size = "mobile",
}: {
  prompt: string;
  /** 題目配圖的 art key。**不要放會洩漏答案的圖**，除非這題本來就是看圖猜 */
  mediaKey?: string;
  size?: Size;
}) {
  return (
    <PartyCard tone="panel" className="flex flex-col items-center gap-2">
      <p className={`text-center ${size === "display" ? displayText.prompt : text.prompt}`} style={{ color: colors.ink }}>
        {prompt}
      </p>
      {mediaKey ? (
        <div className="max-h-[180px] w-full overflow-hidden">
          <ArtImg artKey={mediaKey} alt="" className="h-[160px] w-full" />
        </div>
      ) : null}
    </PartyCard>
  );
}

export type OptionState = "idle" | "selected" | "locked" | "correct" | "wrong" | "disabled";

/**
 * 選項按鈕（A/B/C/D 四色）。五種狀態都要能分辨，而且**不能只靠顏色**：
 * 選中加外圈、正解加勾、答錯加叉、鎖定變暗。
 */
export function OptionButton({
  index,
  label,
  state = "idle",
  onClick,
  size = "mobile",
}: {
  index: number;
  label: string;
  state?: OptionState;
  onClick?: () => void;
  size?: Size;
}) {
  const palette = ["#FFD329", "#A960F2", "#5ADF35", "#FF547D", "#16AAFF", "#FF9F1C"];
  const base = palette[index % palette.length];
  const letter = optionLetters[index % optionLetters.length];

  const dimmed = state === "disabled" || state === "locked";
  const mark = state === "correct" ? "check" : state === "wrong" ? "xmark" : null;

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={state === "disabled" || state === "locked"}
      aria-pressed={state === "selected"}
      className={`relative flex min-h-[56px] w-full items-center gap-2 ${radius.pill} px-3 py-2 ${motion.tapScale} transition-transform`}
      style={{
        background: state === "wrong" ? "linear-gradient(180deg, #D9DEEA, #AFB8CC)" : `linear-gradient(180deg, ${base}DD, ${base})`,
        border: state === "selected" || state === "correct" ? `3px solid ${colors.outline}` : border.solid,
        boxShadow: state === "selected" ? "0 0 0 3px #FFFFFF, 0 5px 0 #17213B" : "0 5px 0 #17213B",
        opacity: dimmed ? 0.6 : 1,
        color: colors.outline,
      }}
    >
      <span
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-black"
        style={{ background: "#FFFFFF", border: border.solid }}
      >
        {letter}
      </span>
      <span className={`flex-1 text-left font-bold ${scale(size).body}`}>{label}</span>
      {mark ? <FaIcon icon={mark} size={20} color={state === "correct" ? colors.success : colors.danger} /> : null}
    </button>
  );
}

/** 題號 ／ 已作答人數（設計稿 06 倒數兩側那兩顆膠囊）。 */
export function RoundMeta({
  roundIndex,
  totalRounds,
  answered,
  eligible,
  size = "mobile",
}: {
  roundIndex: number;
  totalRounds: number;
  answered: number;
  eligible: number;
  size?: Size;
}) {
  const pill = `flex items-center gap-1 ${radius.pill} px-3 py-2`;
  const style = { background: colors.navy, border: border.solid, color: "#FFFFFF" };
  return (
    <>
      <span className={`${pill} ${scale(size).badge}`} style={style}>
        第 <span style={{ color: colors.yellow }}>{roundIndex}</span> 題 / {totalRounds}
      </span>
      <span className={`${pill} ${scale(size).badge}`} style={style}>
        已作答 <span style={{ color: colors.yellow }}>{answered}</span> / {eligible}
      </span>
    </>
  );
}

/** 等其他人作答時的提示。已提交的人要有明確回饋，不然會一直重複按送出。 */
export function WaitingPanel({ answered, eligible }: { answered: number; eligible: number }) {
  return (
    <PartyCard tone="panel" className="flex items-center gap-3">
      <ArtImg artKey="mascot-thinking" alt="" size={52} rounded={false} />
      <div className="flex flex-col">
        <span className={text.cardTitle} style={{ color: colors.ink }}>
          已鎖定你的答案
        </span>
        <span className={text.note} style={{ color: colors.muted }}>
          等其他人作答… {answered} / {eligible} 已送出
        </span>
      </div>
    </PartyCard>
  );
}
