
import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";

import { dbError, jsonError, requireAdmin } from "@/lib/auth";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { SITE_URL } from "@/lib/env";
import { auditMany, type AuditResult } from "@/lib/seo-audit";

/* ==========================================================
   CONFIGURATION
========================================================== */

export const maxDuration = 60;

const BLOG_TABLE = "blogs_v2";
const API_TIMEOUT = 8000;
const MAX_AUDIT_PAGES = 8;

const NO_CACHE_HEADERS = {
  "Cache-Control": "private, no-store, max-age=0",
};

type Target = {
  path: string;
  label: string;
};

/* ==========================================================
   VALIDATE LOCAL PAGE PATH
========================================================== */

function isLocalPath(path: string): boolean {
  if (!path.startsWith("/") || path.startsWith("//")) {
    return false;
  }

  if (/[\u0000-\u001f\u007f\\]/.test(path)) {
    return false;
  }

  try {
    const origin = "https://example.invalid";

    return new URL(path, origin).origin === origin;
  } catch {
    return false;
  }
}

/* ==========================================================
   GET ALL AUDIT TARGETS

   SEO Pages + Published Blogs
   Lightweight database queries only
========================================================== */

async function targets() {
  const db = supabaseAdmin();

  const [pages, blogs] = await Promise.all([
    db
      .from("page_seo")
      .select("path,label")
      .order("group_name")
      .order("label")
      .abortSignal(AbortSignal.timeout(API_TIMEOUT)),

    db
      .from(BLOG_TABLE)
      .select("slug,title")
      .eq("published", true)
      .order("created_at", {
        ascending: false,
      })
      .abortSignal(AbortSignal.timeout(API_TIMEOUT)),
  ]);

  /* Do not silently ignore database errors */

  const error = pages.error || blogs.error;

  if (error) {
    console.error("[SEO AUDIT TARGETS]", {
      code: error.code,
      message: error.message,
    });

    return {
      list: [] as Target[],
      error,
    };
  }

  const map = new Map<string, Target>();

  /* Add SEO pages */

  for (const p of (pages.data ?? []) as {
    path: string;
    label: string | null;
  }[]) {
    if (
      typeof p.path !== "string" ||
      !isLocalPath(p.path)
    ) {
      continue;
    }

    map.set(p.path, {
      path: p.path,
      label: p.label || p.path,
    });
  }

  /* Add published blogs from blogs_v2 */

  for (const b of (blogs.data ?? []) as {
    slug: string;
    title: string;
  }[]) {
    if (
      typeof b.slug !== "string" ||
      !b.slug.trim()
    ) {
      continue;
    }

    const path = `/blog/${b.slug}`;

    if (!isLocalPath(path)) continue;

    if (!map.has(path)) {
      map.set(path, {
        path,
        label: b.title || b.slug,
      });
    }
  }

  /* Always include homepage */

  if (!map.has("/")) {
    map.set("/", {
      path: "/",
      label: "Home",
    });
  }

  return {
    list: [...map.values()],
    error: null,
  };
}

/* ==========================================================
   AUDIT WEBSITE ORIGIN
========================================================== */

const originFor = (req: NextRequest) =>
  process.env.NODE_ENV === "production" &&
  process.env.NEXT_PUBLIC_SITE_URL
    ? SITE_URL
    : req.nextUrl.origin;

/* ==========================================================
   GET /api/admin/seo-audit

   Returns:
   targets, results, summary
========================================================== */

export async function GET() {
  const { res } = await requireAdmin();

  if (res) return res;

  const db = supabaseAdmin();

  const [targetResult, saved] = await Promise.all([
    targets(),

    db
      .from("seo_audits")
      .select("*")
      .abortSignal(AbortSignal.timeout(API_TIMEOUT)),
  ]);

  if (targetResult.error) {
    return dbError(targetResult.error);
  }

  if (saved.error) {
    console.error("[SEO AUDIT GET]", {
      code: saved.error.code,
      message: saved.error.message,
    });

    return dbError(saved.error);
  }

  const list = targetResult.list;

  const results = (saved.data ?? []) as AuditResult[];

  const live = new Set(
    list.map((t) => t.path)
  );

  const current = results
    .filter((r) => live.has(r.path))
    .map((r) => ({
      ...r,
      issues: [...(r.issues ?? [])],
    }));

  /* ========================================================
     FIND DUPLICATE TITLES / DESCRIPTIONS
  ======================================================== */

  const dupe = (
    key: "title" | "description"
  ) => {
    const seen = new Map<string, string[]>();

    for (const r of current) {
      const value = r[key]
        ?.trim()
        .toLowerCase();

      if (!value) continue;

      const paths = seen.get(value) ?? [];

      paths.push(r.path);

      seen.set(value, paths);
    }

    return seen;
  };

  const titles = dupe("title");
  const descs = dupe("description");

  /* ========================================================
     ADD DUPLICATE SEO WARNINGS
  ======================================================== */

  for (const r of current) {
    const titleKey =
      r.title?.trim().toLowerCase() ?? "";

    const descriptionKey =
      r.description?.trim().toLowerCase() ?? "";

    const t = titles.get(titleKey);
    const d = descs.get(descriptionKey);

    /* Duplicate title */

    if (
      t &&
      t.length > 1 &&
      !r.issues.some(
        (i) => i.code === "duplicate_title"
      )
    ) {
      r.issues.push({
        level: "warning",
        code: "duplicate_title",
        message: `Same title as ${
          t.length - 1
        } other page(s)`,
      });

      r.score = Math.max(
        0,
        r.score - 6
      );
    }

    /* Duplicate description */

    if (
      d &&
      d.length > 1 &&
      !r.issues.some(
        (i) =>
          i.code === "duplicate_description"
      )
    ) {
      r.issues.push({
        level: "warning",
        code: "duplicate_description",
        message: `Same description as ${
          d.length - 1
        } other page(s)`,
      });

      r.score = Math.max(
        0,
        r.score - 6
      );
    }
  }

  /* ========================================================
     CALCULATE SEO SUMMARY
  ======================================================== */

  const count = (level: string) =>
    current.reduce(
      (total, result) =>
        total +
        result.issues.filter(
          (issue) => issue.level === level
        ).length,
      0
    );

  const timed = current.filter(
    (r) =>
      typeof r.response_ms === "number" &&
      Number.isFinite(r.response_ms) &&
      r.response_ms >= 0
  );

  /* Issue types across website */

  const byCode = new Map<
    string,
    {
      code: string;
      level: string;
      pages: number;
    }
  >();

  for (const r of current) {
    const counted = new Set<string>();

    for (const issue of r.issues) {
      // Count each issue code once per page
      if (counted.has(issue.code)) {
        continue;
      }

      counted.add(issue.code);

      const entry =
        byCode.get(issue.code) ?? {
          code: issue.code,
          level: issue.level,
          pages: 0,
        };

      entry.pages++;

      byCode.set(issue.code, entry);
    }
  }

  /* ========================================================
     RETURN ADMIN RESPONSE
  ======================================================== */

  return NextResponse.json(
    {
      targets: list,

      results: current,

      summary: {
        pages: list.length,

        audited: current.length,

        score: current.length
          ? Math.round(
              current.reduce(
                (total, r) =>
                  total + r.score,
                0
              ) / current.length
            )
          : null,

        errors: count("error"),

        warnings: count("warning"),

        notices: count("info"),

        avg_response_ms: timed.length
          ? Math.round(
              timed.reduce(
                (total, r) =>
                  total +
                  (r.response_ms ?? 0),
                0
              ) / timed.length
            )
          : null,

        last_checked:
          current.reduce<string | null>(
            (latest, r) =>
              !latest ||
              r.checked_at > latest
                ? r.checked_at
                : latest,
            null
          ),

        issue_types: [
          ...byCode.values(),
        ].sort(
          (a, b) => b.pages - a.pages
        ),
      },
    },
    {
      status: 200,
      headers: NO_CACHE_HEADERS,
    }
  );
}

/* ==========================================================
   POST REQUEST VALIDATION
========================================================== */

const bodySchema = z.object({
  paths: z
    .array(
      z
        .string()
        .max(500)
        .refine(isLocalPath, {
          message: "Invalid local page path",
        })
    )
    .min(1)
    .max(MAX_AUDIT_PAGES),
});

/* ==========================================================
   POST /api/admin/seo-audit

   Audit maximum 8 pages per request
========================================================== */

export async function POST(req: NextRequest) {
  const { res } = await requireAdmin();

  if (res) return res;

  /* Validate request body */

  const body = await req.json().catch(
    () => null
  );

  const parsed = bodySchema.safeParse(body);

  if (!parsed.success) {
    return jsonError(
      "Send { paths: [...] } with 1–8 valid page paths",
      400
    );
  }

  /* Load allowed website pages */

  const targetResult = await targets();

  if (targetResult.error) {
    return dbError(targetResult.error);
  }

  const allowed = new Set(
    targetResult.list.map(
      (target) => target.path
    )
  );

  /* Prevent repeated paths in same batch */

  const paths = [
    ...new Set(parsed.data.paths),
  ].filter(
    (path) => allowed.has(path)
  );

  if (!paths.length) {
    return jsonError(
      "Unknown page path(s)",
      400
    );
  }

  /* Run SEO audit */

  let results: AuditResult[];

  try {
    results = await auditMany(
      originFor(req),
      paths
    );
  } catch (error) {
    console.error(
      "[SEO AUDIT EXECUTION]",
      error
    );

    return jsonError(
      "Unable to complete SEO audit",
      500
    );
  }

  /* Save latest results */

  const { error } = await supabaseAdmin()
    .from("seo_audits")
    .upsert(results, {
      onConflict: "path",
    })
    .abortSignal(
      AbortSignal.timeout(API_TIMEOUT)
    );

  if (error) {
    console.error("[SEO AUDIT SAVE]", {
      code: error.code,
      message: error.message,
    });

    return dbError(error);
  }

  return NextResponse.json(
    { results },
    {
      status: 200,
      headers: NO_CACHE_HEADERS,
    }
  );
}
