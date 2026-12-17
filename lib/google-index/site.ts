import "server-only";
import { env, isOwnUrl } from "./config";

const UA = "Mozilla/5.0 (compatible; AdminIndexChecker/1.0)";
const MAX_URLS = 5000;

const get = (url: string, redirect: RequestRedirect) =>
  fetch(url, { cache: "no-store", redirect, headers: { "User-Agent": UA }, signal: AbortSignal.timeout(15_000) });

const locs = (xml: string) =>
  Array.from(xml.matchAll(/<loc>\s*(?:<!\[CDATA\[)?\s*([^<\]]+?)\s*(?:\]\]>)?\s*<\/loc>/gi)).map((m) =>
    (m[1] ?? "").replace(/&amp;/g, "&"),
  );

/** All page URLs from sitemap.xml (a sitemap index is followed one level). */
export async function sitemapUrls(): Promise<string[]> {
  const read = async (url: string) => {
    const r = await get(url, "follow");
    if (!r.ok) throw new Error(`Sitemap ${url} returned HTTP ${r.status}`);
    return r.text();
  };
  const root = await read(env("GSC_SITEMAP_URL"));
  let urls = locs(root);
  if (/<sitemapindex/i.test(root)) {
    const children = urls.filter(isOwnUrl);
    urls = [];
    for (const child of children) urls.push(...locs(await read(child)));
  }
  const own = Array.from(new Set(urls.filter(isOwnUrl))).slice(0, MAX_URLS);
  if (!own.length) throw new Error("Sitemap has no URLs on your domain. Check GSC_SITEMAP_URL and the domain used inside sitemap.xml.");
  return own;
}

const VALUE_RULES = /^(max-snippet|max-image-preview|max-video-preview|unavailable_after)$/;

/** X-Robots-Tag, respecting "otherbot: noindex" which does not apply to Google. */
export function headerNoindex(header: string | null): boolean {
  let applies = true;
  for (const part of (header ?? "").toLowerCase().split(",")) {
    let rule = part.trim();
    const m = rule.match(/^([\w-]+)\s*:\s*(.*)$/);
    const [, agent = "", rest = ""] = m ?? [];
    if (agent && !VALUE_RULES.test(agent)) {
      applies = agent === "googlebot";
      rule = rest.trim();
    }
    if (applies && (rule === "noindex" || rule === "none")) return true;
  }
  return false;
}

export function htmlNoindex(html: string): boolean {
  const clean = html.replace(/<!--[\s\S]*?-->/g, "").replace(/<script[\s\S]*?<\/script>/gi, "");
  return (clean.match(/<meta\b[^>]*>/gi) ?? []).some(
    (tag) =>
      /\bname\s*=\s*["']?(robots|googlebot)["'\s/>]/i.test(tag) &&
      /\bcontent\s*=\s*(["'])[^"']*\b(noindex|none)\b[^"']*\1/i.test(tag),
  );
}

/** What our own page says right now, independent of what Google last saw. */
export async function checkLivePage(url: string): Promise<{ site_noindex: boolean | null; http_status: number | null }> {
  try {
    const r = await get(url, "manual");
    if (r.status !== 200) return { site_noindex: null, http_status: r.status };
    return {
      site_noindex: headerNoindex(r.headers.get("x-robots-tag")) || htmlNoindex(await r.text()),
      http_status: 200,
    };
  } catch {
    return { site_noindex: null, http_status: null };
  }
}