import { NextResponse, type NextRequest } from "next/server";
import { jsonError, requireAdmin } from "@/lib/auth";
import { getAnalytics, parseRange } from "@/lib/analytics/queries";

/** GET /api/admin/analytics?range=today|yesterday|7d|30d|90d */
export async function GET(req: NextRequest) {
  const { res } = await requireAdmin();
  if (res) return res;
  try {
    const data = await getAnalytics(parseRange(req.nextUrl.searchParams.get("range")));
    return NextResponse.json({ data });
  } catch (e) {
    const msg = e instanceof Error ? e.message : "Failed to load analytics";
    if (/analytics_summary|page_views/.test(msg)) {
      return jsonError("Analytics tables missing — run supabase/003_analytics.sql in the Supabase SQL editor.", 500);
    }
    return jsonError(msg, 500);
  }
}
