import "server-only";
import { revalidatePath, revalidateTag, unstable_cache } from "next/cache";
import { supabasePublic } from "@/lib/supabase/public";
import { allServiceLinks } from "@/lib/content/site";
import { getServicePage } from "@/lib/content/services";
import type { ServicePage } from "@/lib/content/services/types";

/* -------------------------------------------------------------------------- */
/*  Service pages: DATABASE FIRST, .ts files as fallback                       */
/*                                                                            */
/*  • Row in `services` (published)  → that content is used (admin edits)      */
/*  • Row archived / draft           → 404 on the website                     */
/*  • No row                         → old .ts file (before you import)        */
/* -------------------------------------------------------------------------- */

export const SERVICES_TAG = "services";

export type ServiceRow = {
  id: string;
  slug: string;
  label: string;
  template: string;
  status: "published" | "draft" | "archived";
  data: Record<string, unknown>;
  sort_order: number;
  source: string;
  created_at: string;
  updated_at: string;
};

/** published rows keyed by slug (public client — RLS only returns published) */
const loadPublished = unstable_cache(
  async (): Promise<Record<string, Pick<ServiceRow, "slug" | "label" | "template" | "data" | "updated_at">>> => {
    const { data, error } = await supabasePublic()
      .from("services")
      .select("slug,label,template,data,updated_at")
      .eq("status", "published");
    if (error) throw new Error(error.message);
    return Object.fromEntries((data ?? []).map((r) => [(r as ServiceRow).slug, r as ServiceRow]));
  },
  ["services-published-v1"],
  { tags: [SERVICES_TAG], revalidate: false },
);

/** slugs that exist in the DB but are NOT published (archived / draft) — needs the service key */
const loadHidden = unstable_cache(
  async (): Promise<string[]> => {
    const { supabaseAdmin } = await import("@/lib/supabase/admin");
    const { data, error } = await supabaseAdmin().from("services").select("slug").neq("status", "published");
    if (error) throw new Error(error.message);
    return (data ?? []).map((r) => (r as { slug: string }).slug);
  },
  ["services-hidden-v1"],
  { tags: [SERVICES_TAG], revalidate: false },
);

async function safe<T>(fn: () => Promise<T>, fallback: T): Promise<T> {
  try {
    return await fn();
  } catch (e) {
    // table not created yet / env missing → keep using the .ts files
    if (!/does not exist|schema cache/i.test(String(e)))
      console.error("[services]", e instanceof Error ? e.message : e);
    return fallback;
  }
}

const menuLink = (slug: string) => allServiceLinks.find((s) => s.href === `/services/${slug}`);

export type ResolvedService = {
  slug: string;
  label: string;
  page: ServicePage | null; // null = no content yet (placeholder page)
  source: "db" | "file" | "menu";
};

/** Find a service page for /services/<slug> */
export async function resolveService(slug: string): Promise<ResolvedService | null> {
  const [published, hidden] = await Promise.all([safe(loadPublished, {}), safe(loadHidden, [] as string[])]);

  const row = published[slug];
  if (row) return { slug, label: row.label, page: row.data as unknown as ServicePage, source: "db" };
  if (hidden.includes(slug)) return null; // archived or draft → 404

  const link = menuLink(slug);
  const file = getServicePage(slug);
  if (file)
    return {
      slug,
      label: link?.label ?? (file as { hero?: { title?: string } }).hero?.title ?? slug,
      page: file,
      source: "file",
    };
  if (link) return { slug, label: link.label, page: null, source: "menu" };
  return null;
}

/** Every slug that should be pre-built (menu + database) */
export async function allServiceSlugs(): Promise<string[]> {
  const published = await safe(loadPublished, {});
  return [...new Set([...allServiceLinks.map((s) => s.href.replace("/services/", "")), ...Object.keys(published)])];
}

/** Call after any admin change */
export function bustServices(slugs: string[] = []) {
  (revalidateTag as (tag: string, profile?: string) => void)(SERVICES_TAG, "max");
  for (const s of slugs) revalidatePath(`/services/${s}`);
  revalidatePath("/sitemap.xml");
}
