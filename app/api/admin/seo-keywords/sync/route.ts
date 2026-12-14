import { NextResponse } from "next/server";
import { z } from "zod";
import { dbError, jsonError, requireAdmin } from "@/lib/auth";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { firstIssue } from "@/lib/admin/validation";
import {
  MAX_KEYWORDS_PER_REQUEST,
  normalizeKeyword,
  normalizePath,
  splitKeywords,
} from "@/lib/admin/seo-keywords";
import { revalidateKeywordTarget } from "@/lib/seo/keywords";

const syncSchema = z.object({
  target_type: z.enum(["page", "blog"]),
  target: z.string().trim().min(1).max(300),
  keywords: z.array(z.string()).max(MAX_KEYWORDS_PER_REQUEST),
  primary: z.string().nullable().optional(),
});

/**
 * PUT /api/admin/seo-keywords/sync
 * Replaces the whole keyword list of one page / post (used by the SEO editor).
 *   { target_type, target, keywords: string[], primary: string | null }
 * Existing keywords keep their search volume / difficulty / notes.
 */
export async function PUT(req: Request) {
  const { res } = await requireAdmin();
  if (res) return res;

  const parsed = syncSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return jsonError(firstIssue(parsed.error));

  const { target_type } = parsed.data;
  const target = target_type === "page" ? normalizePath(parsed.data.target) : parsed.data.target.trim();
  const wanted = splitKeywords(parsed.data.keywords);
  const primaryRaw = parsed.data.primary ? normalizeKeyword(parsed.data.primary) : null;
  const primary = primaryRaw && wanted.includes(primaryRaw) ? primaryRaw : null;

  const db = supabaseAdmin();

  const { data: existing, error: readErr } = await db
    .from("seo_keywords")
    .select("id,keyword")
    .eq("target_type", target_type)
    .eq("target", target);
  if (readErr) return dbError(readErr);

  const have = new Map((existing ?? []).map((r: { id: string; keyword: string }) => [r.keyword, r.id]));

  // 1) delete removed keywords
  const removeIds = [...have.entries()].filter(([k]) => !wanted.includes(k)).map(([, id]) => id);
  if (removeIds.length) {
    const { error } = await db.from("seo_keywords").delete().in("id", removeIds);
    if (error) return dbError(error);
  }

  // 2) clear primary (before inserting / setting a new one)
  {
    const { error } = await db
      .from("seo_keywords")
      .update({ is_primary: false })
      .eq("target_type", target_type)
      .eq("target", target)
      .eq("is_primary", true);
    if (error) return dbError(error);
  }

  // 3) insert new keywords
  const toAdd = wanted.filter((k) => !have.has(k));
  if (toAdd.length) {
    const { error } = await db
      .from("seo_keywords")
      .upsert(
        toAdd.map((keyword) => ({ target_type, target, keyword, is_primary: false })),
        { onConflict: "target_type,target,keyword", ignoreDuplicates: true },
      );
    if (error) return dbError(error);
  }

  // 4) set primary
  if (primary) {
    const { error } = await db
      .from("seo_keywords")
      .update({ is_primary: true })
      .eq("target_type", target_type)
      .eq("target", target)
      .eq("keyword", primary);
    if (error) return dbError(error);
  }

  revalidateKeywordTarget(target_type, target);

  const { data, error } = await db
    .from("seo_keywords")
    .select("*")
    .eq("target_type", target_type)
    .eq("target", target)
    .order("is_primary", { ascending: false })
    .order("keyword", { ascending: true });
  if (error) return dbError(error);

  return NextResponse.json({ data });
}