import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getSessionUser, hasToolAccess } from "@/lib/auth";
import "@/components/expenses/notebook.css";
import { ComponentsView } from "./components-view";
import { pageAudit } from "./audit-data";

export const metadata: Metadata = { title: "記帳本元件對照" };
export const dynamic = "force-dynamic";

export default async function ComponentsPage({ searchParams }: { searchParams: Promise<{ view?: string; left?: string; right?: string; q?: string }> }) {
  const user = await getSessionUser();
  if (!user) redirect("/login");
  if (!hasToolAccess(user, "expenses")) redirect("/");
  const { view, left, right, q } = await searchParams;
  const initialView = ["pages", "library", "styles", "advice"].includes(view ?? "") ? view! : "pages";
  const initialLeft = pageAudit.some(page => page.id === left) ? left! : "categories";
  const initialRight = pageAudit.some(page => page.id === right) ? right! : "budgets";
  const initialQuery = typeof q === "string" ? q.slice(0, 100) : "";
  return <ComponentsView key={[initialView, initialLeft, initialRight, initialQuery].join(":")} initialView={initialView} initialLeft={initialLeft} initialRight={initialRight} initialQuery={initialQuery} />;
}
