"use client";

import { useState } from "react";
import {
  ELIGIBILITY_LABELS,
  type EligibilityRule,
} from "@/lib/gamebundle/lottery";
import {
  TIER_LABELS,
  TIER_ORDER,
  drawOdds,
  newPrize,
  remainingTotal,
  validatePrize,
  type Prize,
} from "@/lib/gamebundle/rewards";
import { useRoom } from "@/components/gamebundle/room-store";
import { PartyPageHeader } from "@/components/gamebundle/page-header";
import { FaIcon } from "@/components/gamebundle/fa-icon";
import { ArtImg } from "@/components/gamebundle/art-img";
import { OrderedListRow, SegmentedTabs, UploadSlot } from "@/components/gamebundle/form-pieces";
import { colors, gap, spacing, text } from "@/components/gamebundle/theme";
import {
  Field,
  IconAction,
  PartyButton,
  PartyCard,
  Pill,
  SelectInput,
  SettingRow,
  Stepper,
  SwitchRow,
  TextInput,
} from "@/components/gamebundle/ui";

/**
 * 這個房間的獎池與抽獎設定（參考初版的「獎池與抽獎管理」稿）。
 *
 * **獎池是房間專屬的**——這場聚餐的獎品跟下一場無關，所以存在房間底下
 * （`gamebundle.prizes` 的 roomId），不是全站共用的一份清單。
 */
export default function RewardsPage() {
  const { state, update } = useRoom();
  const [tab, setTab] = useState<"prizes" | "settings" | "winners">("prizes");
  const [editing, setEditing] = useState<Prize | null>(null);
  const [error, setError] = useState<string | null>(null);

  const pool = state.pool;
  const candidates = state.members.filter((m) => m.role === "player").length;
  const odds = drawOdds(pool, candidates, Math.max(state.progress?.roundIndex ?? 1, 1));

  function savePrize() {
    if (!editing) return;
    const issue = validatePrize(editing);
    if (issue) {
      setError(issue);
      return;
    }
    update((prev) => {
      const exists = prev.pool.prizes.some((p) => p.id === editing.id);
      const prizes = exists
        ? prev.pool.prizes.map((p) => (p.id === editing.id ? { ...editing, quantityRemaining: Math.min(editing.quantityRemaining, editing.quantityTotal) } : p))
        : [...prev.pool.prizes, { ...editing, quantityRemaining: editing.quantityTotal }];
      return { pool: { ...prev.pool, prizes } };
    });
    setEditing(null);
    setError(null);
  }

  function removePrize(id: string) {
    update((prev) => ({ pool: { ...prev.pool, prizes: prev.pool.prizes.filter((p) => p.id !== id) } }));
  }

  return (
    <div className={`flex flex-col ${spacing.section} pb-2`}>
      <PartyPageHeader title="獎池與" accent="抽獎" />

      <PartyCard tone="navy" className="flex items-center justify-between">
        <span className={text.label} style={{ color: "#FFFFFF" }}>
          這個房間的獎池
        </span>
        <span className={`${text.body} tabular-nums`} style={{ color: colors.yellow }}>
          {pool.prizes.length} 樣・剩餘 {remainingTotal(pool)} 份
        </span>
      </PartyCard>

      <SegmentedTabs
        value={tab}
        onChange={setTab}
        tabs={[
          { id: "prizes", label: "獎品庫", icon: "gift" },
          { id: "settings", label: "抽獎設定", icon: "sliders" },
          { id: "winners", label: "得獎紀錄", icon: "clipboard-list" },
        ]}
      />

      {tab === "prizes" ? (
        <>
          <div className="grid grid-cols-2 gap-2">
            {[...pool.prizes]
              .sort((a, b) => TIER_ORDER.indexOf(a.tier) - TIER_ORDER.indexOf(b.tier))
              .map((prize) => (
                <PartyCard key={prize.id} tone="panel" className={`flex flex-col items-center ${gap.xs}`}>
                  <Pill tone={prize.tier === "grand" ? "danger" : prize.tier === "second" ? "yellow" : "white"}>
                    {TIER_LABELS[prize.tier]}
                  </Pill>
                  <ArtImg artKey="prize-default" src={prize.imageKey?.startsWith("data:") ? prize.imageKey : null} alt="" size={56} />
                  <span className={text.bodyStrong} style={{ color: colors.ink }}>
                    {prize.name || "（未命名）"}
                  </span>
                  <span className={`${text.micro} tabular-nums`} style={{ color: colors.muted }}>
                    剩餘 {prize.quantityRemaining} / {prize.quantityTotal} 份
                  </span>
                  <div className="flex gap-1">
                    <IconAction icon="pen" label="編輯" onClick={() => setEditing(prize)} />
                    <IconAction icon="trash" label="刪除" onClick={() => removePrize(prize.id)} tone={colors.danger} />
                  </div>
                </PartyCard>
              ))}
          </div>

          {editing ? (
            <PartyCard tone="panel" className={`flex flex-col ${spacing.field}`}>
              <span className={text.cardTitle} style={{ color: colors.ink }}>
                編輯獎品
              </span>
              <Field label="獎品名稱" icon="gift" error={error}>
                <TextInput value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} maxLength={30} />
              </Field>
              <SettingRow icon="layer-group" label="等級">
                <div className="w-[130px]">
                  <SelectInput
                    value={editing.tier}
                    onChange={(v) => setEditing({ ...editing, tier: v as Prize["tier"] })}
                    options={TIER_ORDER.map((t) => ({ value: t, label: TIER_LABELS[t] }))}
                  />
                </div>
              </SettingRow>
              <SettingRow icon="boxes-stacked" label="數量">
                <Stepper
                  label="數量"
                  value={editing.quantityTotal}
                  unit="份"
                  onStep={(d) => setEditing({ ...editing, quantityTotal: Math.max(1, Math.min(999, editing.quantityTotal + d)) })}
                />
              </SettingRow>
              <UploadSlot
                icon="image"
                label="獎品照片（可選）"
                note="點一下開啟檔案選擇視窗，5MB 以內"
                value={editing.imageKey?.startsWith("data:") ? editing.imageKey : null}
                onChange={(dataUrl) => setEditing({ ...editing, imageKey: dataUrl ?? undefined })}
              />
              <div className="flex gap-2">
                <PartyButton tone="primary" icon="check" block onClick={savePrize}>
                  儲存
                </PartyButton>
                <PartyButton tone="ghost" block onClick={() => setEditing(null)}>
                  取消
                </PartyButton>
              </div>
            </PartyCard>
          ) : (
            <PartyButton tone="primary" icon="plus" block onClick={() => setEditing(newPrize(pool.prizes.length))}>
              新增獎品
            </PartyButton>
          )}
        </>
      ) : null}

      {tab === "settings" ? (
        <>
          <PartyCard tone="panel" className="flex flex-col">
            <SettingRow icon="bullseye" label="抽獎時機">
              <div className="w-[160px]">
                <SelectInput
                  value={pool.trigger}
                  onChange={(v) => update((prev) => ({ pool: { ...prev.pool, trigger: v as typeof pool.trigger } }))}
                  options={[
                    { value: "off", label: "不抽獎" },
                    { value: "every", label: "每一關結束後" },
                    { value: "specific", label: "指定關卡" },
                    { value: "final", label: "整場結束後" },
                  ]}
                />
              </div>
            </SettingRow>

            <SettingRow icon="users" label="抽獎對象">
              <div className="w-[160px]">
                <SelectInput
                  value={pool.eligibility}
                  onChange={(v) => update((prev) => ({ pool: { ...prev.pool, eligibility: v as EligibilityRule } }))}
                  options={(Object.keys(ELIGIBILITY_LABELS) as EligibilityRule[]).map((k) => ({
                    value: k,
                    label: ELIGIBILITY_LABELS[k],
                  }))}
                />
              </div>
            </SettingRow>

            <SettingRow icon="user-check" label="每次抽出">
              <Stepper
                label="每次抽出"
                value={pool.winnersPerDraw}
                unit="人"
                onStep={(d) =>
                  update((prev) => ({ pool: { ...prev.pool, winnersPerDraw: Math.max(1, Math.min(20, prev.pool.winnersPerDraw + d)) } }))
                }
              />
            </SettingRow>

            <SettingRow icon="rotate" label="允許重複中獎" note="關起來就是一個人整場只中一次">
              <SwitchRow
                checked={pool.allowRepeatWinners}
                onChange={(v) => update((prev) => ({ pool: { ...prev.pool, allowRepeatWinners: v } }))}
                label="允許重複中獎"
              />
            </SettingRow>
          </PartyCard>

          <PartyCard tone="panel" className={`flex flex-col ${gap.sm}`}>
            <span className={text.cardTitle} style={{ color: colors.ink }}>
              本次抽獎機率（參考值）
            </span>
            {odds.length === 0 ? (
              <span className={text.hint} style={{ color: colors.muted }}>
                還沒有可以抽的獎品
              </span>
            ) : (
              odds.map(({ prize, percent }) => (
                <div key={prize.id} className="flex items-center justify-between">
                  <span className={text.body} style={{ color: colors.ink }}>
                    {prize.name}
                    <span className={text.micro} style={{ color: colors.muted }}>
                      （剩 {prize.quantityRemaining}）
                    </span>
                  </span>
                  <span className={`${text.bodyStrong} tabular-nums`} style={{ color: colors.danger }}>
                    {percent.toFixed(1)}%
                  </span>
                </div>
              ))
            )}
            <span className={text.micro} style={{ color: colors.muted }}>
              以目前 {candidates} 位玩家估算。實際抽獎由伺服器用安全亂數決定，動畫不會改變結果。
            </span>
          </PartyCard>
        </>
      ) : null}

      {tab === "winners" ? (
        <PartyCard tone="panel" className={`flex flex-col ${gap.sm}`}>
          {state.winners.length === 0 ? (
            <span className={text.hint} style={{ color: colors.muted }}>
              還沒有人中獎
            </span>
          ) : (
            state.winners.map((w, index) => (
              <OrderedListRow
                key={w.id}
                index={index}
                actions={
                  w.voidReason ? (
                    <Pill tone="danger">已作廢</Pill>
                  ) : (
                    <IconAction
                      icon="ban"
                      label="作廢並回補庫存"
                      tone={colors.danger}
                      onClick={() =>
                        update((prev) => ({
                          winners: prev.winners.map((x) => (x.id === w.id ? { ...x, voidReason: "主持人作廢" } : x)),
                          pool: {
                            ...prev.pool,
                            prizes: prev.pool.prizes.map((p) =>
                              p.id === w.prizeId ? { ...p, quantityRemaining: Math.min(p.quantityRemaining + 1, p.quantityTotal) } : p,
                            ),
                          },
                        }))
                      }
                    />
                  )
                }
              >
                <span className={`min-w-0 flex-1 truncate ${text.body}`} style={{ color: colors.ink }}>
                  第 {w.roundIndex} 關・{w.nickname}
                </span>
                <Pill tone="white">{w.prizeName}</Pill>
              </OrderedListRow>
            ))
          )}
          <span className={text.micro} style={{ color: colors.muted }}>
            <FaIcon icon="circle-info" size={11} color={colors.purple} /> 作廢會回補庫存，但原紀錄不會刪除。
          </span>
        </PartyCard>
      ) : null}

      <div className={`flex ${gap.sm}`}>
        <PartyButton tone="ghost" icon="arrow-left" block onClick={() => history.back()}>
          返回
        </PartyButton>
      </div>
    </div>
  );
}
