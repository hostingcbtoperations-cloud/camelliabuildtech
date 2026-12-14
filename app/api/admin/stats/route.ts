import { NextResponse } from "next/server";
import { jsonError, requireAdmin } from "@/lib/auth";
import { getDashboardData } from "@/lib/admin/queries";

/** GET /api/admin/stats — same numbers as the dashboard (handy for widgets / mobile apps) */
export async function GET() {
  const { res } = await requireAdmin();
  if (res) return res;
  try {
    return NextResponse.json({ data: await getDashboardData() });
  } catch (e) {
    return jsonError(e instanceof Error ? e.message : "Failed to load stats", 500);
  }
}
