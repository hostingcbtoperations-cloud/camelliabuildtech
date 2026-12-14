import { NextResponse } from "next/server";
import { dbError, jsonError, requireAdmin } from "@/lib/auth";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { firstIssue, imageAltsSchema } from "@/lib/admin/validation";
import { bustSeoCache, SEO_TAGS } from "@/lib/seo";
import { normalizePath } from "@/lib/seo-shared";

/** PUT /api/admin/seo/alts  { path, alts: [{ src, alt }] } — saves alt texts for one page */
export async function PUT(req: Request) {
  const { res } = await requireAdmin();
  if (res) return res;

  const parsed = imageAltsSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return jsonError(firstIssue(parsed.error));

  const path = normalizePath(parsed.data.path);
  const rows = parsed.data.alts.map((a) => ({ page_path: path, src: a.src, alt: a.alt.trim() || null }));
  if (rows.length === 0) return NextResponse.json({ ok: true });

  const { error } = await supabaseAdmin().from("image_alts").upsert(rows, { onConflict: "page_path,src" });
  if (error) return dbError(error);

  bustSeoCache(SEO_TAGS.alts, path);
  return NextResponse.json({ ok: true });
}
