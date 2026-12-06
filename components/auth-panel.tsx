import Link from "next/link";
import type { ReactNode } from "react";
import { Card, CardBody, ListCard, ListRow, NotebookHeader, NotebookSheet, SectionLabel, ToolIcon } from "@/components/ui";
import { TOOLS_REGISTRY } from "@/lib/tools-registry";

/** 登入與註冊共用一份手帳版型；表單由頁面傳入，保留原生欄位與驗證流程。 */
export function AuthPanel({ title, description, children, footer }: {
  title: string;
  description: string;
  children: ReactNode;
  footer: ReactNode;
}) {
  return (
    <div className="hub-auth">
      <NotebookHeader title={title} description={description} />

      <NotebookSheet>
        <section aria-label={title}>
          <SectionLabel appearance="notebook">{title === "登入" ? "帳號登入" : "建立帳號"}</SectionLabel>
          <Card appearance="notebook">
            <CardBody className="hub-auth-form-body">{children}</CardBody>
          </Card>
          <p className="hub-auth-footer">{footer}</p>
        </section>

        <section aria-label="登入後可以使用的小工具">
          <SectionLabel appearance="notebook">登入後可以使用</SectionLabel>
          <ListCard appearance="notebook">
            {TOOLS_REGISTRY.map((tool) => (
              <ListRow
                key={tool.toolId}
                appearance="notebook"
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
    <label className="hub-auth-field">
      <span className="hub-auth-field__label">{label}</span>
      {children}
      {hint && <span className="hub-auth-field__hint">{hint}</span>}
    </label>
  );
}

export const authInputClass = "hub-auth-input";

export function AuthSwitchLink({ href, children }: { href: string; children: ReactNode }) {
  return <Link href={href} className="hub-auth-switch-link">{children}</Link>;
}
