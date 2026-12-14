import { z } from "zod";

/** Site pages offered in the "Page" dropdown. Add more here any time. */
export const SEO_PAGES = [
  { path: "/", label: "Home" },
  { path: "/about", label: "About" },
  { path: "/services", label: "Services" },
  { path: "/blog", label: "Blog (listing)" },
  { path: "/insights", label: "Insights" },
  { path: "/contact", label: "Contact" },
] as const;

export type KeywordTargetType = "page" | "blog";

export type SeoKeyword = {
  id: string;
  target_type: KeywordTargetType;
  target: string;
  keyword: string;
  is_primary: boolean;
  search_volume: number | null;
  difficulty: number | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
};

export const MAX_KEYWORD_LENGTH = 120;
export const MAX_KEYWORDS_PER_REQUEST = 100;

/** "  Best  Builder IN Pune " -> "best builder in pune" */
export function normalizeKeyword(s: string): string {
  return s.normalize("NFKC").replace(/\s+/g, " ").trim().toLowerCase();
}

/** "https://site.com/About/?x=1#y" -> "/About" ; "about/" -> "/about" */
export function normalizePath(input: string): string {
  let s = input.trim();
  if (/^https?:\/\//i.test(s)) {
    try {
      s = new URL(s).pathname;
    } catch {
      /* keep as typed */
    }
  }
  s = s.split(/[?#]/)[0] ?? "";
  if (!s.startsWith("/")) s = `/${s}`;
  s = s.replace(/\/{2,}/g, "/");
  if (s.length > 1) s = s.replace(/\/+$/, "");
  return s;
}

/** Accepts "a, b\nc" or ["a","b"]; returns unique, normalized, non-empty keywords. */
export function splitKeywords(input: string | string[]): string[] {
  const parts = Array.isArray(input) ? input : input.split(/[\n,]+/);
  const out = new Set<string>();
  for (const p of parts) {
    const k = normalizeKeyword(String(p));
    if (k && k.length <= MAX_KEYWORD_LENGTH) out.add(k);
  }
  return [...out];
}

const metrics = {
  search_volume: z.number().int().min(0).max(100_000_000).nullable().optional(),
  difficulty: z.number().int().min(0).max(100).nullable().optional(),
  notes: z.string().trim().max(500).nullable().optional(),
};

export const keywordCreateSchema = z.object({
  target_type: z.enum(["page", "blog"]),
  target: z.string().trim().min(1, "Choose a page or blog post").max(300),
  keywords: z.union([z.string(), z.array(z.string())]),
  is_primary: z.boolean().optional(),
  ...metrics,
});

export const keywordUpdateSchema = z.object({
  keyword: z.string().optional(),
  is_primary: z.boolean().optional(),
  ...metrics,
});