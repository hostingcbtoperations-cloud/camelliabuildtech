import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import AdminShell from "@/components/admin/AdminShell";
import { getAdminUser } from "@/lib/auth";
import { countNewLeads } from "@/lib/admin/queries";

export const dynamic = "force-dynamic"; // always fresh data, never cached

// Every page in (panel) needs a logged-in admin (middleware also checks this)
export default async function PanelLayout({ children }: { children: ReactNode }) {
  const user = await getAdminUser();
  if (!user) redirect("/admin/login");

  const newLeads = await countNewLeads();

  return (
    <AdminShell email={user.email ?? ""} newLeads={newLeads}>
      {children}
    </AdminShell>
  );
}
