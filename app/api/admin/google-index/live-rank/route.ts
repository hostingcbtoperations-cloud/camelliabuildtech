import { NextResponse, type NextRequest } from "next/server";
import { jsonError, requireAdmin } from "@/lib/auth";
import { liveRank, recentChecks } from "@/lib/google-index/service";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

/** GET: last 20 live checks */
export async function GET() {
  const { res } = await requireAdmin();
  if (res) return res;
  try {
    return NextResponse.json({ checks: await recentChecks() });
  } catch (e) {
    return jsonError(e instanceof Error ? e.message : "Failed to load checks", 500);
  }
}

/** POST { keyword, country?: "in", pages?: 1-10 }: search Google now. 1 Serper request per result page. */
export async function POST(req: NextRequest) {
  const { res } = await requireAdmin();
  if (res) return res;
  if (!process.env.SERPER_API_KEY) return jsonError("SERPER_API_KEY is not set", 400);
  const body = await req.json().catch(() => null);
  const keyword = typeof body?.keyword === "string" ? body.keyword.trim().toLowerCase().replace(/\s+/g, " ") : "";
  const country = body?.country ?? "in";
  if (!keyword || keyword.length > 200) return jsonError("Enter a keyword (max 200 characters)", 400);
  if (typeof country !== "string" || !/^[a-z]{2}$/.test(country)) return jsonError("country must be a 2-letter code", 400);
  const pages = Math.min(Math.max(Math.floor(Number(body?.pages)) || 3, 1), 10);
  try {
    return NextResponse.json(await liveRank(keyword, country, pages));
  } catch (e) {
    return jsonError(e instanceof Error ? e.message : "Live check failed", 500);
  }
}
