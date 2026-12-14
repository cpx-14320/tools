import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getSessionUser, hasToolAccess } from "@/lib/auth";
import specification from "@/docs/transit/specification-data.json";
import { renderTransitSpecification, type TransitSpecification } from "@/lib/transit/specification-html";
import { SpecificationViewer } from "@/components/transit/specification-viewer";
export const metadata: Metadata = { title: "搭乘車開發規劃與規格書", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";
export default async function TransitSpecificationPage() {
  const user = await getSessionUser();
  if (!user) redirect("/login");
  if (!hasToolAccess(user, "transit")) redirect("/");
  return <SpecificationViewer html={renderTransitSpecification(specification as TransitSpecification)} />;
}
