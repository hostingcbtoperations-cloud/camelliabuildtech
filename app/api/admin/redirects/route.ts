/* GET  /api/admin/redirects        → list
   POST /api/admin/redirects        → { source, destination, status_code?, note? }
                                      ya bulk: { items: [{ source, destination }, ...] } */
import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import {
  findLoop,
  normalizeDestination,
  normalizeSource,
  REDIRECT_CODES,
  validateRedirect,
  type RedirectCode,
  type RedirectRule,
} from "@/lib/redirects";

// ⚠️ ADMIN AUTH: aapke /api/admin/services route me jo login/admin check hai,
//    wahi yahan har handler ke shuru me lagao (agar middleware already /api/admin protect nahi karta).

type Input = { source?: string; destination?: string; status_code?: number; note?: string | null };

const err = (message: string, status = 400) => NextResponse.json({ error: message }, { status });

export async function GET() {
  const { data, error } = await supabaseAdmin()
    .from("redirects")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) return err(error.message, 500);
  return NextResponse.json({ data });
}

function clean(i: Input) {
  const source = normalizeSource(i.source ?? "");
  const destination = normalizeDestination(i.destination ?? "");
  const code = REDIRECT_CODES.includes(i.status_code as RedirectCode) ? (i.status_code as RedirectCode) : 301;
  const problem = validateRedirect(source, destination);
  return { row: { source, destination, status_code: code, note: i.note?.trim() || null }, problem };
}

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as (Input & { items?: Input[] }) | null;
  if (!body) return err("Invalid JSON");

  const db = supabaseAdmin();
  const { data: existing } = await db.from("redirects").select("source,destination,status_code").eq("enabled", true);
  const rules = (existing ?? []) as RedirectRule[];

  /* ---------- bulk ---------- */
  if (Array.isArray(body.items)) {
    const rows: ReturnType<typeof clean>["row"][] = [];
    const errors: string[] = [];
    body.items.forEach((it, i) => {
      const { row, problem } = clean(it);
      if (problem) errors.push(`Line ${i + 1}: ${problem}`);
      else rows.push(row);
    });
    if (!rows.length) return err(errors.join("\n") || "No valid lines found");

    const all = [...rules.filter((r) => !rows.some((x) => x.source === r.source)), ...rows];
    for (const r of rows) {
      const loop = findLoop(r.source, all);
      if (loop) return err(loop);
    }

    const { data, error } = await db.from("redirects").upsert(rows, { onConflict: "source" }).select("*");
    if (error) return err(error.message, 500);
    return NextResponse.json({ data, errors });
  }

  /* ---------- single ---------- */
  const { row, problem } = clean(body);
  if (problem) return err(problem);

  const loop = findLoop(row.source, [...rules.filter((r) => r.source !== row.source), row]);
  if (loop) return err(loop);

  const { data, error } = await db.from("redirects").insert(row).select("*").single();
  if (error) return err(error.code === "23505" ? "This old URL already exists — edit it instead" : error.message);
  return NextResponse.json({ data });
}
