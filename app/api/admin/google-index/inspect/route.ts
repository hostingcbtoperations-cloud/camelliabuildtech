import { NextResponse, type NextRequest } from "next/server";
import { jsonError, requireAdmin } from "@/lib/auth";
import { inspectBatch } from "@/lib/google-index/service";

export const maxDuration = 60;

const isUrlList = (v: unknown): v is string[] =>
  Array.isArray(v) && v.length > 0 && v.every((u: unknown) => typeof u === "string");

/**
 * POST /api/admin/google-index/inspect  { urls?: string[], before?: ISO date }
 * Asks Google for the index status of up to 8 pages per call
 */
export async function POST(req: NextRequest) {
  const { res } = await requireAdmin();
  if (res) return res;
  const body = (await req.json().catch(() => null)) as { urls?: unknown; before?: string } | null;
  const before = new Date(body?.before ?? Date.now());
  const urls = body?.urls;
  if (isNaN(before.getTime())) return jsonError("Invalid 'before' date", 400);
  if (urls !== undefined && !isUrlList(urls)) {
    return jsonError("'urls' must be a list of URLs", 400);
  }
  try {
    return NextResponse.json(await inspectBatch({ urls: urls ?? [], before: before.toISOString() }));
  } catch (e) {
    return jsonError(e instanceof Error ? e.message : "Index check failed", 500);
  }
}