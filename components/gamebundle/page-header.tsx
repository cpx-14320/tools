"use client";

import { useRouter } from "next/navigation";
import type { ReactNode } from "react";
import { colors, text } from "./theme";
import { ArtImg } from "./art-img";
import { RoundIconButton, StrokeText } from "./ui";

/**
 * 每一頁最上面那條（設計稿每張手機稿都有）：左邊返回、中間品牌字標、右邊設定。
 *
 * **設計稿頂部那排「體力 30/30・金幣 1,250・寶石 520・票券 3」不做。**
 * 規劃書 11.2 自己也說了那是風格示意；這個產品沒有貨幣也沒有體力限制，做成假按鈕
 * 只會讓人按了發現沒反應。那條的位置改放真的有用的東西：房間名稱與人數（在房間裡時）。
 */
export function PartyPageHeader({
  title,
  subtitle,
  accent,
  back = true,
  right,
  info,
}: {
  title: string;
  subtitle?: string;
  /** 標題裡要變黃色的那幾個字（設計稿的「今天**玩**什麼？」） */
  accent?: string;
  back?: boolean;
  right?: ReactNode;
  /** 標題下方的一條資訊列（房間名稱、人數、生命） */
  info?: ReactNode;
}) {
  const router = useRouter();

  return (
    <header className="flex flex-col gap-2">
      <div className="flex items-center justify-between gap-2">
        {back ? <RoundIconButton icon="chevron-left" label="返回" onClick={() => router.back()} /> : <span className="w-[44px]" />}
        <div className="flex items-center gap-2">
          <ArtImg artKey="mascot-main" alt="" size={36} rounded={false} />
          <ArtImg artKey="logo" alt="聚會遊戲室" size={92} rounded={false} className="!h-9 !w-auto" />
          <ArtImg artKey="mascot-slime" alt="" size={30} rounded={false} />
        </div>
        {right ?? <RoundIconButton icon="gear" label="設定" href="/party/me" />}
      </div>

      <div className="flex flex-col items-center gap-1">
        <h1 className="text-center">
          <StrokeText level="heroTitle">{title}</StrokeText>
          {accent ? (
            <>
              {" "}
              <StrokeText level="heroTitle" accent={colors.yellow}>
                {accent}
              </StrokeText>
            </>
          ) : null}
        </h1>
        {subtitle ? (
          <p className={text.body} style={{ color: "#FFFFFF" }}>
            {subtitle}
          </p>
        ) : null}
        {info}
      </div>
    </header>
  );
}
