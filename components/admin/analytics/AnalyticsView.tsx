"use client";

import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import type { AnalyticsData, Range, Visit } from "@/lib/analytics/queries";
import { Card, CardHead, Empty, ErrorBox, field, SkeletonRows, Tabs } from "../ui";
import { api } from "../Toast";
import {
  IconActivity,
  IconChevronRight,
  IconClock,
  IconExternal,
  IconEye,
  IconGlobe,
  IconLink,
  IconMapPin,
  IconMonitor,
  IconRefresh,
  IconSearch,
  IconSmartphone,
  IconTablet,
  IconUsers,
  IconX,
} from "../icons";

/* ---------- helpers ---------- */
const nf = (n: number) => n.toLocaleString("en-IN");
const dur = (ms: number | null | undefined) => {
  if (!ms) return "—";
  const s = Math.round(ms / 1000);
  return s < 60 ? `${s}s` : `${Math.floor(s / 60)}m ${s % 60}s`;
};
const flag = (code: string | null | undefined) =>
  code && /^[A-Z]{2}$/i.test(code)
    ? String.fromCodePoint(...[...code.toUpperCase()].map((c) => 0x1f1e6 + c.charCodeAt(0) - 65))
    : "🌐";
const change = (now: number, before: number) => {
  if (!before) return now ? 100 : 0;
  return Math.round(((now - before) / before) * 100);
};
const time = (iso: string) =>
  new Date(iso).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Kolkata",
  });
const dayLabel = (d: string, long: boolean) =>
  new Date(`${d}T00:00:00+05:30`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: long ? "short" : undefined,
    weekday: long ? undefined : "short",
    timeZone: "Asia/Kolkata",
  });

const DeviceIcon = ({ d, className }: { d: string | null; className?: string }) =>
  d === "mobile" ? (
    <IconSmartphone className={className} />
  ) : d === "tablet" ? (
    <IconTablet className={className} />
  ) : (
    <IconMonitor className={className} />
  );

/* ---------- small UI pieces ---------- */
function Kpi({
  label,
  value,
  delta,
  invert,
  icon,
  tone,
  className,
}: {
  className?: string;
  label: string;
  value: string;
  delta?: number;
  invert?: boolean;
  icon: ReactNode;
  tone: string;
}) {
  const good = delta === undefined ? null : invert ? delta <= 0 : delta >= 0;
  return (
    <Card className={cn("p-4 sm:p-5", className)}>
      <div className="flex items-center justify-between gap-2">
        <span className={cn("grid size-9 place-items-center rounded-xl sm:size-10", tone)}>{icon}</span>
        {delta !== undefined && (
          <span
            className={cn(
              "rounded-full px-2 py-0.5 text-[11px] font-semibold tabular-nums",
              good ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-600",
            )}
          >
            {delta > 0 ? "▲" : delta < 0 ? "▼" : "•"} {Math.abs(delta)}%
          </span>
        )}
      </div>
      <p className="mt-3 truncate text-[24px] leading-none font-bold tracking-[-0.04em] tabular-nums sm:mt-4 sm:text-[30px]">
        {value}
      </p>
      <p className="mt-1.5 truncate text-[13px] text-slate-500 sm:text-sm">{label}</p>
    </Card>
  );
}

function BarList({
  rows,
  color = "bg-accent/12",
  empty = "No data yet",
}: {
  rows: { key: string; label: ReactNode; value: number; sub?: ReactNode }[];
  color?: string;
  empty?: string;
}) {
  const max = Math.max(1, ...rows.map((r) => r.value));
  if (!rows.length) return <p className="px-5 py-10 text-center text-sm text-slate-400">{empty}</p>;
  return (
    <ul className="space-y-1.5 p-3 sm:p-4">
      {rows.map((r) => (
        <li key={r.key} className="relative flex items-center gap-3 overflow-hidden rounded-lg px-3 py-2 text-sm">
          <span
            className={cn("absolute inset-y-0 left-0 rounded-lg", color)}
            style={{ width: `${(r.value / max) * 100}%` }}
          />
          <span className="relative min-w-0 flex-1 truncate">{r.label}</span>
          {r.sub && <span className="relative hidden text-xs text-slate-400 sm:inline">{r.sub}</span>}
          <span className="relative font-semibold tabular-nums">{nf(r.value)}</span>
        </li>
      ))}
    </ul>
  );
}

const DONUT = ["var(--color-accent)", "#8b5cf6", "#f59e0b", "#10b981", "#ef4444", "#64748b"];

function Donut({ rows, center }: { rows: { name: string; visitors: number }[]; center: string }) {
  const total = rows.reduce((n, r) => n + r.visitors, 0);
  let acc = 0;
  const stops = rows.map((r, i) => {
    const start = (acc / Math.max(total, 1)) * 100;
    acc += r.visitors;
    const end = (acc / Math.max(total, 1)) * 100;
    return `${DONUT[i % DONUT.length]} ${start}% ${end}%`;
  });
  return (
    <div className="flex flex-col items-center gap-5 p-5 sm:flex-row sm:items-center">
      <div
        className="grid size-36 shrink-0 place-items-center rounded-full"
        style={{ background: total ? `conic-gradient(${stops.join(",")})` : "#e2e8f0" }}
      >
        <div className="grid size-24 place-items-center rounded-full bg-[#FAF9F6] text-center">
          <div>
            <p className="text-2xl leading-none font-bold">{nf(total)}</p>
            <p className="mt-1 text-[11px] text-slate-500">{center}</p>
          </div>
        </div>
      </div>
      <ul className="w-full space-y-2">
        {rows.map((r, i) => (
          <li key={r.name} className="flex items-center justify-between gap-3 text-sm">
            <span className="flex min-w-0 items-center gap-2.5 capitalize">
              <span className="size-2.5 shrink-0 rounded-full" style={{ background: DONUT[i % DONUT.length] }} />
              <span className="truncate">{r.name}</span>
            </span>
            <span className="font-semibold tabular-nums">
              {total ? Math.round((r.visitors / total) * 100) : 0}%
              <span className="ml-1.5 text-xs font-normal text-slate-400">({nf(r.visitors)})</span>
            </span>
          </li>
        ))}
        {!rows.length && <li className="text-sm text-slate-400">No data yet</li>}
      </ul>
    </div>
  );
}

/* ========================================================================== */

export default function AnalyticsView() {
  const [range, setRange] = useState<Range>("7d");
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [geoTab, setGeoTab] = useState<"countries" | "cities">("countries");
  const [techTab, setTechTab] = useState<"devices" | "os" | "browsers">("devices");
  const [srcTab, setSrcTab] = useState<"referrers" | "utm">("referrers");

  // visits table
  const [visits, setVisits] = useState<Visit[]>([]);
  const [visitCount, setVisitCount] = useState(0);
  const [page, setPage] = useState(1);
  const [q, setQ] = useState("");
  const [visitor, setVisitor] = useState<string | null>(null);
  const [visitsLoading, setVisitsLoading] = useState(true);

  const load = useCallback(async () => {
    setError("");
    try {
      const res = await api<{ data: AnalyticsData }>(`/api/admin/analytics?range=${range}`);
      setData(res.data);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load analytics");
    } finally {
      setLoading(false);
    }
  }, [range]);

  const loadVisits = useCallback(async () => {
    setVisitsLoading(true);
    try {
      const p = new URLSearchParams({ range, page: String(page), limit: "25" });
      if (q.trim()) p.set("q", q.trim());
      if (visitor) p.set("visitor", visitor);
      const res = await api<{ data: Visit[]; count: number }>(`/api/admin/analytics/visits?${p}`);
      setVisits(res.data);
      setVisitCount(res.count);
    } catch {
      setVisits([]);
    } finally {
      setVisitsLoading(false);
    }
  }, [range, page, q, visitor]);

  useEffect(() => {
    setLoading(true);
    void load();
    const t = setInterval(load, 300_000); // auto refresh every minute
    return () => clearInterval(t);
  }, [load]);

  useEffect(() => {
    const t = setTimeout(loadVisits, 250); // debounce search
    return () => clearTimeout(t);
  }, [loadVisits]);

  useEffect(() => setPage(1), [range, q, visitor]);

  const c = data?.current;
  const prev = data?.previous;
  const maxDay = useMemo(() => Math.max(1, ...(c?.daily.map((d) => d.pageviews) ?? [1])), [c]);
  const pages = Math.max(1, Math.ceil(visitCount / 25));

  return (
    <div className="space-y-6">
      {/* ---------- header ---------- */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="flex items-center gap-3 text-[26px] leading-tight font-bold tracking-[-0.04em] sm:text-[30px]">
            Website Analytics
            {data && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold tracking-normal text-emerald-700">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
                </span>
                {data.live} live now
              </span>
            )}
          </h1>
          <p className="mt-1.5 text-sm text-slate-500 sm:text-[15px]">
            Visitors, pages, devices and locations. Updates every minute.
          </p>
        </div>
        <div className="flex w-full min-w-0 items-center gap-2 sm:w-auto">
          <div className="min-w-0 flex-1">
            <Tabs<Range>
              value={range}
              onChange={setRange}
              items={[
                { value: "today", label: "Today" },
                { value: "yesterday", label: "Yesterday" },
                { value: "7d", label: "7 days" },
                { value: "30d", label: "30 days" },
                { value: "90d", label: "90 days" },
              ]}
            />
          </div>
          <button
            type="button"
            onClick={() => {
              void load();
              void loadVisits();
            }}
            aria-label="Refresh"
            className="grid size-10 shrink-0 place-items-center rounded-xl border border-slate-200 bg-[#FAF9F6] text-slate-500 transition hover:text-slate-900"
          >
            <IconRefresh width={16} height={16} />
          </button>
        </div>
      </div>

      {error && (
        <Card>
          <ErrorBox message={error} onRetry={load} />
        </Card>
      )}

      {/* ---------- KPIs ---------- */}
      {loading && !data ? (
        <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-5">
          {Array.from({ length: 5 }, (_, i) => (
            <Card key={i} className="h-[132px] animate-pulse bg-slate-100/60">
              <span />
            </Card>
          ))}
        </div>
      ) : c && prev ? (
        <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-5">
          <Kpi
            label="Visitors"
            value={nf(c.visitors)}
            delta={change(c.visitors, prev.visitors)}
            icon={<IconUsers width={18} height={18} />}
            tone="bg-accent/10 text-accent"
          />
          <Kpi
            label="Page views"
            value={nf(c.pageviews)}
            delta={change(c.pageviews, prev.pageviews)}
            icon={<IconEye width={18} height={18} />}
            tone="bg-violet-50 text-violet-600"
          />
          <Kpi
            label="Sessions"
            value={nf(c.sessions)}
            delta={change(c.sessions, prev.sessions)}
            icon={<IconActivity width={18} height={18} />}
            tone="bg-emerald-50 text-emerald-600"
          />
          <Kpi
            label="Avg. time on page"
            value={dur(c.avg_duration_ms)}
            delta={change(c.avg_duration_ms, prev.avg_duration_ms)}
            icon={<IconClock width={18} height={18} />}
            tone="bg-amber-50 text-amber-600"
          />
          <Kpi
            className="max-xl:col-span-2"
            label="Bounce rate"
            value={`${c.bounce_rate}%`}
            delta={change(c.bounce_rate, prev.bounce_rate)}
            invert
            icon={<IconExternal width={18} height={18} />}
            tone="bg-rose-50 text-rose-600"
          />
        </div>
      ) : null}

      {c && (
        <>
          {/* ---------- traffic chart ---------- */}
          <Card>
            <CardHead
              title={range === "today" || range === "yesterday" ? "Page views by hour" : "Traffic"}
              desc="Dark bars = unique visitors · light bars = page views"
            />
            <div className="overflow-x-auto px-4 pt-5 pb-4 sm:px-6">
              {range === "today" || range === "yesterday" ? (
                <div className="flex h-56 min-w-[560px] items-end gap-1">
                  {c.hourly.map((h) => {
                    const max = Math.max(1, ...c.hourly.map((x) => x.pageviews));
                    return (
                      <div key={h.hour} className="group flex h-full flex-1 flex-col items-center justify-end gap-1.5">
                        <span className="text-[10px] font-semibold text-slate-700 opacity-0 transition group-hover:opacity-100">
                          {h.pageviews}
                        </span>
                        <div
                          className="w-full rounded-t-md bg-gradient-to-t from-accent/60 to-accent transition group-hover:brightness-110"
                          style={{ height: `${Math.max(h.pageviews ? 3 : 1, (h.pageviews / max) * 85)}%` }}
                        />
                        <span className="text-[10px] text-slate-400">{h.hour % 3 === 0 ? `${h.hour}h` : ""}</span>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div
                  className={cn(
                    "relative flex h-60 items-end",
                    c.daily.length > 31 ? "min-w-[900px] gap-[2px]" : "min-w-[560px] gap-1.5 sm:gap-2",
                  )}
                >
                  {c.daily.map((d, i) => (
                    <div
                      key={d.day}
                      className="group relative flex h-full flex-1 flex-col items-center justify-end gap-1.5"
                    >
                      <div className="pointer-events-none absolute bottom-full z-10 mb-1 hidden rounded-lg bg-slate-900 px-2.5 py-1.5 text-[11px] whitespace-nowrap text-white shadow-lg group-hover:block">
                        {dayLabel(d.day, true)} · {d.visitors} visitors · {d.pageviews} views
                      </div>
                      <div className="relative w-full flex-1">
                        <div
                          className="absolute inset-x-0 bottom-0 rounded-t-md bg-accent/20 transition group-hover:bg-accent/35"
                          style={{ height: `${(d.pageviews / maxDay) * 100}%` }}
                        />
                        <div
                          className="absolute inset-x-[22%] bottom-0 rounded-t-md bg-accent transition group-hover:brightness-110"
                          style={{ height: `${(d.visitors / maxDay) * 100}%` }}
                        />
                      </div>
                      <span className="h-4 text-[10px] text-slate-400">
                        {c.daily.length <= 10 || i % Math.ceil(c.daily.length / 10) === 0
                          ? dayLabel(d.day, c.daily.length > 10)
                          : ""}
                      </span>
                    </div>
                  ))}
                </div>
              )}
              <div className="mt-3 flex gap-4 text-xs text-slate-500">
                <span className="flex items-center gap-1.5">
                  <span className="size-2.5 rounded-sm bg-accent" /> Visitors
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="size-2.5 rounded-sm bg-accent/25" /> Page views
                </span>
              </div>
            </div>
          </Card>

          {/* ---------- pages + sources ---------- */}
          <div className="grid gap-6 xl:grid-cols-2">
            <Card>
              <CardHead title="Top pages" desc="Most viewed pages" />
              <BarList
                rows={c.top_pages.map((p) => ({
                  key: p.path,
                  label: (
                    <span className="flex min-w-0 flex-col">
                      <span className="truncate font-medium">{p.path}</span>
                      {p.title && <span className="truncate text-[11px] text-slate-400">{p.title}</span>}
                    </span>
                  ),
                  value: p.views,
                  sub: `${nf(p.visitors)} visitors`,
                }))}
              />
            </Card>
            <Card>
              <CardHead
                title="Traffic sources"
                action={
                  <Tabs<"referrers" | "utm">
                    value={srcTab}
                    onChange={setSrcTab}
                    items={[
                      { value: "referrers", label: "Websites" },
                      { value: "utm", label: "Campaigns" },
                    ]}
                  />
                }
              />
              <BarList
                color="bg-violet-500/12"
                empty={srcTab === "utm" ? "No UTM campaigns yet (links with ?utm_source=…)" : "No data yet"}
                rows={(srcTab === "referrers" ? c.referrers : c.utm).map((r) => ({
                  key: r.name,
                  label: (
                    <span className="flex items-center gap-2">
                      <IconLink width={14} height={14} className="shrink-0 text-slate-400" />
                      <span className="truncate">{r.name}</span>
                    </span>
                  ),
                  value: r.visitors,
                  sub: ("campaign" in r ? (r.campaign as string | null) : null) ?? undefined,
                }))}
              />
            </Card>
          </div>

          {/* ---------- location + technology ---------- */}
          <div className="grid gap-6 xl:grid-cols-2">
            <Card>
              <CardHead
                title="Locations"
                action={
                  <Tabs<"countries" | "cities">
                    value={geoTab}
                    onChange={setGeoTab}
                    items={[
                      { value: "countries", label: "Countries" },
                      { value: "cities", label: "Cities" },
                    ]}
                  />
                }
              />
              <BarList
                color="bg-emerald-500/12"
                rows={(geoTab === "countries" ? c.countries : c.cities).map((r) => ({
                  key: r.name + ((r as { region?: string | null }).region ?? ""),
                  label: (
                    <span className="flex items-center gap-2">
                      <span className="text-base leading-none">{flag(r.code)}</span>
                      <span className="truncate">
                        {r.name}
                        {(r as { region?: string | null }).region && (
                          <span className="text-slate-400">, {(r as { region?: string | null }).region}</span>
                        )}
                      </span>
                    </span>
                  ),
                  value: r.visitors,
                }))}
              />
            </Card>
            <Card>
              <CardHead
                title="Technology"
                action={
                  <Tabs<"devices" | "os" | "browsers">
                    value={techTab}
                    onChange={setTechTab}
                    items={[
                      { value: "devices", label: "Device" },
                      { value: "os", label: "OS" },
                      { value: "browsers", label: "Browser" },
                    ]}
                  />
                }
              />
              <Donut
                rows={techTab === "devices" ? c.devices : techTab === "os" ? c.os : c.browsers}
                center="visitors"
              />
            </Card>
          </div>
        </>
      )}

      {/* ---------- visitor log ---------- */}
      <Card>
        <div className="flex flex-col gap-3 border-b border-slate-100 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-[15px] font-semibold">Visitor log</h2>
            <p className="text-xs text-slate-500">
              {visitor ? (
                <span className="inline-flex items-center gap-1.5">
                  Showing one visitor’s journey
                  <button
                    type="button"
                    onClick={() => setVisitor(null)}
                    className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 font-semibold text-slate-700"
                  >
                    <IconX width={11} height={11} /> clear
                  </button>
                </span>
              ) : (
                "Every page view — click a visitor to see their full journey"
              )}
            </p>
          </div>
          <label className="relative w-full sm:w-72">
            <IconSearch className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-slate-400" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search page, city, country, IP…"
              className={`${field} pl-10`}
            />
          </label>
        </div>

        {visitsLoading && !visits.length ? (
          <SkeletonRows rows={6} />
        ) : visits.length === 0 ? (
          <Empty
            icon={<IconGlobe />}
            title="No visits yet"
            desc="Add <Analytics /> to app/layout.tsx and open your website."
          />
        ) : (
          <>
            {/* desktop table */}
            <div className="hidden overflow-x-auto lg:block">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50/80 text-[11px] font-semibold tracking-[0.08em] text-slate-500 uppercase">
                  <tr>
                    <th className="px-5 py-3">Time</th>
                    <th className="px-3 py-3">Page</th>
                    <th className="px-3 py-3">Location</th>
                    <th className="px-3 py-3">Device</th>
                    <th className="px-3 py-3">Source</th>
                    <th className="px-3 py-3">IP</th>
                    <th className="px-5 py-3 text-right">Time on page</th>
                  </tr>
                </thead>
                <tbody className={cn("divide-y divide-slate-100", visitsLoading && "opacity-60")}>
                  {visits.map((v) => (
                    <tr key={v.id} className="transition hover:bg-slate-50/70">
                      <td className="px-5 py-3 whitespace-nowrap text-slate-500">{time(v.created_at)}</td>
                      <td className="max-w-[280px] px-3 py-3">
                        <a
                          href={v.path}
                          target="_blank"
                          rel="noreferrer"
                          className="block truncate font-medium hover:text-accent"
                        >
                          {v.path}
                        </a>
                        <button
                          type="button"
                          onClick={() => setVisitor(v.visitor_id)}
                          className="text-[11px] text-slate-400 hover:text-accent"
                        >
                          Visitor #{v.visitor_id.slice(0, 6)}{" "}
                          <IconChevronRight width={10} height={10} className="inline" />
                        </button>
                      </td>
                      <td className="px-3 py-3">
                        <span className="flex items-center gap-2">
                          <span className="text-base leading-none">{flag(v.country_code)}</span>
                          <span className="min-w-0">
                            <span className="block truncate">{v.city || v.country || "Unknown"}</span>
                            {v.city && (
                              <span className="block truncate text-[11px] text-slate-400">
                                {[v.region, v.country].filter(Boolean).join(", ")}
                              </span>
                            )}
                          </span>
                        </span>
                      </td>
                      <td className="px-3 py-3">
                        <span className="flex items-center gap-2">
                          <DeviceIcon d={v.device} className="shrink-0 text-slate-400" />
                          <span className="min-w-0">
                            <span className="block">{v.os}</span>
                            <span className="block text-[11px] text-slate-400">
                              {v.browser}
                              {v.screen ? ` · ${v.screen}` : ""}
                            </span>
                          </span>
                        </span>
                      </td>
                      <td className="px-3 py-3 text-slate-500">{v.utm_source || v.referrer_host || "Direct"}</td>
                      <td className="px-3 py-3 font-mono text-xs text-slate-500">{v.ip || "—"}</td>
                      <td className="px-5 py-3 text-right tabular-nums text-slate-500">{dur(v.duration_ms)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* mobile / tablet cards */}
            <ul className={cn("divide-y divide-slate-100 lg:hidden", visitsLoading && "opacity-60")}>
              {visits.map((v) => (
                <li key={v.id} className="p-4">
                  <div className="flex items-start justify-between gap-3">
                    <a href={v.path} target="_blank" rel="noreferrer" className="min-w-0 truncate font-medium">
                      {v.path}
                    </a>
                    <span className="shrink-0 text-[11px] text-slate-400">{time(v.created_at)}</span>
                  </div>
                  <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-500">
                    <span className="flex items-center gap-1.5">
                      <IconMapPin width={13} height={13} /> {flag(v.country_code)} {v.city || v.country || "Unknown"}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <DeviceIcon d={v.device} className="size-3.5" /> {v.os} · {v.browser}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <IconClock width={13} height={13} /> {dur(v.duration_ms)}
                    </span>
                    <span>{v.utm_source || v.referrer_host || "Direct"}</span>
                    {v.ip && <span className="font-mono">{v.ip}</span>}
                  </div>
                  <button
                    type="button"
                    onClick={() => setVisitor(v.visitor_id)}
                    className="mt-2 text-[11px] font-semibold text-accent"
                  >
                    See this visitor’s journey →
                  </button>
                </li>
              ))}
            </ul>

            <div className="flex items-center justify-between border-t border-slate-100 px-5 py-3 text-xs text-slate-500">
              <span>
                {nf(visitCount)} page views · page {page} of {pages}
              </span>
              <div className="flex gap-2">
                <button
                  type="button"
                  disabled={page <= 1}
                  onClick={() => setPage((p) => p - 1)}
                  className="rounded-lg border border-slate-200 px-3 py-1.5 font-semibold disabled:opacity-40"
                >
                  Previous
                </button>
                <button
                  type="button"
                  disabled={page >= pages}
                  onClick={() => setPage((p) => p + 1)}
                  className="rounded-lg border border-slate-200 px-3 py-1.5 font-semibold disabled:opacity-40"
                >
                  Next
                </button>
              </div>
            </div>
          </>
        )}
      </Card>

      <p className="text-center text-xs text-slate-400">
        IP addresses and locations are personal data — mention analytics in your privacy policy.
      </p>
    </div>
  );
}
