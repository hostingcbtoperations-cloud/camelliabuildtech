import { NextResponse, type NextRequest } from "next/server";
import { jsonError, requireAdmin } from "@/lib/auth";
import { pageDetail } from "@/lib/google-index/service";

/** GET /api/admin/google-index/page?url=<full url>: keywords and daily position of one page */
export async function GET(req: NextRequest) {
  const { res } = await requireAdmin();
  if (res) return res;
  const url = req.nextUrl.searchParams.get("url");
  if (!url) return jsonError("url is required", 400);
  try {
    const detail = await pageDetail(url);
    return detail ? NextResponse.json(detail) : jsonError("Page not found", 404);
  } catch (e) {
    return jsonError(e instanceof Error ? e.message : "Failed to load page", 500);
  }
}
