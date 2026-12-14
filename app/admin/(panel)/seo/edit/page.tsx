import { notFound } from "next/navigation";
import SeoEditor from "@/components/admin/seo/SeoEditor";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { SITE_URL } from "@/lib/env";
import { normalizePath, type ImageAlt, type PageSeo } from "@/lib/seo-shared";

// /admin/seo/edit?path=/services/2d-to-3d-cad-conversion-services
export default async function EditSeoPage({ searchParams }: { searchParams: Promise<{ path?: string }> }) {
  const { path: raw } = await searchParams;
  if (!raw) notFound();
  const path = normalizePath(raw);
  const db = supabaseAdmin();

  const [page, images, list, settings] = await Promise.all([
    db.from("page_seo").select("*").eq("path", path).maybeSingle(),
    db.from("image_alts").select("*").eq("page_path", path).order("field"),
    db.from("page_seo").select("path").order("group_name").order("label"),
    db.from("site_settings").select("value").eq("key", "site_url").maybeSingle(),
  ]);
  if (page.error) throw new Error(page.error.message);
  if (!page.data) notFound();

  // previous / next page for "Save & next"
  const paths = ((list.data ?? []) as { path: string }[]).map((r) => r.path);
  const i = paths.indexOf(path);
  const siteUrl = ((settings.data as { value: string | null } | null)?.value || SITE_URL).replace(/\/$/, "");

  return (
    <SeoEditor
      key={path}
      page={page.data as PageSeo}
      images={(images.data ?? []) as ImageAlt[]}
      prevPath={i > 0 ? (paths[i - 1] ?? null) : null}
      nextPath={i >= 0 && i < paths.length - 1 ? (paths[i + 1] ?? null) : null}
      siteUrl={siteUrl}
    />
  );
}
