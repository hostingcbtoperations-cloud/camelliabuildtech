import { NextResponse, type NextRequest } from "next/server";
import { jsonError, requireAdmin } from "@/lib/auth";
import { missingEnv } from "@/lib/google-index/config";
import { getSummary, listPages } from "@/lib/google-index/service";
import { FILTERS, type Filter } from "@/lib/google-index/types";

export const dynamic = "force-dynamic";

/**
 * GET /api/admin/google-index?filter=indexed&q=search&sort=position&page=1&limit=25
 * Saved index status and rank of every page
 */
export async function GET(req: NextRequest) {
  const { res } = await requireAdmin();
  if (res) return res;
  const missing = missingEnv();
  if (missing.length) return NextResponse.json({ configured: false, missing });

  const sp = req.nextUrl.searchParams;
  try {
    const page = Math.max(Math.floor(Number(sp.get("page"))) || 1, 1);
    const limit = Math.min(Math.max(Math.floor(Number(sp.get("limit"))) || 25, 1), 100);
    const f = sp.get("filter") as Filter;
    const [list, summary] = await Promise.all([
      listPages({
        filter: FILTERS.includes(f) ? f : "all",
        q: sp.get("q")?.trim() || undefined,
        sort: sp.get("sort") ?? "impressions",
        page,
        limit,
      }),
      getSummary(),
    ]);
    return NextResponse.json({ configured: true, liveRank: Boolean(process.env.SERPER_API_KEY), summary, ...list, page, limit });
  } catch (e) {
    return jsonError(e instanceof Error ? e.message : "Failed to load pages", 500);
  }
}
