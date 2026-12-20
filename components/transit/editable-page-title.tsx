"use client";

import { useEffect, useState } from "react";
import type { HeroBannerPage } from "@/lib/transit/hero-banners";
import { CaptionImageEditorModal, type CaptionImageDraft, type CaptionImageInitial } from "./caption-image-editor-modal";
import { HERO_BANNER_IMAGE_OPTIONS } from "./caption-image-options";
import { CenterToast } from "./center-toast";
import { transitArtworkPath } from "./artwork";
import { IconButton, PageTitle } from "./ui";
import { copy } from "./theme";

function heroDialogue(item: CaptionImageInitial): string {
  return item.caption?.trim() || item.title?.trim() || "";
}

async function loadHeroBanners(page: HeroBannerPage): Promise<CaptionImageInitial[]> {
  const response = await fetch(`/api/transit/hero-banners?page=${page}`);
  if (!response.ok) throw Error("主視覺載入失敗");
  const data: { items?: CaptionImageInitial[] } = await response.json();
  if (!Array.isArray(data.items)) throw Error("主視覺載入失敗");
  return data.items.map((item) => ({ ...item, image: transitArtworkPath(item.image) ?? item.image }));
}

/** 首頁與設定共用同一個編輯器，各自讀寫該頁的圖片和對話。 */
export function EditablePageTitle({ page, title, defaultImage, defaultDialogue }: {
  page: HeroBannerPage;
  title: string;
  defaultImage: string;
  defaultDialogue: readonly string[];
}) {
  const [items, setItems] = useState<CaptionImageInitial[]>([]);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [ready, setReady] = useState(false);
  const [loadFailed, setLoadFailed] = useState(false);
  const [editorOpen, setEditorOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    loadHeroBanners(page)
      .then((loaded) => {
        if (cancelled) return;
        setItems(loaded);
        setSelectedIndex(loaded.length ? Math.floor(Math.random() * loaded.length) : null);
        setLoadFailed(false);
        setReady(true);
      })
      .catch(() => {
        if (cancelled) return;
        setLoadFailed(true);
        setReady(true);
      });
    return () => { cancelled = true; };
  }, [page]);

  async function openEditor() {
    if (!ready) return;
    if (loadFailed) {
      setReady(false);
      try {
        const loaded = await loadHeroBanners(page);
        setItems(loaded);
        setSelectedIndex(loaded.length ? Math.floor(Math.random() * loaded.length) : null);
        setLoadFailed(false);
      } catch {
        setToast("主視覺載入失敗，請稍後再試");
        return;
      } finally {
        setReady(true);
      }
    }
    setEditorOpen(true);
  }

  async function save(drafts: CaptionImageDraft[]) {
    const response = await fetch(`/api/transit/hero-banners?page=${page}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ items: drafts }),
    });
    if (!response.ok) throw Error("儲存失敗");
    const data: { items?: CaptionImageInitial[] } = await response.json();
    if (!Array.isArray(data.items)) throw Error("儲存失敗");

    const editedIndex = drafts.findIndex((draft) => {
      const original = items.find((item) => item.id === draft.id);
      return !original || original.image !== draft.image || heroDialogue(original) !== draft.caption.trim();
    });
    const currentId = selectedIndex === null ? undefined : items[selectedIndex]?.id;
    const currentIndex = data.items.findIndex((item) => item.id === currentId);
    setItems(data.items);
    setSelectedIndex(data.items.length ? (editedIndex >= 0 && editedIndex < data.items.length ? editedIndex : Math.max(currentIndex, 0)) : null);
    setEditorOpen(false);
    setToast(copy.saved);
  }

  const selected = selectedIndex === null ? undefined : items[selectedIndex];
  const selectedDialogue = selected ? heroDialogue(selected) : "";
  const dialogue = selected ? (selectedDialogue ? [selectedDialogue] : []) : defaultDialogue;
  const showArtwork = ready || page === "settings";

  return (
    <>
      <PageTitle image={showArtwork ? (selected?.image ?? defaultImage) : undefined}
        dialogue={showArtwork ? dialogue : undefined}
        actions={<IconButton icon="pen" tone="white" size={32} onClick={openEditor} disabled={!ready} aria-label="編輯主視覺" />}
      >{title}</PageTitle>
      {editorOpen && <CaptionImageEditorModal
        open={editorOpen}
        imageOptions={HERO_BANNER_IMAGE_OPTIONS}
        initial={items}
        defaultImage={defaultImage}
        defaultCaption={page === "settings" ? defaultDialogue[0] ?? "" : ""}
        pageLabel={page === "settings" ? "設定頁" : "首頁"}
        onClose={() => setEditorOpen(false)}
        onSave={save}
      />}
      {toast && <CenterToast message={toast} onDone={() => setToast(null)} />}
    </>
  );
}
