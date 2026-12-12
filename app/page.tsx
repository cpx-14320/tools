import type { Metadata } from "next";
import { PortalShell } from "@/components/portal/site-shell";
import { HubView } from "./hub-view";

export const metadata: Metadata = { title: "cpx-tools" };

export default function HomePage() {
  return (
    <PortalShell>
      <HubView />
    </PortalShell>
  );
}
