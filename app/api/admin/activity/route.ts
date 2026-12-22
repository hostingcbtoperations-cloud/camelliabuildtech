import { NextResponse } from "next/server";
import { jsonError } from "@/lib/auth";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { getMaster } from "@/lib/admin/access";

export const dynamic = "force-dynamic";
const PER_PAGE = 30;

/** GET /api/admin/activity?page=1&email=... (master only) */
export async function GET(req: Request) {
  if (!(await getMaster())) return jsonError("Only the master admin can see activity.", 403);
  const params = new URL(req.url).searchParams;
  const page = Math.min(10000, Math.max(1, Math.trunc(Number(params.get("page"))) || 1));
  const email = params.get("email");

  let q = supabaseAdmin().from("admin_activity").select("*", { count: "exact" });
  if (email) q = q.eq("actor_email", email);
  const { data, error, count } = await q
    .order("id", { ascending: false })
    .range((page - 1) * PER_PAGE, page * PER_PAGE - 1);
  if (error) return jsonError(error.message, 500);
  return NextResponse.json({ rows: data ?? [], pages: Math.max(1, Math.ceil((count ?? 0) / PER_PAGE)) });
}
