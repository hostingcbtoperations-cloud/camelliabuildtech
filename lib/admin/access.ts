import { redirect } from "next/navigation";
import { getAdminUser } from "@/lib/auth";
import { accessOf, homeOf, roleOf } from "./roles";

/** For API routes: the master user, or null. */
export async function getMaster() {
  const user = await getAdminUser();
  return user && roleOf(user) === "master" ? user : null;
}

/** For pages: sends everyone except the master away. */
export async function requireMasterPage() {
  const user = await getAdminUser();
  const access = accessOf(user);
  if (!user || !access) redirect("/admin/login");
  if (access.role !== "master") redirect(homeOf(access) ?? "/admin/login");
  return user;
}
