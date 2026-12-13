"use client";

import { expenseFetch, expenseEvent } from "@/lib/expenses/request";

import { useRef, useState } from "react";
import { Modal } from "../modal";
import { Button, SegmentedControl } from "../button";
import { TransactionModal, type TransactionModalDraft } from "../transaction-modal";
import { text } from "../theme";
import { useToast } from "../toast";
import { AiDraftList } from "./ai-draft-list";
import { useAiKey } from "./use-ai-key";
import { useSpeechInput } from "./use-speech-input";
import { splitSpokenEntries } from "./split-spoken";
import { scanInvoiceQr } from "./scan-invoice-qr";
import type { CategoryDTO } from "@/lib/expenses/categories";
import { unclassifiedItems, type AiDraftDTO, type AiDraftItemDTO } from "@/lib/expenses/ai-drafts";
import type { TransactionDTO } from "@/lib/expenses/transactions";
import type { AccountDTO } from "@/lib/expenses/accounts";
import type { AccountTypeDTO } from "@/lib/expenses/account-types";
import type { TransferDTO } from "@/lib/expenses/transfers";

/** AI 記帳的主彈窗：上面打一句話，解析完同一個彈窗往下長出待確認清單。
 *
 *  輸入跟確認放在同一個彈窗、不分兩頁，是因為這整件事該在十幾秒內結束——中間換頁會讓
 *  「我剛剛打了什麼」離開視線，而確認的時候最需要對照的就是原句。
 *
 *  **沒有支出／收入分頁**：收支方向由「配到哪個分類」決定。先叫使用者自己宣告是支出還是
 *  收入，等於在用 AI 之前先做一次分類判斷，那正是這個功能要替他做的事；而且多一個要
 *  宣告的東西就多一個會弄錯的地方。判錯了在待確認區點進去改，那裡的分頁切換還在。
 *
 *  解析結果一產生就已經存進資料庫了（見 /api/expenses/ai/parse），所以這個彈窗關掉、
 *  甚至整個瀏覽器關掉，那一批都還在，可以從設定頁的「AI 待確認」回來處理。 */
export function AiComposeModal({
  open,
  categories,
  accounts,
  accountTypes,
  transactions,
  transfers,
  onClose,
  onCommitted,
  onCategoriesChange,
  onOpenKeyModal,
}: {
  open: boolean;
  categories: CategoryDTO[];
  accounts: AccountDTO[];
  accountTypes: AccountTypeDTO[];
  transactions: TransactionDTO[];
  transfers: TransferDTO[];
  onClose: () => void;
  /** 寫入成功後把最新的交易清單交回去，呼叫端更新自己的畫面。 */
  onCommitted: (transactions: TransactionDTO[]) => void;
  onCategoriesChange: (categories: CategoryDTO[]) => void;
  onOpenKeyModal: () => void;
}) {
  const showToast = useToast();
  const { hasKey, key: apiKey } = useAiKey();
  const [parser, setParser] = useState<"builtin" | "openai">("builtin");
  const parsingRef = useRef(false);
  const [input, setInput] = useState("");
  // 兩種「正在跑」分開記：按「解析」時掃發票那顆不該跟著變成「讀取中…」——它們是兩條
  // 不同的路，共用一個 busy 會讓使用者以為自己按到的是掃發票。兩邊都在跑的時候彼此
  // 互相鎖住（working），避免一邊還沒回來就又送出另一邊。
  const [busy, setBusy] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [draft, setDraft] = useState<AiDraftDTO | null>(null);
  /** 正在編輯的那一筆（null ＝ 沒有在編）。 */
  const [editing, setEditing] = useState<AiDraftItemDTO | null>(null);

  // 語音輸入：收完音把整段話接到輸入框後面（不是蓋掉）——使用者可能先打了幾筆、再用講的
  // 補後面那幾筆。接的時候補一個逗號，解析那邊本來就用逗號斷句。
  const speech = useSpeechInput({
    // 口述沒有標點，所以先照金額切成一筆一筆再填進來（見 splitSpokenEntries）——
    // 「晚餐150元看電影300元」直接變成兩行，不用使用者自己回去加逗號。
    onResult: (spoken) => {
      const parts = splitSpokenEntries(spoken);
      setInput((prev) => [prev.trim(), ...parts].filter(Boolean).join("\n"));
    },
    onError: showToast,
  });

  // 掃發票：選完檔就直接處理，不另外做預覽畫面——使用者要的是「記好這筆帳」，
  // 不是看自己拍的照片。
  const fileRef = useRef<HTMLInputElement>(null);

  async function scanInvoice(file: File) {
    setScanning(true);
    setError(null);
    try {
      const invoice = await scanInvoiceQr(file);
      if (!invoice) {
        setScanning(false);
        setError("找不到發票 QR 碼，請重新拍攝並讓兩個方形碼清晰入鏡，或改用文字輸入");
        return;
      }
      const res = await expenseFetch("/api/expenses/ai/parse", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ invoice }),
      });
      const data: { draft?: AiDraftDTO; error?: string; reused?: boolean } = (await res?.json()) ?? {};
      setScanning(false);
      if (!data.draft) {
        setError(data.error ?? "發票解析失敗，再試一次");
        return;
      }
      setDraft(data.draft);
      if (data.reused) showToast("這張發票剛剛掃過了，直接沿用上一批");
    } catch (cause) { setError(cause instanceof Error ? cause.message : "發票解析失敗，請再試一次"); } finally { setScanning(false); }
  }

  const unclassified = draft ? unclassifiedItems(draft) : [];
  const pending = draft?.items.filter((i) => i.state === "pending") ?? [];

  function reset() {
    setInput("");
    setDraft(null);
    setError(null);
    setEditing(null);
  }

  async function parseWithMode(mode: "builtin" | "openai" = parser) {
    if (parsingRef.current) return;
    if (mode === "openai" && !hasKey) { onOpenKeyModal(); return; }
    parsingRef.current = true;
    setParser(mode);
    setBusy(true);
    setError(null);
    try {
      const res = await expenseFetch("/api/expenses/ai/parse", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: input, parser: mode, ...(mode === "openai" ? { apiKey } : {}) }),
      });
      const data: { draft?: AiDraftDTO; error?: string; reused?: boolean } = await res.json();
      if (!res.ok || !data.draft) throw new Error(data.error ?? "解析失敗，輸入已保留，請重試");
      setDraft(data.draft);
      if (data.reused) showToast("這段文字剛剛解析過了，直接沿用上一批");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "解析失敗，輸入已保留，請重試");
    } finally {
      parsingRef.current = false;
      setBusy(false);
    }
  }

  function parse() { return parseWithMode(); }

  async function patchItem(key: string, patch: Record<string, unknown>) {
    if (!draft) return;
    const data: { draft?: AiDraftDTO } = await expenseFetch("/api/expenses/ai/drafts", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ draftId: draft.id, key, ...patch }),
    })
      .then((r) => r.json());
    if (!data.draft) return;
    setDraft(data.draft);

    // 全部略過＝這一批沒有任何東西要記：直接刪掉那一批，畫面回到輸入狀態。留著的話它
    // 既不會出現在設定頁的待確認清單（那裡只列還有待處理項目的批次），也永遠不會被清掉
    // ——跟待確認詳情頁同一條規則，見 ai-draft-detail-view.tsx 的說明。
    if (data.draft.items.filter((i) => i.state === "pending").length === 0) {
      await expenseFetch("/api/expenses/ai/drafts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "delete", draftId: data.draft.id }),
      });
      showToast("這一批都處理完了");
      reset();
    }
  }

  async function commit() {
    if (!draft) return;
    setBusy(true);
    try {
      const data: { count?: number; transactions?: TransactionDTO[]; error?: string } = await expenseFetch("/api/expenses/ai/drafts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "commit", draftId: draft.id }),
      })
        .then((r) => r.json());

      if (!data.transactions) {
        setError(data.error ?? "寫入失敗，再試一次");
        return;
      }
      onCommitted(data.transactions);
      showToast(`已寫入 ${data.count ?? 0} 筆`);
      reset();
      onClose();
    } catch (cause) { setError(cause instanceof Error ? cause.message : "寫入失敗，請稍後再試"); } finally { setBusy(false); }
  }

  return (
    <Modal
      open={open}
      onClose={() => {
        reset();
        onClose();
      }}
      title="快速記帳"
      // 不吃滿版：這個彈窗的內容是「一個輸入框＋兩張輸入方式的卡」，撐到整個畫面高度的話
      // 底下會空一大片，而且解析完的待確認清單本來就有自己的捲動區，撐滿反而讓人分不出
      // 哪裡是可以捲的。半高（max-h-80%）會跟著內容長，短的時候就只有那麼高。
      footer={
        draft ? (
          <div className="flex w-full items-center justify-between gap-2">
            <button type="button" onClick={reset} className="text-xs text-[#9C94C4]">
              重新輸入
            </button>
            <Button variant="confirm" disabled={busy || pending.length === 0 || unclassified.length > 0} onClick={() => expenseEvent(commit)()}>
              {busy ? "寫入中…" : `寫入 ${pending.length} 筆`}
            </Button>
          </div>
        ) : (
          // 「取消」放在解析左邊，跟記帳本其他彈窗的底部一樣（見 ModalFooter）：關彈窗
          // 的出口本來只有右上角那個 ✕，手指在底部按鈕上的時候要回頭找它很遠。
          <div className="flex w-full items-center justify-end gap-2">
            <Button
              variant="ghost"
              onClick={() => {
                reset();
                onClose();
              }}
            >
              取消
            </Button>
            <Button variant="confirm" disabled={busy || scanning || input.trim().length === 0} onClick={() => expenseEvent(parse)()}>
              {busy ? "解析中…" : "解析"}
            </Button>
          </div>
        )
      }
    >
      {!draft && (
        <>
          <SegmentedControl appearance="modal" className="self-start" value={parser} onChange={(mode) => { if (!busy && !scanning) { if (mode === "openai" && speech.listening) speech.stop(); setParser(mode); setError(null); } }} options={[{ value: "builtin", label: "文字解析" }, { value: "openai", label: "AI解析" }]} />
          {/* 輸入框裡不再疊一顆麥克風：語音有自己的一塊（見下面），跟掃發票並排成兩種
              「不用自己打字」的入口。塞在輸入框角落的圖示按鈕既要佔走打字的位置
              （本來得留 pr-14），也看不出它跟掃發票是同一類的東西。 */}
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            rows={4}
            maxLength={4000}
            placeholder={parser === "builtin" ? "範例：早餐飯糰50，午餐小火鍋200，昨天晚餐拉麵200" : "今天早餐買飯糰50元，中午吃便當120元，下班買了杯咖啡75元，幫我分成三筆支出"}
            className="w-full resize-none rounded-2xl border border-[#ECE4FA] bg-white px-4 py-3 text-sm text-[#4A3B7C] outline-none placeholder:text-[#9C94C4] focus:border-[#9A82C8]"
          />

          {parser === "openai" && (
            <p className={`${text.muted} leading-relaxed`}>
              使用自己的 OpenAI API Key，將本次文字、可選分類與帳戶的名稱及識別碼傳至 OpenAI；費用依模型與用量計算，解析結果需確認後才入帳
            </p>
          )}

          {/* 掃發票：走統一發票上的 QR code，不是對照片做文字辨識——QR 裡本來就有金額跟
              日期，是讀出來的不是認出來的，而且整段解碼都在瀏覽器裡跑完，照片不會上傳。 */}
          {parser === "builtin" && (<>
          <div className="flex flex-col gap-1.5 rounded-2xl border border-[#ECE4FA] bg-[#FBF9FE] px-4 py-3">
            <div className="flex items-center justify-between gap-4">
              <span className="min-w-0">
                <span className={`block font-medium ${text.body}`}>掃統一發票</span>
                <span className={`block ${text.muted}`}>直接從發票 QR code 讀取金額與日期，不使用 AI 解析</span>
              </span>
              <Button variant="ghost" padding="none" className="shrink-0 whitespace-nowrap" disabled={busy || scanning} onClick={() => fileRef.current?.click()}>
                {scanning ? "讀取中…" : "選照片"}
              </Button>
            </div>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              // capture 讓手機直接開後鏡頭拍；電腦上瀏覽器會忽略它，變成一般的選檔。
              capture="environment"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                // 清掉 value：同一張照片連選兩次時 onChange 不會再觸發（value 沒變）。
                e.target.value = "";
                if (file) void scanInvoice(file);
              }}
            />
          </div>
          </>)}

          {/* 語音輸入：跟掃發票同一種卡片——兩個都是「不用自己打字」的輸入方式，長得一樣
              才看得出是同一類。瀏覽器不支援語音辨識時整塊不顯示（見 useSpeechInput），
              留一顆按了沒反應的按鈕比沒有更糟。 */}
          {parser === "builtin" && speech.supported && (
            <div className="flex flex-col gap-1.5 rounded-2xl border border-[#ECE4FA] bg-[#FBF9FE] px-4 py-3">
              <div className="flex items-center justify-between gap-4">
                <span className="min-w-0">
                  <span className={`block font-medium ${text.body}`}>語音輸入</span>
                  <span className={`block ${text.muted}`}>
                    {speech.listening
                      ? "正在收音，說完請按「停止收音」；系統會嘗試依金額分筆，請確認辨識文字"
                      : "用講的，講到金額就自動算一筆"}
                  </span>
                </span>
                <Button
                  variant="ghost"
                  padding="none"
                  // 收音中換成紅字：麥克風開著是會讓人介意的狀態，要一眼看得出來。
                  className={`shrink-0 whitespace-nowrap ${speech.listening ? "text-[#D1517E] hover:text-[#D1517E]" : ""}`}
                  onClick={speech.listening ? speech.stop : speech.start}
                >
                  {speech.listening ? "停止收音" : "開麥"}
                </Button>
              </div>
            </div>
          )}

          <p className={`${text.faint} leading-relaxed`}>
            {parser === "builtin" ? "一次最多20筆、4000字，請用逗號或換行分筆；可用「昨天」或「前天」，未填日期使用今天，解析後請確認分類" : "一次最多20筆、4000字，解析後請確認日期、金額、分類與帳戶，再確認入帳"}
          </p>
          {/* 文字解析不需要金鑰；只在使用者選擇BYOK時使用已設定的金鑰。 */}
          {parser === "openai" && <button type="button" onClick={onOpenKeyModal} className="self-start text-xs text-[#9C94C4] underline underline-offset-2">
            前往設定 API Key
          </button>}
        </>
      )}

      {draft && (
        <>
          <div className="flex items-center justify-between gap-2">
            <p className={text.sectionHeading}>待確認 {pending.length} 筆</p>
            <span className={text.faint}>{draft.model === "mock" ? "文字解析" : draft.parser === "openai" ? "AI 解析" : draft.model}</span>
          </div>
          <p className={`-mt-1 ${text.muted} leading-relaxed`}>「{draft.inputSummary}」</p>

          <AiDraftList
            draft={draft}
            categories={categories}
            onEdit={setEditing}
            onSkip={(item) => patchItem(item.key, { state: "skipped" })}
          />

          {unclassified.length > 0 && (
            <p className="rounded-2xl bg-[#FDF4E7] px-4 py-3 text-xs leading-relaxed text-[#9A7430]">
              有 {unclassified.length} 筆待補分類，請點該筆選擇分類或按「略過」
            </p>
          )}
        </>
      )}

      {error && <div role="alert" className="flex flex-col gap-2 rounded-2xl bg-[#FDEEF0] px-4 py-3 text-xs leading-relaxed text-[#D1517E]"><p>{error}</p>{!draft && <div className="flex gap-3"><button type="button" disabled={busy} className="underline underline-offset-2" onClick={() => parseWithMode()}>重試解析</button>{parser === "openai" && <button type="button" disabled={busy} className="underline underline-offset-2" onClick={() => parseWithMode("builtin")}>改用文字解析</button>}</div>}</div>}

      {/* 編輯用的是記帳本原本那個新增／編輯彈窗——分類、名稱、日期、金額、帳戶全部都在，
          而且值已經帶好。不要為了草稿另外刻一份只能改分類的簡化版：使用者看到 AI 把金額
          認錯時，會想當場改掉，而不是先寫進去再去明細頁改一次。
          標題換掉：這一批還不是真的紀錄，寫「編輯收支紀錄」會讓人以為已經進帳本了。 */}
      <TransactionModal
        key={editing ? editing.key : "closed"}
        open={editing !== null}
        title="確認這一筆"
        confirmLabel="改好了"
        categories={categories}
        accounts={accounts}
        accountTypes={accountTypes}
        transactions={transactions}
        transfers={transfers}
        defaultKind="支出"
        initial={
          editing
            ? {
                // 沒分類就帶 AI 判到的大分類（見 ai-mock 的 hint）：CategoryGridPicker 會
                // 自動展開那一類的「項目」那一排，使用者點一下就好。
                categoryId: editing.categoryId ?? editing.categoryHintId ?? "",
                amount: editing.amount,
                date: editing.date,
                note: editing.note,
                accountId: editing.accountId,
              }
            : undefined
        }
        onClose={() => setEditing(null)}
        onSave={async (next: TransactionModalDraft) => {
          if (editing) {
            await patchItem(editing.key, {
              categoryId: next.categoryId,
              amount: next.amount,
              date: next.date,
              note: next.note ?? null,
              accountId: next.accountId ?? null,
            });
          }
          setEditing(null);
        }}
        onCategoriesChange={onCategoriesChange}
      />
    </Modal>
  );
}
