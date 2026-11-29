"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  SCORING_MODES,
  TEAM_SCORING_MODES,
  TIE_MODES,
  describeConfig,
  estimateMinutes,
  stepDuration,
  stepLives,
  stepQuestionCount,
  validateConfig,
} from "@/lib/gamebundle/game-config";
import { DEMO_BANKS } from "@/lib/gamebundle/mock-data";
import { LIMITS } from "@/lib/gamebundle/types";
import { useRoom } from "@/components/gamebundle/room-store";
import { PartyPageHeader } from "@/components/gamebundle/page-header";
import { FaIcon } from "@/components/gamebundle/fa-icon";
import { colors, gap, spacing, text } from "@/components/gamebundle/theme";
import {
  DemoBadge,
  PartyButton,
  PartyCard,
  Pill,
  SelectInput,
  SettingRow,
  Stepper,
  SwitchRow,
} from "@/components/gamebundle/ui";

/**
 * 遊戲設定（設計稿 P09）。**「每題秒數自己設」就是這一頁**。
 *
 * 所有邊界都走 lib/gamebundle/game-config.ts 的 stepXxx／validateConfig——
 * 畫面不自己判 5～120，之後 API 也呼叫同一支。
 */
export default function SettingsPage() {
  const router = useRouter();
  const { state, update } = useRoom();
  const [saved, setSaved] = useState(false);

  const bank = DEMO_BANKS.find((b) => b.id === state.bankId) ?? DEMO_BANKS[0];
  const available = bank.questions.length;
  const config = state.config;
  const issues = validateConfig(config, available);
  const estimate = estimateMinutes(config, state.pool.trigger !== "off");

  function set<K extends keyof typeof config>(key: K, value: (typeof config)[K]) {
    update((prev) => ({ config: { ...prev.config, [key]: value } }));
    setSaved(false);
  }

  return (
    <div className={`flex flex-col ${spacing.section} pb-2`}>
      <PartyPageHeader title="遊戲" accent="設定" right={<DemoBadge />} />

      <PartyCard tone="panel" className="flex flex-col">
        <SettingRow icon="clipboard-list" label="題目數量" note={`這個題庫有 ${available} 題`}>
          <Stepper
            label="題目數量"
            value={config.questionCount}
            unit="題"
            onStep={(d) => set("questionCount", stepQuestionCount(config.questionCount, d, available))}
            canDecrease={config.questionCount > LIMITS.minQuestionCount}
            canIncrease={config.questionCount < Math.min(LIMITS.maxQuestionCount, available)}
          />
        </SettingRow>

        <SettingRow icon="stopwatch" label="每題秒數" note={`${LIMITS.minDurationSeconds} ～ ${LIMITS.maxDurationSeconds} 秒，一次 5 秒`}>
          <Stepper
            label="每題秒數"
            value={config.durationSeconds}
            unit="秒"
            onStep={(d) => set("durationSeconds", stepDuration(config.durationSeconds, d))}
            canDecrease={config.durationSeconds > LIMITS.minDurationSeconds}
            canIncrease={config.durationSeconds < LIMITS.maxDurationSeconds}
          />
        </SettingRow>

        <SettingRow icon="heart" label="生命數" note={config.lives > 0 ? "答錯扣一條，歸零淘汰" : "不扣生命，純積分"}>
          <Stepper
            label="生命數"
            value={config.lives}
            unit="條"
            onStep={(d) => set("lives", stepLives(config.lives, d))}
            canDecrease={config.lives > LIMITS.minLives}
            canIncrease={config.lives < LIMITS.maxLives}
          />
        </SettingRow>

        <SettingRow icon="trophy" label="計分方式">
          <div className="w-[190px]">
            <SelectInput
              value={config.speedBonus ? "speed" : "fixed"}
              onChange={(v) => set("speedBonus", v === "speed")}
              options={SCORING_MODES.map((m) => ({ value: m.value, label: m.label }))}
            />
          </div>
        </SettingRow>

        <SettingRow icon="scale-balanced" label="同分處理">
          <div className="w-[190px]">
            <SelectInput
              value={config.tieBreak}
              onChange={(v) => set("tieBreak", v as typeof config.tieBreak)}
              options={TIE_MODES.map((m) => ({ value: m.value, label: m.label }))}
            />
          </div>
        </SettingRow>

        <SettingRow icon="users-rectangle" label="團體賽比較方式">
          <div className="w-[190px]">
            <SelectInput
              value={config.teamScoring}
              onChange={(v) => set("teamScoring", v as typeof config.teamScoring)}
              options={TEAM_SCORING_MODES.map((m) => ({ value: m.value, label: m.label }))}
            />
          </div>
        </SettingRow>

        <SettingRow icon="shuffle" label="題目隨機順序" note="開局時抽一次，之後不再變">
          <SwitchRow checked={config.shuffleQuestions} onChange={(v) => set("shuffleQuestions", v)} label="題目隨機順序" />
        </SettingRow>

        <SettingRow icon="eye" label="每題立刻公布答案" note="關掉就全部跑完才公布">
          <SwitchRow checked={config.revealEachRound} onChange={(v) => set("revealEachRound", v)} label="每題立刻公布答案" />
        </SettingRow>
      </PartyCard>

      <PartyCard tone="navy" className={`flex flex-col ${gap.xs}`}>
        <span className={text.label} style={{ color: "#FFFFFF" }}>
          目前設定
        </span>
        <span className={text.body} style={{ color: colors.yellow }}>
          {describeConfig(config)}
        </span>
        <span className={text.micro} style={{ color: "#AEC0F0" }}>
          預估時間約 {estimate.min} ～ {estimate.max} 分鐘（含公布答案{state.pool.trigger !== "off" ? "與抽獎" : ""}）
        </span>
      </PartyCard>

      {issues.length > 0 ? (
        <PartyCard tone="panel" className="flex flex-col gap-1">
          {issues.map((issue) => (
            <span key={issue.field} className={text.note} style={{ color: colors.danger }}>
              <FaIcon icon="circle-exclamation" size={12} color={colors.danger} /> {issue.message}
            </span>
          ))}
        </PartyCard>
      ) : null}

      <div className="flex gap-2">
        <PartyButton
          tone="yellow"
          icon="floppy-disk"
          block
          disabled={issues.length > 0}
          onClick={() => {
            setSaved(true);
            router.push(`/party/room/${state.code}/lobby`);
          }}
        >
          儲存設定
        </PartyButton>
      </div>
      {saved ? <Pill tone="success">已儲存</Pill> : null}
    </div>
  );
}
