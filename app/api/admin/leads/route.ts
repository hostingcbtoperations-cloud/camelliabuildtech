import { NextResponse, type NextRequest } from "next/server";
import { dbError, requireAdmin } from "@/lib/auth";
import { supabaseAdmin } from "@/lib/supabase/admin";

/**
 * GET /api/admin/leads
 *   ?status=new|contacted|closed  ?source=contact|project  ?q=search
 *   ?page=1  ?limit=100 (max 500)
 */
export async function GET(req: NextRequest) {
  const { res } = await requireAdmin();
  if (res) return res;

  const sp = req.nextUrl.searchParams;
  const limit = Math.min(Math.max(Number(sp.get("limit")) || 100, 1), 500);
  const page = Math.max(Number(sp.get("page")) || 1, 1);
  const from = (page - 1) * limit;

  let q = supabaseAdmin()
    .from("leads")
    .select("*", { count: "exact" })
    .order("created_at", { ascending: false })
    .range(from, from + limit - 1);

  const status = sp.get("status");
  if (status === "new" || status === "contacted" || status === "closed") q = q.eq("status", status);
  const source = sp.get("source");
  if (source === "contact" || source === "project") q = q.eq("source", source);

  const search = sp.get("q")?.trim().replace(/[,()]/g, " ");
  if (search) q = q.or(`name.ilike.%${search}%,email.ilike.%${search}%,subject.ilike.%${search}%`);

  const { data, error, count } = await q;
  if (error) return dbError(error);

  return NextResponse.json({ data, count, page, limit });
}
