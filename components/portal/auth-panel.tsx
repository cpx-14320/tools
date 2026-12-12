import Link from "next/link";
import type { ReactNode } from "react";
import { Card, CardBody, ListCard, ListRow, NotebookHeader, NotebookSheet, SectionLabel, ToolIcon } from "./ui";
import { TOOLS_REGISTRY } from "@/lib/tools-registry";

/** 登入與註冊共用一份手帳版型；表單由頁面傳入，保留原生欄位與驗證流程。 */
export function AuthPanel({ title, description, children, footer }: {
  title: string;
  description: string;
  children: ReactNode;
  footer: ReactNode;
}) {
  return (
    <div className="portal-auth">
      <NotebookHeader title={title} description={description} />

      <NotebookSheet>
        <section aria-label={title}>
          <SectionLabel>{title === "登入" ? "帳號登入" : "建立帳號"}</SectionLabel>
          <Card>
            <CardBody className="portal-auth-form-body">{children}</CardBody>
          </Card>
          <p className="portal-auth-footer">{footer}</p>
        </section>

        <section aria-label="登入後可以使用的小工具">
          <SectionLabel>登入後可以使用</SectionLabel>
          <ListCard>
            {TOOLS_REGISTRY.map((tool) => (
              <ListRow
                key={tool.toolId}
                icon={<ToolIcon tool={tool} size={40} tile={false} illustrationOnly />}
                title={tool.name}
                desc={tool.description}
              />
            ))}
          </ListCard>
        </section>
      </NotebookSheet>
    </div>
  );
}

/** 標籤、欄位與提示都由 HTML 呈現，不以圖片取代輸入框。 */
export function AuthField({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <label className="portal-auth-field">
      <span className="portal-auth-field__label">{label}</span>
      {children}
      {hint && <span className="portal-auth-field__hint">{hint}</span>}
    </label>
  );
}

export const authInputClass = "portal-auth-input";

export function AuthSwitchLink({ href, children }: { href: string; children: ReactNode }) {
  return <Link href={href} className="portal-auth-switch-link">{children}</Link>;
}
