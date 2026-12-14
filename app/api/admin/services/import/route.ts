import { NextResponse } from "next/server";
import { z } from "zod";
import { dbError, jsonError, requireAdmin } from "@/lib/auth";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { bustServices } from "@/lib/services";
import { allServiceLinks } from "@/lib/content/site";
import { getServicePage } from "@/lib/content/services";

/**
 * POST /api/admin/services/import
 *   {}                         → import every service from lib/content/services/*.ts that isn't in the DB yet
 *   { slugs: ["x"], overwrite: true } → reset these services to the .ts file version
 *
 * Existing DB rows are never touched unless overwrite=true.
 */
const schema = z.object({
  slugs: z.array(z.string().max(200)).max(500).optional(),
  overwrite: z.boolean().optional(),
});

export async function POST(req: Request) {
  const { res } = await requireAdmin();
  if (res) return res;

  const parsed = schema.safeParse(await req.json().catch(() => ({})));
  if (!parsed.success) return jsonError("Invalid request");
  const { slugs, overwrite } = parsed.data;

  // unique menu links (label + slug)
  const links = new Map<string, string>();
  for (const l of allServiceLinks) {
    const slug = l.href.replace("/services/", "");
    if (!links.has(slug)) links.set(slug, l.label);
  }
  const wanted = slugs?.length ? slugs : [...links.keys()];

  const rows = [];
  const noContent: string[] = [];
  for (const slug of wanted) {
    const page = getServicePage(slug);
    if (!page) {
      noContent.push(slug);
      continue;
    }
    const data = JSON.parse(JSON.stringify(page)) as Record<string, unknown>;
    rows.push({
      slug,
      label: links.get(slug) ?? (data.hero as { title?: string } | undefined)?.title ?? slug,
      template: String(data.template ?? "detail"),
      status: "published",
      data,
      source: "imported",
      sort_order: [...links.keys()].indexOf(slug),
    });
  }

  if (!rows.length) return NextResponse.json({ imported: 0, skipped: 0, noContent });

  const db = supabaseAdmin();
  const { data, error } = await db
    .from("services")
    .upsert(rows, { onConflict: "slug", ignoreDuplicates: !overwrite })
    .select("slug");
  if (error) return dbError(error);

  const done = (data ?? []).map((r) => (r as { slug: string }).slug);
  bustServices(done);
  return NextResponse.json({ imported: done.length, skipped: rows.length - done.length, noContent });
}
