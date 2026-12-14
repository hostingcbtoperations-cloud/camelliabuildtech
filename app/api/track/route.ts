import { NextResponse } from "next/server";
import { z } from "zod";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { parseUA } from "@/lib/analytics/ua";
import { getClientIp, lookupGeo } from "@/lib/analytics/geo";
import { SITE_URL } from "@/lib/env";

/* -------------------------------------------------------------------------- */
/*  PUBLIC — POST /api/track   (sent by <Analytics /> on every page view)      */
/*  Saves: page, referrer, UTM, device, OS, browser, IP, country/city.         */
/* -------------------------------------------------------------------------- */

const id = z.string().regex(/^[A-Za-z0-9_-]{8,64}$/);
const opt = (max: number) => z.string().max(max).optional();

const schema = z.object({
  vid: id,
  sid: id,
  path: z.string().max(500).startsWith("/"),
  title: opt(300),
  referrer: opt(1000),
  screen: opt(20),
  lang: opt(20),
  utm_source: opt(100),
  utm_medium: opt(100),
  utm_campaign: opt(150),
});

// light abuse protection: max 120 hits per IP per minute (per server instance)
const hits = new Map<string, { n: number; at: number }>();
function limited(ip: string) {
  const now = Date.now();
  const h = hits.get(ip);
  if (!h || now - h.at > 60_000) {
    hits.set(ip, { n: 1, at: now });
    if (hits.size > 10_000) hits.clear();
    return false;
  }
  h.n++;
  return h.n > 120;
}

const siteHost = (() => {
  try {
    return new URL(SITE_URL).host.replace(/^www\./, "");
  } catch {
    return "";
  }
})();

export async function POST(req: Request) {
  // sendBeacon may post text/plain, so read text and parse
  const body = await req
    .text()
    .then((t) => JSON.parse(t) as unknown)
    .catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ ok: false }, { status: 400 });
  const d = parsed.data;

  // never track the admin / API
  if (d.path.startsWith("/admin") || d.path.startsWith("/api")) return new NextResponse(null, { status: 204 });

  const ua = parseUA(req.headers.get("user-agent"));
  if (ua.bot) return new NextResponse(null, { status: 204 });

  const ip = getClientIp(req.headers);
  if (ip && limited(ip)) return new NextResponse(null, { status: 429 });

  // external referrer only (internal clicks = null)
  let referrerHost: string | null = null;
  if (d.referrer) {
    try {
      const host = new URL(d.referrer).host.replace(/^www\./, "");
      const reqHost = (req.headers.get("host") ?? "").replace(/^www\./, "");
      if (host && host !== siteHost && host !== reqHost) referrerHost = host;
    } catch {
      /* invalid referrer */
    }
  }

  const geo = await lookupGeo(ip, req.headers);

  const { data, error } = await supabaseAdmin()
    .from("page_views")
    .insert({
      visitor_id: d.vid,
      session_id: d.sid,
      path: d.path,
      title: d.title || null,
      referrer: referrerHost ? d.referrer : null,
      referrer_host: referrerHost,
      utm_source: d.utm_source || null,
      utm_medium: d.utm_medium || null,
      utm_campaign: d.utm_campaign || null,
      ip,
      ...geo,
      device: ua.device,
      os: ua.os,
      browser: ua.browser,
      screen: d.screen || null,
      language: d.lang || null,
    })
    .select("id")
    .single();

  if (error) {
    console.error("[track]", error.message);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
  return NextResponse.json({ id: (data as { id: string }).id });
}
