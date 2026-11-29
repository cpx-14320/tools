"use client";

import { useMemo, useState } from "react";
import { toBankJson, validateQuestion } from "@/lib/gamebundle/bank-schema";
import { LIMITS } from "@/lib/gamebundle/types";
import type { Question, QuestionBank } from "@/lib/gamebundle/types";
import { optionLetters } from "@/components/gamebundle/theme";
import { border, colors, radius, spacing, text } from "@/components/gamebundle/theme";
import { FaIcon } from "@/components/gamebundle/fa-icon";
import { PartyPageHeader } from "@/components/gamebundle/page-header";
import { OptionEditorRow, OrderedListRow, SegmentedTabs, UploadSlot } from "@/components/gamebundle/form-pieces";
import { Field, IconAction, PartyButton, PartyCard, Pill, SelectInput, TextInput } from "@/components/gamebundle/ui";

type Tab = "list" | "edit" | "io";

/**
 * 設計稿 05：當前題庫下拉 → 三個分頁（題目列表／新增題目／匯入匯出）→ 編輯表單 →
 * 題目清單（可拖曳排序）→ 底部三顆按鈕。
 *
 * 階段 A 的範圍：表單與驗證是真的（validateQuestion 就是伺服器端要用的同一支），
 * 但儲存只存在這個分頁的記憶體裡，重新整理就沒了。接上 API 之後這一頁不用改版面。
 */
export function BanksView({ banks, canSaveCloud }: { banks: QuestionBank[]; canSaveCloud: boolean }) {
  const [bankId, setBankId] = useState(banks[0]?.id ?? "");
  const [tab, setTab] = useState<Tab>("edit");
  const [questions, setQuestions] = useState<Question[]>(banks[0]?.questions ?? []);
  const [draft, setDraft] = useState<Question>(() => emptyQuestion(questions.length + 1));

  const bank = banks.find((b) => b.id === bankId) ?? banks[0];
  const issues = useMemo(() => validateQuestion(draft, questions.length + 1), [draft, questions.length]);
  const issueFor = (field: string) => issues.find((i) => i.field === field)?.message ?? null;

  function switchBank(nextId: string) {
    setBankId(nextId);
    const next = banks.find((b) => b.id === nextId);
    setQuestions(next?.questions ?? []);
    setDraft(emptyQuestion((next?.questions.length ?? 0) + 1));
  }

  function addQuestion() {
    if (issues.length > 0) return;
    setQuestions((prev) => [...prev, draft]);
    setDraft(emptyQuestion(questions.length + 2));
    setTab("list");
  }

  function removeQuestion(id: string) {
    setQuestions((prev) => prev.filter((q) => q.id !== id));
  }

  function move(id: string, delta: number) {
    setQuestions((prev) => {
      const index = prev.findIndex((q) => q.id === id);
      const target = index + delta;
      if (index < 0 || target < 0 || target >= prev.length) return prev;
      const next = [...prev];
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  }

  return (
    <div className={`flex flex-col ${spacing.section} pb-2`}>
      <PartyPageHeader title="我的" accent="題庫" info={<Pill tone="white">題庫編輯</Pill>} />

      <PartyCard tone="panel" className="flex items-center gap-2">
        <span className={text.label} style={{ color: colors.ink }}>
          當前題庫
        </span>
        <div className="flex-1">
          <SelectInput value={bankId} onChange={switchBank} options={banks.map((b) => ({ value: b.id, label: b.name }))} />
        </div>
      </PartyCard>

      {/* 三個分頁（共用元件，主持台之後的分頁也走同一個） */}
      <SegmentedTabs
        value={tab}
        onChange={setTab}
        tabs={[
          { id: "list", label: "題目列表", icon: "list" },
          { id: "edit", label: "新增題目", icon: "plus" },
          { id: "io", label: "匯入匯出", icon: "right-left" },
        ]}
      />

      {tab === "edit" ? (
        <PartyCard tone="panel" className={`flex flex-col ${spacing.field}`}>
          <div className="flex items-center justify-between">
            <span className={text.cardTitle} style={{ color: colors.ink }}>
              <FaIcon icon="pen-to-square" size={14} color={colors.purple} /> 編輯題目
            </span>
            <Pill tone="white">題目編號：#{questions.length + 1}（新增中）</Pill>
          </div>

          <Field label="題目內容" icon="star" error={issueFor("prompt")}>
            <TextInput
              value={draft.prompt}
              onChange={(e) => setDraft({ ...draft, prompt: e.target.value })}
              placeholder="例如：聚餐時大家最常先做什麼？"
            />
          </Field>

          <div className="flex flex-col gap-2">
            {draft.options.map((option, index) => (
              <OptionEditorRow
                key={option.id}
                index={index}
                value={option.text}
                onChange={(next) =>
                  setDraft({
                    ...draft,
                    options: draft.options.map((o) => (o.id === option.id ? { ...o, text: next } : o)),
                  })
                }
              />
            ))}
            {issueFor("options") ? (
              <span className={text.note} style={{ color: colors.danger }}>
                {issueFor("options")}
              </span>
            ) : null}
          </div>

          <div className="flex gap-2">
            <div className="flex-1">
              <Field label="正確答案" icon="crown" error={issueFor("correctOptionIds")}>
                <SelectInput
                  value={draft.correctOptionIds[0] ?? ""}
                  onChange={(v) => setDraft({ ...draft, correctOptionIds: [v] })}
                  options={[
                    { value: "", label: "請選擇" },
                    ...draft.options.map((o, i) => ({ value: o.id, label: optionLetters[i] })),
                  ]}
                />
              </Field>
            </div>
            <div className="flex-1">
              <Field label="倒數秒數" icon="stopwatch" error={issueFor("durationSeconds")}>
                <SelectInput
                  value={String(draft.durationSeconds)}
                  onChange={(v) => setDraft({ ...draft, durationSeconds: Number(v) })}
                  options={[10, 15, 20, 30, 45, 60, 90, 120]
                    .filter((n) => n >= LIMITS.minDurationSeconds && n <= LIMITS.maxDurationSeconds)
                    .map((n) => ({ value: String(n), label: `${n} 秒` }))}
                />
              </Field>
            </div>
          </div>

          <Field label="解析" icon="lightbulb" hint="公布答案時會一起顯示，可以不填">
            <TextInput value={draft.explanation ?? ""} onChange={(e) => setDraft({ ...draft, explanation: e.target.value })} />
          </Field>

          <UploadSlot
            icon="image"
            label="上傳圖片（可選，PNG / JPEG / WebP）"
            note="點一下開啟檔案選擇視窗，5MB 以內"
            value={draft.mediaPath ?? null}
            onChange={(dataUrl) => setDraft({ ...draft, mediaPath: dataUrl ?? undefined })}
          />
        </PartyCard>
      ) : null}

      {tab === "list" ? (
        <PartyCard tone="panel" className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className={text.cardTitle} style={{ color: colors.ink }}>
              題目列表（{questions.length} 題）
            </span>
            <span className={text.micro} style={{ color: colors.muted }}>
              用箭頭調整順序
            </span>
          </div>
          {questions.map((q, index) => (
            <OrderedListRow
              key={q.id}
              index={index}
              actions={
                <>
                  <IconAction icon="chevron-up" label="上移" onClick={() => move(q.id, -1)} />
                  <IconAction icon="chevron-down" label="下移" onClick={() => move(q.id, 1)} />
                  <IconAction icon="trash" label="刪除" onClick={() => removeQuestion(q.id)} tone={colors.danger} />
                </>
              }
            >
              <span className={`min-w-0 flex-1 truncate ${text.body}`} style={{ color: colors.ink }}>
                {q.prompt}
              </span>
              <Pill tone="success" icon="crown">
                {optionLetters[q.options.findIndex((o) => o.id === q.correctOptionIds[0])] ?? "—"}
              </Pill>
            </OrderedListRow>
          ))}
          {questions.length === 0 ? (
            <span className={text.hint} style={{ color: colors.muted }}>
              這個題庫還沒有題目
            </span>
          ) : null}
        </PartyCard>
      ) : null}

      {tab === "io" ? (
        <PartyCard tone="panel" className="flex flex-col gap-2">
          <span className={text.cardTitle} style={{ color: colors.ink }}>
            匯入匯出
          </span>
          <span className={text.note} style={{ color: colors.muted }}>
            匯入會先預覽並逐題驗證，確認後才寫入；匯入的內容一律當純文字處理，不會執行裡面的 HTML。
          </span>
          <textarea
            readOnly
            value={bank ? toBankJson({ ...bank, questions }) : ""}
            className={`h-[220px] w-full ${radius.field} p-2 font-mono ${text.micro}`}
            style={{ background: "#FFFFFF", border: border.solid, color: colors.ink }}
          />
          <PartyButton tone="blue" icon="file-import" block disabled>
            選擇 JSON 檔匯入（接上伺服器後開放）
          </PartyButton>
        </PartyCard>
      ) : null}

      <div className="grid grid-cols-3 gap-2">
        <PartyButton tone="primary" icon="plus" onClick={addQuestion} disabled={tab !== "edit" || issues.length > 0}>
          新增一題
        </PartyButton>
        <PartyButton tone="yellow" icon="floppy-disk" disabled={!canSaveCloud} title={canSaveCloud ? undefined : "登入後才能存到雲端"}>
          儲存題庫
        </PartyButton>
        <PartyButton tone="purple" icon="gamepad">
          預覽遊戲
        </PartyButton>
      </div>
      {canSaveCloud ? null : (
        <span className={text.note} style={{ color: "#FFFFFF" }}>
          你現在是訪客，改動只留在這台裝置上。登入後才能把題庫存到帳號底下。
        </span>
      )}
    </div>
  );
}

function emptyQuestion(index: number): Question {
  return {
    id: `draft-${index}-${Math.random().toString(36).slice(2, 7)}`,
    type: "single",
    prompt: "",
    options: ["a", "b", "c", "d"].map((id) => ({ id, text: "" })),
    correctOptionIds: [],
    durationSeconds: 20,
    points: 1000,
  };
}
