"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { BANK_CATEGORIES } from "@/lib/gamebundle/bank-schema";
import { DEMO_BANKS } from "@/lib/gamebundle/mock-data";
import { useRoom } from "@/components/gamebundle/room-store";
import { PartyPageHeader } from "@/components/gamebundle/page-header";
import { FaIcon } from "@/components/gamebundle/fa-icon";
import { SegmentedTabs } from "@/components/gamebundle/form-pieces";
import { border, colors, gap, radius, spacing, text } from "@/components/gamebundle/theme";
import { DemoBadge, PartyButton, PartyCard, Pill } from "@/components/gamebundle/ui";

/** 題庫選擇（設計稿 P07）：系統題庫／我的題庫兩個分頁、分類膠囊、單選清單、套用。
 *
 *  階段 A 的「系統題庫」是假的（還沒有雲端題庫），卡片上會標清楚。 */
export default function BankPickerPage() {
  const router = useRouter();
  const { state, update } = useRoom();
  const [tab, setTab] = useState<"system" | "mine">("mine");
  const [category, setCategory] = useState("全部");
  const [picked, setPicked] = useState(state.bankId);

  const systemBanks = [
    { id: "sys-general", name: "綜合常識題庫", count: 1000, category: "綜合常識", ready: false },
    { id: "sys-movie", name: "影視娛樂題庫", count: 800, category: "動漫影視", ready: false },
    { id: "sys-game", name: "遊戲動漫題庫", count: 600, category: "電玩", ready: false },
    { id: "sys-life", name: "生活知識題庫", count: 500, category: "聚餐趣味", ready: false },
  ];

  const mine = DEMO_BANKS.filter((b) => category === "全部" || b.category === category);
  const system = systemBanks.filter((b) => category === "全部" || b.category === category);

  return (
    <div className={`flex flex-col ${spacing.section} pb-2`}>
      <PartyPageHeader title="題庫" accent="選擇" right={<DemoBadge />} />

      <SegmentedTabs
        value={tab}
        onChange={setTab}
        tabs={[
          { id: "system", label: "系統題庫", icon: "book" },
          { id: "mine", label: "我的題庫", icon: "user" },
        ]}
      />

      <div className={`flex ${gap.sm} overflow-x-auto pb-1`}>
        {["全部", ...BANK_CATEGORIES.slice(0, 6)].map((name) => {
          const active = name === category;
          return (
            <button
              key={name}
              type="button"
              onClick={() => setCategory(name)}
              className={`shrink-0 ${radius.pill} px-3 py-2 ${text.label}`}
              style={{
                background: active ? "linear-gradient(180deg, #FFE066, #FFC700)" : "rgba(255,255,255,0.9)",
                color: colors.outline,
                border: border.solid,
                boxShadow: active ? "0 4px 0 #17213B" : "none",
              }}
            >
              {name}
            </button>
          );
        })}
      </div>

      <PartyCard tone="panel" className={`flex flex-col ${gap.sm}`}>
        {tab === "mine"
          ? mine.map((bank) => (
              <BankRow
                key={bank.id}
                name={bank.name}
                count={bank.questions.length}
                selected={picked === bank.id}
                onSelect={() => setPicked(bank.id)}
              />
            ))
          : system.map((bank) => (
              <BankRow key={bank.id} name={bank.name} count={bank.count} selected={false} disabled onSelect={() => undefined} />
            ))}

        {tab === "system" ? (
          <span className={text.note} style={{ color: colors.muted }}>
            <FaIcon icon="circle-info" size={12} color={colors.purple} /> 系統題庫要等雲端題庫上線（階段 E），現在只能用自己的題庫。
          </span>
        ) : null}
        {tab === "mine" && mine.length === 0 ? (
          <span className={text.hint} style={{ color: colors.muted }}>
            這個分類還沒有題庫
          </span>
        ) : null}
      </PartyCard>

      <PartyButton
        tone="yellow"
        icon="check"
        block
        disabled={tab === "system"}
        onClick={() => {
          update({ bankId: picked });
          router.push(`/party/room/${state.code}/lobby`);
        }}
      >
        套用題庫
      </PartyButton>
    </div>
  );
}

function BankRow({
  name,
  count,
  selected,
  disabled,
  onSelect,
}: {
  name: string;
  count: number;
  selected: boolean;
  disabled?: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      disabled={disabled}
      aria-pressed={selected}
      className={`flex items-center ${gap.sm} ${radius.field} p-2 text-left disabled:opacity-60`}
      style={{
        background: selected ? "rgba(255,211,41,0.35)" : "rgba(255,255,255,0.8)",
        border: selected ? `2px solid ${colors.outline}` : border.thin,
      }}
    >
      <span className="flex h-10 w-10 items-center justify-center rounded-full" style={{ background: colors.panelSoft, border: border.thin }}>
        <FaIcon icon="book-open" size={18} color={colors.purple} />
      </span>
      <span className="flex min-w-0 flex-1 flex-col">
        <span className={text.bodyStrong} style={{ color: colors.ink }}>
          {name}
        </span>
        <span className={text.micro} style={{ color: colors.muted }}>
          共 {count.toLocaleString()} 題
        </span>
      </span>
      {disabled ? (
        <Pill tone="white">尚未開放</Pill>
      ) : (
        <FaIcon icon={selected ? "circle-check" : "circle"} size={20} color={selected ? colors.success : colors.muted} />
      )}
    </button>
  );
}
