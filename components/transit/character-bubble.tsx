"use client";

import { useEffect, useState } from "react";
import styles from "./page-art.module.css";

const HOLD_MS = 15000;
const FADE_MS = 400;

export function CharacterBubble({ lines, characterSide }: { lines: readonly string[]; characterSide: "left" | "right" }) {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (lines.length < 2) return;
    let swap: ReturnType<typeof setTimeout> | undefined;
    const hold = setTimeout(() => {
      setVisible(false);
      swap = setTimeout(() => {
        setIndex((value) => (value + 1) % lines.length);
        setVisible(true);
      }, FADE_MS);
    }, HOLD_MS);
    return () => { clearTimeout(hold); clearTimeout(swap); };
  }, [index, lines.length]);

  if (!lines.length) return null;
  return (
    <div className={`${styles.speech} ${characterSide === "left" ? styles.speechRight : ""}`}>
      <div className={`${styles.characterBubble} py-2.5 px-3`}>
        <p className="text-sm font-normal text-[#4A3B7C] [overflow-wrap:anywhere] transition-opacity duration-[400ms] motion-reduce:transition-none" style={{ opacity: visible ? 1 : 0 }}>
          {lines[index % lines.length]}
        </p>
      </div>
    </div>
  );
}
