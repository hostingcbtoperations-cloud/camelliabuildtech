import { NextResponse } from "next/server";
import { dbError, jsonError, requireAdmin } from "@/lib/auth";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { firstIssue, settingsSchema } from "@/lib/admin/validation";
import { bustSeoCache, SEO_TAGS } from "@/lib/seo";
import { revalidatePath } from "next/cache";

/** GET /api/admin/settings → { site_url, head_code, ... } */
export async function GET() {
  const { res } = await requireAdmin();
  if (res) return res;
  const { data, error } = await supabaseAdmin().from("site_settings").select("key,value");
  if (error) return dbError(error);
  return NextResponse.json({
    data: Object.fromEntries((data as { key: string; value: string | null }[]).map((r) => [r.key, r.value ?? ""])),
  });
}

/** PUT /api/admin/settings  { head_code?, robots_txt?, ... } — only the keys you send are saved */
export async function PUT(req: Request) {
  const { res } = await requireAdmin();
  if (res) return res;

  const parsed = settingsSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return jsonError(firstIssue(parsed.error));

  const rows = Object.entries(parsed.data)
    .filter(([, v]) => v !== undefined)
    .map(([key, value]) => ({ key, value: (value as string).trim() || null }));
  if (rows.length === 0) return jsonError("Nothing to save");

  const { error } = await supabaseAdmin().from("site_settings").upsert(rows, { onConflict: "key" });
  if (error) return dbError(error);

  bustSeoCache(SEO_TAGS.settings);
  revalidatePath("/", "layout"); // tracking codes on every page
  revalidatePath("/sitemap.xml");
  revalidatePath("/robots.txt");
  return NextResponse.json({ ok: true });
}
