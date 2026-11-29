/** 介面小圖示走 Font Awesome 圖示字體（返回、設定、音量、複製、QR、鉛筆、垃圾桶…），
 *  不另外請美術畫。向量圖示可以直接用 color／font-size 控制，插畫風格的素材留給
 *  吉祥物、遊戲封面、獎品那些「畫出來才有風格」的東西（清單見 lib/gamebundle/art-assets.ts）。
 *
 *  跟另外三個工具的 fa-icon.tsx 是各自一份、不互相 import——這套的預設顏色是深色描邊
 *  （#17213B），另外三套是淡紫。 */
export function FaIcon({
  icon,
  size = 16,
  className = "",
  color,
}: {
  /** Font Awesome 的圖示名稱（不含 fa- 前綴），例如 "gear"、"qrcode"。 */
  icon: string;
  size?: number;
  className?: string;
  color?: string;
}) {
  return (
    <i
      aria-hidden="true"
      className={`fa-solid fa-${icon} ${className}`}
      style={{ fontSize: size, lineHeight: 1, color }}
    />
  );
}
