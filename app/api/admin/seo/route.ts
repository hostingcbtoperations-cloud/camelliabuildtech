import { NextResponse, type NextRequest } from "next/server";
import { dbError, jsonError, requireAdmin } from "@/lib/auth";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { firstIssue, seoPageSchema, seoUpsertSchema } from "@/lib/admin/validation";
import { bustSeoCache, SEO_TAGS } from "@/lib/seo";
import { groupForPath, normalizePath } from "@/lib/seo-shared";

/** "" → null for text columns so the page falls back to its default */
function clean(data: Record<string, unknown>) {
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(data)) {
    if (v === undefined || k === "path") continue;
    out[k] = typeof v === "string" && v.trim() === "" ? null : v;
  }
  return out;
}

/**
 * GET /api/admin/seo            → all pages (list view)
 * GET /api/admin/seo?path=/x    → one page + its images
 */
export async function GET(req: NextRequest) {
  const { res } = await requireAdmin();
  if (res) return res;
  const db = supabaseAdmin();
  const path = req.nextUrl.searchParams.get("path");

  if (path) {
    const p = normalizePath(path);
    const [page, images] = await Promise.all([
      db.from("page_seo").select("*").eq("path", p).maybeSingle(),
      db.from("image_alts").select("*").eq("page_path", p).order("field"),
    ]);
    if (page.error) return dbError(page.error);
    if (!page.data) return jsonError("Page not found", 404);
    return NextResponse.json({ data: page.data, images: images.data ?? [] });
  }

  const [pages, alts] = await Promise.all([
    db
      .from("page_seo")
      .select(
        "path,label,group_name,title,description,default_title,default_description,canonical,robots_index,robots_follow,og_image,schema_json,in_sitemap,updated_at",
      )
      .order("group_name")
      .order("label"),
    db.from("image_alts").select("page_path,alt,default_alt"),
  ]);
  if (pages.error) return dbError(pages.error);

  // images without alt text per page (for the "missing alt" badge)
  const missingAlts: Record<string, number> = {};
  for (const a of (alts.data ?? []) as { page_path: string; alt: string | null; default_alt: string | null }[]) {
    if (!a.alt && !a.default_alt) missingAlts[a.page_path] = (missingAlts[a.page_path] ?? 0) + 1;
  }

  return NextResponse.json({ data: pages.data, missingAlts });
}

/** POST /api/admin/seo — add a page by hand (e.g. /about, /contact) */
export async function POST(req: Request) {
  const { res } = await requireAdmin();
  if (res) return res;

  const parsed = seoPageSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return jsonError(firstIssue(parsed.error));

  const path = normalizePath(parsed.data.path);
  const row = { ...clean(parsed.data), path, group_name: groupForPath(path), label: parsed.data.label || path };

  const { data, error } = await supabaseAdmin().from("page_seo").insert(row).select("*").single();
  if (error) {
    if (error.code === "23505") return jsonError("This page already exists in the SEO list.", 409);
    return dbError(error);
  }
  bustSeoCache(SEO_TAGS.pages, path);
  return NextResponse.json({ data }, { status: 201 });
}

/** PATCH /api/admin/seo — update one page  { path, ...fields } */
export async function PATCH(req: Request) {
  const { res } = await requireAdmin();
  if (res) return res;

  const parsed = seoPageSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return jsonError(firstIssue(parsed.error));

  const path = normalizePath(parsed.data.path);
  const row = clean(parsed.data);
  if (Object.keys(row).length === 0) return jsonError("Nothing to update");

  const { data, error } = await supabaseAdmin().from("page_seo").update(row).eq("path", path).select("*").maybeSingle();
  if (error) return dbError(error);
  if (!data) return jsonError("Page not found", 404);

  bustSeoCache(SEO_TAGS.pages, path); // page + sitemap refresh right away
  bustSeoCache(SEO_TAGS.pages, "/sitemap.xml");
  return NextResponse.json({ data });
}

/** DELETE /api/admin/seo?path=/x — removes the SEO entry (page falls back to code defaults) */
export async function DELETE(req: NextRequest) {
  const { res } = await requireAdmin();
  if (res) return res;
  const path = normalizePath(req.nextUrl.searchParams.get("path") ?? "");
  if (path === "/" && !req.nextUrl.searchParams.get("path")) return jsonError("Missing ?path=");

  const db = supabaseAdmin();
  await db.from("image_alts").delete().eq("page_path", path);
  const { error } = await db.from("page_seo").delete().eq("path", path);
  if (error) return dbError(error);

  bustSeoCache(SEO_TAGS.pages, path);
  bustSeoCache(SEO_TAGS.alts);
  return NextResponse.json({ ok: true });
}

/**
 * PUT /api/admin/seo — create OR update one page (used by the blog editor)
 *   { path, from_path?, label?, group_name?, default_title?, ...seo fields }
 */
export async function PUT(req: Request) {
  const { res } = await requireAdmin();
  if (res) return res;

  const parsed = seoUpsertSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return jsonError(firstIssue(parsed.error));

  const { from_path, ...rest } = parsed.data;
  const path = normalizePath(rest.path);
  const db = supabaseAdmin();

  // slug changed → move the existing SEO entry (and its images) to the new path
  if (from_path && normalizePath(from_path) !== path) {
    const old = normalizePath(from_path);
    const { data: clash } = await db.from("page_seo").select("path").eq("path", path).maybeSingle();
    if (!clash) {
      await db.from("page_seo").update({ path }).eq("path", old);
      await db.from("image_alts").update({ page_path: path }).eq("page_path", old);
    } else {
      await db.from("page_seo").delete().eq("path", old);
    }
    bustSeoCache(SEO_TAGS.pages, old);
  }

  const row = { ...clean(rest), path, group_name: rest.group_name || groupForPath(path) };
  const { data, error } = await db.from("page_seo").upsert(row, { onConflict: "path" }).select("*").single();
  if (error) return dbError(error);

  bustSeoCache(SEO_TAGS.pages, path);
  bustSeoCache(SEO_TAGS.pages, "/sitemap.xml");
  return NextResponse.json({ data });
}
