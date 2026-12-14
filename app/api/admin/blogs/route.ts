
import { NextResponse, type NextRequest } from "next/server";
import { revalidateTag } from "next/cache";

import { dbError, jsonError, requireAdmin } from "@/lib/auth";
import { supabaseAdmin } from "@/lib/supabase/admin";

import {
  blogCreateSchema,
  cleanBlog,
  firstIssue,
} from "@/lib/admin/validation";

import { readTimeFor } from "@/lib/admin/format";

/* ==========================================================
   CONFIGURATION
========================================================== */

const BLOG_TABLE = "blogs_v2";
const DEFAULT_LIMIT = 50;
const MAX_LIMIT = 500;
const API_TIMEOUT = 8000;

const NO_CACHE_HEADERS = {
  "Cache-Control": "private, no-store, max-age=0",
};

/* ==========================================================
   LIGHTWEIGHT BLOG COLUMNS
   Full HTML content excluded from listing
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
   SAFE PAGINATION
========================================================== */

function positiveInteger(
  value: string | null,
  fallback: number
): number {
  const number = Number(value);

  if (!Number.isSafeInteger(number) || number < 1) {
    return fallback;
  }

  return number;
}

/* ==========================================================
   GET /api/admin/blogs

   Supported filters:
   ?q=search
   ?status=published|draft
   ?featured=true
   ?category=Name
   ?page=1
   ?limit=50
========================================================== */

export async function GET(req: NextRequest) {
  const { res } = await requireAdmin();

  if (res) return res;

  const sp = req.nextUrl.searchParams;

  const limit = Math.min(
    positiveInteger(sp.get("limit"), DEFAULT_LIMIT),
    MAX_LIMIT
  );

  const page = positiveInteger(sp.get("page"), 1);

  const from = (page - 1) * limit;
  const to = from + limit - 1;

  if (!Number.isSafeInteger(to) || to > 2147483647) {
    return jsonError("Invalid pagination range", 400);
  }

  const search = sp.get("q")?.trim();
  const status = sp.get("status");
  const featured = sp.get("featured");
  const category = sp.get("category")?.trim();

  /* Validate search input */

  if (search && search.length > 200) {
    return jsonError("Search query is too long", 400);
  }

  /* Initialize database query */

  const db = supabaseAdmin();

  let query = db
    .from(BLOG_TABLE)
    .select(BLOG_LIST_COLUMNS, {
      count: "exact",
    })
    .order("created_at", {
      ascending: false,
    })
    .order("id", {
      ascending: false,
    })
    .range(from, to);

  /* Search filter */

  if (search) {
    query = query.ilike("title", `%${search}%`);
  }

  /* Published / Draft filter */

  if (status === "published") {
    query = query.eq("published", true);
  }

  if (status === "draft") {
    query = query.eq("published", false);
  }

  /* Featured filter */

  if (featured === "true") {
    query = query.eq("featured", true);
  }

  /* Category filter */

  if (category) {
    query = query.eq("category", category);
  }

  /* Execute with timeout */

  const { data, error, count } = await query.abortSignal(
    AbortSignal.timeout(API_TIMEOUT)
  );

  if (error) {
    console.error("[ADMIN BLOGS GET]", {
      code: error.code,
      message: error.message,
    });

    return dbError(error);
  }

  return NextResponse.json(
    {
      data: data ?? [],
      count: count ?? 0,
      page,
      limit,
    },
    {
      status: 200,
      headers: NO_CACHE_HEADERS,
    }
  );
}

/* ==========================================================
   POST /api/admin/blogs
   Create new blog
========================================================== */

export async function POST(req: Request) {
  const { res } = await requireAdmin();

  if (res) return res;

  /* Validate request body */

  const body = await req.json().catch(() => null);

  const parsed = blogCreateSchema.safeParse(body);

  if (!parsed.success) {
    return jsonError(firstIssue(parsed.error));
  }

  const input = parsed.data;

  /* Prepare database row */

  const row = cleanBlog({
    ...input,

    read_time:
      input.read_time || readTimeFor(input.content),

    author_name:
      input.author_name || "Camellia Buildtech",

    published: input.published ?? false,

    featured: input.featured ?? false,
  });

  /* Insert into new blogs_v2 table */

  const { data, error } = await supabaseAdmin()
    .from(BLOG_TABLE)
    .insert(row)
    .select("*")
    .abortSignal(AbortSignal.timeout(API_TIMEOUT))
    .single();

  /* Handle database errors */

  if (error) {
    console.error("[ADMIN BLOGS POST]", {
      code: error.code,
      message: error.message,
    });

    // Unique constraint violation

    if (error.code === "23505") {
      return jsonError(
        "A blog with this slug or ID already exists.",
        409
      );
    }

    return dbError(error);
  }

  /* Refresh public blog cache after successful insert */

  revalidateTag("blogs");

  return NextResponse.json(
    { data },
    {
      status: 201,
      headers: NO_CACHE_HEADERS,
    }
  );
}
