import { NextResponse } from "next/server";
import { dbError, jsonError, requireAdmin } from "@/lib/auth";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { firstIssue } from "@/lib/admin/validation";
import { KeywordTargetType, keywordUpdateSchema, MAX_KEYWORD_LENGTH, normalizeKeyword } from "@/lib/admin/seo-keywords";
import { revalidateKeywordTarget } from "@/lib/seo/keywords";
 

type Ctx = { params: Promise<{ id: string }> };

/** PATCH /api/admin/seo-keywords/:id — edit keyword, primary flag, metrics, notes */
export async function PATCH(req: Request, { params }: Ctx) {
  const { res } = await requireAdmin();
  if (res) return res;
  const { id } = await params;

  const parsed = keywordUpdateSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return jsonError(firstIssue(parsed.error));
  const input = parsed.data;

  const db = supabaseAdmin();
  const { data: current, error: findErr } = await db
    .from("seo_keywords")
    .select("id,target_type,target")
    .eq("id", id)
    .maybeSingle();
  if (findErr) return dbError(findErr);
  if (!current) return jsonError("Keyword not found");

  const patch: Record<string, unknown> = {};
  if (input.keyword !== undefined) {
    const k = normalizeKeyword(input.keyword);
    if (!k) return jsonError("Keyword cannot be empty");
    if (k.length > MAX_KEYWORD_LENGTH) return jsonError("Keyword is too long");
    patch.keyword = k;
  }
  if (input.search_volume !== undefined) patch.search_volume = input.search_volume;
  if (input.difficulty !== undefined) patch.difficulty = input.difficulty;
  if (input.notes !== undefined) patch.notes = input.notes || null;
  if (input.is_primary !== undefined) {
    patch.is_primary = input.is_primary;
    if (input.is_primary) {
      const clear = await db
        .from("seo_keywords")
        .update({ is_primary: false })
        .eq("target_type", current.target_type)
        .eq("target", current.target)
        .neq("id", id);
      if (clear.error) return dbError(clear.error);
    }
  }
  if (Object.keys(patch).length === 0) return jsonError("Nothing to update");

  const { data, error } = await db.from("seo_keywords").update(patch).eq("id", id).select("*").single();
  if (error) {
    if (error.code === "23505") return jsonError("This keyword already exists for this page");
    return dbError(error);
  }

  revalidateKeywordTarget(current.target_type as KeywordTargetType, current.target);
  return NextResponse.json({ data });
}

/** DELETE /api/admin/seo-keywords/:id */
export async function DELETE(_req: Request, { params }: Ctx) {
  const { res } = await requireAdmin();
  if (res) return res;
  const { id } = await params;

  const { data, error } = await supabaseAdmin()
    .from("seo_keywords")
    .delete()
    .eq("id", id)
    .select("target_type,target")
    .maybeSingle();
  if (error) return dbError(error);
  if (!data) return jsonError("Keyword not found");

  revalidateKeywordTarget(data.target_type as KeywordTargetType, data.target);
  return NextResponse.json({ ok: true });
}
