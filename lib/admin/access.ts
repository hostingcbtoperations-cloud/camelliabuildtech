import { redirect } from "next/navigation";
import { getAdminUser } from "@/lib/auth";
import { ROLE_HOME, roleOf } from "./roles";

/** For API routes: the master user, or null. */
export async function getMaster() {
  const user = await getAdminUser();
  return user && roleOf(user) === "master" ? user : null;
}

/** For pages: sends everyone except the master away. */
export async function requireMasterPage() {
  const user = await getAdminUser();
  const role = roleOf(user);
  if (!user || !role) redirect("/admin/login");
  if (role !== "master") redirect(ROLE_HOME[role]);
  return user;
}
