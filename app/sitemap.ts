import type { MetadataRoute } from "next";
import { getAllPageSeo, getSiteSettings, getSiteUrl, isSameSite, seoPath } from "@/lib/seo";
import { getPublishedBlogs } from "@/lib/blogs";

/* -------------------------------------------------------------------------- */
/*  /sitemap.xml — built from Admin → SEO                                      */
/*   • every page with "Index" ON and "Include in sitemap" ON                 */
/*   • every published blog post                                              */
/*   • extra URLs from Admin → SEO → Site settings                            */
/*  Each URL appears only once ("/a", "/a/", "/a?x" and full URLs are merged). */
/* -------------------------------------------------------------------------- */

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [pages, settings, base, blogs] = await Promise.all([
    getAllPageSeo(),
    getSiteSettings(),
    getSiteUrl(),
    getPublishedBlogs({ limit: 1000 }),
  ]);

  // one URL format for this site: https://www.site.com/path (no trailing slash, no query)
  // URLs with or without www are treated as the same site and rewritten to www
  const abs = (p: string) => (isSameSite(p, base) ? `${base}${seoPath(p) === "/" ? "/" : seoPath(p)}` : p.trim());

  const byUrl = new Map<string, MetadataRoute.Sitemap[number]>();
  const blocked = new Set<string>(); // pages marked noindex / not in sitemap

  const add = (entry: MetadataRoute.Sitemap[number]) => {
    if (blocked.has(entry.url) || byUrl.has(entry.url)) return;
    byUrl.set(entry.url, entry);
  };

  // 1) pages from Admin → SEO
  for (const p of Object.values(pages)) {
    const url = abs(p.path);
    if (!p.in_sitemap || !p.robots_index) {
      blocked.add(url);
      continue;
    }
    // a canonical pointing elsewhere means this URL isn't the main one
    if (p.canonical && abs(p.canonical) !== url) continue;
    add({
      url,
      lastModified: p.updated_at ?? undefined,
      changeFrequency: p.sitemap_changefreq ?? "monthly",
      priority: Number.isFinite(Number(p.sitemap_priority)) ? Number(p.sitemap_priority) : 0.5,
    });
  }

  // 2) home page (only if the admin hasn't hidden it and it isn't already added)
  add({ url: abs("/"), changeFrequency: "weekly", priority: 1 });

  // 3) blog posts not already registered in Admin → SEO
  for (const b of blogs) {
    add({ url: abs(`/blog/${b.slug}`), lastModified: b.updated_at, changeFrequency: "monthly", priority: 0.6 });
  }

  // 4) extra URLs from site settings
  for (const line of (settings.sitemap_extra_urls ?? "").split("\n")) {
    const url = line.trim();
    if (url && !url.startsWith("#")) add({ url: abs(url), changeFrequency: "monthly", priority: 0.5 });
  }

  return [...byUrl.values()];
}