import { NextResponse } from "next/server";
import { dbError, jsonError } from "@/lib/auth";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { firstIssue, leadCreateSchema } from "@/lib/admin/validation";
import { sendLeadEmails } from "@/lib/brevo";
import { sendLeadWhatsApp } from "@/lib/Whatsapp";
 

// basic spam protection: max 5 submissions per IP per 10 minutes (per server instance)
const WINDOW = 10 * 60 * 1000;
const LIMIT = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > LIMIT;
}

/** PUBLIC — POST /api/leads (Contact + Project Inquiry forms) */
export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) return jsonError("Too many requests. Please try again in a few minutes.", 429);

  const parsed = leadCreateSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return jsonError(firstIssue(parsed.error));

  const { website, ...lead } = parsed.data;
  if (website) return NextResponse.json({ ok: true }, { status: 201 }); // bot (honeypot)

  // empty strings → null
  const row: Record<string, unknown> = {};
  for (const [k, v] of Object.entries({ ...lead, source: lead.source ?? "contact" })) {
    if (v !== undefined) row[k] = v === "" ? null : v;
  }

  const { data, error } = await supabaseAdmin().from("leads").insert(row).select("id").single();
  if (error) return dbError(error, "Could not send your message");

  const leadId = (data as { id: string }).id;
  const info = {
    name: lead.name,
    email: lead.email,
    phone: lead.phone,
    source: lead.source ?? "contact",
    subject: lead.subject,
    message: lead.message,
    project_type: lead.project_type,
    budget: lead.budget,
    location: lead.location,
  };

  // Brevo emails (team + thank-you) aur WhatsApp alert (917984410225) EK SAATH.
  // allSettled: koi ek fail ho to bhi lead save hai aur user ko success hi milega.
  const [emailRes, waRes] = await Promise.allSettled([sendLeadEmails(info, leadId), sendLeadWhatsApp(info, leadId)]);
  if (emailRes.status === "rejected") console.error("[leads] email failed:", emailRes.reason);
  if (waRes.status === "rejected") console.error("[leads] whatsapp failed:", waRes.reason);

  return NextResponse.json({ ok: true, message: "Thank you! We will get back to you soon." }, { status: 201 });
}