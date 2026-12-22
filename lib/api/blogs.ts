
import "server-only";

import { cache } from "react";
import { unstable_cache } from "next/cache";
import { supabaseAdmin } from "@/lib/supabase/admin";

/* ==========================================================
   CONFIGURATION
========================================================== */

const BLOG_TABLE = "blogs_v2";
const CACHE_TIME = false as const;
const CACHE_TAG = "blogs";
const API_TIMEOUT = 8000;
const PAGE_SIZE = 500;

/* ==========================================================
   BLOG INTERFACE
========================================================== */

export interface Blog {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  cover_image: string;
  author_name: string;
  author_avatar: string | null;
  published: boolean;
  featured: boolean;
  views_count: number;
  read_time: string | number | null;
  created_at: string;
  updated_at: string;
}

/* ==========================================================
   BLOG LIST COLUMNS

   Do not fetch full HTML content for listing pages.
========================================================== */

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

/* ==========================================================
   NORMALIZE NULLABLE DATABASE FIELDS
========================================================== */

type BlogRow = Omit<
  Blog,
  "excerpt" | "content" | "category" |
  "cover_image" | "author_name"
> & {
  excerpt: string | null;
  content?: string | null;
  category: string | null;
  cover_image: string | null;
  author_name: string | null;
};

function normalizeBlog(row: BlogRow): Blog {
  return {
    ...row,
    excerpt: row.excerpt ?? "",
    content: row.content ?? "",
    category: row.category || "General",
    cover_image: row.cover_image ?? "",
    author_name:
      row.author_name || "Camellia Editorial Team",
    author_avatar: row.author_avatar ?? null,
    views_count: Number(row.views_count ?? 0),
    read_time: row.read_time ?? "5 min read",
  };
}

/* ==========================================================
   GET ALL PUBLISHED BLOGS

   Cached for 1 hour.
   Full HTML content is excluded.
========================================================== */

const getCachedBlogs = unstable_cache(
  async (): Promise<Blog[]> => {
    const db = supabaseAdmin();

    const blogs: Blog[] = [];

    let from = 0;

    while (true) {
      const { data, error } = await db
        .from(BLOG_TABLE)
        .select(BLOG_LIST_COLUMNS)
        .eq("published", true)
        .order("created_at", {
          ascending: false,
        })
        .order("id", {
          ascending: false,
        })
        .range(from, from + PAGE_SIZE - 1)
        .abortSignal(
          AbortSignal.timeout(API_TIMEOUT)
        );

      if (error) {
        console.error("[BLOGS LIST]", {
          code: error.code,
          message: error.message,
        });

        // Do not cache failed database responses.
        throw new Error(
          "Unable to load published blogs"
        );
      }

      const rows = (data ?? []) as BlogRow[];

      for (const row of rows) {
        blogs.push(normalizeBlog(row));
      }

      if (rows.length < PAGE_SIZE) {
        break;
      }

      from += PAGE_SIZE;
    }

    return blogs;
  },

  ["public-blogs-v2-list"],

  {
    revalidate: CACHE_TIME,
    tags: [CACHE_TAG],
  }
);

/* ==========================================================
   PUBLIC GET ALL BLOGS

   React cache prevents duplicate fetching within a render.
========================================================== */

export const getBlogs = cache(
  async (): Promise<Blog[]> => {
    return getCachedBlogs();
  }
);

/* ==========================================================
   GET SINGLE BLOG BY SLUG

   Fetch full HTML only for the requested blog.
========================================================== */

const getCachedBlogBySlug = unstable_cache(
  async (slug: string): Promise<Blog | null> => {
    const { data, error } = await supabaseAdmin()
      .from(BLOG_TABLE)
      .select("*")
      .eq("slug", slug)
      .eq("published", true)
      .abortSignal(
        AbortSignal.timeout(API_TIMEOUT)
      )
      .maybeSingle();

    if (error) {
      console.error("[BLOG DETAIL]", {
        slug,
        code: error.code,
        message: error.message,
      });

      throw new Error(
        "Unable to load blog details"
      );
    }

    if (!data) {
      return null;
    }

    return normalizeBlog(data as BlogRow);
  },

  ["public-blogs-v2-detail"],

  {
    revalidate: CACHE_TIME,
    tags: [CACHE_TAG],
  }
);

/* ==========================================================
   PUBLIC GET BLOG BY SLUG
========================================================== */

export const getBlogBySlug = cache(
  async (slug: string): Promise<Blog | null> => {
    const normalizedSlug = slug?.trim();

    if (!normalizedSlug) {
      return null;
    }

    return getCachedBlogBySlug(normalizedSlug);
  }
);
