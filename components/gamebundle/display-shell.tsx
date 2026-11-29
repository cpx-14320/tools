import type { ReactNode } from "react";
import { colors, gradient } from "./theme";
import "./party.css";

/**
 * 投影外框（設計稿 08）。**這是這個工具唯一不用 430px 手機框的畫面**，也是整個
 * cpx-tools 裡唯一的全寬版面——其他四個工具一律是置中的手機框。
 *
 * 為什麼要破例：投影是放在電視或布幕上，給三公尺外的一群人看的。塞進 430px 的框裡
 * 等於把一台 55 吋電視當成手機用。
 *
 * 規格：16:9 為主，實機要驗 1280×720 與 1920×1080。內容用 aspect-video 置中，
 * 螢幕比例不是 16:9 時上下（或左右）留深藍底，不裁切任何資訊。
 */
export function DisplayShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh w-full items-center justify-center" style={{ background: colors.navy }}>
      <div
        className="pt-display relative aspect-video w-full max-h-dvh overflow-hidden"
        style={{ background: gradient.page, color: colors.ink }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.18]"
          style={{ backgroundImage: "url(/gamebundle/bg-pattern.webp)", backgroundSize: "360px" }}
        />
        <div className="relative z-10 flex h-full flex-col gap-4 p-6">{children}</div>
      </div>
    </div>
  );
}
