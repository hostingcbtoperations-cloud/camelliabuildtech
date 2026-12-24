import { NextResponse } from "next/server";
import { db, isConfigured } from "@/app/locations/_data/db";

/** Longest allowed value for each field of the form. */
const FIELDS = { name: 100, email: 200, phone: 40, company: 150, service: 100, details: 4000, page: 200 } as const;
const OPTIONAL = ["company"];

// Simple limit per visitor: 5 messages in 10 minutes.
const WINDOW = 10 * 60 * 1000;
const recent = new Map<string, number[]>();
function tooMany(ip: string) {
  const now = Date.now();
  if (recent.size > 5000) recent.clear();
  const times = (recent.get(ip) ?? []).filter((t) => now - t < WINDOW);
  recent.set(ip, [...times, now]);
  return times.length >= 5;
}

const fail = (error: string, status: number) => NextResponse.json({ error }, { status });

export async function POST(req: Request) {
  const input = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (!input || typeof input !== "object") return fail("Invalid request.", 400);
  if (input.website) return NextResponse.json({ ok: true }); // hidden field: only bots fill it in

  const row: Record<string, string | null> = {};
  for (const [field, max] of Object.entries(FIELDS)) {
    const value = typeof input[field] === "string" ? (input[field] as string).trim() : "";
    if (!value && !OPTIONAL.includes(field)) return fail("Please fill in all required fields.", 400);
    if (value.length > max) return fail(`The ${field} field is too long.`, 400);
    row[field] = value || null;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(row.email!)) return fail("Please check your email address.", 400);
  if (!row.page!.startsWith("/locations")) return fail("Invalid request.", 400);

  if (tooMany(req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown"))
    return fail("You have sent several messages already. Please try again in a few minutes.", 429);

  if (!isConfigured()) {
    console.error("location inquiry: Supabase is not connected");
    return fail("unavailable", 503);
  }
  try {
    await db("", { method: "POST", body: JSON.stringify(row) }, "location_inquiries");
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("location inquiry:", e);
    return fail("unavailable", 500);
  }
}