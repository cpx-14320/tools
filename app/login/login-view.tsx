"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/auth-provider";
import { Button } from "@/components/portal/ui";
import { AuthField, AuthPanel, AuthSwitchLink, authInputClass } from "@/components/portal/auth-panel";

export function LoginView() {
  const router = useRouter();
  const { refresh } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data: { error?: string } = await res.json();
      if (!res.ok) {
        setError(data.error ?? "登入失敗，請再試一次");
        return;
      }
      await refresh();
      router.push("/");
    } catch {
      setError("連線失敗，請稍後再試");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthPanel
      title="登入"
      description="登入一次，底下的工具都能切換使用。"
      footer={
        <>
          還沒有帳號？ <AuthSwitchLink href="/register">註冊一個</AuthSwitchLink>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="portal-auth-form">
        <AuthField label="帳號">
          <input
            type="text"
            required
            autoComplete="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className={authInputClass}
          />
        </AuthField>
        <AuthField label="密碼">
          <input
            type="password"
            required
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={authInputClass}
          />
        </AuthField>

        {/* 錯誤訊息做成一塊淡紅底的提示，不是一行小紅字——表單裡一行小字很容易被當成
            欄位說明忽略掉。 */}
        {error && (
          <p className="flex items-center gap-2 rounded-xl bg-negative-soft px-3 py-2.5 text-xs font-medium text-negative">
            <i aria-hidden className="fa-solid fa-circle-exclamation" />
            {error}
          </p>
        )}

        <Button type="submit" disabled={submitting} className="portal-auth-submit">
          {submitting ? "登入中…" : "登入"}
        </Button>
      </form>
    </AuthPanel>
  );
}
