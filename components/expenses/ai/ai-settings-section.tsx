"use client";

import { useState } from "react";
import Link from "next/link";
import { text } from "../theme";
import { Switch } from "../button";
import { ICON_PATHS } from "../icon-paths";
import { NotebookSection } from "../notebook";
import { IconAvatar } from "../icon-avatar";
import { useToast } from "../toast";
import { AiKeyModal } from "./ai-key-modal";
import { maskKey, useAiKey } from "./use-ai-key";

/** 設定頁的「AI 記帳」整區——整個 AI 功能在設定頁的唯一接觸點。
 *
 *  三件事由上到下：開關、金鑰、待確認。順序是照「要用它之前要先做什麼」排的，不是照
 *  重要性——沒開開關的人後面兩項都用不到。
 *
 *  待確認放在設定頁而不是首頁：AI 是附屬功能，主要操作還是手動記帳。常駐在首頁會讓一個
 *  不常用的功能天天佔著第一屏；而「上次解析到一半跑掉了」這種事，回設定頁找是合理的。
 *  沒有待確認的批次時那一列整個不顯示。 */
export function AiSettingsSection({
  initialEnabled,
  draftCount,
}: {
  initialEnabled: boolean;
  /** 還沒處理完的解析批次有幾批。清單本身是獨立的一頁（/more/ai-drafts），這裡只掛數字。 */
  draftCount: number;
}) {
  const showToast = useToast();
  const { hasKey, key } = useAiKey();
  const [enabled, setEnabled] = useState(initialEnabled);
  const [keyOpen, setKeyOpen] = useState(false);

  async function toggle(next: boolean) {
    // 先動畫面再送出：這個開關純粹是顯示偏好，送失敗了最糟就是下次進來回到舊值，
    // 不值得讓使用者盯著一個卡住的開關等伺服器回應。
    setEnabled(next);
    const ok = await fetch("/api/expenses/ai/settings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ aiEnabled: next }),
    })
      .then((r) => r.ok)
      .catch(() => false);
    if (!ok) {
      setEnabled(!next);
      showToast("設定存不起來，再試一次");
    }
  }

  return (
    <>
      <NotebookSection appearance="bookmark" title="AI 記帳">
        <label className="ex-notebook-row gap-[var(--ex-row-gap,9px)] p-3 max-[360px]:px-2">
          <IconAvatar className="bg-cat-a-bg text-cat-a-fg" icon={ICON_PATHS.settingAi} />
          <span className="ex-notebook-row__copy">
            <span className={`ex-notebook-row__title ${text.rowTitle}`}>顯示 AI 記帳入口</span>
            <span className="ex-notebook-row__description mt-1 text-xs font-normal">在首頁與明細顯示入口，解析後先列入待確認</span>
          </span>
          <Switch checked={enabled} onChange={toggle} label="顯示 AI 記帳入口" />
        </label>
        {enabled && (
          <button type="button" onClick={() => setKeyOpen(true)} className="ex-notebook-row gap-[var(--ex-row-gap,9px)] p-3 max-[360px]:px-2">
            <IconAvatar className="bg-cat-a-bg text-cat-a-fg" icon={ICON_PATHS.aiKey} />
            <span className="ex-notebook-row__copy">
              <span className={`ex-notebook-row__title ${text.rowTitle}`}>API 金鑰</span>
              <span className="ex-notebook-row__description mt-1 text-xs font-normal">{hasKey ? `OpenAI · ${maskKey(key)}` : "OpenAI API Key"}</span>
            </span>
            <span className={`ex-notebook-status text-xs font-normal${hasKey ? " ex-notebook-status--ready" : ""}`}>{hasKey ? "已設定" : "尚未設定"}</span>
            <span aria-hidden="true" className="ex-notebook-row__chevron text-2xl font-normal">›</span>
          </button>
        )}
        {enabled && draftCount > 0 && (
          <Link href="/tools/expenses/more/ai-drafts" className="ex-notebook-row gap-[var(--ex-row-gap,9px)] p-3 max-[360px]:px-2">
            <IconAvatar className="bg-cat-a-bg text-cat-a-fg" icon={ICON_PATHS.aiDrafts} />
            <span className={`ex-notebook-row__copy ex-notebook-row__title ${text.rowTitle}`}>待確認的解析結果</span>
            <span className="ex-notebook-count py-0.75 px-1.75 max-[360px]:px-1.25 [.ex-notebook-row__copy_>_&]:mt-1.5 text-xs font-normal">{draftCount}</span>
            <span aria-hidden="true" className="ex-notebook-row__chevron text-2xl font-normal">›</span>
          </Link>
        )}
      </NotebookSection>
      <AiKeyModal open={keyOpen} onClose={() => setKeyOpen(false)} />
    </>
  );
}
