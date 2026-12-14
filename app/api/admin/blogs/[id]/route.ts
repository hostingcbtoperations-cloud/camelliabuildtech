
import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";

import {
  dbError,
  jsonError,
  requireAdmin,
} from "@/lib/auth";

import { supabaseAdmin } from "@/lib/supabase/admin";

import {
  blogUpdateSchema,
  cleanBlog,
  firstIssue,
} from "@/lib/admin/validation";

/* ==========================================================
   CONFIGURATION
========================================================== */

const BLOG_TABLE = "blogs_v2";
const API_TIMEOUT = 8000;

const NO_CACHE_HEADERS = {
  "Cache-Control": "private, no-store, max-age=0",
};

type Ctx = {
  params: Promise<{ id: string }>;
};

/* ==========================================================
   GET /api/admin/blogs/:id
   Fetch single blog with full HTML content
========================================================== */

export async function GET(
  _req: Request,
  { params }: Ctx
) {
  const { res } = await requireAdmin();

  if (res) return res;

  const { id } = await params;

  if (!id?.trim()) {
    return jsonError("Invalid blog ID", 400);
  }

  const { data, error } = await supabaseAdmin()
    .from(BLOG_TABLE)
    .select("*")
    .eq("id", id)
    .abortSignal(AbortSignal.timeout(API_TIMEOUT))
    .maybeSingle();

  if (error) {
    console.error("[ADMIN BLOG GET]", {
      code: error.code,
      message: error.message,
    });

    return dbError(error);
  }

  if (!data) {
    return jsonError("Post not found", 404);
  }

  return NextResponse.json(
    { data },
    {
      status: 200,
      headers: NO_CACHE_HEADERS,
    }
  );
}

/* ==========================================================
   PATCH /api/admin/blogs/:id
   Update blog fields
========================================================== */

export async function PATCH(
  req: Request,
  { params }: Ctx
) {
  const { res } = await requireAdmin();

  if (res) return res;

  const { id } = await params;

  if (!id?.trim()) {
    return jsonError("Invalid blog ID", 400);
  }

  /* Validate request body */

  const body = await req.json().catch(() => null);

  const parsed = blogUpdateSchema.safeParse(body);

  if (!parsed.success) {
    return jsonError(firstIssue(parsed.error));
  }

  /* Prepare update fields */

  const row = cleanBlog(parsed.data);

  if (Object.keys(row).length === 0) {
    return jsonError("Nothing to update");
  }

  /* Update new blogs_v2 table */

  const { data, error } = await supabaseAdmin()
    .from(BLOG_TABLE)
    .update(row)
    .eq("id", id)
    .select("*")
    .abortSignal(AbortSignal.timeout(API_TIMEOUT))
    .maybeSingle();

  if (error) {
    console.error("[ADMIN BLOG PATCH]", {
      code: error.code,
      message: error.message,
    });

    /* Duplicate slug or ID */

    if (error.code === "23505") {
      return jsonError(
        "A blog with this slug or ID already exists.",
        409
      );
    }

    return dbError(error);
  }

  if (!data) {
    return jsonError("Post not found", 404);
  }

  /* Refresh public blog cache */

  revalidateTag("blogs");

  return NextResponse.json(
    { data },
    {
      status: 200,
      headers: NO_CACHE_HEADERS,
    }
  );
}

/* ==========================================================
   DELETE /api/admin/blogs/:id
   Delete blog and associated SEO records

   Physical storage images are preserved because
   old and new blog tables may share the same image.
========================================================== */

export async function DELETE(
  _req: Request,
  { params }: Ctx
) {
  const { res } = await requireAdmin();

  if (res) return res;

  const { id } = await params;

  if (!id?.trim()) {
    return jsonError("Invalid blog ID", 400);
  }

  const db = supabaseAdmin();

  /* Delete blog */

  const { data, error } = await db
    .from(BLOG_TABLE)
    .delete()
    .eq("id", id)
    .select("cover_image,slug")
    .abortSignal(AbortSignal.timeout(API_TIMEOUT))
    .maybeSingle();

  if (error) {
    console.error("[ADMIN BLOG DELETE]", {
      code: error.code,
      message: error.message,
    });

    return dbError(error);
  }

  if (!data) {
    return jsonError("Post not found", 404);
  }

  /* Remove associated SEO records */

  const slug = data.slug;

  if (slug) {
    const pagePath = `/blog/${slug}`;

    const cleanupResults = await Promise.allSettled([
      db
        .from("page_seo")
        .delete()
        .eq("path", pagePath)
        .abortSignal(
          AbortSignal.timeout(API_TIMEOUT)
        ),

      db
        .from("image_alts")
        .delete()
        .eq("page_path", pagePath)
        .abortSignal(
          AbortSignal.timeout(API_TIMEOUT)
        ),
    ]);

    cleanupResults.forEach((result, index) => {
      const table =
        index === 0 ? "page_seo" : "image_alts";

      if (result.status === "rejected") {
        console.error(
          `[BLOG CLEANUP ${table}]`,
          result.reason
        );

        return;
      }

      if (result.value.error) {
        console.error(
          `[BLOG CLEANUP ${table}]`,
          result.value.error.message
        );
      }
    });
  }

  /* Refresh public blog cache */

  revalidateTag("blogs");

  /* Keep storage image safe */

  return NextResponse.json(
    { ok: true },
    {
      status: 200,
      headers: NO_CACHE_HEADERS,
    }
  );
}
