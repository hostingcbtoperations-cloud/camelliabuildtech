import { NextResponse, type NextRequest } from "next/server";
import { dbError, jsonError, requireAdmin } from "@/lib/auth";
import { supabaseAdmin } from "@/lib/supabase/admin";
import {
  firstIssue,
  seoPageSchema,
  seoUpsertSchema,
} from "@/lib/admin/validation";
import { bustSeoCache, SEO_TAGS } from "@/lib/seo";
import { groupForPath, normalizePath } from "@/lib/seo-shared";

/* ================= BOOLEAN FIELDS ================= */

const SEO_BOOLEAN_FIELDS = [
  "robots_index",
  "robots_follow",
  "in_sitemap",
] as const;

/* ================= NORMALIZE REQUEST ================= */

/**
 * Ignore null boolean values without changing
 * existing SEO settings.
 */
async function readSeoBody(req: Request) {
  const raw: unknown = await req.json().catch(() => null);

  const ignoredFields: string[] = [];

  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return {
      body: raw,
      ignoredFields,
    };
  }

  const body: Record<string, unknown> = { ...raw };

  for (const field of SEO_BOOLEAN_FIELDS) {
    if (body[field] === null) {
      delete body[field];
      ignoredFields.push(field);
    }
  }

  return {
    body,
    ignoredFields,
  };
}

/* ================= CLEAN DATA ================= */

/**
 * Empty strings become null for text columns.
 * Undefined and ignored fields are not updated.
 */
function clean(
  data: Record<string, unknown>,
  ignoredFields: string[] = [],
) {
  const out: Record<string, unknown> = {};

  for (const [k, v] of Object.entries(data)) {
    if (
      v === undefined ||
      k === "path" ||
      ignoredFields.includes(k)
    ) {
      continue;
    }

    out[k] =
      typeof v === "string" && v.trim() === ""
        ? null
        : v;
  }

  return out;
}

/* ================= GET ================= */

/**
 * GET /api/admin/seo
 * GET /api/admin/seo?path=/x
 */
export async function GET(req: NextRequest) {
  const { res } = await requireAdmin();

  if (res) return res;

  const db = supabaseAdmin();
  const path = req.nextUrl.searchParams.get("path");

  if (path) {
    const p = normalizePath(path);

    const [page, images] = await Promise.all([
      db
        .from("page_seo")
        .select("*")
        .eq("path", p)
        .maybeSingle(),

      db
        .from("image_alts")
        .select("*")
        .eq("page_path", p)
        .order("field"),
    ]);

    if (page.error) return dbError(page.error);

    if (!page.data) {
      return jsonError("Page not found", 404);
    }

    return NextResponse.json({
      data: page.data,
      images: images.data ?? [],
    });
  }

  const [pages, alts] = await Promise.all([
    db
      .from("page_seo")
      .select(
        "path,label,group_name,title,description,default_title,default_description,canonical,robots_index,robots_follow,og_image,schema_json,in_sitemap,updated_at",
      )
      .order("group_name")
      .order("label"),

    db
      .from("image_alts")
      .select("page_path,alt,default_alt"),
  ]);

  if (pages.error) return dbError(pages.error);

  const missingAlts: Record<string, number> = {};

  for (const a of (alts.data ?? []) as {
    page_path: string;
    alt: string | null;
    default_alt: string | null;
  }[]) {
    if (!a.alt && !a.default_alt) {
      missingAlts[a.page_path] =
        (missingAlts[a.page_path] ?? 0) + 1;
    }
  }

  return NextResponse.json({
    data: pages.data,
    missingAlts,
  });
}

/* ================= POST ================= */

/**
 * POST /api/admin/seo
 * Add a page manually.
 */
export async function POST(req: Request) {
  const { res } = await requireAdmin();

  if (res) return res;

  const { body, ignoredFields } = await readSeoBody(req);

  const parsed = seoPageSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      {
        error: firstIssue(parsed.error),
        details: parsed.error.issues.map((issue) => ({
          field: issue.path.join("."),
          message: issue.message,
        })),
      },
      { status: 400 },
    );
  }

  const path = normalizePath(parsed.data.path);

  const row = {
    ...clean(parsed.data, ignoredFields),
    path,
    group_name: groupForPath(path),
    label: parsed.data.label || path,
  };

  const { data, error } = await supabaseAdmin()
    .from("page_seo")
    .insert(row)
    .select("*")
    .single();

  if (error) {
    if (error.code === "23505") {
      return jsonError(
        "This page already exists in the SEO list.",
        409,
      );
    }

    return dbError(error);
  }

  bustSeoCache(SEO_TAGS.pages, path);

  return NextResponse.json(
    { data },
    { status: 201 },
  );
}

/* ================= PATCH ================= */

/**
 * PATCH /api/admin/seo
 * Update existing page SEO.
 */
export async function PATCH(req: Request) {
  const { res } = await requireAdmin();

  if (res) return res;

  // Normalize null boolean values before validation.
  const { body, ignoredFields } = await readSeoBody(req);

  const parsed = seoPageSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      {
        error: firstIssue(parsed.error),
        details: parsed.error.issues.map((issue) => ({
          field: issue.path.join("."),
          message: issue.message,
        })),
      },
      { status: 400 },
    );
  }

  const path = normalizePath(parsed.data.path);

  // Preserve existing values for ignored boolean fields.
  const row = clean(parsed.data, ignoredFields);

  if (Object.keys(row).length === 0) {
    return jsonError("Nothing to update");
  }

  const { data, error } = await supabaseAdmin()
    .from("page_seo")
    .update(row)
    .eq("path", path)
    .select("*")
    .maybeSingle();

  if (error) return dbError(error);

  if (!data) {
    return jsonError("Page not found", 404);
  }

  // Refresh SEO page and sitemap cache.
  bustSeoCache(SEO_TAGS.pages, path);
  bustSeoCache(SEO_TAGS.pages, "/sitemap.xml");

  return NextResponse.json({ data });
}

/* ================= DELETE ================= */

/**
 * DELETE /api/admin/seo?path=/x
 * Remove SEO entry.
 */
export async function DELETE(req: NextRequest) {
  const { res } = await requireAdmin();

  if (res) return res;

  const requestedPath = req.nextUrl.searchParams.get("path");

  if (!requestedPath) {
    return jsonError("Missing ?path=");
  }

  const path = normalizePath(requestedPath);
  const db = supabaseAdmin();

  await db
    .from("image_alts")
    .delete()
    .eq("page_path", path);

  const { error } = await db
    .from("page_seo")
    .delete()
    .eq("path", path);

  if (error) return dbError(error);

  bustSeoCache(SEO_TAGS.pages, path);
  bustSeoCache(SEO_TAGS.alts);

  return NextResponse.json({ ok: true });
}

/* ================= PUT ================= */

/**
 * PUT /api/admin/seo
 * Create or update page SEO.
 * Used by blog editor.
 */
export async function PUT(req: Request) {
  const { res } = await requireAdmin();

  if (res) return res;

  const { body, ignoredFields } = await readSeoBody(req);

  const parsed = seoUpsertSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      {
        error: firstIssue(parsed.error),
        details: parsed.error.issues.map((issue) => ({
          field: issue.path.join("."),
          message: issue.message,
        })),
      },
      { status: 400 },
    );
  }

  const { from_path, ...rest } = parsed.data;

  const path = normalizePath(rest.path);
  const db = supabaseAdmin();

  // Move existing SEO entry when the slug changes.
  if (from_path && normalizePath(from_path) !== path) {
    const old = normalizePath(from_path);

    const { data: clash } = await db
      .from("page_seo")
      .select("path")
      .eq("path", path)
      .maybeSingle();

    if (!clash) {
      await db
        .from("page_seo")
        .update({ path })
        .eq("path", old);

      await db
        .from("image_alts")
        .update({ page_path: path })
        .eq("page_path", old);
    } else {
      await db
        .from("page_seo")
        .delete()
        .eq("path", old);
    }

    bustSeoCache(SEO_TAGS.pages, old);
  }

  const row = {
    ...clean(rest, ignoredFields),
    path,
    group_name: rest.group_name || groupForPath(path),
  };

  const { data, error } = await db
    .from("page_seo")
    .upsert(row, { onConflict: "path" })
    .select("*")
    .single();

  if (error) return dbError(error);

  bustSeoCache(SEO_TAGS.pages, path);
  bustSeoCache(SEO_TAGS.pages, "/sitemap.xml");

  return NextResponse.json({ data });
}