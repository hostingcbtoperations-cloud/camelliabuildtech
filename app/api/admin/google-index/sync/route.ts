import { NextResponse } from "next/server";
import { jsonError, requireAdmin } from "@/lib/auth";
import { syncAll } from "@/lib/google-index/service";

export const maxDuration = 60;

/** POST /api/admin/google-index/sync: pages from sitemap, rank from Search Console */
export async function POST() {
  const { res } = await requireAdmin();
  if (res) return res;
  try {
    return NextResponse.json(await syncAll());
  } catch (e) {
    return jsonError(e instanceof Error ? e.message : "Sync failed", 500);
  }
}
