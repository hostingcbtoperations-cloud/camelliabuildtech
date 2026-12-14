import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { dbError, jsonError, requireAdmin } from "@/lib/auth";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { bustServices } from "@/lib/services";

type Ctx = { params: Promise<{ id: string }> };

/** GET /api/admin/services/:id */
export async function GET(_req: Request, { params }: Ctx) {
  const { res } = await requireAdmin();
  if (res) return res;
  const { id } = await params;
  const { data, error } = await supabaseAdmin().from("services").select("*").eq("id", id).maybeSingle();
  if (error) return dbError(error);
  if (!data) return jsonError("Service not found", 404);
  return NextResponse.json({ data });
}

/** PATCH /api/admin/services/:id  { label?, slug?, status?, data? } */
const patchSchema = z.object({
  label: z.string().trim().min(2).max(150).optional(),
  slug: z
    .string()
    .trim()
    .min(3)
    .max(150)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug can only contain lowercase letters, numbers and hyphens")
    .optional(),
  status: z.enum(["published", "draft", "archived"]).optional(),
  data: z.record(z.string(), z.unknown()).optional(),
});

export async function PATCH(req: Request, { params }: Ctx) {
  const { res } = await requireAdmin();
  if (res) return res;
  const { id } = await params;

  const parsed = patchSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return jsonError(parsed.error.issues[0]?.message ?? "Invalid data");
  const patch = parsed.data;
  if (JSON.stringify(patch.data ?? {}).length > 1_500_000) return jsonError("Content is too large");

  const db = supabaseAdmin();
  const { data: before } = await db.from("services").select("slug").eq("id", id).maybeSingle();
  if (!before) return jsonError("Service not found", 404);
  const oldSlug = (before as { slug: string }).slug;

  // keep data.slug in sync with the row
  if (patch.data) patch.data.slug = patch.slug ?? oldSlug;

  const { data, error } = await db.from("services").update(patch).eq("id", id).select("*").single();
  if (error) {
    if (error.code === "23505") return jsonError("Another service already uses this URL.", 409);
    return dbError(error);
  }

  // slug changed → move its SEO entry too
  if (patch.slug && patch.slug !== oldSlug) {
    await db
      .from("page_seo")
      .update({ path: `/services/${patch.slug}` })
      .eq("path", `/services/${oldSlug}`);
    await db
      .from("image_alts")
      .update({ page_path: `/services/${patch.slug}` })
      .eq("page_path", `/services/${oldSlug}`);
  }

  bustServices([oldSlug, (data as { slug: string }).slug]);
  return NextResponse.json({ data });
}

/**
 * DELETE /api/admin/services/:id          → archive (hidden from the website, can be restored)
 * DELETE /api/admin/services/:id?hard=1   → delete permanently
 *   (if a .ts file exists for the slug, the old file version shows again)
 */
export async function DELETE(req: NextRequest, { params }: Ctx) {
  const { res } = await requireAdmin();
  if (res) return res;
  const { id } = await params;
  const db = supabaseAdmin();

  const hard = req.nextUrl.searchParams.get("hard") === "1";
  const q = hard
    ? db.from("services").delete().eq("id", id).select("slug").maybeSingle()
    : db.from("services").update({ status: "archived" }).eq("id", id).select("slug").maybeSingle();
  const { data, error } = await q;
  if (error) return dbError(error);
  if (!data) return jsonError("Service not found", 404);

  bustServices([(data as { slug: string }).slug]);
  return NextResponse.json({ ok: true, archived: !hard });
}
