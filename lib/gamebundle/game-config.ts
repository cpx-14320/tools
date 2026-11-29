// 遊戲設定的驗證與調整（設計稿 P09）。
//
// 「每題秒數自己設」是這一輪的重點需求，所以把它跟題數、生命、計分方式放在一起，
// 全部走同一套 clamp 與驗證——畫面上的 ＋／− 按鈕、下拉選單、之後的 API 用同一份規則。

import { DEFAULTS, LIMITS, type GameConfig } from "./types";

export const SCORING_MODES = [
  { value: "fixed", label: "答對得分（固定分數）" },
  { value: "speed", label: "答對得分 ＋ 速度加成" },
] as const;

export const TIE_MODES = [
  { value: "share", label: "並列同名次" },
  { value: "rps", label: "猜拳決勝（剪刀石頭布）" },
] as const;

export const TEAM_SCORING_MODES = [
  { value: "legacy", label: "先比存活人數，再比總分" },
  { value: "ratio", label: "比例制（依開局人數平均）" },
] as const;

/** 秒數的快捷鍵（設計稿的 ＋／− 一次跳 5 秒；下拉另外給整數選項）。 */
export const DURATION_STEP = 5;
export const DURATION_PRESETS = [5, 10, 15, 20, 30, 45, 60, 90, 120];
export const QUESTION_COUNT_STEP = 1;
export const QUESTION_COUNT_PRESETS = [5, 10, 15, 20, 30, 50];

export function defaultConfig(gameId: GameConfig["gameId"] = "quiz"): GameConfig {
  return {
    gameId,
    questionCount: DEFAULTS.questionCount,
    durationSeconds: DEFAULTS.durationSeconds,
    lives: DEFAULTS.lives,
    speedBonus: false,
    shuffleQuestions: true,
    shuffleOptions: false,
    revealEachRound: true,
    tieBreak: "rps",
    teamScoring: "legacy",
  };
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/** ＋／− 按鈕用。永遠回傳合法值，不用在畫面上再判一次邊界。 */
export function stepDuration(current: number, delta: number): number {
  // 目前的值不是 5 的倍數時（例如題庫裡那一題自己設了 18 秒），按 ＋ 要走到下一個
  // 5 的倍數（20）而不是 25——不然使用者會覺得「按一下跳太多」。
  const next =
    delta > 0
      ? Math.floor(current / DURATION_STEP) * DURATION_STEP + DURATION_STEP
      : Math.ceil(current / DURATION_STEP) * DURATION_STEP - DURATION_STEP;
  return clamp(next, LIMITS.minDurationSeconds, LIMITS.maxDurationSeconds);
}

export function stepQuestionCount(current: number, delta: number, available: number = LIMITS.maxQuestionCount): number {
  return clamp(current + delta * QUESTION_COUNT_STEP, LIMITS.minQuestionCount, Math.min(LIMITS.maxQuestionCount, available));
}

export function stepLives(current: number, delta: number): number {
  return clamp(current + delta, LIMITS.minLives, LIMITS.maxLives);
}

export interface ConfigIssue {
  field: keyof GameConfig | "questionsAvailable";
  message: string;
}

/** 開局前跑一次。回空陣列才能開始。 */
export function validateConfig(config: GameConfig, questionsAvailable: number): ConfigIssue[] {
  const issues: ConfigIssue[] = [];

  if (config.durationSeconds < LIMITS.minDurationSeconds || config.durationSeconds > LIMITS.maxDurationSeconds) {
    issues.push({
      field: "durationSeconds",
      message: `每題秒數要在 ${LIMITS.minDurationSeconds} ～ ${LIMITS.maxDurationSeconds} 秒之間`,
    });
  }
  if (config.questionCount < LIMITS.minQuestionCount || config.questionCount > LIMITS.maxQuestionCount) {
    issues.push({
      field: "questionCount",
      message: `題數要在 ${LIMITS.minQuestionCount} ～ ${LIMITS.maxQuestionCount} 題之間`,
    });
  }
  if (config.questionCount > questionsAvailable) {
    issues.push({ field: "questionsAvailable", message: `題庫只有 ${questionsAvailable} 題，不夠 ${config.questionCount} 題` });
  }
  if (config.lives < LIMITS.minLives || config.lives > LIMITS.maxLives) {
    issues.push({ field: "lives", message: `生命數要在 ${LIMITS.minLives} ～ ${LIMITS.maxLives} 之間` });
  }

  return issues;
}

/** 設定摘要——大廳、主持台、投影都要顯示同一句話。 */
export function describeConfig(config: GameConfig): string {
  const parts = [
    `${config.questionCount} 題`,
    `每題 ${config.durationSeconds} 秒`,
    config.lives > 0 ? `生命 ${config.lives}` : "不扣生命",
    config.speedBonus ? "速度加成" : "固定分數",
  ];
  return parts.join("・");
}

/** 一場大概要跑多久（設計稿的「遊戲時間：約 5–15 分鐘」）。
 *  估法：每題秒數 ＋ 公布答案 8 秒 ＋ 抽獎的話再加 12 秒。 */
export function estimateMinutes(config: GameConfig, withLottery: boolean): { min: number; max: number } {
  const perRound = config.durationSeconds + 8 + (withLottery ? 12 : 0);
  const totalSeconds = perRound * config.questionCount;
  return { min: Math.max(1, Math.round((totalSeconds * 0.8) / 60)), max: Math.max(2, Math.round((totalSeconds * 1.3) / 60)) };
}
