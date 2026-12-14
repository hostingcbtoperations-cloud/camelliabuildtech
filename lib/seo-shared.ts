/* -------------------------------------------------------------------------- */
/*  SEO helpers with NO server-only imports — used by the app AND the seed     */
/*  script (scripts/seed-seo.ts).                                              */
/* -------------------------------------------------------------------------- */

export type PageSeo = {
  path: string;
  label: string | null;
  group_name: string;
  title: string | null;
  description: string | null;
  canonical: string | null;
  robots_index: boolean;
  robots_follow: boolean;
  og_title: string | null;
  og_description: string | null;
  og_image: string | null;
  schema_json: unknown;
  in_sitemap: boolean;
  sitemap_priority: number;
  sitemap_changefreq: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  default_title: string | null;
  default_description: string | null;
  default_og_image: string | null;
  created_at: string;
  updated_at: string;
};

export type ImageAlt = {
  id: string;
  page_path: string;
  src: string;
  field: string | null;
  alt: string | null;
  default_alt: string | null;
  updated_at: string;
};

export const SETTING_KEYS = [
  "site_url",
  "default_og_image",
  "head_code",
  "body_start_code",
  "body_end_code",
  "sitemap_extra_urls",
  "robots_txt",
] as const;
export type SettingKey = (typeof SETTING_KEYS)[number];
export type SiteSettings = Partial<Record<SettingKey, string>>;

export const DEFAULT_ROBOTS_TXT =
  "User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /api\n\nSitemap: {{SITE_URL}}/sitemap.xml";

/** "/services/x/" → "/services/x" */
export const normalizePath = (p: string) => {
  const clean = ("/" + p.trim().replace(/^https?:\/\/[^/]+/i, "")).replace(/\/+/g, "/").split(/[?#]/)[0] ?? "/";
  return clean.length > 1 ? clean.replace(/\/$/, "") : "/";
};

export const groupForPath = (p: string) => {
  const seg = normalizePath(p).split("/")[1];
  if (!seg) return "Pages";
  return seg.charAt(0).toUpperCase() + seg.slice(1).replace(/-/g, " ");
};

/* ---------- finding images inside a content object ---------- */
const IMG_EXT = /\.(webp|jpe?g|png|gif|avif|svg)(\?.*)?$/i;
const IMG_HOST = /^https?:\/\/[^/]*(placehold|dummyimage|picsum|unsplash|cloudinary|supabase\.co\/storage)/i;

export const looksLikeImage = (s: unknown): s is string =>
  typeof s === "string" && s.length < 2000 && (IMG_EXT.test(s) || IMG_HOST.test(s));

export type FoundImage = { src: string; field: string; alt: string | null };

/**
 * Walks any object and returns every image it finds:
 *  - strings that look like image URLs ("/img/a.webp", "https://placehold.co/...")
 *  - objects with a `src` (or `url`) image string, e.g. { src, alt, width, height }
 */
export function collectImages(
  value: unknown,
  field = "",
  out: FoundImage[] = [],
  seen = new Set<string>(),
): FoundImage[] {
  if (looksLikeImage(value)) {
    if (!seen.has(value)) {
      seen.add(value);
      out.push({ src: value, field, alt: null });
    }
    return out;
  }
  if (Array.isArray(value)) {
    value.forEach((v, i) => collectImages(v, field ? `${field}.${i}` : String(i), out, seen));
    return out;
  }
  if (value && typeof value === "object") {
    const o = value as Record<string, unknown>;
    const src = looksLikeImage(o.src) ? o.src : looksLikeImage(o.url) ? o.url : null;
    if (src) {
      if (!seen.has(src)) {
        seen.add(src);
        out.push({ src, field, alt: typeof o.alt === "string" ? o.alt : null });
      }
      return out;
    }
    for (const [k, v] of Object.entries(o)) collectImages(v, field ? `${field}.${k}` : k, out, seen);
  }
  return out;
}

/** The first image of a content object (for the default OG image) */
export const firstImage = (value: unknown) => collectImages(value)[0]?.src ?? null;
