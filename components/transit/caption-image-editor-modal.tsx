"use client";

import { useState } from "react";
import { ImageSlot } from "./image-slot";
import { EditorSheet } from "./editor-sheet";
import { AddButton, DragHandle, EditorItemCard, EditorItemHeader, ErrorText, GhostButton, PrimaryButton, TextInput } from "./ui";
import { moveItem, useDragReorder } from "./use-drag-reorder";

export interface CaptionImageDraft {
  id?: string;
  title: string;
  caption: string;
  image: string;
}

export interface CaptionImageInitial {
  id: string;
  title: string;
  caption: string;
  image: string;
}

/** 頁面主視覺編輯：每組選一張圖與一句對話，保留既有多組設定與排序。 */
export function CaptionImageEditorModal({
  open,
  imageOptions,
  initial,
  defaultImage = imageOptions[0] ?? "",
  defaultCaption = "",
  pageLabel = "首頁",
  onClose,
  onSave,
}: {
  open: boolean;
  /** 背景圖只能從這幾張裡選，不給使用者自己輸入路徑／上傳——避免存進資料庫的路徑打錯字
   *  或指到不存在的檔案，跟備忘錄的圖示選擇用同一套做法。 */
  imageOptions: string[];
  initial: CaptionImageInitial[];
  defaultImage?: string;
  defaultCaption?: string;
  pageLabel?: string;
  onClose: () => void;
  onSave: (items: CaptionImageDraft[]) => Promise<void>;
}) {
  // 舊資料只填標題時，沿用該文字作為對話；新帳號可直接選圖。
  const [items, setItems] = useState<CaptionImageDraft[]>(
    initial.length
      ? initial.map((item) => ({ ...item, caption: item.caption?.trim() || item.title?.trim() || "" }))
      : [{ title: "", caption: defaultCaption, image: defaultImage }],
  );
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const drag = useDragReorder(
    items.length,
    (from, to) => setItems((list) => moveItem(list, from, to)),
    () => {},
  );

  function updateItem(index: number, patch: Partial<CaptionImageDraft>) {
    setItems((list) => list.map((it, i) => (i === index ? { ...it, ...patch } : it)));
  }

  function removeItem(index: number) {
    setItems((list) => list.filter((_, i) => i !== index));
  }

  async function save() {
    if (saving) return;
    if (items.some((item) => !item.image.trim())) { setError("請選擇背景圖"); return; }
    setSaving(true);
    setError("");
    try {
      await onSave(items);
    } catch {
      setError("儲存失敗，請再試一次");
    } finally {
      setSaving(false);
    }
  }

  return (
    <EditorSheet
      open={open}
      title="編輯主視覺"
      description={`新增多組圖片與對話文字，${pageLabel}每次進入時隨機顯示一組。`}
      onClose={() => { if (!saving) onClose(); }}
      footer={<><GhostButton disabled={saving} onClick={onClose}>取消</GhostButton><PrimaryButton disabled={saving} onClick={save}>{saving ? "儲存中…" : "儲存"}</PrimaryButton></>}
    >
      {error && <ErrorText>{error}</ErrorText>}
      {items.map((item, i) => (
        <div key={i} ref={drag.rowRef(i)} className={drag.rowClass(i)}>
          <EditorItemCard>
            <EditorItemHeader
              index={i}
              unit="組"
              onDelete={() => removeItem(i)}
              dragHandle={<DragHandle label={`拖曳排序 第 ${i + 1} 組`} {...drag.handleProps(i)} />}
            />

            <div className="grid grid-cols-3 gap-2">
              {imageOptions.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => updateItem(i, { image: option })}
                  aria-label={`選擇主視覺 ${option}`}
                  aria-pressed={item.image === option}
                  className={`min-w-0 ${item.image === option ? "" : "opacity-50"}`}
                >
                  <ImageSlot src={option} alt="主視覺選項" fit="contain" className="aspect-[2.5] w-full rounded-xl" />
                </button>
              ))}
            </div>

            <TextInput type="text" placeholder="對話文字（選填）" aria-label="對話文字" value={item.caption}
              onChange={(e) => updateItem(i, { caption: e.target.value, ...(e.target.value.trim() ? {} : { title: "" }) })} />
          </EditorItemCard>
        </div>
      ))}

      <AddButton onClick={() => setItems((list) => [...list, { title: "", caption: "", image: defaultImage }])}>
        新增一組
      </AddButton>
    </EditorSheet>
  );
}
