"use client";

import Link from "next/link";
import { useAuth } from "@/components/auth-provider";
import { Badge, ButtonLink, Card, CardBody, FaIcon, ListCard, ListRow, NotebookHeader, NotebookSheet, SectionLabel, ToolIcon } from "@/components/ui";
import { TOOLS_REGISTRY } from "@/lib/tools-registry";

/** 工具與帳號皆放入共用手帳紙張；載入完成前不猜測登入或權限狀態。 */
export function HubView() {
  const { user, loading, logout } = useAuth();
  const grantedCount = TOOLS_REGISTRY.filter((t) => (user?.tools ?? []).includes(t.toolId)).length;

  return (
    <div className="hub-home">
      <NotebookHeader title="小工具" />
      <NotebookSheet>
        <section className="hub-home-intro" aria-label="帳號概況">
          {!loading && (user ? (
            <Card appearance="notebook" className="hub-home-account">
              <CardBody>
                <div className="hub-home-account__identity">
                  <span aria-hidden="true" className="hub-home-avatar">{[...user.name][0] ?? "?"}</span>
                  <div className="min-w-0 flex-1">
                    <h2 className="hub-home-account__name">{user.name}</h2>
                    <p className="hub-notebook-description truncate">@{user.username}</p>
                  </div>
                </div>
                <div className="hub-home-account__summary">
                  <span>{grantedCount} / {TOOLS_REGISTRY.length} 個工具可用</span>
                  {user.isAdmin && <Badge tone="brand">管理者</Badge>}
                </div>
              </CardBody>
            </Card>
          ) : (
            <Card appearance="notebook" className="hub-home-account">
              <CardBody>
                <h2 className="hub-notebook-row__title">歡迎使用 cpx-tools</h2>
                <p className="hub-notebook-row__description">登入之後，底下的工具都在同一個地方切換使用。</p>
                <div className="mt-4 flex gap-2">
                  <ButtonLink href="/login" className="flex-1">登入</ButtonLink>
                  <ButtonLink href="/register" variant="secondary" className="flex-1">註冊</ButtonLink>
                </div>
              </CardBody>
            </Card>
          ))}
        </section>

        <section aria-label="工具列表">
          <SectionLabel appearance="notebook">工具列表</SectionLabel>
          <ListCard appearance="notebook">
            {TOOLS_REGISTRY.map((tool) => {
              const hasAccess = !loading && (user?.tools ?? []).includes(tool.toolId);
              const needLogin = !loading && !user;
              const dim = !loading && !hasAccess && !needLogin;
              const href = hasAccess ? tool.href : needLogin ? "/login" : undefined;
              return (
                <ListRow
                  key={tool.toolId}
                  appearance="notebook"
                  href={href}
                  icon={<ToolIcon tool={tool} size={40} tile={false} illustrationOnly dim={dim} />}
                  title={tool.name}
                  desc={tool.description}
                  right={needLogin ? <span className="hub-notebook-access">請先登入</span> : dim ? <span className="hub-notebook-access"><FaIcon icon="lock" size={10} />需要權限</span> : undefined}
                  chevron={hasAccess || needLogin}
                />
              );
            })}
          </ListCard>
          {!loading && user && TOOLS_REGISTRY.some((t) => !(user.tools ?? []).includes(t.toolId)) && (
            <p className="hub-notebook-description">灰掉的工具還沒開通，找管理者勾一下就能用。</p>
          )}
        </section>

        {!loading && user && (
          <section aria-label="帳號操作">
            <SectionLabel appearance="notebook">帳號</SectionLabel>
            <ListCard appearance="notebook">
              {user.isAdmin && <ListRow appearance="notebook" href="/admin" icon={<ToolIcon tool={{ name: "管理後台", iconImage: "/hub/admin.png" }} size={40} tile={false} illustrationOnly />} title="管理後台" desc="開通每個帳號能用的工具、刪除帳號" chevron />}
              <ListRow appearance="notebook" onClick={() => void logout()} icon={<ToolIcon tool={{ name: "登出", iconImage: "/hub/logout.png" }} size={40} tile={false} illustrationOnly />} title="登出" desc={`目前登入 @${user.username}`} />
            </ListCard>
          </section>
        )}

        {!loading && !user && <p className="hub-auth-footer">還沒有帳號？ <Link href="/register" className="hub-auth-switch-link">註冊一個</Link></p>}
      </NotebookSheet>
    </div>
  );
}
