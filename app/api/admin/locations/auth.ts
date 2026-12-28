import "server-only";
import { getAdminUser } from "@/lib/auth";
import { accessOf, canAccess } from "@/lib/admin/roles";

/**
 * Who may use the Locations API: the master admin, and users with "Locations" ticked on the Users page.
 * Customer enquiries hold phone numbers and emails, so they also need "Leads" ticked.
 */
export async function isAdmin(req: Request): Promise<boolean> {
  const access = accessOf(await getAdminUser());
  if (!canAccess(access, "/api/admin/locations", req.method)) return false;
  if (new URL(req.url).searchParams.get("view") === "inquiries") return canAccess(access, "/api/admin/leads");
  return true;
}