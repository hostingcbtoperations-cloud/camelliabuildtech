/* Admin roles + section access. No server imports, so middleware and client components can use it. */

export type AdminRole = "master" | "seo";

export const ROLE_LABEL: Record<AdminRole, string> = {
  master: "Master Admin",
  seo: "SEO / Digital Marketing",
};

/** One checkbox on the Users page = one section. `api` matches the folder name inside app/api/admin. */
export const SECTIONS = [
  { key: "seo", label: "SEO (Pages SEO, Audit, Keywords, Tracking)", page: "/admin/seo", api: /^(seo|page-seo|audit|keyword|sitemap|robots|tracking|settings|site-settings)/ },
  { key: "posts", label: "Blog Posts (add, edit, delete)", page: "/admin/posts", api: /^(blog|post)/ },
  { key: "services", label: "Services (view, edit)", page: "/admin/services", api: /^service/ },
  { key: "services_manage", label: "Services (add, delete)", page: "/admin/services", api: /^service/ },
  { key: "architects", label: "Virtual Architects", page: "/admin/virtual-architect-assistants", api: /^(virtual-architect|assistant)/ },
  { key: "locations", label: "Locations (add, edit, delete)", page: "/admin/locations", api: /^location/ },
  { key: "google", label: "Google Index & Rank", page: "/admin/google-index", api: /^(google|index|rank)/ },
  { key: "redirects", label: "Redirects", page: "/admin/redirects", api: /^redirect/ },
  { key: "analytics", label: "Analytics", page: "/admin/analytics", api: /^analytics/ },
  { key: "leads", label: "Leads (customer phone, email)", page: "/admin/leads", api: /^lead/ },
  { key: "dashboard", label: "Dashboard", page: "/admin", api: /^(dashboard|stats)/ },
] as const;

export type SectionKey = (typeof SECTIONS)[number]["key"];
export const SECTION_KEYS = SECTIONS.map((s) => s.key) as [SectionKey, ...SectionKey[]];

/** Used when a user has no saved checkboxes yet, and pre-ticked for new users. */
export const DEFAULT_SECTIONS: SectionKey[] = ["seo", "posts", "services", "google", "redirects", "analytics"];

export type Access = { role: AdminRole; sections: SectionKey[] };

/** Role + sections from the Supabase user. app_metadata can only be changed by the server, never by the user. */
export function accessOf(user: unknown): Access | null {
  const meta = (user as { app_metadata?: Record<string, unknown> } | null | undefined)?.app_metadata;
  if (!meta || meta.admin_disabled === true) return null;
  if (meta.admin_role === "master") return { role: "master", sections: [...SECTION_KEYS] };
  if (meta.admin_role !== "seo") return null;
  const saved = meta.admin_access;
  return {
    role: "seo",
    sections: Array.isArray(saved) ? SECTION_KEYS.filter((k) => saved.includes(k)) : DEFAULT_SECTIONS,
  };
}

export const roleOf = (user: unknown): AdminRole | null => accessOf(user)?.role ?? null;

/** First page this user can open (null = nothing is ticked). */
export function homeOf(access: Access): string | null {
  if (access.role === "master") return "/admin";
  return SECTIONS.find((s) => canAccess(access, s.page))?.page ?? null;
}

/** Anything that does not match a ticked section is blocked. Users + Activity Log are always master only. */
export function canAccess(access: Access | null, path: string, method = "GET"): boolean {
  if (!access) return false;
  if (access.role === "master") return true;
  const has = (k: SectionKey) => access.sections.includes(k);
  const services = has("services") || has("services_manage");

  // APIs
  const api = path.match(/^\/api\/(?:admin\/)?([^/]+)(\/.+)?$/);
  if (api) {
    const folder = api[1] ?? "";
    const rest = api[2] ?? "";
    if (/^(image|media|upload)/.test(folder)) return services || has("seo") || has("posts") || has("architects") || has("locations");
    if (/^page-content/.test(folder)) return services || has("seo") || has("architects");
    if (/^service/.test(folder)) {
      const addOrDelete = method === "DELETE" || (method === "POST" && !rest) || rest.startsWith("/import");
      return addOrDelete ? has("services_manage") : services;
    }
    return SECTIONS.some((s) => s.api.test(folder) && has(s.key));
  }

  // Pages
  if (path === "/admin") return has("dashboard");
  if (path === "/admin/services/new") return has("services_manage");
  return SECTIONS.some((s) => s.page !== "/admin" && has(s.key) && (path === s.page || path.startsWith(`${s.page}/`)));
}