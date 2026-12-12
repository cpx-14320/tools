"use client";
/* eslint-disable @next/next/no-location-assign-relative-destination -- 切換帳本完整重載，避免沿用另一帳本的ID與請求狀態。 */
import { expenseFetch } from "@/lib/expenses/request";
import { useState } from "react";
import { Modal } from "./modal";
import { Button, SegmentedControl } from "./button";

type Book = "personal" | "demo";
type Scope = "records" | "all" | "demo-added" | "demo-restore";
type View = "switch" | "clear";

export function DataManagementModal({ onClose, onContinue, activeBook, personalStarted }: {
  onClose: () => void;
  onContinue: (scope: Scope, pet: boolean) => void;
  activeBook: Book;
  personalStarted: boolean;
}) {
  const [view, setView] = useState<View>("switch");
  const [book, setBook] = useState<Book>(activeBook);
  const [switching, setSwitching] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [scope, setScope] = useState<Scope>(activeBook === "demo" ? "demo-added" : "records");
  const [pet, setPet] = useState(false);
  const switchingBook = view === "switch";
  const label = switchingBook
    ? book === activeBook ? "使用中" : book === "personal" && !personalStarted ? "開始我的帳本" : "切換"
    : "下一步";

  async function proceed() {
    if (!switchingBook) {
      onContinue(scope, scope === "all" && pet);
      return;
    }
    if (book === activeBook || switching) return;
    setSwitching(true);
    setError(null);
    try {
      await expenseFetch("/api/expenses/book-source", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode: book }),
      });
      window.location.assign("/tools/expenses");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "切換失敗，請重試");
      setSwitching(false);
    }
  }

  return <Modal open onClose={() => { if (!switching) onClose(); }} title="帳本切換／資料清除" footer={
    <div className="flex w-full items-center justify-end gap-2">
      <Button variant="ghost" disabled={switching} onClick={onClose}>取消</Button>
      <Button variant="confirm" disabled={switching || (switchingBook && book === activeBook)} onClick={proceed}>
        {switching ? "切換中…" : label}
      </Button>
    </div>
  }>
    <p className="text-xs text-[#9C94C4]">目前使用：{activeBook === "demo" ? "範例帳本" : "個人帳本"}</p>
    <SegmentedControl<View> appearance="modal" className="self-start" options={[{ value: "switch", label: "帳本切換" }, { value: "clear", label: "資料清除" }]} value={view} onChange={next => {
      if (switching) return;
      setView(next);
      setError(null);
      setScope(activeBook === "demo" ? "demo-added" : "records");
      setPet(false);
    }} />
    {switchingBook ? <>
      <fieldset className="flex flex-col gap-3">
        <legend className="mb-2 text-sm font-medium text-[#4A3B7C]">使用的帳本</legend>
        {([
          { value: "personal", label: "個人帳本", description: personalStarted ? "保留你已記錄的資料，切換不會清除" : "從空白紀錄開始，保留預設分類與帳戶" },
          { value: "demo", label: "範例帳本", description: "試用各項功能，不影響個人資料" },
        ] as const).map(option => <label key={option.value} className="flex items-start gap-3 text-sm text-[#4A3B7C]">
          <input type="radio" name="expense-book-mode" checked={book === option.value} disabled={switching} onChange={() => { setBook(option.value); setError(null); }} className="mt-1 accent-[#8A7CEE]" />
          <span>{option.label}<span className="mt-1 block text-xs text-[#9C94C4]">{option.description}</span></span>
        </label>)}
      </fieldset>
    </> : <fieldset className="flex flex-col gap-3">
      <legend className="mb-2 text-sm font-medium text-[#4A3B7C]">清除範圍</legend>
      {((activeBook === "demo" ? [
        { value: "demo-added", title: "清除範例帳本自行新增的資料", description: "清除自行新增的收支、轉帳、預算、目標、固定收支、待確認解析及最近刪除；保留系統範例、分類、帳戶與共用養成，無法辨識來源的舊資料會保留" },
        { value: "demo-restore", title: "恢復原始範例", description: "恢復系統範例與相關最近刪除紀錄，保留原 ID、自行新增資料與共用養成；只有已記錄原稿的範例可恢復" },
      ] : [
        { value: "records", title: "只清除收支與帳戶轉帳等資料", description: "清除全部收支與帳戶轉帳，保留分類、帳戶、預算、目標與固定收支" },
        { value: "all", title: "清除全部資料", description: "連同自訂分類、帳戶、類型、預算、目標、固定收支、待確認解析與最近刪除清除；保留系統預設分類與帳戶，期初金額歸零" },
      ]) as { value: Scope; title: string; description: string }[]).map(option => <div key={option.value} className="rounded-xl border border-[var(--ex-line,#D5C7ED)] bg-white p-3">
        <label className="flex items-start gap-3">
          <input type="radio" name="expense-reset-scope" checked={scope === option.value} onChange={() => { setScope(option.value); setPet(false); }} className="mt-1 accent-[#8A7CEE]" />
          <span><span className="block text-sm font-medium text-[#4A3B7C]">{option.title}</span><span className="mt-1 block text-xs text-[#9C94C4]">{option.description}</span></span>
        </label>
        {option.value === "all" && scope === "all" && <label className="mt-3 flex items-start gap-3 text-xs text-[#9C94C4]">
          <input type="checkbox" checked={pet} onChange={event => setPet(event.target.checked)} className="mt-0.5 accent-[#8A7CEE]" />一併清除養成進度
        </label>}
      </div>)}
      <p className="text-xs text-[#9C94C4]">下一步會再次確認，尚未確認前不會清除</p>
    </fieldset>}
    {error && <p role="alert" className="text-xs text-[#D1517E]">{error}</p>}
  </Modal>;
}
