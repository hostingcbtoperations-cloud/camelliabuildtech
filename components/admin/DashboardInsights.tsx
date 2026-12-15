import Link from "next/link";
import { getAnalytics } from "@/lib/analytics/queries";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { cn } from "@/lib/utils";
import { Card, CardHead } from "./ui";
import { IconChart, IconClock, IconEye, IconGauge, IconMonitor, IconSmartphone, IconUsers } from "./icons";

/* -------------------------------------------------------------------------- */
/*  Dashboard: "Website today" (analytics) + "SEO health" (audit) widgets      */
/*  Server component — shows a setup hint if the SQL hasn't been run yet.      */
/* -------------------------------------------------------------------------- */

const nf = (n: number) => n.toLocaleString("en-IN");
const dur = (ms: number) => {
  if (!ms) return "—";
  const s = Math.round(ms / 1000);
  return s < 60 ? `${s}s` : `${Math.floor(s / 60)}m ${s % 60}s`;
};

async function seoHealth() {
  const { data, error } = await supabaseAdmin().from("seo_audits").select("score,issues");
  if (error || !data?.length) return null;
  const rows = data as { score: number; issues: { level: string }[] }[];
  return {
    score: Math.round(rows.reduce((n, r) => n + r.score, 0) / rows.length),
    pages: rows.length,
    errors: rows.reduce((n, r) => n + r.issues.filter((i) => i.level === "error").length, 0),
    warnings: rows.reduce((n, r) => n + r.issues.filter((i) => i.level === "warning").length, 0),
  };
}

export default async function DashboardInsights() {
  const [today, seo] = await Promise.all([getAnalytics("today").catch(() => null), seoHealth().catch(() => null)]);
  const c = today?.current;
  const mobile = c?.devices.find((d) => d.name === "mobile")?.visitors ?? 0;
  const desktop = c?.devices.find((d) => d.name === "desktop")?.visitors ?? 0;
  const tone = seo ? (seo.score >= 90 ? "#10b981" : seo.score >= 70 ? "#f59e0b" : "#ef4444") : "#cbd5e1";

  return (
    <div className="grid gap-6 xl:grid-cols-3">
      {/* ---------- website today ---------- */}
      <Card className="xl:col-span-2">
        <CardHead
          title="Website today"
          desc="Live visitor analytics"
          action={
            <Link href="/admin/analytics" className="text-sm font-semibold text-accent hover:underline">
              Full analytics
            </Link>
          }
        />
        {!c || !today ? (
          <div className="p-6 text-sm text-slate-500">
            Analytics not set up yet — run <code>supabase/003_analytics.sql</code> and add{" "}
            <code>&lt;Analytics /&gt;</code> to <code>app/layout.tsx</code>.
          </div>
        ) : (
          <div className="grid gap-5 p-5 sm:p-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
            <div className="grid grid-cols-2 gap-3">
              {[
                {
                  label: "Live now",
                  value: nf(today.live),
                  icon: (
                    <span className="relative flex size-2.5">
                      <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex size-2.5 rounded-full bg-emerald-500" />
                    </span>
                  ),
                },
                {
                  label: "Visitors",
                  value: nf(c.visitors),
                  icon: <IconUsers width={15} height={15} className="text-accent" />,
                },
                {
                  label: "Page views",
                  value: nf(c.pageviews),
                  icon: <IconEye width={15} height={15} className="text-violet-500" />,
                },
                {
                  label: "Avg. time",
                  value: dur(c.avg_duration_ms),
                  icon: <IconClock width={15} height={15} className="text-amber-500" />,
                },
              ].map((k) => (
                <div key={k.label} className="rounded-xl bg-slate-50 px-4 py-3">
                  <p className="flex items-center gap-1.5 text-xs text-slate-500">
                    {k.icon} {k.label}
                  </p>
                  <p className="mt-1 text-2xl font-bold tracking-[-0.03em] tabular-nums">{k.value}</p>
                </div>
              ))}
              <div className="col-span-2 flex items-center gap-4 rounded-xl bg-slate-50 px-4 py-3 text-sm text-slate-600">
                <span className="flex items-center gap-1.5">
                  <IconSmartphone width={15} height={15} /> {nf(mobile)} mobile
                </span>
                <span className="flex items-center gap-1.5">
                  <IconMonitor width={15} height={15} /> {nf(desktop)} desktop
                </span>
              </div>
            </div>
            <div>
              <p className="mb-2 text-xs font-semibold tracking-wide text-slate-400 uppercase">Top pages today</p>
              {c.top_pages.length === 0 ? (
                <p className="py-6 text-sm text-slate-400">No visits yet today.</p>
              ) : (
                <ul className="space-y-1.5">
                  {c.top_pages.slice(0, 5).map((p) => {
                    const max = c.top_pages[0]?.views || 1;
                    return (
                      <li key={p.path} className="relative overflow-hidden rounded-lg px-3 py-2 text-sm">
                        <span
                          className="absolute inset-y-0 left-0 rounded-lg bg-accent/10"
                          style={{ width: `${(p.views / max) * 100}%` }}
                        />
                        <span className="relative flex justify-between gap-3">
                          <span className="truncate">{p.path}</span>
                          <span className="font-semibold tabular-nums">{p.views}</span>
                        </span>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </div>
        )}
      </Card>

      {/* ---------- SEO health ---------- */}
      <Card>
        <CardHead
          title="SEO health"
          desc="From the last SEO audit"
          action={
            <Link href="/admin/seo/audit" className="text-sm font-semibold text-accent hover:underline">
              {seo ? "View report" : "Run audit"}
            </Link>
          }
        />
        <div className="flex items-center gap-5 p-5 sm:p-6">
          <div
            className="grid size-28 shrink-0 place-items-center rounded-full"
            style={{ background: `conic-gradient(${tone} ${(seo?.score ?? 0) * 3.6}deg, #e2e8f0 0deg)` }}
          >
            <div className="grid size-[88px] place-items-center rounded-full bg-[#FAF9F6] text-center">
              <div>
                <p className="text-3xl leading-none font-bold" style={{ color: seo ? tone : undefined }}>
                  {seo?.score ?? "—"}
                </p>
                <p className="mt-0.5 text-[10px] text-slate-500">score</p>
              </div>
            </div>
          </div>
          {seo ? (
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-red-500" /> <b className="tabular-nums">{seo.errors}</b> errors
              </li>
              <li className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-amber-500" /> <b className="tabular-nums">{seo.warnings}</b>{" "}
                warnings
              </li>
              <li className={cn("flex items-center gap-2 text-slate-500")}>
                <IconGauge width={14} height={14} /> {seo.pages} pages checked
              </li>
            </ul>
          ) : (
            <p className="text-sm text-slate-500">
              <IconChart width={14} height={14} className="mr-1 inline" />
              Run your first SEO audit to see the score.
            </p>
          )}
        </div>
      </Card>
    </div>
  );
}
