"use client";

import { useEffect, useState } from "react";
import { Card, CardBody, FaIcon, SectionLabel } from "@/components/ui";
import {
  DEFAULT_ACCESS,
  GATE_DESCRIPTIONS,
  GATE_LABELS,
  type GamebundleAccess,
  type GateMode,
  type GateName,
} from "@/lib/gamebundle/access";

const MODES: GateMode[] = ["guest", "login", "tool"];
const GATES: GateName[] = ["play", "host", "banks"];

/**
 * 聚會遊戲室的入口管制（「要不要經過 tools」）。
 *
 * 這張卡放在帳號清單上面，因為它影響的是**還沒有帳號的人**進不進得來——
 * 跟下面那一堆「這個帳號能用哪些工具」是兩件事。
 *
 * 樣式走 hub 那套（components/ui.tsx ＋ globals.css），**不要 import
 * components/gamebundle/theme.ts**：那套是深色底，放進後台會整張卡看不到字。
 *
 * 失敗時把膠囊改回原值並在卡片裡講出來——跟工具權限那邊同一個處理方式，
 * 只還原不講的話使用者看到的是「點了自己跳回去」。
 */
export function GamebundleAccessCard() {
  const [access, setAccess] = useState<GamebundleAccess | null>(null);
  const [saving, setSaving] = useState<GateName | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/admin/tool-settings/gamebundle")
      .then((res) => res.json())
      .then((data: { access?: GamebundleAccess; error?: string }) => {
        if (data.access) setAccess(data.access);
        else setError(data.error ?? "讀取失敗");
      })
      .catch(() => setError("連線失敗，請稍後再試"));
  }, []);

  async function change(gate: GateName, mode: GateMode) {
    if (!access || access[gate] === mode) return;
    const previous = access;
    const next = { ...access, [gate]: mode };
    setAccess(next);
    setSaving(gate);
    setError(null);

    try {
      const res = await fetch("/api/admin/tool-settings/gamebundle", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ access: next }),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        setAccess(previous);
        setError(data.error ?? "設定沒存起來，請再試一次");
      }
    } catch {
      setAccess(previous);
      setError("連線失敗，設定沒存起來");
    } finally {
      setSaving(null);
    }
  }

  const current = access ?? DEFAULT_ACCESS;

  return (
    <div className="hub-admin-gates">
      <div>
        <SectionLabel appearance="notebook">聚會遊戲室的入口管制</SectionLabel>
      </div>

      <Card appearance="notebook">
        <CardBody className="flex flex-col gap-3">
          <p className="text-xs leading-relaxed text-muted">
            聚餐現場的玩家不一定有帳號。這裡決定三個入口分別要不要經過登入與權限檢查；
            <span className="font-medium text-ink">改設定不會踢掉正在玩的人</span>
            ，只影響之後才要加入的人。
          </p>

          {GATES.map((gate) => (
            <div key={gate} className="flex flex-col gap-1.5 border-t border-line pt-3 first:border-t-0 first:pt-0">
              <div>
                <p className="text-sm font-medium text-ink">{GATE_DESCRIPTIONS[gate].title}</p>
                <p className="text-xs text-muted">{GATE_DESCRIPTIONS[gate].note}</p>
              </div>
              <div className="hub-admin-gate-options">
                {MODES.map((mode) => {
                  const active = current[gate] === mode;
                  return (
                    <button
                      key={mode}
                      type="button"
                      disabled={!access || saving === gate}
                      onClick={() => change(gate, mode)}
                      className={`flex-1 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors disabled:opacity-50 ${
                        active ? "border-brand bg-brand text-brand-fg" : "border-line bg-surface text-muted hover:bg-surface-2"
                      }`}
                    >
                      {GATE_LABELS[mode]}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          {error && (
            <p className="flex items-center gap-2 rounded-xl bg-negative-soft px-3 py-2 text-xs font-medium text-negative">
              <FaIcon icon="circle-exclamation" />
              {error}
            </p>
          )}

          {!access && !error && <p className="text-xs text-muted">載入中…</p>}
        </CardBody>
      </Card>
    </div>
  );
}
