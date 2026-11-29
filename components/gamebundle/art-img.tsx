"use client";

import { useState } from "react";
import { artFallbackIcon, artSrc } from "@/lib/gamebundle/art-assets";
import { colors, radius } from "./theme";
import { FaIcon } from "./fa-icon";

/**
 * 插畫素材的統一出口。**畫面不要自己寫 `<img src="/gamebundle/…">`**，一律用這支，
 * 理由有三個：
 *
 * 1. 素材還沒做好時（目前全部都還沒做）會自動退成「色塊 ＋ Font Awesome 圖示」，
 *    版面不會出現一排破圖的灰框，也不會因為缺圖就把版位撐掉。
 * 2. 圖做好了只要去 lib/gamebundle/art-assets.ts 把 status 改成 "ready"，
 *    所有用到的地方一起生效，不用全專案搜尋路徑。
 * 3. 真的 404 時（檔案放錯、改名）onError 也會退回替代樣式，不會變成破圖圖示。
 *
 * 替代樣式刻意做得「像個東西」而不是空白：現場 demo 時看得出這裡本來要放什麼。
 */
export function ArtImg({
  artKey,
  alt,
  size,
  className = "",
  rounded = true,
  src: directSrc,
}: {
  artKey: string;
  /** 純裝飾時傳空字串，旁邊一定要有看得懂的文字 */
  alt: string;
  /** 正方形邊長（px）。要自己控制寬高時不要傳，改用 className */
  size?: number;
  className?: string;
  rounded?: boolean;
  /** 直接給一張圖（使用者剛上傳的 data URL、或伺服器回的 media 路徑）。
   *  有給就用它，沒給才去素材清冊找。 */
  src?: string | null;
}) {
  const src = directSrc ?? artSrc(artKey);
  const [failed, setFailed] = useState(false);

  const boxStyle = size ? { width: size, height: size } : undefined;

  if (!src || failed) {
    return (
      <span
        className={`inline-flex items-center justify-center ${rounded ? radius.field : ""} ${className}`}
        style={{
          ...boxStyle,
          background: `linear-gradient(180deg, ${colors.panelSoft}, #D7E9FF)`,
          border: `2px dashed rgba(23,33,59,0.25)`,
        }}
        title={alt || undefined}
      >
        <FaIcon icon={artFallbackIcon(artKey)} size={size ? Math.round(size * 0.45) : 20} color={colors.outline} />
      </span>
    );
  }

  return (
    // 素材是固定尺寸的本地 webp，不需要 next/image 的動態最佳化，而且這支要能在
    // 載入失敗時退回替代樣式（next/image 的 onError 行為跟我們要的不一樣）。
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      className={`${rounded ? radius.field : ""} object-contain ${className}`}
      style={boxStyle}
      onError={() => setFailed(true)}
    />
  );
}
