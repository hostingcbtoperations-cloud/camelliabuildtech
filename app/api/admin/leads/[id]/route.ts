import { NextResponse } from "next/server";
import { dbError, jsonError, requireAdmin } from "@/lib/auth";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { firstIssue, leadUpdateSchema } from "@/lib/admin/validation";

type Ctx = { params: Promise<{ id: string }> };

/** PATCH /api/admin/leads/:id  { status?, note? } */
export async function PATCH(req: Request, { params }: Ctx) {
  const { res } = await requireAdmin();
  if (res) return res;
  const { id } = await params;

  const parsed = leadUpdateSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return jsonError(firstIssue(parsed.error));
  if (Object.keys(parsed.data).length === 0) return jsonError("Nothing to update");

  const { data, error } = await supabaseAdmin()
    .from("leads")
    .update(parsed.data)
    .eq("id", id)
    .select("*")
    .maybeSingle();
  if (error) return dbError(error);
  if (!data) return jsonError("Lead not found", 404);
  return NextResponse.json({ data });
}

/** DELETE /api/admin/leads/:id */
export async function DELETE(_req: Request, { params }: Ctx) {
  const { res } = await requireAdmin();
  if (res) return res;
  const { id } = await params;

  const { error } = await supabaseAdmin().from("leads").delete().eq("id", id);
  if (error) return dbError(error);
  return NextResponse.json({ ok: true });
}
