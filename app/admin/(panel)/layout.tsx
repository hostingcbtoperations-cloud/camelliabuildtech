import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import AdminShell from "@/components/admin/AdminShell";
import { getAdminUser } from "@/lib/auth";
import { countNewLeads } from "@/lib/admin/queries";
import { roleOf } from "@/lib/admin/roles";

export const dynamic = "force-dynamic"; // always fresh data, never cached

// Every page in (panel) needs a logged-in admin (middleware also checks this)
export default async function PanelLayout({ children }: { children: ReactNode }) {
  const user = await getAdminUser();
  if (!user) redirect("/admin/login");

  const role = roleOf(user);
  if (!role) {
    return <p className="p-10 text-center">This account has no admin access. Please contact the master admin.</p>;
  }

  // leads are only for the master admin
  const newLeads = role === "master" ? await countNewLeads() : 0;

  return (
    <AdminShell email={user.email ?? ""} role={role} newLeads={newLeads}>
      {children}
    </AdminShell>
  );
}
