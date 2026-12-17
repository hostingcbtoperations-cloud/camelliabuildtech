import "server-only";
import { env, isOwnUrl, urlKey } from "./config";
import { db, dbError } from "./db";
import { inspectUrl, performance, QuotaError, type Inspection } from "./google";
import { checkLivePage, sitemapUrls } from "./site";
import type { Filter, IndexPage, IndexStatus, PerfRow, RankCheck, Summary } from "./types";

const PAGES = "google_index_pages";
const CHECKS = "google_rank_checks";

/* ---------- List ---------- */

export async function listPages(o: { filter: Filter; q?: string; sort: string; page: number; limit: number }) {
  const s = db();
  let query = s.from(PAGES).select("*", { count: "exact" });
  if (o.filter === "noindex") query = query.eq("site_noindex", true);
  else if (o.filter === "top10") query = query.lte("position", 10);
  else if (o.filter !== "all") query = query.eq("status", o.filter);
  if (o.q) query = query.ilike("url", `%${o.q.replace(/[\\%_]/g, "\\$&")}%`);

  if (o.sort === "position") query = query.order("position", { ascending: true, nullsFirst: false });
  else if (o.sort === "clicks") query = query.order("clicks", { ascending: false });
  else if (o.sort === "impressions") query = query.order("impressions", { ascending: false });
  const from = (o.page - 1) * o.limit;
  const { data, count, error } = await query.order("url").range(from, from + o.limit - 1);
  // PGRST103 = asked for a page past the end
  if (error && error.code !== "PGRST103") throw dbError(error);
  return { rows: (data ?? []) as IndexPage[], total: count ?? 0 };
}

export async function getSummary(): Promise<Summary> {
  const s = db();
  const base = () => s.from(PAGES).select("url", { count: "exact", head: true });
  const [total, indexed, notIndexed, unknown, noindex, top10, last] = await Promise.all([
    base(),
    base().eq("status", "indexed"),
    base().eq("status", "not_indexed"),
    base().eq("status", "unknown"),
    base().eq("site_noindex", true),
    base().lte("position", 10),
    s.from(PAGES).select("synced_at").order("synced_at", { ascending: false, nullsFirst: false }).limit(1),
  ]);
  if (last.error) throw dbError(last.error);
  const failed = [total, indexed, notIndexed, unknown, noindex, top10].find((r) => r.error);
  if (failed?.error) throw dbError(failed.error);
  return {
    total: total.count ?? 0,
    indexed: indexed.count ?? 0,
    not_indexed: notIndexed.count ?? 0,
    unknown: unknown.count ?? 0,
    noindex: noindex.count ?? 0,
    top10: top10.count ?? 0,
    lastSync: last.data?.[0]?.synced_at ?? null,
  };
}

/* ---------- Sync: sitemap + Search Console rank ---------- */

/** First dimension value of a Search Console row (page, query or date). */
const first = (keys: string[]) => keys[0] ?? "";

/** Adds up URL variants. Position is averaged by impressions, as Google does. */
function merge(rows: { keys: string[]; clicks: number; impressions: number; position: number }[], keyOf: (k: string[]) => string) {
  const m = new Map<string, PerfRow>();
  for (const r of rows) {
    const key = keyOf(r.keys);
    const p = m.get(key);
    if (!p) m.set(key, { key, clicks: r.clicks, impressions: r.impressions, position: r.position });
    else {
      const total = p.impressions + r.impressions;
      p.position = total ? (p.position * p.impressions + r.position * r.impressions) / total : p.position;
      p.clicks += r.clicks;
      p.impressions = total;
    }
  }
  return m;
}

export async function syncAll() {
  const s = db();
  const [sitemap, current, previous, byQuery] = await Promise.all([
    sitemapUrls(),
    performance({ from: 28, to: 1, dimensions: ["page"] }),
    performance({ from: 56, to: 29, dimensions: ["page"] }),
    performance({ from: 28, to: 1, dimensions: ["page", "query"] }),
  ]);

  const existing: string[] = [];
  for (let i = 0; ; i += 1000) {
    const { data, error } = await s.from(PAGES).select("url").order("url").range(i, i + 999);
    if (error) throw dbError(error);
    existing.push(...data.map((d) => d.url as string));
    if (data.length < 1000) break;
  }

  const own = <T extends { keys: string[] }>(rows: T[]) => rows.filter((r) => isOwnUrl(first(r.keys)));
  const now = merge(own(current), (k) => urlKey(first(k)));
  const before = merge(own(previous), (k) => urlKey(first(k)));

  const top = new Map<string, { query: string; impressions: number; position: number }>();
  const perQuery = merge(own(byQuery), (k) => JSON.stringify([urlKey(first(k)), k[1]]));
  for (const r of Array.from(perQuery.values())) {
    const [page, query] = JSON.parse(r.key) as [string, string];
    const best = top.get(page);
    if (!best || r.impressions > best.impressions) top.set(page, { query, impressions: r.impressions, position: r.position });
  }

  // One row per real page. The sitemap's spelling of a URL wins over variants.
  const pages = new Map<string, { url: string; in_sitemap: boolean }>();
  for (const url of sitemap) if (!pages.has(urlKey(url))) pages.set(urlKey(url), { url, in_sitemap: true });
  for (const url of [...existing, ...own(current).map((r) => first(r.keys).replace(/#.*$/, ""))]) {
    if (!pages.has(urlKey(url))) pages.set(urlKey(url), { url, in_sitemap: false });
  }

  const synced_at = new Date().toISOString();
  const rows = Array.from(pages).map(([key, p]) => ({
    ...p,
    clicks: now.get(key)?.clicks ?? 0,
    impressions: now.get(key)?.impressions ?? 0,
    position: now.get(key)?.position ?? null,
    prev_position: before.get(key)?.position ?? null,
    top_query: top.get(key)?.query ?? null,
    top_query_position: top.get(key)?.position ?? null,
    synced_at,
  }));
  for (let i = 0; i < rows.length; i += 500) {
    const { error } = await s.from(PAGES).upsert(rows.slice(i, i + 500), { onConflict: "url" });
    if (error) throw dbError(error);
  }

  // Drop old spellings (e.g. trailing slash changed) that a current row replaces
  const keep = new Set(rows.map((r) => r.url));
  const stale = existing.filter((u) => !keep.has(u));
  for (let i = 0; i < stale.length; i += 50) {
    const { error } = await s.from(PAGES).delete().in("url", stale.slice(i, i + 50));
    if (error) throw dbError(error);
  }
  return { pages: rows.length, withRank: rows.filter((r) => r.position !== null).length };
}

/* ---------- Inspect: is it in Google's index? ---------- */

const BATCH = 8;

export function toStatus(r: Inspection["indexStatusResult"]): IndexStatus {
  if (r?.verdict === "PASS" || r?.coverageState?.startsWith("Indexed")) return "indexed";
  if (r?.verdict === "NEUTRAL" || r?.verdict === "FAIL") return "not_indexed";
  return "unknown";
}

/**
 * Checks one small batch. Either the given URLs, or the next ones not tried
 * since "before". The browser calls this repeatedly until remaining is 0.
 */
export async function inspectBatch(o: { urls?: string[]; before: string }) {
  const s = db();
  const pending = `attempted_at.is.null,attempted_at.lt.${o.before}`;
  const base = s.from(PAGES).select("url");
  const { data, error } = await (o.urls?.length
    ? base.in("url", o.urls.slice(0, BATCH))
    : base.or(pending).order("attempted_at", { nullsFirst: true }).order("url").limit(BATCH));
  if (error) throw dbError(error);

  let checked = 0;
  let failed = 0;
  let quota: string | null = null;

  const one = async (url: string) => {
    const [google, live] = await Promise.allSettled([inspectUrl(url), checkLivePage(url)]);
    const at = new Date().toISOString();
    const update: Partial<IndexPage> = live.status === "fulfilled" ? { ...live.value } : {};
    if (google.status === "fulfilled") {
      const r = google.value.indexStatusResult;
      Object.assign(update, {
        status: toStatus(r),
        coverage_state: r?.coverageState ?? null,
        indexing_state: r?.indexingState ?? null,
        robots_state: r?.robotsTxtState ?? null,
        fetch_state: r?.pageFetchState ?? null,
        google_canonical: r?.googleCanonical ?? null,
        user_canonical: r?.userCanonical ?? null,
        last_crawl_at: r?.lastCrawlTime ?? null,
        inspection_link: google.value.inspectionResultLink ?? null,
        inspected_at: at,
        attempted_at: at,
        inspect_error: null,
      });
      checked++;
    } else if (google.reason instanceof QuotaError) {
      quota = google.reason.message; // leave attempted_at alone so it is tried next time
    } else {
      // Keep the last known status, only record the error
      update.attempted_at = at;
      update.inspect_error = google.reason instanceof Error ? google.reason.message : "Failed";
      failed++;
    }
    const { error: e } = await s.from(PAGES).update(update).eq("url", url);
    if (e) throw dbError(e);
  };

  const queue = (data ?? []).map((d) => d.url as string);
  while (queue.length && !quota) await Promise.all(queue.splice(0, 4).map(one));

  const left = await s.from(PAGES).select("url", { count: "exact", head: true }).or(pending);
  if (left.error) throw dbError(left.error);
  return { checked, failed, remaining: left.count ?? 0, quota };
}

/* ---------- One page in detail ---------- */

export async function pageDetail(url: string) {
  const { data, error } = await db().from(PAGES).select("*").eq("url", url).maybeSingle();
  if (error) throw dbError(error);
  if (!data) return null;
  const u = new URL(url);
  const path = u.pathname.replace(/\/+$/, "");
  const host = u.hostname.replace(/^www\./, "");
  const pageUrls = ["https://", "https://www."].flatMap((p) =>
    [path, `${path}/`].map((x) => `${p}${host}${x}${u.search}`),
  );
  const [queries, days] = await Promise.all([
    performance({ from: 28, to: 0, dimensions: ["query"], pageUrls, limit: 50 }),
    performance({ from: 14, to: 0, dimensions: ["date"], pageUrls, limit: 50 }),
  ]);
  const flat = (r: (typeof queries)[number]): PerfRow => ({
    key: first(r.keys), clicks: r.clicks, impressions: r.impressions, position: r.position,
  });
  return { page: data as IndexPage, queries: queries.map(flat), days: days.map(flat).reverse() };
}

/* ---------- Live rank: an actual Google search, right now ---------- */

export async function recentChecks(): Promise<RankCheck[]> {
  const { data, error } = await db().from(CHECKS).select("*").order("checked_at", { ascending: false }).limit(20);
  if (error) throw dbError(error);
  return data as RankCheck[];
}

export async function liveRank(keyword: string, country: string, maxPages: number) {
  const key = env("SERPER_API_KEY");
  let seen = 0;
  let found: { position: number; url: string } | null = null;

  // Google gives about 10 results per page, so go page by page and stop early
  for (let page = 1; page <= maxPages && !found; page++) {
    const r = await fetch("https://google.serper.dev/search", {
      method: "POST",
      cache: "no-store",
      signal: AbortSignal.timeout(20_000),
      headers: { "X-API-KEY": key, "Content-Type": "application/json" },
      body: JSON.stringify({ q: keyword, gl: country, hl: "en", page }),
    });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(`Serper: ${j.message ?? `HTTP ${r.status}`}`);
    const organic: { link?: string }[] = j.organic ?? [];
    const i = organic.findIndex((o) => o.link && isOwnUrl(o.link));
    const url = organic[i]?.link;
    if (url) found = { position: seen + i + 1, url };
    seen += organic.length;
    if (!organic.length) break;
  }

  const s = db();
  const prev = await s.from(CHECKS).select("*").eq("keyword", keyword).eq("country", country)
    .order("checked_at", { ascending: false }).limit(1).maybeSingle();
  if (prev.error) throw dbError(prev.error);
  const { data, error } = await s.from(CHECKS)
    .insert({ keyword, country, depth: seen, position: found?.position ?? null, url: found?.url ?? null })
    .select().single();
  if (error) throw dbError(error);
  return { check: data as RankCheck, previous: prev.data as RankCheck | null };
}