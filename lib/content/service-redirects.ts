import { unstable_cache } from "next/cache";
import { supabaseAdmin } from "@/lib/supabase/admin";

/** { "purana-slug": "naya-slug" } — sirf published services */
export const getServiceSlugMap = unstable_cache(
  async (): Promise<Record<string, string>> => {
    const { data, error } = await supabaseAdmin()
      .from("services")
      .select("slug, old_slugs")
      .eq("status", "published");
    if (error) return {};
    const map: Record<string, string> = {};
    for (const r of data ?? []) {
      for (const old of (r.old_slugs as string[] | null) ?? []) map[old] = r.slug as string;
    }
    return map;
  },
  ["service-slug-map"],
  { tags: ["services"], revalidate: 86400 },
);