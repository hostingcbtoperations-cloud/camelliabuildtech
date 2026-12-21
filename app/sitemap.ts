import type { MetadataRoute } from "next";
import { getAllPageSeo, getSiteSettings, getSiteUrl, isSameSite, seoPath } from "@/lib/seo";
import { getPublishedBlogs } from "@/lib/blogs";

export const revalidate = false;
export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [pages, settings, base, blogs] = await Promise.all([
    getAllPageSeo(),
    getSiteSettings(),
    getSiteUrl(),
    getPublishedBlogs({ limit: 1000 }),
  ]);

  // Use one URL format for this site.
  const abs = (p: string) =>
    isSameSite(p, base) ? `${base}${seoPath(p) === "/" ? "/" : seoPath(p)}` : p.trim();

  const byUrl = new Map<string, MetadataRoute.Sitemap[number]>();
  const blocked = new Set<string>();

  const add = (entry: MetadataRoute.Sitemap[number]) => {
    if (blocked.has(entry.url) || byUrl.has(entry.url)) return;
    byUrl.set(entry.url, entry);
  };

  for (const p of Object.values(pages)) {
    const url = abs(p.path);
    if (!p.in_sitemap || !p.robots_index) {
      blocked.add(url);
      continue;
    }
    if (p.canonical && abs(p.canonical) !== url) continue;
    add({
      url,
      lastModified: p.updated_at ?? undefined,
      changeFrequency: p.sitemap_changefreq ?? "monthly",
      priority: Number.isFinite(Number(p.sitemap_priority)) ? Number(p.sitemap_priority) : 0.5,
    });
  }

  add({ url: abs("/"), changeFrequency: "weekly", priority: 1 });

  for (const b of blogs) {
    add({ url: abs(`/blog/${b.slug}`), lastModified: b.updated_at, changeFrequency: "monthly", priority: 0.6 });
  }

  for (const line of (settings.sitemap_extra_urls ?? "").split("\n")) {
    const url = line.trim();
    if (url && !url.startsWith("#")) add({ url: abs(url), changeFrequency: "monthly", priority: 0.5 });
  }

  return [...byUrl.values()];
}
