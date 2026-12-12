"use client";

import Link from "next/link";
import { useAuth } from "@/components/auth-provider";
import { Badge, ButtonLink, Card, CardBody, FaIcon, ListCard, ListRow, NotebookHeader, NotebookSheet, SectionLabel, ToolIcon } from "@/components/portal/ui";
import { TOOLS_REGISTRY } from "@/lib/tools-registry";

/** 工具與帳號皆放入共用手帳紙張；載入完成前不猜測登入或權限狀態。 */
export function HubView() {
  const { user, loading, logout } = useAuth();
  const grantedCount = TOOLS_REGISTRY.filter((t) => (user?.tools ?? []).includes(t.toolId)).length;

  return (
    <div className="portal-home">
      <NotebookHeader title="小工具" />
      <NotebookSheet>
        <section className="portal-home-intro" aria-label="帳號概況">
          {!loading && (user ? (
            <Card className="portal-home-account">
              <CardBody>
                <div className="portal-home-account__identity">
                  <span aria-hidden="true" className="portal-home-avatar">{[...user.name][0] ?? "?"}</span>
                  <div className="min-w-0 flex-1">
                    <h2 className="portal-home-account__name">{user.name}</h2>
                    <p className="portal-notebook-description truncate">@{user.username}</p>
                  </div>
                </div>
                <div className="portal-home-account__summary">
                  <span>{grantedCount} / {TOOLS_REGISTRY.length} 個工具可用</span>
                  {user.isAdmin && <Badge tone="brand">管理者</Badge>}
                </div>
              </CardBody>
            </Card>
          ) : (
            <Card className="portal-home-account">
              <CardBody>
                <h2 className="portal-notebook-row__title">歡迎使用 cpx-tools</h2>
                <p className="portal-notebook-row__description">登入之後，底下的工具都在同一個地方切換使用。</p>
                <div className="mt-4 flex gap-2">
                  <ButtonLink href="/login" className="flex-1">登入</ButtonLink>
                  <ButtonLink href="/register" variant="secondary" className="flex-1">註冊</ButtonLink>
                </div>
              </CardBody>
            </Card>
          ))}
        </section>

        <section aria-label="工具列表">
          <SectionLabel>工具列表</SectionLabel>
          <ListCard>
            {TOOLS_REGISTRY.map((tool) => {
              const hasAccess = !loading && (user?.tools ?? []).includes(tool.toolId);
              const needLogin = !loading && !user;
              const dim = !loading && !hasAccess && !needLogin;
              const href = hasAccess ? tool.href : needLogin ? "/login" : undefined;
              return (
                <ListRow
                  key={tool.toolId}
                  href={href}
                  icon={<ToolIcon tool={tool} size={40} tile={false} illustrationOnly dim={dim} />}
                  title={tool.name}
                  desc={tool.description}
                  right={needLogin ? <span className="portal-notebook-access">請先登入</span> : dim ? <span className="portal-notebook-access"><FaIcon icon="lock" size={10} />需要權限</span> : undefined}
                  chevron={hasAccess || needLogin}
                />
              );
            })}
          </ListCard>
          {!loading && user && TOOLS_REGISTRY.some((t) => !(user.tools ?? []).includes(t.toolId)) && (
            <p className="portal-notebook-description">灰掉的工具還沒開通，找管理者勾一下就能用。</p>
          )}
        </section>

        {!loading && user && (
          <section aria-label="帳號操作">
            <SectionLabel>帳號</SectionLabel>
            <ListCard>
              {user.isAdmin && <ListRow href="/admin" icon={<ToolIcon tool={{ name: "管理後台", iconImage: "/hub/admin.png" }} size={40} tile={false} illustrationOnly />} title="管理後台" desc="開通每個帳號能用的工具、刪除帳號" chevron />}
              <ListRow onClick={() => void logout()} icon={<ToolIcon tool={{ name: "登出", iconImage: "/hub/logout.png" }} size={40} tile={false} illustrationOnly />} title="登出" desc={`目前登入 @${user.username}`} />
            </ListCard>
          </section>
        )}

        {!loading && !user && <p className="portal-auth-footer">還沒有帳號？ <Link href="/register" className="portal-auth-switch-link">註冊一個</Link></p>}
      </NotebookSheet>
    </div>
  );
}
