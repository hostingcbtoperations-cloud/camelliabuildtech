import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { dbError, jsonError, requireAdmin } from "@/lib/auth";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { bustServices } from "@/lib/services";
import { allServiceLinks } from "@/lib/content/site";
import { getServicePage } from "@/lib/content/services";

const slugRe = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/**
 * GET /api/admin/services → all services in the DB + services that still live only in .ts files
 */
export async function GET(_req: NextRequest) {
  const { res } = await requireAdmin();
  if (res) return res;

  const { data, error } = await supabaseAdmin()
    .from("services")
    .select("id,slug,label,template,status,source,sort_order,updated_at")
    .order("label");
  if (error) return dbError(error);

  const inDb = new Set((data ?? []).map((r) => (r as { slug: string }).slug));
  const seen = new Set<string>();
  const notImported = allServiceLinks
    .map((l) => ({ slug: l.href.replace("/services/", ""), label: l.label }))
    .filter((l) => {
      if (seen.has(l.slug) || inDb.has(l.slug)) return false;
      seen.add(l.slug);
      return true;
    })
    .map((l) => ({ ...l, hasContent: !!getServicePage(l.slug) }));

  return NextResponse.json({ data, notImported });
}

/**
 * POST /api/admin/services — create a new service
 *   { label, slug, copyFrom: "<existing slug>" }  → copies that page's content & design
 */
const createSchema = z.object({
  label: z.string({ error: "Service name is required" }).trim().min(2, "Service name is required").max(150),
  slug: z
    .string({ error: "URL slug is required" })
    .trim()
    .min(3, "URL slug is too short")
    .max(150)
    .regex(slugRe, "Slug can only contain lowercase letters, numbers and hyphens"),
  copyFrom: z
    .string({ error: "Choose a service to copy the design from" })
    .min(1, "Choose a service to copy the design from"),
  status: z.enum(["published", "draft"]).optional(),
});

export async function POST(req: Request) {
  const { res } = await requireAdmin();
  if (res) return res;

  const parsed = createSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return jsonError(parsed.error.issues[0]?.message ?? "Invalid data");
  const { label, slug, copyFrom, status } = parsed.data;
  const db = supabaseAdmin();

  // source content: DB row first, else the .ts file
  const { data: srcRow } = await db.from("services").select("template,data").eq("slug", copyFrom).maybeSingle();
  const srcData =
    (srcRow as { data: Record<string, unknown> } | null)?.data ??
    (getServicePage(copyFrom) as unknown as Record<string, unknown> | undefined);
  if (!srcData) return jsonError("The service to copy from has no content");

  const data = structuredClone(srcData) as Record<string, unknown>;
  data.slug = slug;
  if (data.hero && typeof data.hero === "object") (data.hero as Record<string, unknown>).title = label;
  if (data.seo && typeof data.seo === "object") (data.seo as Record<string, unknown>).title = label;

  const { data: row, error } = await db
    .from("services")
    .insert({
      slug,
      label,
      template: String(data.template ?? (srcRow as { template?: string } | null)?.template ?? "detail"),
      status: status ?? "draft",
      data,
      source: "admin",
    })
    .select("id,slug")
    .single();
  if (error) {
    if (error.code === "23505") return jsonError("A service with this URL already exists.", 409);
    return dbError(error);
  }

  bustServices([slug]);
  return NextResponse.json({ data: row }, { status: 201 });
}
