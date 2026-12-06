"use client";

import { useEffect, useState } from "react";

/** 一句話完全不透明地停留多久。**不含**前後的淡入淡出，所以一輪實際是
 *  HOLD_MS + FADE_MS × 2。 */
const HOLD_MS = 15000;
/** 淡出 → 換字 → 淡入的單程時間。 */
const FADE_MS = 400;

/** 首頁主視覺上那顆對話框——角色的消費心理 OS。
 *
 *  句子由 lib/expenses/pet-os.ts 依近 7 日的收支狀況挑好、洗好順序後傳進來，這裡只負責
 *  「停留 HOLD_MS 之後換下一句，而且用淡出淡入換」。
 *
 *  換字的順序是：先把透明度降到 0（等 FADE_MS）→ 換成下一句 → 再升回 1。如果直接換字
 *  再淡入，舊句子會在不透明的狀態下被新句子取代，等於還是硬切，淡入只是多了一層。
 *
 *  只有一句話時不啟動計時器：那種情況轉場只會讓同一句話自己閃一下。 */
export function PetOsBubble({ lines, className = "" }: { lines: string[]; className?: string }) {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (lines.length < 2) return;
    const hold = setTimeout(() => {
      setVisible(false);
      const swap = setTimeout(() => {
        setIndex((i) => (i + 1) % lines.length);
        setVisible(true);
      }, FADE_MS);
      return () => clearTimeout(swap);
    }, HOLD_MS);
    return () => clearTimeout(hold);
    // index 進 deps：每換一句就重新排下一次的計時，不用 setInterval（那個在分頁被
    // 切到背景再回來時容易一次補跑好幾輪）。
  }, [index, lines.length]);

  if (lines.length === 0) return null;

  return (
    <div className={(`ex-pet-os ${className}`).trim()}>
      <div className="ex-pet-os__body py-2.5 px-3">
        <p className="ex-pet-os__text text-sm font-normal" style={{ opacity: visible ? 1 : 0 }}>
          {lines[index]}
        </p>
      </div>
    </div>
  );
}
