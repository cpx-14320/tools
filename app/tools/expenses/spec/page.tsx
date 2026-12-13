import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getSessionUser, hasToolAccess } from "@/lib/auth";
import specification from "@/docs/expenses/specification-data.json";
import { renderExpenseSpecification, type ExpenseSpecification } from "@/lib/expenses/specification-html";

export const metadata: Metadata = {
  title: "記帳本開發規劃與規格書",
  robots: { index: false, follow: false },
};
export const dynamic = "force-dynamic";

/** Developer reference only: authorize without initializing or changing either book. */
export default async function ExpensesSpecificationPage() {
  const user = await getSessionUser();
  if (!user) redirect("/login");
  if (!hasToolAccess(user, "expenses")) redirect("/");

  return (
    <iframe
      title="記帳本開發規劃、功能流程圖與資料庫欄位規格"
      className="block h-dvh w-full border-0"
      sandbox="allow-scripts allow-downloads allow-modals allow-popups allow-popups-to-escape-sandbox"
      srcDoc={renderExpenseSpecification(specification as ExpenseSpecification)}
    />
  );
}
