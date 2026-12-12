import type { Metadata } from "next";
import { PortalShell } from "@/components/portal/site-shell";
import { RegisterView } from "./register-view";

export const metadata: Metadata = { title: "註冊" };

export default function RegisterPage() {
  return (
    <PortalShell>
      <RegisterView />
    </PortalShell>
  );
}
