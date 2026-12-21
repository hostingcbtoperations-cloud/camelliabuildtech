import "server-only";
import type { Metadata } from "next";
import { cache } from "react";
import { revalidatePath, revalidateTag, unstable_cache } from "next/cache";
import { supabasePublic } from "@/lib/supabase/public";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { SITE_URL } from "@/lib/env";
import {
  groupForPath,
  normalizePath,
  type ImageAlt,
  type PageSeo,
  type SiteSettings,
} from "@/lib/seo-shared";

/* -------------------------------------------------------------------------- */
/*  SEO for the public website                                                 */
/*                                                                            */
/*  In a page:                                                                */
/*    export async function generateMetadata() {                              */
/*      return buildMetadata("/services/my-page", { title, description, image })*/
/*    }                                                                        */
/*    <SeoJsonLd path="/services/my-page" />   ← JSON-LD schema               */
/*    admin SEO keywords are added to <meta name="keywords"> automatically    */
/*    const data = await withImageAlts(service, path)  ← admin alt texts      */
/*                                                                            */
/*  Public SEO is cached; emergency freeze requires a new deployment.  */
/* -------------------------------------------------------------------------- */

const BLOG_TABLE = "blogs_v2";
const API_TIMEOUT = 8000;
// No scheduled data-cache revalidation; isolate cache entries per deployment.
const CACHE_TIME = false as const;
const CACHE_VERSION =
  process.env.VERCEL_DEPLOYMENT_ID ||
  process.env.VERCEL_URL ||
  process.env.PUBLIC_CACHE_VERSION ||
  "local";

export const SEO_TAGS = {
  pages: "seo-pages",
  alts: "seo-alts",
  settings: "seo-settings",
  keywords: "seo-keywords",
} as const;

/** Next.js 15 — call only from admin mutations / Server Actions. */
export function bustSeoCache(tag: (typeof SEO_TAGS)[keyof typeof SEO_TAGS], path?: string) {
  // Emergency freeze: database saves still run, but public pages update on deploy.
  if (process.env.DISABLE_PUBLIC_REVALIDATION === "true") return;

  revalidateTag(tag);
  if (path) revalidatePath(path);
}

/* ---------- one path format everywhere (stops "/a", "/a/", "/a?x=1" duplicates) ---------- */

/**
 * "/Services/abc/?utm=1#top" → "/Services/abc"
 * "https://site.com/blog/x/"  → "/blog/x"
 * Use this for every path that is stored in or looked up from the DB.
 */
export function seoPath(input: string): string {
  let p:any = (input ?? "").trim();
  p = p.replace(/^https?:\/\/[^/]+/i, ""); // drop origin
  p = p.split(/[?#]/)[0]; // drop query + hash
  try {
    p = decodeURI(p);
  } catch {
    /* keep as is */
  }
  p = p.replace(/\/{2,}/g, "/"); // "//" → "/"
  if (!p.startsWith("/")) p = `/${p}`;
  if (p.length > 1) p = p.replace(/\/+$/, ""); // no trailing slash (except "/")
  return normalizePath(p);
}

/* ---------- cached loaders (throw on error so failures are not cached) ---------- */

const loadPages = unstable_cache(
  async (): Promise<Record<string, PageSeo>> => {
    const { data, error } = await supabasePublic().from("page_seo").select("*").abortSignal(AbortSignal.timeout(API_TIMEOUT));
    if (error) throw new Error(error.message);
    const map: Record<string, PageSeo> = {};
    for (const r of (data ?? []) as PageSeo[]) {
      const key = seoPath(r.path);
      // if old duplicates exist, keep the most recently edited one
      const prev = map[key];
      if (!prev || String(r.updated_at ?? "") > String(prev.updated_at ?? "")) map[key] = r;
    }
    return map;
  },
  ["seo-pages-v2", CACHE_VERSION],
  { tags: [SEO_TAGS.pages], revalidate: CACHE_TIME },
);

const loadAlts = unstable_cache(
  async (): Promise<Record<string, Record<string, string>>> => {
    const { data, error } = await supabasePublic().from("image_alts").select("page_path,src,alt,default_alt").abortSignal(AbortSignal.timeout(API_TIMEOUT));
    if (error) throw new Error(error.message);
    const map: Record<string, Record<string, string>> = {};
    for (const r of (data ?? []) as Pick<ImageAlt, "page_path" | "src" | "alt" | "default_alt">[]) {
      const alt = r.alt || r.default_alt;
      const page = (map[seoPath(r.page_path)] ??= {});
      // an admin-written alt always wins over an empty duplicate
      if (!page[r.src]) page[r.src] = alt ?? "";
    }
    return map;
  },
  ["seo-alts-v2", CACHE_VERSION],
  { tags: [SEO_TAGS.alts], revalidate: CACHE_TIME },
);

const loadSettings = unstable_cache(
  async (): Promise<SiteSettings> => {
    const { data, error } = await supabasePublic().from("site_settings").select("key,value").abortSignal(AbortSignal.timeout(API_TIMEOUT));
    if (error) throw new Error(error.message);
    return Object.fromEntries(((data ?? []) as { key: string; value: string | null }[]).map((r) => [r.key, r.value ?? ""]));
  },
  ["seo-settings-v2", CACHE_VERSION],
  { tags: [SEO_TAGS.settings], revalidate: CACHE_TIME },
);

/**
 * SEO keywords (admin → SEO Keywords / Pages SEO editor) as { [path]: keywords[] }.
 *   page rows  → their path            ("/about")
 *   blog rows  → "/blog/<slug>" of that post (looked up by post id)
 * Primary keyword first. seo_keywords has RLS with no public policy → admin client.
 */
const loadKeywords = unstable_cache(
  async (): Promise<Record<string, string[]>> => {
    const db = supabaseAdmin();
    const { data, error } = await db
      .from("seo_keywords")
      .select("target_type,target,keyword,is_primary")
      .order("is_primary", { ascending: false })
      .order("keyword", { ascending: true })
      .abortSignal(AbortSignal.timeout(API_TIMEOUT));
    if (error) throw new Error(error.message);

    const rows = (data ?? []) as { target_type: "page" | "blog"; target: string; keyword: string; is_primary: boolean }[];

    // blog id → slug
    const blogIds = [...new Set(rows.filter((r) => r.target_type === "blog").map((r) => String(r.target)))];
    const slugById = new Map<string, string>();
    for (let offset = 0; offset < blogIds.length; offset += 50) {
      const { data: blogs, error: blogErr } = await db
        .from(BLOG_TABLE)
        .select("id,slug")
        .in("id", blogIds.slice(offset, offset + 50))
        .eq("published", true)
        .abortSignal(AbortSignal.timeout(API_TIMEOUT));
      if (blogErr) throw new Error(blogErr.message);
      for (const b of (blogs ?? []) as { id: string | number; slug: string | null }[]) {
        if (b.slug) slugById.set(String(b.id), b.slug);
      }
    }

    const map: Record<string, string[]> = {};
    for (const r of rows) {
      const slug = r.target_type === "blog" ? slugById.get(String(r.target)) : undefined;
      const path = r.target_type === "page" ? seoPath(r.target) : slug ? seoPath(`/blog/${slug}`) : null;
      if (!path) continue; // post deleted / no slug
      const list = (map[path] ??= []);
      if (list.includes(r.keyword)) continue;
      // The database already returns primary keywords first.
      list.push(r.keyword);
    }
    return map;
  },
  ["seo-keywords-blogs-v2", CACHE_VERSION],
  { tags: [SEO_TAGS.keywords, "blogs"], revalidate: CACHE_TIME },
);

async function safe<T>(fn: () => Promise<T>, fallback: T): Promise<T> {
  try {
    return await fn();
  } catch (e) {
    console.error("[seo]", e instanceof Error ? e.message : e);
    return fallback;
  }
}

export const getAllPageSeo = cache(() => safe(loadPages, {} as Record<string, PageSeo>));
export const getSiteSettings = cache(() => safe(loadSettings, {} as SiteSettings));

export async function getPageSeo(path: string): Promise<PageSeo | null> {
  return (await getAllPageSeo())[seoPath(path)] ?? null;
}

/** SEO keywords for one page (primary first). "/blog/<slug>" includes the post's keywords. */
const getAllKeywords = cache(() => safe(loadKeywords, {} as Record<string, string[]>));

export async function getPageKeywords(path: string): Promise<string[]> {
  return (await getAllKeywords())[seoPath(path)] ?? [];
}

/**
 * Always returns "https://www.<domain>" (no trailing slash), even if the admin
 * setting or env is "camelliabuildtech.com" / "http://camelliabuildtech.com/".
 * localhost, IPs and preview hosts (*.vercel.app etc.) are left as they are.
 */
export function toCanonicalBase(raw: string): string {
  let s = (raw ?? "").trim();
  if (!s) return "";
  if (!/^https?:\/\//i.test(s)) s = `https://${s}`;
  try {
    const u = new URL(s);
    const host = u.hostname.toLowerCase();
    const isLocal = host === "localhost" || /^\d+\.\d+\.\d+\.\d+$/.test(host);
    const isPreview = /\.(vercel\.app|netlify\.app|pages\.dev)$/.test(host);
    if (isLocal || isPreview) return `${u.protocol}//${u.host}`.replace(/\/+$/, "");
    const wwwHost = host.startsWith("www.") ? host : `www.${host}`;
    return `https://${wwwHost}${u.port ? `:${u.port}` : ""}`;
  } catch {
    return s.replace(/\/+$/, "");
  }
}

/** same host with or without www → true */
export function isSameSite(url: string, base: string): boolean {
  if (!/^https?:\/\//i.test(url)) return true; // relative path
  //@ts-ignore
  const h = (x: string) => x.replace(/^https?:\/\//i, "").split(/[/?#]/)[0].toLowerCase().replace(/^www\./, "");
  return h(url) === h(base);
}

/** https://www.camelliabuildtech.com (no trailing slash) */
export async function getSiteUrl(): Promise<string> {
  const s = await getSiteSettings();
  return toCanonicalBase(s.site_url || SITE_URL);
}

/** "/a", "a", "https://camelliabuildtech.com/a" → "https://www.camelliabuildtech.com/a" */
const absolute = (url: string, base: string) => {
  if (!url || !base) return url;
  if (/^https?:\/\//i.test(url) && !isSameSite(url, base)) return url; // other website (CDN image etc.)
  const p = url.replace(/^https?:\/\/[^/]+/i, "");
  return base + (p.startsWith("/") ? p : `/${p}`);
};

/* ---------- auto-register pages / images the admin hasn't seen yet ---------- */

type Fallback = { title: string; description: string; image?: string | null; label?: string };

// Writes during render must not revalidate the cache (Next.js forbids it).
// This Set stops the same write from repeating on every request in this process.
const done = new Set<string>();

/**
 * IMPORTANT: this reads the row FRESH from the DB (not from the cached SEO map).
 * Before, a stale cache said "row missing" → it tried an INSERT (ignored / duplicate)
 * instead of an UPDATE, so changed defaults never reached the admin.
 */
async function registerPage(path: string, fb: Fallback) {
  const key = `page:${path}:${fb.title}:${fb.description}:${fb.image ?? ""}`;
  if (done.has(key)) return;
  done.add(key);

  try {
    const db = supabaseAdmin();
    const { data: current, error: readErr } = await db
      .from("page_seo")
      .select("path,default_title,default_description,default_og_image")
      .eq("path", path)
      .limit(1)
      .abortSignal(AbortSignal.timeout(API_TIMEOUT))
      .maybeSingle();
    if (readErr) throw new Error(readErr.message);

    if (!current) {
      // FIX: plain insert (no ON CONFLICT → no unique constraint needed in the DB)
      const { error } = await db.from("page_seo").insert({
        path,
        label: fb.label ?? fb.title,
        group_name: groupForPath(path),
        default_title: fb.title,
        default_description: fb.description,
        default_og_image: fb.image ?? null,
      }).abortSignal(AbortSignal.timeout(API_TIMEOUT));
      if (error) throw new Error(error.message);
      return;
    }

    const imageChanged = fb.image !== undefined && current.default_og_image !== (fb.image ?? null);
    if (current.default_title !== fb.title || current.default_description !== fb.description || imageChanged) {
      // code defaults changed → UPDATE the existing row (admin overrides untouched)
      const { error } = await db
        .from("page_seo")
        .update({
          default_title: fb.title,
          default_description: fb.description,
          ...(fb.image !== undefined ? { default_og_image: fb.image ?? null } : {}),
        })
        .eq("path", path)
        .abortSignal(AbortSignal.timeout(API_TIMEOUT));
      if (error) throw new Error(error.message);
    }
  } catch (e) {
    done.delete(key); // allow a retry on the next request
    console.error("[seo] registerPage", path, e instanceof Error ? e.message : e);
  }
}

/* ---------- 1–3: metadata (title, description, canonical, robots, OG) ---------- */

/**
 * Builds Next.js Metadata for a page: admin overrides → your TS defaults.
 *   fallback = { title, description, image?, label? } from your content file
 */
export async function buildMetadata(path: string, fallback: Fallback, extra: Metadata = {}): Promise<Metadata> {
  const p = seoPath(path);
  const [row, settings, adminKeywords] = await Promise.all([
    getPageSeo(p),
    getSiteSettings(),
    getPageKeywords(p),
  ]);
  const base = toCanonicalBase(settings.site_url || SITE_URL);

  // Set SEO_AUTO_REGISTER_PAGES=false to avoid DB writes during public renders.
  // Existing SEO overrides and fallback metadata still work.
  if (process.env.SEO_AUTO_REGISTER_PAGES !== "false") {
    void registerPage(p, fallback);
  }

  // admin keywords first, then any passed in `extra.keywords`
  const extraKeywords = extra.keywords ? (Array.isArray(extra.keywords) ? extra.keywords : [extra.keywords]) : [];
  const keywords = [...new Set([...adminKeywords, ...extraKeywords])];

  const title = row?.title || fallback.title;
  const description = row?.description || fallback.description;
  const canonical = absolute(row?.canonical || p, base);
  const ogImage = row?.og_image || fallback.image || row?.default_og_image || settings.default_og_image || "";
  const index = row?.robots_index ?? true;
  const follow = row?.robots_follow ?? true;

  return {
    ...extra,
    title: { absolute: title }, // exact title from the admin (no layout template added)
    description,
    ...(keywords.length ? { keywords } : {}), // <meta name="keywords">

    alternates: { ...extra.alternates, canonical },
    robots: {
      index,
      follow,
      googleBot: { index, follow, "max-image-preview": "large", "max-snippet": -1 },
    },
    openGraph: {
      type: "website",
      url: canonical,
      title: row?.og_title || title,
      description: row?.og_description || description,
      ...(ogImage ? { images: [{ url: absolute(ogImage, base) }] } : {}),
      ...extra.openGraph,
    },
    twitter: {
      card: ogImage ? "summary_large_image" : "summary",
      title: row?.og_title || title,
      description: row?.og_description || description,
      ...(ogImage ? { images: [absolute(ogImage, base)] } : {}),
    },
  };
}

/* ---------- 4: JSON-LD schema ---------- */

export async function getPageSchema(path: string): Promise<unknown | null> {
  return (await getPageSeo(path))?.schema_json ?? null;
}

/* ---------- 7: image alt text ---------- */

const getAllImageAlts = cache(() => safe(loadAlts, {} as Record<string, Record<string, string>>));

/** alt text map for one page: { [src]: alt } */
export async function getImageAlts(path: string): Promise<Record<string, string>> {
  return (await getAllImageAlts())[seoPath(path)] ?? {};
}

/**
 * Returns a copy of your content object with admin alt texts applied to every
 * image object ({ src, alt, ... }).
 * READ-ONLY: images are no longer auto-registered in the DB (no writes on page load).
 *   const service = await withImageAlts(rawService, `/services/${slug}`);
 */
export async function withImageAlts<T>(data: T, path: string): Promise<T> {
  const p = seoPath(path);
  const alts = await getImageAlts(p);

  const apply = (v: unknown): unknown => {
    if (Array.isArray(v)) return v.map(apply);
    if (v && typeof v === "object") {
      const o = v as Record<string, unknown>;
      const src = typeof o.src === "string" ? o.src : typeof o.url === "string" ? o.url : null;
      if (src && alts[src]) return { ...o, alt: alts[src] };
      return Object.fromEntries(Object.entries(o).map(([k, val]) => [k, apply(val)]));
    }
    return v;
  };
  return apply(data) as T;
}
