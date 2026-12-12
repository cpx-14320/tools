import type { Metadata } from "next";
import { PortalShell } from "@/components/portal/site-shell";
import { LoginView } from "./login-view";

export const metadata: Metadata = { title: "登入" };

export default function LoginPage() {
  return (
    <PortalShell>
      <LoginView />
    </PortalShell>
  );
}
