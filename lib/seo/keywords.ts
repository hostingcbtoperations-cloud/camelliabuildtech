import { cache } from "react";
import { revalidatePath } from "next/cache";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { bustSeoCache, SEO_TAGS } from "@/lib/seo";
import type { KeywordTargetType } from "@/lib/admin/seo-keywords";

/**
 * Keywords for one page / post, primary first (uncached, direct from DB).
 * Public pages don't need this: buildMetadata() adds keywords automatically
 * (use getPageKeywords() from "@/lib/seo" for the cached version).
 */
export const getSeoKeywords = cache(
  async (targetType: KeywordTargetType, target: string): Promise<string[]> => {
    const { data, error } = await supabaseAdmin()
      .from("seo_keywords")
      .select("keyword")
      .eq("target_type", targetType)
      .eq("target", target)
      .order("is_primary", { ascending: false })
      .order("keyword", { ascending: true });

    if (error) {
      console.error("[seo_keywords]", error.message);
      return [];
    }
    return (data ?? []).map((r: { keyword: string }) => r.keyword);
  },
);

/** The primary keyword, or null. */
export async function getPrimaryKeyword(
  targetType: KeywordTargetType,
  target: string,
): Promise<string | null> {
  const { data } = await supabaseAdmin()
    .from("seo_keywords")
    .select("keyword")
    .eq("target_type", targetType)
    .eq("target", target)
    .eq("is_primary", true)
    .maybeSingle();
  return (data as { keyword: string } | null)?.keyword ?? null;
}

/** Refresh cached keywords + pages after an admin change. */
export function revalidateKeywordTarget(targetType: KeywordTargetType, target: string) {
  try {
    bustSeoCache(SEO_TAGS.keywords, targetType === "page" ? target : undefined);
    if (targetType === "blog") revalidatePath("/blog/[slug]", "page");
  } catch {
    /* revalidation is best-effort */
  }
}