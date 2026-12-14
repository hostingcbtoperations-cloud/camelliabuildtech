import { NextResponse, type NextRequest } from "next/server";
import { jsonError, requireAdmin } from "@/lib/auth";
import { getVisits, parseRange } from "@/lib/analytics/queries";

/**
 * GET /api/admin/analytics/visits?range=7d&page=1&limit=50&q=search&visitor=<id>
 * Latest page views: page, location, device, OS, browser, IP, time on page
 */
export async function GET(req: NextRequest) {
  const { res } = await requireAdmin();
  if (res) return res;
  const sp = req.nextUrl.searchParams;
  try {
    const page = Math.max(Number(sp.get("page")) || 1, 1);
    const limit = Math.min(Math.max(Number(sp.get("limit")) || 50, 1), 200);
    const result = await getVisits({
      range: parseRange(sp.get("range")),
      page,
      limit,
      q: sp.get("q") ?? undefined,
      visitor: sp.get("visitor") ?? undefined,
    });
    return NextResponse.json({ ...result, page, limit });
  } catch (e) {
    return jsonError(e instanceof Error ? e.message : "Failed to load visits", 500);
  }
}
