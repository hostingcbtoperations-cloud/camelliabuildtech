import { NextResponse } from "next/server";
import { dbError, jsonError, requireAdmin } from "@/lib/auth";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { normalizePath } from "@/lib/admin/seo-keywords";

/**
 * GET /api/admin/seo-keywords/list?type=page&target=/services/xyz
 * Ek page / blog post ke saare keywords — SEO editor isse load karta hai.
 *   -> { data: [{ id, keyword, is_primary, ... }] }
 *
 * Alag file isliye: ../route.ts me pehle se jo POST / PUT / DELETE hain
 * (Keywords page ke liye) unhe chhedna na pade.
 */
export async function GET(req: Request) {
  const { res } = await requireAdmin();
  if (res) return res;

  const sp = new URL(req.url).searchParams;
  const target_type = (sp.get("type") ?? sp.get("target_type") ?? "page").trim();
  const rawTarget = (sp.get("target") ?? "").trim();

  if (target_type !== "page" && target_type !== "blog") {
    return jsonError("type must be 'page' or 'blog'");
  }
  if (!rawTarget) return jsonError("target is required");

  // sync route jaisa hi normalize — save aur load dono same target dhundhte hain
  const target = target_type === "page" ? normalizePath(rawTarget) : rawTarget;

  const { data, error } = await supabaseAdmin()
    .from("seo_keywords")
    .select("*")
    .eq("target_type", target_type)
    .eq("target", target)
    .order("is_primary", { ascending: false })
    .order("keyword", { ascending: true });
  if (error) return dbError(error);

  return NextResponse.json({ data: data ?? [] });
}