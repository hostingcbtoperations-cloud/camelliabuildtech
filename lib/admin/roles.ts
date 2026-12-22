/* Admin roles. No server imports here, so middleware and client components can use it. */

export type AdminRole = "master" | "seo";

export const ROLE_LABEL: Record<AdminRole, string> = {
  master: "Master Admin",
  seo: "SEO / Digital Marketing",
};

/** Where each role lands after login. */
export const ROLE_HOME: Record<AdminRole, string> = { master: "/admin", seo: "/admin/seo" };

/** Pages the SEO team can open. Anything NOT listed here is blocked for them. */
const SEO_PAGES = [
  "/admin/seo", // Pages SEO, Audit, Keywords, Tracking & Sitemap
  "/admin/posts",
  "/admin/google-index",
  "/admin/redirects",
  "/admin/analytics",
];

/**
 * APIs the SEO team can use: the folder name inside app/api/admin must START with one of these.
 * "seo" covers seo, seo-audit, seo-keywords... Leads, services, users and activity stay blocked.
 */
const SEO_API =
  /^\/api\/admin\/(seo|blog|post|page-seo|audit|keyword|google|index|rank|redirect|analytics|sitemap|robots|tracking|settings|site-settings|image|media|upload)[a-z0-9_-]*(\/|$)/;

/** Role from the Supabase user. app_metadata can only be changed by the server, never by the user. */
export function roleOf(user: unknown): AdminRole | null {
  const meta = (user as { app_metadata?: Record<string, unknown> } | null | undefined)?.app_metadata;
  if (!meta || meta.admin_disabled === true) return null;
  return meta.admin_role === "master" || meta.admin_role === "seo" ? meta.admin_role : null;
}

export function canAccess(role: AdminRole | null, path: string): boolean {
  if (role === "master") return true;
  if (role !== "seo") return false;
  return SEO_API.test(path) || SEO_PAGES.some((p) => path === p || path.startsWith(`${p}/`));
}