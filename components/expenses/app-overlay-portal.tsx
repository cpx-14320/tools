"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import { createPortal } from "react-dom";

export const EXPENSE_APP_FRAME_SELECTOR = "[data-expenses-app-frame]";
const subscribe = () => () => {};
const serverFrame = () => null;
const clientFrame = () => document.querySelector<HTMLElement>(EXPENSE_APP_FRAME_SELECTOR) ?? document.body;

/** 讓共用狀態提示直接掛在APP外框，避開主內容捲動及桌面外部留白；獨立展示時退回body。 */
export function AppOverlayPortal({ children }: { children: ReactNode }) {
  const frame = useSyncExternalStore(subscribe, clientFrame, serverFrame);
  return frame ? createPortal(children, frame) : null;
}
