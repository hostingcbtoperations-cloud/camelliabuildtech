import { NextResponse } from "next/server";
import { z } from "zod";
import { supabaseAdmin } from "@/lib/supabase/admin";

/** PUBLIC — POST /api/track/leave { id, duration_ms } — time spent on a page (sent with sendBeacon) */
const schema = z.object({
  id: z.string().uuid(),
  duration_ms: z
    .number()
    .int()
    .min(0)
    .max(4 * 60 * 60 * 1000),
});

export async function POST(req: Request) {
  const body = await req
    .text()
    .then((t) => JSON.parse(t) as unknown)
    .catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) return new NextResponse(null, { status: 204 });

  await supabaseAdmin()
    .from("page_views")
    .update({ duration_ms: parsed.data.duration_ms })
    .eq("id", parsed.data.id)
    .is("duration_ms", null); // set once
  return new NextResponse(null, { status: 204 });
}
