import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getSessionUser, hasToolAccess } from "@/lib/auth";
import specification from "@/docs/freshwise/specification-data.json";
import { renderFreshwiseSpecification, type FreshwiseSpecification } from "@/lib/freshwise/specification-html";
import { SpecificationViewer } from "@/components/freshwise/specification-viewer";
export const metadata: Metadata = { title: "菜鳥買菜記開發規劃與規格書", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";
export default async function FreshwiseSpecificationPage() {
  const user = await getSessionUser();
  if (!user) redirect("/login");
  if (!hasToolAccess(user, "freshwise")) redirect("/");
  return <SpecificationViewer html={renderFreshwiseSpecification(specification as FreshwiseSpecification)} />;
}
