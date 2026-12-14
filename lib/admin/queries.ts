
import "server-only";

import { supabaseAdmin } from "@/lib/supabase/admin";
import { dayKey, weekdayShort } from "./format";

import {
  BLOG_LIST_COLUMNS,
  type Blog,
  type BlogListItem,
  type Lead,
} from "./types";

/* ==========================================================
   CONFIGURATION
========================================================== */

const BLOG_TABLE = "blogs_v2";
const API_TIMEOUT = 8000;

/* ==========================================================
   GET SINGLE BLOG BY ID
========================================================== */

export async function getBlogById(
  id: string
): Promise<Blog | null> {
  if (!id?.trim()) {
    return null;
  }

  const { data, error } = await supabaseAdmin()
    .from(BLOG_TABLE)
    .select("*")
    .eq("id", id)
    .abortSignal(
      AbortSignal.timeout(API_TIMEOUT)
    )
    .maybeSingle();

  if (error) {
    console.error("[ADMIN GET BLOG]", {
      code: error.code,
      message: error.message,
    });

    throw new Error(error.message);
  }

  return (data as Blog | null) ?? null;
}

/* ==========================================================
   GET ALL BLOG CATEGORIES
========================================================== */

export async function getBlogCategories(): Promise<string[]> {
  const { data, error } = await supabaseAdmin()
    .from(BLOG_TABLE)
    .select("category")
    .not("category", "is", null)
    .abortSignal(
      AbortSignal.timeout(API_TIMEOUT)
    );

  if (error) {
    console.error("[ADMIN BLOG CATEGORIES]", {
      code: error.code,
      message: error.message,
    });

    return [];
  }

  const categories = (data ?? [])
    .map((row) =>
      typeof row.category === "string"
        ? row.category.trim()
        : ""
    )
    .filter(Boolean);

  return [...new Set(categories)].sort(
    (a, b) => a.localeCompare(b)
  );
}

/* ==========================================================
   COUNT NEW LEADS
========================================================== */

export async function countNewLeads(): Promise<number> {
  const { count, error } = await supabaseAdmin()
    .from("leads")
    .select("id", {
      count: "exact",
      head: true,
    })
    .eq("status", "new")
    .abortSignal(
      AbortSignal.timeout(API_TIMEOUT)
    );

  if (error) {
    console.error("[ADMIN NEW LEADS]", {
      code: error.code,
      message: error.message,
    });

    return 0;
  }

  return count ?? 0;
}

/* ==========================================================
   DASHBOARD DATA TYPE
========================================================== */

export type DashboardData = Awaited<
  ReturnType<typeof getDashboardData>
>;

/* ==========================================================
   GET ADMIN DASHBOARD DATA
========================================================== */

export async function getDashboardData() {
  const db = supabaseAdmin();

  /* Fetch independent queries in parallel */

  const [
    blogsRes,
    recentBlogsRes,
    leadsRes,
    recentLeadsRes,
  ] = await Promise.all([
    /* Lightweight blog statistics */

    db
      .from(BLOG_TABLE)
      .select(
        "id,published,featured,views_count"
      )
      .abortSignal(
        AbortSignal.timeout(API_TIMEOUT)
      ),

    /* Latest 5 blogs */

    db
      .from(BLOG_TABLE)
      .select(BLOG_LIST_COLUMNS)
      .order("created_at", {
        ascending: false,
      })
      .order("id", {
        ascending: false,
      })
      .limit(5)
      .abortSignal(
        AbortSignal.timeout(API_TIMEOUT)
      ),

    /* Lightweight lead statistics */

    db
      .from("leads")
      .select(
        "id,source,status,created_at"
      )
      .abortSignal(
        AbortSignal.timeout(API_TIMEOUT)
      ),

    /* Latest 5 leads */

    db
      .from("leads")
      .select("*")
      .order("created_at", {
        ascending: false,
      })
      .limit(5)
      .abortSignal(
        AbortSignal.timeout(API_TIMEOUT)
      ),
  ]);

  /* ========================================================
     ERROR HANDLING
  ======================================================== */

  if (blogsRes.error) {
    console.error("[DASHBOARD BLOGS]", {
      code: blogsRes.error.code,
      message: blogsRes.error.message,
    });

    throw new Error(
      blogsRes.error.message
    );
  }

  if (recentBlogsRes.error) {
    console.error(
      "[DASHBOARD RECENT BLOGS]",
      recentBlogsRes.error.message
    );
  }

  if (leadsRes.error) {
    console.error(
      "[DASHBOARD LEADS]",
      leadsRes.error.message
    );
  }

  if (recentLeadsRes.error) {
    console.error(
      "[DASHBOARD RECENT LEADS]",
      recentLeadsRes.error.message
    );
  }

  /* ========================================================
     NORMALIZE DATABASE DATA
  ======================================================== */

  const blogs = (
    blogsRes.data ?? []
  ) as Pick<
    Blog,
    "id" |
    "published" |
    "featured" |
    "views_count"
  >[];

  const leadsReady = !leadsRes.error;

  const leads = (
    leadsRes.data ?? []
  ) as Pick<
    Lead,
    "id" |
    "source" |
    "status" |
    "created_at"
  >[];

  /* ========================================================
     LAST 7 DAYS LEADS STATISTICS
     Indian time — oldest to newest
  ======================================================== */

  const now = Date.now();

  const days = Array.from(
    { length: 7 },
    (_, i) => {
      const date = new Date(
        now - (6 - i) * 86_400_000
      );

      return {
        key: dayKey(date),
        day: weekdayShort(date),
        count: 0,
      };
    }
  );

  const daysByKey = new Map(
    days.map((day) => [day.key, day])
  );

  for (const lead of leads) {
    if (!lead.created_at) continue;

    const date = new Date(
      lead.created_at
    );

    if (
      Number.isNaN(date.getTime())
    ) {
      continue;
    }

    const slot = daysByKey.get(
      dayKey(date)
    );

    if (slot) {
      slot.count++;
    }
  }

  /* ========================================================
     BLOG STATISTICS
  ======================================================== */

  const published = blogs.filter(
    (blog) => blog.published === true
  ).length;

  const drafts = blogs.filter(
    (blog) => blog.published === false
  ).length;

  const featured = blogs.filter(
    (blog) => blog.featured === true
  ).length;

  const views = blogs.reduce(
    (total, blog) => {
      const count = Number(
        blog.views_count ?? 0
      );

      return (
        total +
        (
          Number.isFinite(count) &&
          count >= 0
            ? count
            : 0
        )
      );
    },
    0
  );

  /* ========================================================
     RETURN DASHBOARD DATA
     Existing response structure preserved
  ======================================================== */

  return {
    blogs: {
      total: blogs.length,
      published,
      drafts,
      featured,
      views,
    },

    recentBlogs: (
      recentBlogsRes.data ?? []
    ) as BlogListItem[],

    leadsReady,

    leads: {
      total: leads.length,

      new: leads.filter(
        (lead) => lead.status === "new"
      ).length,

      project: leads.filter(
        (lead) => lead.source === "project"
      ).length,

      contact: leads.filter(
        (lead) => lead.source === "contact"
      ).length,

      week: days.map(
        ({ day, count }) => ({
          day,
          count,
        })
      ),

      weekTotal: days.reduce(
        (total, day) =>
          total + day.count,
        0
      ),
    },

    recentLeads: (
      recentLeadsRes.data ?? []
    ) as Lead[],
  };
}
