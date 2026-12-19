"use client";

import { useEffect, useId, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";

/** 出發站／抵達站／日期／時間這類小彈窗共用的外殼：手機與桌面皆在工具容器底部彈出，
 *  標題列＋關閉鈕在上、內容在中間、可選的 footer（取消／儲存這類按鈕）在下。
 *
 *  用 createPortal 掛到 document.body，不是直接畫在呼叫端的 DOM 位置——首頁卡片容器
 *  （TransitMobileShell）本身有 transform，會讓底下所有 position:fixed 的子孫（包含這個
 *  彈窗跟底部導覽列）都被收進同一個堆疊脈絡裡；z-index 照理說應該能分出誰在上面，但實測
 *  在部分手機瀏覽器上這種「transform 容器 + 多層 fixed 子孫」的疊圖順序不可靠，彈窗會被
 *  導覽列蓋住。掛到 document.body 之後這個彈窗完全脫離那個 transform 脈絡，疊圖順序只看
 *  自己的 z-index，不會再被牽連。 */
export function BottomSheetModal({
  open,
  title,
  onClose,
  children,
  footer,
  // 跟 TransitMobileShell 卡片容器的 max-w-[430px] 對齊——這個彈窗用 Portal 掛到
  // document.body，脫離卡片容器的 transform 定位脈絡，不會自動跟著卡片寬度縮放，
  // 要自己手動對齊同一個數字，不然在螢幕比卡片寬時會跟卡片對不齊、看起來沒有滿版。
  maxWidthClassName = "max-w-[430px]",
  bodyClassName = "flex flex-col gap-4 px-5 py-5",
}: {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
  footer?: ReactNode;
  maxWidthClassName?: string;
  /** 大部分彈窗內容是「垂直排列、有留白」的表單欄位，用預設值就好；像雙欄站點清單這種
   *  需要自己控制版面（不要外層硬塞 padding）的內容，傳自己的 class 覆蓋。 */
  bodyClassName?: string;
}) {
  // createPortal 需要 document 存在，伺服器端渲染時還沒有，掛載後才真的 portal 出去，
  // 避免 SSR／CSR 的輸出不一致。
  const [mounted, setMounted] = useState(false);
  const titleId = useId();
  useEffect(() => {
    // 掛載後才翻成 true 是故意的一次性初始化（讓 createPortal 等到真的有 document 可用
    // 才執行），不是在訂閱外部事件、也不會連鎖觸發其他 effect，屬於這個規則容許的例外。
    /* eslint-disable-next-line react-hooks/set-state-in-effect */
    setMounted(true);
  }, []);

  if (!open || !mounted) return null;

  return createPortal(
    <div className="fixed inset-0 z-50" onClick={onClose}>
      <div className="absolute inset-0 bg-black/30" />
      {/* 這一層刻意複製 TransitMobileShell 卡片容器本身的版面公式（justify-center 置中、
          px-0/sm:px-4、h-dvh／sm:h-[850px]），不是量測卡片實際位置來算座標——這個彈窗用
          Portal 掛到 document.body，脫離卡片的 transform 定位脈絡，螢幕比卡片高／寬時，
          單純的 fixed inset-0 滿版只會貼齊瀏覽器視窗邊界、貼不齊卡片邊界。兩邊用同一套
          公式，不管視窗多大，算出來的框永遠跟卡片本身疊在一起。 */}
      <div className="relative flex h-full w-full justify-center px-0 py-0 sm:px-4 sm:py-6">
        <div className="flex h-dvh w-full max-w-[430px] items-end sm:h-[850px] sm:max-h-[calc(100dvh-3rem)]">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className={`transit-modal flex min-h-0 max-h-[80%] w-full ${maxWidthClassName} flex-col overflow-hidden rounded-t-[1.75rem] bg-white`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* 彈窗標題列：所有彈窗（選擇器、編輯器）共用這一份，標題字級／關閉鈕的
                大小位置只有這裡一個定義。 */}
            <div className="flex shrink-0 items-center justify-between border-b border-[#ECE4FA] px-5 py-4">
              <h2 id={titleId} className="text-base font-medium text-[#4A3B7C]">{title}</h2>
              <button type="button" onClick={onClose} aria-label="關閉" className="grid size-8 place-items-center rounded-full text-[#9C94C4] transition-colors hover:bg-[#F3EFFC]">
                ✕
              </button>
            </div>

            <div className={`min-h-0 overflow-y-auto ${bodyClassName} [&>*]:shrink-0`}>{children}</div>

            {footer && <div className="flex shrink-0 items-center justify-end gap-2 border-t border-[#ECE4FA] px-5 py-4">{footer}</div>}
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
