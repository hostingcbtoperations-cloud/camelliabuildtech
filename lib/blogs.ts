import "server-only";

import { cache } from "react";
import { unstable_cache } from "next/cache";
import { supabaseAdmin } from "@/lib/supabase/admin";
import type { Blog, BlogListItem } from "@/lib/admin/types";

const BLOG_TABLE = "blogs_v2";

const CACHE_TIME = false as const;
const CACHE_TAG = "blogs";
const CACHE_VERSION =
  process.env.VERCEL_DEPLOYMENT_ID ||
  process.env.VERCEL_URL ||
  process.env.PUBLIC_CACHE_VERSION ||
  "local";

const API_TIMEOUT = 8000;
const DEFAULT_LIMIT = 50;
const MAX_LIMIT = 500;

const BLOG_LIST_COLUMNS = `
  id,
  title,
  slug,
  excerpt,
  category,
  cover_image,
  author_name,
  author_avatar,
  published,
  featured,
  views_count,
  read_time,
  created_at,
  updated_at
`;

type BlogOptions = {
  limit?: number;
  category?: string;
  featured?: boolean;
};

function normalizeLimit(limit?: number): number {
  if (typeof limit !== "number" || !Number.isFinite(limit)) {
    return DEFAULT_LIMIT;
  }
  return Math.min(Math.max(Math.trunc(limit), 1), MAX_LIMIT);
}

const getCachedPublishedBlogs = unstable_cache(
  async (limit: number, category: string | null, featured: boolean | null): Promise<BlogListItem[]> => {
    const db = supabaseAdmin();

    let query = db
      .from(BLOG_TABLE)
      .select(BLOG_LIST_COLUMNS)
      .eq("published", true)
      .order("created_at", { ascending: false })
      .order("id", { ascending: false })
      .limit(limit);

    if (category) {
      query = query.eq("category", category);
    }

    if (featured !== null) {
      query = query.eq("featured", featured);
    }

    const { data, error } = await query.abortSignal(
      AbortSignal.timeout(API_TIMEOUT)
    );

    if (error) {
      console.error("[BLOGS LIST]", { code: error.code, message: error.message });
      throw new Error("Unable to load published blogs");
    }

    return (data ?? []) as BlogListItem[];
  },
  ["blogs-v2-published-list", CACHE_VERSION],
  { revalidate: CACHE_TIME, tags: [CACHE_TAG] }
);

export async function getPublishedBlogs(opts: BlogOptions = {}): Promise<BlogListItem[]> {
  const limit = normalizeLimit(opts.limit);
  const category = opts.category?.trim() || null;
  const featured = typeof opts.featured === "boolean" ? opts.featured : null;

  return getCachedPublishedBlogs(limit, category, featured);
}

const getCachedBlogBySlug = unstable_cache(
  async (slug: string): Promise<Blog | null> => {
    const { data, error } = await supabaseAdmin()
      .from(BLOG_TABLE)
      .select("*")
      .eq("slug", slug)
      .eq("published", true)
      .abortSignal(AbortSignal.timeout(API_TIMEOUT))
      .maybeSingle();

    if (error) {
      console.error("[BLOG DETAIL]", { slug, code: error.code, message: error.message });
      throw new Error("Unable to load blog");
    }

    return (data as Blog | null) ?? null;
  },
  ["blogs-v2-single-blog", CACHE_VERSION],
  { revalidate: CACHE_TIME, tags: [CACHE_TAG] }
);

export const getBlogBySlug = cache(async (slug: string): Promise<Blog | null> => {
  const normalizedSlug = slug?.trim();
  if (!normalizedSlug) return null;
  return getCachedBlogBySlug(normalizedSlug);
});

const getCachedBlogSlugs = unstable_cache(
  async (): Promise<string[]> => {
    const db = supabaseAdmin();
    const slugs: string[] = [];
    const pageSize = 500;
    let from = 0;

    while (true) {
      const { data, error } = await db
        .from(BLOG_TABLE)
        .select("slug")
        .eq("published", true)
        .order("slug", { ascending: true })
        .range(from, from + pageSize - 1)
        .abortSignal(AbortSignal.timeout(API_TIMEOUT));

      if (error) {
        console.error("[BLOG SLUGS]", { code: error.code, message: error.message });
        throw new Error("Unable to load blog slugs");
      }

      const rows = data ?? [];
      for (const row of rows) {
        if (typeof row.slug === "string" && row.slug.trim()) {
          slugs.push(row.slug);
        }
      }

      if (rows.length < pageSize) break;
      from += pageSize;
    }

    return slugs;
  },
  ["blogs-v2-all-slugs", CACHE_VERSION],
  { revalidate: CACHE_TIME, tags: [CACHE_TAG] }
);

export async function getBlogSlugs(): Promise<string[]> {
  return getCachedBlogSlugs();
}

// Only call from a controlled view tracking endpoint, not during page rendering.
// Do not invalidate the blog cache for a view-count increment.
export async function incrementBlogViews(slug: string): Promise<void> {
  const normalizedSlug = slug?.trim();
  if (!normalizedSlug) return;

  try {
    const { error } = await supabaseAdmin()
      .rpc("increment_blog_v2_views", { p_slug: normalizedSlug })
      .abortSignal(AbortSignal.timeout(API_TIMEOUT));

    if (error) {
      console.error("[BLOG VIEW INCREMENT]", { code: error.code, message: error.message });
    }
  } catch (error) {
    console.error("[BLOG VIEW INCREMENT]", error);
  }
}
