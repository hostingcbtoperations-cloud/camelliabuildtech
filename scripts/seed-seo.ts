/* -------------------------------------------------------------------------- */
/*  Registers ALL your pages in the SEO admin in one go.                       */
/*                                                                            */
/*    npx tsx scripts/seed-seo.ts                                             */
/*                                                                            */
/*  • Reads every service from allServiceLinks + getServicePage (your .ts files)*/
/*  • Saves their default title / description / images as "defaults"         */
/*  • NEVER overwrites what you already edited in the admin                   */
/*  • Safe to run again whenever you add new service files                    */
/* -------------------------------------------------------------------------- */
import { createClient } from "@supabase/supabase-js";
import { allServiceLinks } from "@/lib/content/site";
import { getServicePage } from "@/lib/content/services";
import { collectImages, firstImage, groupForPath, normalizePath } from "@/lib/seo-shared";

// load .env.local (Node 20.12+)
try {
  process.loadEnvFile(".env.local");
} catch {
  /* env already set */
}


const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !key) {
  console.error("✖ Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in .env.local");
  process.exit(1);
}
const db = createClient(url, key, { auth: { persistSession: false } });

/* Other site pages to list in the admin (defaults come from the pages themselves on first visit) */
const STATIC_PAGES: { path: string; label: string }[] = [
  { path: "/", label: "Home" },
  { path: "/about", label: "About" },
  { path: "/services", label: "Services" },
  { path: "/blog", label: "Blog" },
  { path: "/insights", label: "Insights" },
  { path: "/contact", label: "Contact" },
];

type Row = {
  path: string;
  label: string;
  group_name: string;
  default_title: string | null;
  default_description: string | null;
  default_og_image: string | null;
};

async function main() {
  const rows = new Map<string, Row>();
  const images: { page_path: string; src: string; field: string; default_alt: string | null }[] = [];

  for (const p of STATIC_PAGES) {
    rows.set(p.path, {
      path: p.path,
      label: p.label,
      group_name: "Pages",
      default_title: null,
      default_description: null,
      default_og_image: null,
    });
  }

  for (const link of allServiceLinks) {
    const path = normalizePath(link.href);
    if (rows.has(path)) continue;
    const slug = path.replace("/services/", "");
    const page = getServicePage(slug);

    rows.set(path, {
      path,
      label: link.label,
      group_name: groupForPath(path),
      default_title: page?.seo.title ?? link.label,
      default_description: page?.seo.description ?? null,
      default_og_image: page ? firstImage((page as { hero?: unknown }).hero) : null,
    });

    if (page) {
      for (const img of collectImages(page)) {
        images.push({ page_path: path, src: img.src, field: img.field, default_alt: img.alt });
      }
    }
  }

  const list = [...rows.values()];

  // 1) insert new pages (existing ones untouched)
  const ins = await db.from("page_seo").upsert(list, { onConflict: "path", ignoreDuplicates: true });
  if (ins.error) throw ins.error;

  // 2) refresh the code defaults + labels on existing pages (admin overrides are other columns)
  for (const r of list) {
    const { error } = await db
      .from("page_seo")
      .update({
        label: r.label,
        default_title: r.default_title,
        default_description: r.default_description,
        default_og_image: r.default_og_image,
      })
      .eq("path", r.path);
    if (error) throw error;
  }

  // 3) images (new ones only — saved alt texts stay)
  for (let i = 0; i < images.length; i += 500) {
    const { error } = await db
      .from("image_alts")
      .upsert(images.slice(i, i + 500), { onConflict: "page_path,src", ignoreDuplicates: true });
    if (error) throw error;
  }

  const withContent = list.filter((r) => r.default_description).length;
  console.log(`✔ ${list.length} pages registered (${withContent} with SEO content from .ts files)`);
  console.log(`✔ ${images.length} images registered for alt text`);
}

main().catch((e) => {
  console.error("✖ Seed failed:", e.message ?? e);
  if (/page_seo|image_alts/.test(String(e.message))) console.error("  → Run supabase/002_seo.sql first.");
  process.exit(1);
});
