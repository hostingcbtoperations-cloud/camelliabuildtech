import "server-only";
import { supabaseAdmin } from "@/lib/supabase/admin";

/* -------------------------------------------------------------------------- */
/*  Analytics reads for the admin (service-role, server only)                  */
/* -------------------------------------------------------------------------- */

export const RANGES = ["today", "yesterday", "7d", "30d", "90d"] as const;
export type Range = (typeof RANGES)[number];

type Named = { name: string; visitors: number };
export type AnalyticsSummary = {
  pageviews: number;
  visitors: number;
  sessions: number;
  avg_duration_ms: number;
  bounce_rate: number;
  daily: { day: string; pageviews: number; visitors: number }[];
  hourly: { hour: number; pageviews: number }[];
  top_pages: { path: string; title: string | null; views: number; visitors: number }[];
  referrers: Named[];
  countries: (Named & { code: string | null })[];
  cities: (Named & { code: string | null; region: string | null })[];
  devices: Named[];
  os: Named[];
  browsers: Named[];
  utm: (Named & { campaign: string | null })[];
};

const IST_MS = 5.5 * 60 * 60 * 1000;
const DAY = 86_400_000;

/** Start of "today" in India time, as a UTC Date */
function istMidnight(now = Date.now()) {
  const ist = now + IST_MS;
  return new Date(ist - (ist % DAY) - IST_MS);
}

export function rangeDates(range: Range): { from: Date; to: Date; days: number } {
  const today = istMidnight();
  const tomorrow = new Date(today.getTime() + DAY);
  switch (range) {
    case "today":
      return { from: today, to: tomorrow, days: 1 };
    case "yesterday":
      return { from: new Date(today.getTime() - DAY), to: today, days: 1 };
    case "7d":
      return { from: new Date(today.getTime() - 6 * DAY), to: tomorrow, days: 7 };
    case "30d":
      return { from: new Date(today.getTime() - 29 * DAY), to: tomorrow, days: 30 };
    case "90d":
      return { from: new Date(today.getTime() - 89 * DAY), to: tomorrow, days: 90 };
  }
}

export const parseRange = (v: string | null | undefined): Range =>
  (RANGES as readonly string[]).includes(v ?? "") ? (v as Range) : "7d";

async function summary(from: Date, to: Date): Promise<AnalyticsSummary> {
  const { data, error } = await supabaseAdmin().rpc("analytics_summary", {
    p_from: from.toISOString(),
    p_to: to.toISOString(),
    p_tz: "Asia/Kolkata",
  });
  if (error) throw new Error(error.message);
  return data as AnalyticsSummary;
}

/** visitors active in the last 5 minutes */
export async function liveVisitors(): Promise<number> {
  const since = new Date(Date.now() - 5 * 60 * 1000).toISOString();
  const { data } = await supabaseAdmin().from("page_views").select("visitor_id").gte("created_at", since).limit(5000);
  return new Set((data ?? []).map((r) => (r as { visitor_id: string }).visitor_id)).size;
}

/** Summary for a range + previous period (for % change) + live count, with zero-filled daily chart */
export async function getAnalytics(range: Range) {
  const { from, to, days } = rangeDates(range);
  const prevFrom = new Date(from.getTime() - (to.getTime() - from.getTime()));

  const [current, previous, live] = await Promise.all([summary(from, to), summary(prevFrom, from), liveVisitors()]);

  // fill missing days with 0 so the chart has every day
  const byDay = new Map(current.daily.map((d) => [d.day, d]));
  const daily = Array.from({ length: days }, (_, i) => {
    const key = new Date(from.getTime() + i * DAY + IST_MS).toISOString().slice(0, 10);
    return byDay.get(key) ?? { day: key, pageviews: 0, visitors: 0 };
  });

  const byHour = new Map(current.hourly.map((h) => [h.hour, h.pageviews]));
  const hourly = Array.from({ length: 24 }, (_, hour) => ({ hour, pageviews: byHour.get(hour) ?? 0 }));

  return {
    range,
    from: from.toISOString(),
    to: to.toISOString(),
    live,
    current: { ...current, daily, hourly },
    previous: {
      pageviews: previous.pageviews,
      visitors: previous.visitors,
      sessions: previous.sessions,
      avg_duration_ms: previous.avg_duration_ms,
      bounce_rate: previous.bounce_rate,
    },
  };
}

export type AnalyticsData = Awaited<ReturnType<typeof getAnalytics>>;

export type Visit = {
  id: string;
  visitor_id: string;
  session_id: string;
  path: string;
  title: string | null;
  referrer_host: string | null;
  utm_source: string | null;
  ip: string | null;
  country: string | null;
  country_code: string | null;
  region: string | null;
  city: string | null;
  device: string | null;
  os: string | null;
  browser: string | null;
  screen: string | null;
  duration_ms: number | null;
  created_at: string;
};

export async function getVisits(opts: { range: Range; page: number; limit: number; q?: string; visitor?: string }) {
  const { from, to } = rangeDates(opts.range);
  const start = (opts.page - 1) * opts.limit;
  let q = supabaseAdmin()
    .from("page_views")
    .select(
      "id,visitor_id,session_id,path,title,referrer_host,utm_source,ip,country,country_code,region,city,device,os,browser,screen,duration_ms,created_at",
      { count: "exact" },
    )
    .gte("created_at", from.toISOString())
    .lt("created_at", to.toISOString())
    .order("created_at", { ascending: false })
    .range(start, start + opts.limit - 1);

  if (opts.visitor) q = q.eq("visitor_id", opts.visitor);
  const s = opts.q?.trim().replace(/[,()]/g, " ");
  if (s) q = q.or(`path.ilike.%${s}%,city.ilike.%${s}%,country.ilike.%${s}%,ip.ilike.%${s}%`);

  const { data, error, count } = await q;
  if (error) throw new Error(error.message);
  return { data: (data ?? []) as Visit[], count: count ?? 0 };
}
