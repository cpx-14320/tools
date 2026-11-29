// 題庫的驗證、匯入匯出與正規化（規劃書第 10 章）。
//
// 三件事在這裡一次解決，因為它們的規則必須一致：題庫編輯頁即時提示、JSON 匯入前預覽、
// 伺服器端寫入前把關。分散成三份就會出現「編輯頁說可以存、匯入說格式錯」。

import { LIMITS, type Question, type QuestionBank, type QuestionOption, type QuestionType } from "./types";

export const BANK_SCHEMA_VERSION = 1;

/** 預設分類（規劃書 10.2）。使用者可以自己打，但下拉先給這幾個。 */
export const BANK_CATEGORIES = [
  "綜合常識",
  "台灣知識",
  "電玩",
  "動漫影視",
  "音樂娛樂",
  "腦筋急轉彎",
  "聚餐趣味",
  "辦公室",
  "默契",
  "繪圖",
] as const;

export const QUESTION_TYPE_LABELS: Record<QuestionType, string> = {
  single: "單選題",
  boolean: "是非題",
  vote: "投票題（沒有正解）",
  drawing: "繪圖題",
};

export interface ValidationIssue {
  /** 第幾題（從 1 開始），題庫層級的問題是 0 */
  questionNumber: number;
  field: string;
  message: string;
}

/**
 * 驗一題。回傳空陣列代表沒問題。
 *
 * 規則：題幹必填；選項文字非空且不重複；正解必須指向真的存在的選項；秒數 5–120；
 * **投票題不能有正解**（規劃書 7.2：投票型題目不得假裝有客觀正解）。
 */
export function validateQuestion(question: Question, number: number): ValidationIssue[] {
  const issues: ValidationIssue[] = [];
  const push = (field: string, message: string) => issues.push({ questionNumber: number, field, message });

  if (!question.prompt?.trim()) push("prompt", "題目內容不能空白");

  if (question.type === "single" || question.type === "boolean" || question.type === "vote") {
    const options = question.options ?? [];
    if (options.length < LIMITS.minOptions) push("options", `至少要 ${LIMITS.minOptions} 個選項`);
    if (options.length > LIMITS.maxOptions) push("options", `最多 ${LIMITS.maxOptions} 個選項`);

    const texts = options.map((o) => o.text.trim());
    if (texts.some((t) => t.length === 0)) push("options", "選項文字不能空白");
    if (new Set(texts).size !== texts.length) push("options", "選項內容重複了");

    const ids = options.map((o) => o.id);
    if (new Set(ids).size !== ids.length) push("options", "選項 ID 重複了");

    if (question.type === "vote") {
      if ((question.correctOptionIds ?? []).length > 0) push("correctOptionIds", "投票題沒有正解，不要指定");
    } else {
      const correct = question.correctOptionIds ?? [];
      if (correct.length === 0) push("correctOptionIds", "請選一個正確答案");
      if (correct.some((id) => !ids.includes(id))) push("correctOptionIds", "正確答案指向不存在的選項");
      if (question.type === "single" && correct.length > 1) push("correctOptionIds", "單選題只能有一個正解");
    }
  }

  const seconds = question.durationSeconds;
  if (!Number.isFinite(seconds) || seconds < LIMITS.minDurationSeconds || seconds > LIMITS.maxDurationSeconds) {
    push("durationSeconds", `秒數要在 ${LIMITS.minDurationSeconds}～${LIMITS.maxDurationSeconds} 之間`);
  }

  return issues;
}

export function validateBank(bank: QuestionBank): ValidationIssue[] {
  const issues: ValidationIssue[] = [];
  if (!bank.name?.trim()) issues.push({ questionNumber: 0, field: "name", message: "題庫名稱不能空白" });
  if ((bank.questions ?? []).length === 0) {
    issues.push({ questionNumber: 0, field: "questions", message: "這個題庫還沒有題目" });
  }
  bank.questions?.forEach((q, index) => issues.push(...validateQuestion(q, index + 1)));
  return issues;
}

/**
 * 把不可信的 HTML 去掉。題目、選項、暱稱、隊名一律以純文字呈現（規劃書 18）。
 *
 * React 預設就會跳脫字元，所以這支不是唯一防線，而是**資料面的清理**：匯入的 JSON
 * 可能帶 `<img onerror=...>`，存進資料庫之後總有一天會有人用 dangerouslySetInnerHTML
 * 或匯出成 HTML 報表。進資料庫之前就洗乾淨最省事。
 */
export function sanitizeText(input: string): string {
  return input
    .replace(/<[^>]*>/g, "")
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .replace(/\s{2,}/g, " ")
    .trim();
}

/** 匯入用：把外部 JSON 轉成我們的型別，順便補齊缺的欄位。
 *  **轉完一定要再跑 validateBank，而且要讓使用者先預覽**（規劃書 10.2）。 */
export function parseBankJson(raw: string): { bank: QuestionBank | null; error: string | null } {
  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    return { bank: null, error: "這不是有效的 JSON 檔" };
  }

  if (typeof data !== "object" || data === null) return { bank: null, error: "JSON 格式不對" };
  const obj = data as Record<string, unknown>;
  const rawQuestions = Array.isArray(obj.questions) ? obj.questions : null;
  if (!rawQuestions) return { bank: null, error: "找不到 questions 陣列" };

  const questions: Question[] = rawQuestions.map((item, index) => {
    const q = (item ?? {}) as Record<string, unknown>;
    const options: QuestionOption[] = Array.isArray(q.options)
      ? q.options.map((opt, optIndex) => {
          const o = (opt ?? {}) as Record<string, unknown>;
          return {
            id: typeof o.id === "string" && o.id ? o.id : String.fromCharCode(97 + optIndex),
            text: sanitizeText(String(o.text ?? "")),
          };
        })
      : [];

    return {
      id: typeof q.id === "string" && q.id ? q.id : `q${String(index + 1).padStart(3, "0")}`,
      type: isQuestionType(q.type) ? q.type : "single",
      prompt: sanitizeText(String(q.prompt ?? "")),
      options,
      correctOptionIds: Array.isArray(q.correctOptionIds) ? q.correctOptionIds.map(String) : [],
      explanation: q.explanation ? sanitizeText(String(q.explanation)) : undefined,
      durationSeconds: toNumber(q.durationSeconds, 20),
      points: toNumber(q.points, 1000),
      tags: Array.isArray(q.tags) ? q.tags.map((t) => sanitizeText(String(t))) : undefined,
    };
  });

  return {
    bank: {
      id: typeof obj.id === "string" ? obj.id : "",
      name: sanitizeText(String(obj.name ?? "匯入的題庫")),
      description: obj.description ? sanitizeText(String(obj.description)) : undefined,
      category: typeof obj.category === "string" ? obj.category : BANK_CATEGORIES[0],
      visibility: "private",
      schemaVersion: BANK_SCHEMA_VERSION,
      questions,
    },
    error: null,
  };
}

function isQuestionType(value: unknown): value is QuestionType {
  return value === "single" || value === "boolean" || value === "vote" || value === "drawing";
}

function toNumber(value: unknown, fallback: number): number {
  const n = Number(value);
  return Number.isFinite(n) ? n : fallback;
}

/** 匯出。刻意**不帶** ownerId、visibility 這些跟帳號有關的欄位——匯出的檔案是要傳給
 *  別人的，不該夾帶使用者資訊。 */
export function toBankJson(bank: QuestionBank): string {
  return JSON.stringify(
    {
      schemaVersion: BANK_SCHEMA_VERSION,
      name: bank.name,
      description: bank.description,
      category: bank.category,
      questions: bank.questions,
    },
    null,
    2,
  );
}

/**
 * 開局快照：把題庫的題目挑出來、依設定排序與打亂，存進場次裡。
 *
 * 快照之後**編輯題庫不會影響進行中的場次**（規劃書 10.1）。這條很容易忘記——
 * 主持人在場中發現錯字，順手去題庫改掉，若沒有快照，已經公布過的題目會當場變樣。
 */
export function buildRoundSnapshot(params: {
  questions: Question[];
  count: number;
  shuffleQuestions: boolean;
  shuffleOptions: boolean;
  allowRepeat: boolean;
  random: () => number;
}): Question[] {
  const { questions, count, shuffleQuestions, shuffleOptions, allowRepeat, random } = params;
  const enabled = questions.filter((q) => q.enabled !== false);

  let pool = [...enabled];
  if (shuffleQuestions) pool = shuffle(pool, random);

  const picked: Question[] = [];
  while (picked.length < count && (pool.length > 0 || allowRepeat)) {
    if (pool.length === 0) {
      if (!allowRepeat) break;
      pool = shuffleQuestions ? shuffle([...enabled], random) : [...enabled];
      if (pool.length === 0) break;
    }
    picked.push(pool.shift() as Question);
  }

  return picked.map((q) => ({
    ...q,
    options: shuffleOptions ? shuffle([...q.options], random) : q.options,
  }));
}

function shuffle<T>(items: T[], random: () => number): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
