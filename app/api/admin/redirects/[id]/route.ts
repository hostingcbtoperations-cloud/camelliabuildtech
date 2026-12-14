/* PATCH  /api/admin/redirects/:id   → { source?, destination?, status_code?, enabled?, note? }
   DELETE /api/admin/redirects/:id */
import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import {
  findLoop,
  normalizeDestination,
  normalizeSource,
  REDIRECT_CODES,
  validateRedirect,
  type RedirectCode,
  type RedirectRow,
  type RedirectRule,
} from "@/lib/redirects";

// ⚠️ ADMIN AUTH: /api/admin/services wala admin check yahan bhi lagao.

type Ctx = { params: Promise<{ id: string }> };
const err = (message: string, status = 400) => NextResponse.json({ error: message }, { status });

export async function PATCH(req: Request, { params }: Ctx) {
  const { id } = await params;
  const body = (await req.json().catch(() => null)) as Partial<RedirectRow> | null;
  if (!body) return err("Invalid JSON");

  const db = supabaseAdmin();
  const { data: cur, error: e1 } = await db.from("redirects").select("*").eq("id", id).maybeSingle();
  if (e1) return err(e1.message, 500);
  if (!cur) return err("Redirect not found", 404);

  const current = cur as RedirectRow;
  const source = body.source !== undefined ? normalizeSource(body.source) : current.source;
  const destination =
    body.destination !== undefined ? normalizeDestination(body.destination) : current.destination;
  const status_code = REDIRECT_CODES.includes(body.status_code as RedirectCode)
    ? (body.status_code as RedirectCode)
    : current.status_code;
  const enabled = typeof body.enabled === "boolean" ? body.enabled : current.enabled;
  const note = body.note !== undefined ? body.note?.trim() || null : current.note;

  const problem = validateRedirect(source, destination);
  if (problem) return err(problem);

  if (enabled) {
    const { data: others } = await db
      .from("redirects")
      .select("source,destination,status_code")
      .eq("enabled", true)
      .neq("id", id);
    const loop = findLoop(source, [...((others ?? []) as RedirectRule[]), { source, destination, status_code }]);
    if (loop) return err(loop);
  }

  const { data, error } = await db
    .from("redirects")
    .update({ source, destination, status_code, enabled, note })
    .eq("id", id)
    .select("*")
    .single();
  if (error) return err(error.code === "23505" ? "This old URL is already used by another redirect" : error.message);
  return NextResponse.json({ data });
}

export async function DELETE(_req: Request, { params }: Ctx) {
  const { id } = await params;
  const { error } = await supabaseAdmin().from("redirects").delete().eq("id", id);
  if (error) return err(error.message, 500);
  return NextResponse.json({ ok: true });
}
