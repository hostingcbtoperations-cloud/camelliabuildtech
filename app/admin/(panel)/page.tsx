import Link from "next/link";
import { getDashboardData } from "@/lib/admin/queries";
import DashboardInsights from "@/components/admin/DashboardInsights";
import { formatDate, formatDateTime } from "@/lib/admin/format";
import {
  Avatar,
  brandSurface,
  btn,
  Card,
  CardHead,
  CategoryBadge,
  Empty,
  ErrorBox,
  LeadSourceBadge,
  LeadStatusBadge,
  PostStatusBadge,
  PostThumb,
  StatCard,
} from "@/components/admin/ui";
import { IconArrowRight, IconEye, IconFile, IconInbox, IconPlus, IconTrend } from "@/components/admin/icons";

export default async function AdminDashboard() {
  let d;
  try {
    d = await getDashboardData();
  } catch (e) {
    return (
      <Card>
        <ErrorBox message={`Could not load the dashboard: ${e instanceof Error ? e.message : "unknown error"}`} />
      </Card>
    );
  }

  const max = Math.max(1, ...d.leads.week.map((x) => x.count));
  const projectPct = d.leads.total ? Math.round((d.leads.project / d.leads.total) * 100) : 0;

  return (
    <div className="space-y-6">
      {/* ================= Welcome banner ================= */}
      <section className="relative overflow-hidden rounded-3xl bg-navy px-6 py-8 text-white sm:px-8 sm:py-10 lg:px-10">
        <div aria-hidden="true" className="absolute inset-0" style={brandSurface.glow} />
        <div aria-hidden="true" className="absolute inset-0" style={brandSurface.strips} />
        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-white/60">Welcome back 👋</p>
            <h1 className="mt-2 text-[clamp(26px,3.4vw,40px)] leading-[1.08] font-bold tracking-[-0.045em]">
              {d.leads.new > 0 ? (
                <>
                  You have{" "}
                  <span className="text-accent">
                    {d.leads.new} new {d.leads.new === 1 ? "lead" : "leads"}
                  </span>{" "}
                  waiting for a reply.
                </>
              ) : (
                <>You&apos;re all caught up.</>
              )}
            </h1>
            <p className="mt-3 text-sm text-white/65 sm:text-[15px]">
              {d.blogs.published} published posts · {d.blogs.views.toLocaleString("en-IN")} total views
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link href="/admin/leads" className={btn.light}>
              View leads <IconArrowRight width={16} height={16} />
            </Link>
            <Link href="/admin/posts/new" className={btn.primary}>
              <IconPlus width={16} height={16} /> New post
            </Link>
          </div>
        </div>
      </section>

      {!d.leadsReady && (
        <Card>
          <ErrorBox message="The leads table doesn't exist yet. Run supabase/schema.sql in the Supabase SQL editor." />
        </Card>
      )}

      {/* ================= Stats ================= */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        <StatCard
          label="Blog posts"
          value={d.blogs.total}
          note={`${d.blogs.published} published · ${d.blogs.drafts} drafts`}
          icon={<IconFile />}
        />
        <StatCard label="New leads" value={d.leads.new} note="Not replied yet" icon={<IconInbox />} tone="amber" />
        <StatCard
          label="Leads this week"
          value={d.leads.weekTotal}
          note="Last 7 days"
          icon={<IconTrend />}
          tone="emerald"
        />
        <StatCard
          label="Post views"
          value={d.blogs.views.toLocaleString("en-IN")}
          note={`${d.blogs.featured} featured posts`}
          icon={<IconEye />}
          tone="violet"
        />
      </div>

      {/* ================= Website analytics + SEO health ================= */}
      <DashboardInsights />

      {/* ================= Chart + source split ================= */}
      <div className="grid gap-6 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHead
            title="Leads — last 7 days"
            desc="Contact + project inquiry forms"
            action={
              <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">
                {d.leads.weekTotal} total
              </span>
            }
          />
          <div className="relative h-72 px-5 pt-6 pb-5 sm:px-6">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-5 top-6 bottom-12 flex flex-col justify-between sm:inset-x-6"
            >
              {[0, 1, 2, 3].map((i) => (
                <span key={i} className="border-t border-dashed border-slate-100" />
              ))}
            </div>
            <div className="relative flex h-full items-end gap-2 sm:gap-4">
              {d.leads.week.map((x, i) => (
                <div key={i} className="group flex h-full flex-1 flex-col items-center justify-end gap-2">
                  <span className="rounded-md bg-slate-900 px-1.5 py-0.5 text-[11px] font-semibold text-white opacity-0 transition group-hover:opacity-100">
                    {x.count}
                  </span>
                  <div
                    className="w-full max-w-14 rounded-t-lg bg-gradient-to-t from-accent/70 to-accent transition-[filter] group-hover:brightness-110"
                    style={{ height: `${Math.max(x.count ? 4 : 1.5, (x.count / max) * 78)}%` }}
                  />
                  <span className="text-xs font-medium text-slate-500">{x.day}</span>
                </div>
              ))}
            </div>
          </div>
        </Card>

        <Card>
          <CardHead title="Leads by source" desc="All time" />
          <div className="flex flex-col items-center gap-6 p-6">
            <div
              className="grid size-40 place-items-center rounded-full"
              style={{
                background: d.leads.total
                  ? `conic-gradient(var(--color-accent) 0% ${projectPct}%, #e2e8f0 ${projectPct}% 100%)`
                  : "#e2e8f0",
              }}
            >
              <div className="grid size-28 place-items-center rounded-full bg-[#FAF9F6] text-center">
                <div>
                  <p className="text-[28px] leading-none font-bold tracking-[-0.04em]">{d.leads.total}</p>
                  <p className="mt-1 text-xs text-slate-500">total leads</p>
                </div>
              </div>
            </div>
            <div className="w-full space-y-3">
              {[
                { label: "Project Inquiry", n: d.leads.project, dot: "bg-accent" },
                { label: "Contact Form", n: d.leads.contact, dot: "bg-slate-300" },
              ].map((r) => (
                <div
                  key={r.label}
                  className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3 text-sm"
                >
                  <span className="flex items-center gap-2.5 text-slate-600">
                    <span className={`size-2.5 rounded-full ${r.dot}`} />
                    {r.label}
                  </span>
                  <span className="font-semibold tabular-nums">{r.n}</span>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      {/* ================= Recent lists ================= */}
      <div className="grid gap-6 xl:grid-cols-2">
        <Card>
          <CardHead
            title="Recent leads"
            action={
              <Link href="/admin/leads" className="text-sm font-semibold text-accent hover:underline">
                View all
              </Link>
            }
          />
          {d.recentLeads.length === 0 ? (
            <Empty
              icon={<IconInbox />}
              title="No leads yet"
              desc="Form submissions from your website will show up here."
            />
          ) : (
            <ul className="divide-y divide-slate-100">
              {d.recentLeads.map((l) => (
                <li key={l.id}>
                  <Link
                    href={`/admin/leads?open=${l.id}`}
                    className="flex items-center gap-3 px-5 py-3.5 transition hover:bg-slate-50/70 sm:px-6"
                  >
                    <Avatar name={l.name} />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold">{l.name}</p>
                      <p className="truncate text-xs text-slate-500">{l.subject || l.email}</p>
                    </div>
                    <div className="hidden sm:block">
                      <LeadSourceBadge s={l.source} />
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <LeadStatusBadge s={l.status} />
                      <span className="text-[11px] text-slate-400">{formatDateTime(l.created_at)}</span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card>
          <CardHead
            title="Recent posts"
            action={
              <Link href="/admin/posts" className="text-sm font-semibold text-accent hover:underline">
                View all
              </Link>
            }
          />
          {d.recentBlogs.length === 0 ? (
            <Empty icon={<IconFile />} title="No posts yet" desc="Write your first blog post." />
          ) : (
            <ul className="divide-y divide-slate-100">
              {d.recentBlogs.map((p) => (
                <li key={p.id}>
                  <Link
                    href={`/admin/posts/${p.id}`}
                    className="flex items-center gap-3 px-5 py-3.5 transition hover:bg-slate-50/70 sm:px-6"
                  >
                    <PostThumb title={p.title} cover={p.cover_image} />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold">{p.title}</p>
                      <p className="text-xs text-slate-500">{formatDate(p.created_at)}</p>
                    </div>
                    <div className="hidden sm:block">
                      <CategoryBadge category={p.category} />
                    </div>
                    <PostStatusBadge published={p.published} />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </div>
  );
}
