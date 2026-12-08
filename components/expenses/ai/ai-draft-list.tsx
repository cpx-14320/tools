"use client";

import { expenseEvent } from "@/lib/expenses/request";
import { UnassignedAccountHint } from "../unassigned-account-hint";
import { ListCard, ListItem, EmptyListCard } from "../list-row";
import { TransactionRowLabel } from "../transaction-row-label";
import { text } from "../theme";
import { categoryById, categoryColorClass, categoryPath, displayCategoryOf, type CategoryDTO } from "@/lib/expenses/categories";
import { formatCurrency, formatDate, formatDateWithWeekday } from "@/lib/format";
import type { AiDraftDTO, AiDraftItemDTO } from "@/lib/expenses/ai-drafts";

/** 快速記帳與待確認詳情共用紙張資料列；完整頁面依記帳日期分組。 */
export function AiDraftList({
  draft,
  groupByDate = false,
  categories,
  onEdit,
  onSkip,
}: {
  draft: AiDraftDTO;
  groupByDate?: boolean;
  categories: CategoryDTO[];
  onEdit: (item: AiDraftItemDTO) => void;
  onSkip: (item: AiDraftItemDTO) => void;
}) {
  const items = draft.items.filter((i) => i.state === "pending");
  if (items.length === 0) {
    return <EmptyListCard appearance="paper">這一批都處理完了</EmptyListCard>;
  }

  const groups = new Map<string, AiDraftItemDTO[]>();
  for (const item of items) {
    const date = groupByDate ? item.date : "all";
    const group = groups.get(date) ?? [];
    group.push(item);
    groups.set(date, group);
  }

  return (
    <div className="flex flex-col gap-4">
      {items.some((item) => !item.accountId) && <UnassignedAccountHint />}
      {[...groups.entries()].map(([date, dayItems]) => (
        <div key={date}>
          {groupByDate && <p className={"mb-1.5 px-1 " + text.muted}>{formatDateWithWeekday(date)}</p>}
          <ListCard appearance="paper">
            {dayItems.map((item) => {
              const category = item.categoryId ? categoryById(categories, item.categoryId) : undefined;
              // 沒配到分類、但知道是哪個大分類時（「麥當勞」知道是餐飲、不知道哪一餐），用那個
              // 大分類的圖跟名字——總比一排問號好認，而且點進去就直接展開在那一類。
              const hint = !item.categoryId && item.categoryHintId ? categoryById(categories, item.categoryHintId) : undefined;
              const display = item.categoryId ? displayCategoryOf(categories, item.categoryId) : hint;
              // 正負號跟著分類的收支類型走，不能寫死減號：解析不分支出收入（收支方向由配到
              // 哪個分類決定），所以同一批裡會同時出現兩種。子分類的 kind 看它的大分類。
              const isIncome = display?.kind === "收入";
              return (
                <ListItem key={item.key} appearance="paper" onClick={() => onEdit(item)} trailing={
                    <button type="button" onClick={() => expenseEvent(() => onSkip(item))()} className="shrink-0 text-xs text-[#9C94C4]">略過</button>
                  }>
                    {display ? (
                      <TransactionRowLabel
                        appearance="paper"
                        icon={display.icon}
                        iconClassName={categoryColorClass[display.color]}
                        title={item.note || category?.name || "（沒有備註）"}
                        subtitle={
                          <>
                            {item.categoryId ? (
                              categoryPath(categories, item.categoryId)
                            ) : (
                              <span className="text-[#E0A33E]">{hint ? `${hint.name} › 點一下選子項目` : "尚未分類，點一下補上"}</span>
                            )}
                            {!groupByDate && <span className={`ml-1.5 ${text.faint}`}>{formatDate(item.date)}</span>}
                          </>
                        }
                      />
                    ) : (
                      // 完全不知道是哪一類時，圖示那一格放一個橘色問號——位置跟尺寸仍然走
                      // IconAvatar，那一列才不會比別人矮一截、文字起點也對得齊。
                      <TransactionRowLabelFallback
                        title={item.note || "（沒有備註）"}
                        date={groupByDate ? "" : formatDate(item.date)}
                      />
                    )}
                  <span className={`shrink-0 tabular-nums text-sm font-bold ${isIncome ? "text-[#2FAE82]" : "text-[#4A3B7C]"}`}>
                    {isIncome ? "＋" : "－"}
                    {formatCurrency(item.amount)}
                  </span>
                </ListItem>
              );
            })}
          </ListCard>
        </div>
      ))}
    </div>
  );
}

/** 連大分類都判不出來的那一列：橘色問號＋「尚未分類」。拆成一個小元件只是為了讓上面
 *  那段三元運算子不要再多包兩層，兩種情況的排版（40px 圖示＋兩行文字）完全一樣。 */
function TransactionRowLabelFallback({ title, date }: { title: string; date: string }) {
  return (
    <TransactionRowLabel
      appearance="paper"
      icon="？"
      iconClassName="bg-[#FDF4E7] text-[#E0A33E]"
      title={title}
      subtitle={
        <>
          <span className="text-[#E0A33E]">尚未分類，點一下補上</span>
          {date && <span className={`ml-1.5 ${text.faint}`}>{date}</span>}
        </>
      }
    />
  );
}
