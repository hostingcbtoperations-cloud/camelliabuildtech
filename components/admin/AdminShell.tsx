"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ComponentType,
  type ReactNode,
  type SVGProps,
} from "react";
import { cn } from "@/lib/utils";
import { canAccess, homeOf, ROLE_LABEL, type Access } from "@/lib/admin/roles";
import AdminLayer from "./AdminLayer";
import { Avatar, brandSurface } from "./ui";
import {
  IconBell,
  IconChart,
  IconGauge,
  IconChevronRight,
  IconCode,
  IconDashboard,
  IconExternal,
  IconFile,
  IconGlobe,
  IconInbox,
  IconLayers,
  IconLogout,
  IconMenu,
  IconPlus,
  IconRefresh,
  IconSearch,
  IconX,
} from "./icons";

/* -------------------------------------------------------------------------- */
/*  Admin layout                                                               */
/*   • Desktop: sidebar that collapses to icons (remembered per browser)       */
/*   • Tablet/mobile: slide-in sidebar + app-style bottom navigation           */
/*   • Ctrl / ⌘ + K: quick search to jump to any page                         */
/* -------------------------------------------------------------------------- */

const LOGO = "/camellia-logo.webp";
const COLLAPSE_KEY = "admin-sidebar-collapsed";

type Icon = ComponentType<SVGProps<SVGSVGElement>>;
type NavItem = { href: string; label: string; icon: Icon; badge?: number; keywords?: string };

const IconUsers: Icon = (props) => (
  <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
    <circle cx="9" cy="8" r="3.5" />
    <path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.8a3.5 3.5 0 0 1 0 6.4M18 14.5a6.5 6.5 0 0 1 3.5 5.5" />
  </svg>
);
const IconHistory: Icon = (props) => (
  <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
    <path d="M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5M12 7v5l3 2" />
  </svg>
);

const IconMapPin: Icon = (props) => (
  <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
    <path d="M12 21.5s7-6.2 7-11.5a7 7 0 1 0-14 0c0 5.300 7 11.500 7 11.500z" />
    <circle cx="12" cy="10" r="2.6" />
  </svg>
);

const TITLES: Record<string, string> = {
  "/admin": "Dashboard",
  "/admin/posts": "Blog Posts",
  "/admin/services": "Services",
  "/admin/services/new": "New Service",
  "/admin/posts/new": "New Post",
  "/admin/leads": "Leads",
  "/admin/seo": "Pages SEO",
  "/admin/seo/edit": "Edit page SEO",
  "/admin/seo/settings": "Tracking & Sitemap",
  "/admin/seo/audit": "SEO Audit",
  "/admin/seo/keywords": "SEO Keywords",
  "/admin/google-index": "Google Index & Rank",
  "/admin/redirects": "Redirects",
  "/admin/analytics": "Website Analytics",
  "/admin/virtual-architect-assistants": "Virtual Architect Assistants",
  "/admin/virtual-architect-assistants/new": "New Assistant",
  "/admin/locations": "Locations",
  "/admin/users": "Users",
  "/admin/activity": "Activity Log",
};

const EXACT = [
  "/admin",
  "/admin/posts/new",
  "/admin/seo/settings",
  "/admin/seo/audit",
  "/admin/seo/keywords",
  "/admin/services/new",
  "/admin/virtual-architect-assistants/new",
];
const isActivePath = (path: string, href: string) =>
  EXACT.includes(href) ? path === href : path.startsWith(href) && !EXACT.some((e) => e !== href && path === e);

export default function AdminShell({
  email,
  access,
  newLeads,
  children,
}: {
  email: string;
  access: Access;
  newLeads: number;
  children: ReactNode;
}) {
  const path = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false); // profile dropdown
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const home = homeOf(access) ?? "/admin";
  const name = email.split("@")[0] || "Admin";
  const title =
    TITLES[path] ??
    (path.startsWith("/admin/posts/")
      ? "Edit Post"
      : path.startsWith("/admin/services/")
        ? "Edit Service"
        : path.startsWith("/admin/virtual-architect-assistants/")
          ? "Edit Assistant"
          : path.startsWith("/admin/locations/")
            ? "Edit Location"
            : "Admin");

  const NAV: { group: string; items: NavItem[] }[] = useMemo(
    () => [
      {
        group: "Overview",
        items: [
          { href: "/admin", label: "Dashboard", icon: IconDashboard, keywords: "home stats" },
          {
            href: "/admin/analytics",
            label: "Analytics",
            icon: IconChart,
            keywords: "visitors traffic users ip location device mobile desktop",
          },
        ],
      },
      {
        group: "Content",
        items: [
          { href: "/admin/services", label: "Services", icon: IconLayers, keywords: "service pages content edit add" },
          {
            href: "/admin/virtual-architect-assistants",
            label: "Virtual Architects",
            icon: IconLayers,
            keywords: "virtual architect assistant team hire staffing",
          },
          {
            href: "/admin/locations",
            label: "Locations",
            icon: IconMapPin,
            keywords: "location country state city pages office map",
          },
          { href: "/admin/posts", label: "Blog Posts", icon: IconFile, keywords: "articles insights" },
          { href: "/admin/posts/new", label: "New Post", icon: IconPlus, keywords: "write create add" },
        ],
      },
      {
        group: "SEO",
        items: [
          { href: "/admin/seo", label: "Pages SEO", icon: IconGlobe, keywords: "meta title description schema og alt" },
          {
            href: "/admin/seo/audit",
            label: "SEO Audit",
            icon: IconGauge,
            keywords: "score check report performance issues",
          },
          {
            href: "/admin/seo/keywords",
            label: "Keywords",
            icon: IconSearch,
            keywords: "seo keyword target primary ranking page blog post",
          },
          {
            href: "/admin/google-index",
            label: "Google Index & Rank",
            icon: IconChart,
            keywords: "index noindex indexed google position rank number search console live",
          },
          {
            href: "/admin/redirects",
            label: "Redirects",
            icon: IconRefresh,
            keywords: "301 302 redirect old url new url 404 broken link",
          },
          {
            href: "/admin/seo/settings",
            label: "Tracking & Sitemap",
            icon: IconCode,
            keywords: "analytics gtm robots",
          },
        ],
      },
      {
        group: "Inbox",
        items: [
          { href: "/admin/leads", label: "Leads", icon: IconInbox, badge: newLeads, keywords: "contact inquiry form" },
        ],
      },
      {
        group: "Team",
        items: [
          { href: "/admin/users", label: "Users", icon: IconUsers, keywords: "team member role add password seo master" },
          { href: "/admin/activity", label: "Activity Log", icon: IconHistory, keywords: "history changes ip track who" },
        ],
      },
    ]
      // show only what this role can open
      .map((g) => ({ ...g, items: g.items.filter((it) => canAccess(access, it.href)) }))
      .filter((g) => g.items.length > 0),
    [newLeads, access],
  );

  // bottom navigation on phones
  const BOTTOM: NavItem[] = [
    { href: "/admin", label: "Home", icon: IconDashboard },
    { href: "/admin/posts", label: "Posts", icon: IconFile },
    { href: "/admin/posts/new", label: "Write", icon: IconPlus },
    { href: "/admin/seo", label: "SEO", icon: IconGlobe },
    { href: "/admin/leads", label: "Leads", icon: IconInbox, badge: newLeads },
  ].filter((it) => canAccess(access, it.href));

  /* remember collapsed state */
  useEffect(() => {
    try {
      setCollapsed(localStorage.getItem(COLLAPSE_KEY) === "1");
    } catch {
      /* storage blocked */
    }
  }, []);
  const toggleCollapsed = () =>
    setCollapsed((c) => {
      try {
        localStorage.setItem(COLLAPSE_KEY, c ? "0" : "1");
      } catch {
        /* ignore */
      }
      return !c;
    });

  /* close menus on navigation */
  useEffect(() => {
    setMobileOpen(false);
    setMenuOpen(false);
    setPaletteOpen(false);
  }, [path]);

  /* keyboard: Ctrl/⌘+K palette, Esc closes */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((o) => !o);
      }
      if (e.key === "Escape") {
        setMobileOpen(false);
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  /* click outside the profile dropdown */
  useEffect(() => {
    if (!menuOpen) return;
    const onClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenuOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [menuOpen]);

  const logout = useCallback(async () => {
    setLoggingOut(true);
    await fetch("/api/auth/logout", { method: "POST" }).catch(() => null);
    router.replace("/admin/login");
    router.refresh();
  }, [router]);

  /* ================= sidebar contents (shared by desktop + mobile) ================= */
  const renderSidebar = (mini: boolean) => (
    <>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={brandSurface.glow} />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={brandSurface.strips} />

      {/* logo */}
      <div
        className={cn(
          "relative flex h-[72px] shrink-0 items-center",
          mini ? "justify-center px-3" : "justify-between px-5",
        )}
      >
        <Link
          href={home}
          aria-label="Dashboard"
          className={cn(
            "inline-flex items-center overflow-hidden rounded-xl bg-[#FAF9F6] shadow-lg shadow-black/20 transition-all",
            mini ? "size-11 justify-start px-1.5" : "px-3 py-1.5",
          )}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={LOGO}
            alt="Camellia Buildtech"
            className={cn("h-8 w-auto object-contain object-left", mini ? "max-w-none" : "max-w-[160px]")}
          />
        </Link>
        <button
          type="button"
          onClick={() => setMobileOpen(false)}
          aria-label="Close menu"
          className="grid size-9 place-items-center rounded-lg text-white/70 hover:bg-[#FAF9F6]/10 lg:hidden"
        >
          <IconX />
        </button>
      </div>

      {/* search shortcut */}
      <div className={cn("relative px-3 pb-2", mini && "flex justify-center")}>
        <button
          type="button"
          onClick={() => setPaletteOpen(true)}
          title={mini ? "Search (Ctrl K)" : undefined}
          className={cn(
            "group relative flex h-10 items-center gap-2.5 rounded-xl bg-[#FAF9F6]/8 text-sm text-white/55 ring-1 ring-white/10 transition hover:bg-[#FAF9F6]/12 hover:text-white",
            mini ? "w-10 justify-center" : "w-full px-3",
          )}
        >
          <IconSearch width={16} height={16} />
          {!mini && (
            <>
              <span className="flex-1 text-left">Search…</span>
              <kbd className="rounded-md bg-[#FAF9F6]/10 px-1.5 text-[10px] font-medium">Ctrl K</kbd>
            </>
          )}
        </button>
      </div>

      {/* navigation */}
      <nav className={cn("relative flex-1 space-y-5 overflow-y-auto overscroll-contain py-3", mini ? "px-2" : "px-3")}>
        {NAV.map((g) => (
          <div key={g.group}>
            {mini ? (
              <div className="mx-auto mb-2 h-px w-6 bg-[#FAF9F6]/10" />
            ) : (
              <p className="px-3 pb-2 text-[11px] font-semibold tracking-[0.12em] text-white/35 uppercase">{g.group}</p>
            )}
            <div className="space-y-1">
              {g.items.map(({ href, label, icon: Ico, badge }) => {
                const on = isActivePath(path, href);
                return (
                  <Link
                    key={href}
                    href={href}
                    aria-label={mini ? label : undefined}
                    title={mini ? label : undefined}
                    className={cn(
                      "group relative flex h-11 items-center rounded-xl text-sm font-medium transition-all duration-200",
                      mini ? "justify-center" : "gap-3 px-3",
                      on
                        ? "bg-gradient-to-r from-white/16 to-white/6 text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.09)]"
                        : "text-white/60 hover:bg-[#FAF9F6]/6 hover:text-white",
                    )}
                  >
                    {on && (
                      <span
                        className={cn(
                          "absolute top-2.5 bottom-2.5 w-1 rounded-r-full bg-accent shadow-[0_0_12px] shadow-accent",
                          mini ? "-left-2" : "-left-3",
                        )}
                      />
                    )}
                    <span className="relative">
                      <Ico className={cn("transition-transform group-hover:scale-110", on && "text-accent")} />
                      {mini && !!badge && (
                        <span className="absolute -top-1.5 -right-2 grid h-4 min-w-4 place-items-center rounded-full bg-accent px-1 text-[9px] font-bold ring-2 ring-navy">
                          {badge > 99 ? "99+" : badge}
                        </span>
                      )}
                    </span>
                    {!mini && <span className="flex-1 truncate">{label}</span>}
                    {!mini && !!badge && (
                      <span className="rounded-full bg-accent px-2 text-[11px] leading-5 font-semibold text-white">
                        {badge > 99 ? "99+" : badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* user card */}
      <div
        className={cn(
          "relative m-3 rounded-2xl bg-[#FAF9F6]/8 ring-1 ring-white/10 backdrop-blur-md",
          mini ? "p-2" : "p-3",
        )}
      >
        <div className={cn("flex items-center", mini ? "flex-col gap-2" : "gap-3")}>
          <Avatar name={name} />
          {!mini && (
            <div className="min-w-0 flex-1 leading-tight">
              <p className="truncate text-sm font-semibold capitalize">{name}</p>
              <p className="truncate text-xs text-white/50" title={email}>{ROLE_LABEL[access.role]}</p>
            </div>
          )}
          <button
            type="button"
            onClick={logout}
            disabled={loggingOut}
            aria-label="Log out"
            title="Log out"
            className="group relative grid size-9 place-items-center rounded-lg text-white/60 transition hover:bg-red-500/20 hover:text-white disabled:opacity-50"
          >
            <IconLogout width={17} height={17} />
          </button>
        </div>
      </div>
    </>
  );

  return (
    <AdminLayer className="flex bg-slate-50 text-slate-900">
      {/* soft background decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0"
        style={{
          background:
            "radial-gradient(60% 50% at 100% 0%, color-mix(in srgb, var(--color-accent) 7%, transparent) 0%, transparent 70%)",
        }}
      />

      {/* ================= Desktop sidebar ================= */}
      <aside
        className={cn(
          "relative z-30 hidden shrink-0 flex-col overflow-visible bg-navy text-white transition-[width] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] lg:flex",
          collapsed ? "w-[84px]" : "w-[272px]",
        )}
      >
        <div className="relative flex h-full flex-col overflow-hidden">{renderSidebar(collapsed)}</div>
        {/* collapse toggle */}
        <button
          type="button"
          onClick={toggleCollapsed}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="absolute top-[26px] -right-3.5 z-40 grid size-7 place-items-center rounded-full border border-slate-200 bg-[#FAF9F6] text-slate-500 shadow-md transition hover:scale-110 hover:text-slate-900"
        >
          <IconChevronRight width={14} height={14} className={cn("transition-transform", !collapsed && "rotate-180")} />
        </button>
      </aside>

      {/* ================= Mobile / tablet sidebar ================= */}
      <div
        onClick={() => setMobileOpen(false)}
        className={cn(
          "fixed inset-0 z-40 bg-slate-950/50 backdrop-blur-sm transition-opacity duration-300 lg:hidden",
          mobileOpen ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      />
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-[min(290px,86vw)] flex-col overflow-hidden bg-navy text-white transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] lg:hidden",
          mobileOpen ? "translate-x-0 shadow-2xl" : "-translate-x-full",
        )}
      >
        {renderSidebar(false)}
      </aside>

      {/* ================= Main ================= */}
      <div className="relative flex min-w-0 flex-1 flex-col">
        <header className="relative z-20 flex h-16 shrink-0 items-center gap-2 border-b border-slate-200/70 bg-[#FAF9F6]/75 px-3 backdrop-blur-xl sm:h-[72px] sm:gap-3 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            className="grid size-10 shrink-0 place-items-center rounded-xl text-slate-600 transition hover:bg-slate-100 lg:hidden"
          >
            <IconMenu />
          </button>

          {/* breadcrumb / title */}
          <div className="flex min-w-0 flex-1 items-center gap-1.5">
            <Link href={home} className="hidden text-sm text-slate-400 transition hover:text-slate-700 sm:inline">
              Admin
            </Link>
            <IconChevronRight width={14} height={14} className="hidden shrink-0 text-slate-300 sm:block" />
            <h2 className="truncate text-[15px] font-semibold tracking-[-0.01em] text-slate-900 sm:text-sm">{title}</h2>
          </div>

          {/* search (tablet+) */}
          <button
            type="button"
            onClick={() => setPaletteOpen(true)}
            className="hidden h-10 w-56 items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-slate-400 transition hover:border-slate-300 hover:bg-[#FAF9F6] md:flex xl:w-72"
          >
            <IconSearch width={16} height={16} />
            <span className="flex-1 text-left">Search pages…</span>
            <kbd className="rounded-md border border-slate-200 bg-[#FAF9F6] px-1.5 text-[10px] font-medium text-slate-400">
              Ctrl K
            </kbd>
          </button>
          <button
            type="button"
            onClick={() => setPaletteOpen(true)}
            aria-label="Search"
            className="grid size-10 shrink-0 place-items-center rounded-xl text-slate-600 transition hover:bg-slate-100 md:hidden"
          >
            <IconSearch />
          </button>

          {/* quick create */}
          {canAccess(access, "/admin/posts/new") && (
            <Link
              href="/admin/posts/new"
              className="hidden h-10 shrink-0 items-center gap-2 rounded-xl bg-accent px-3.5 text-sm font-semibold text-white shadow-[0_8px_20px_-8px] shadow-accent/60 transition hover:brightness-110 sm:inline-flex"
            >
              <IconPlus width={16} height={16} /> <span className="hidden lg:inline">New post</span>
            </Link>
          )}

          {/* notifications */}
          {canAccess(access, "/admin/leads") && (
            <Link
              href="/admin/leads"
              aria-label={`${newLeads} new leads`}
              className="relative grid size-10 shrink-0 place-items-center rounded-xl text-slate-600 transition hover:bg-slate-100"
            >
              <IconBell />
              {newLeads > 0 && (
                <span className="absolute top-1.5 right-1.5 grid h-4 min-w-4 place-items-center rounded-full bg-accent px-1 text-[10px] font-bold text-white ring-2 ring-white">
                  {newLeads > 99 ? "99+" : newLeads}
                </span>
              )}
            </Link>
          )}

          {/* profile dropdown */}
          <div ref={menuRef} className="relative shrink-0">
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-expanded={menuOpen}
              aria-label="Account menu"
              className="flex items-center gap-2 rounded-xl p-1 transition hover:bg-slate-100 sm:pr-2.5"
            >
              <Avatar name={name} className="size-8" />
              <span className="hidden max-w-[120px] truncate text-sm font-semibold capitalize xl:block">{name}</span>
            </button>
            <div
              className={cn(
                "absolute top-full right-0 mt-2 w-64 origin-top-right overflow-hidden rounded-2xl border border-slate-200 bg-[#FAF9F6] shadow-2xl transition-all duration-200",
                menuOpen ? "scale-100 opacity-100" : "pointer-events-none scale-95 opacity-0",
              )}
            >
              <div className="flex items-center gap-3 border-b border-slate-100 p-4">
                <Avatar name={name} />
                <div className="min-w-0 leading-tight">
                  <p className="truncate text-sm font-semibold capitalize">{name}</p>
                  <p className="truncate text-xs text-slate-500">{email}</p>
                  <p className="mt-0.5 truncate text-xs text-slate-500">{ROLE_LABEL[access.role]}</p>
                </div>
              </div>
              <div className="p-1.5">
                <a
                  href="/"
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-10 items-center gap-3 rounded-lg px-3 text-sm text-slate-700 transition hover:bg-slate-50"
                >
                  <IconExternal width={16} height={16} /> View website
                </a>
                {canAccess(access, "/admin/seo/settings") && (
                  <Link
                    href="/admin/seo/settings"
                    className="flex h-10 items-center gap-3 rounded-lg px-3 text-sm text-slate-700 transition hover:bg-slate-50"
                  >
                    <IconCode width={16} height={16} /> Site settings
                  </Link>
                )}
                <button
                  type="button"
                  onClick={logout}
                  disabled={loggingOut}
                  className="flex h-10 w-full items-center gap-3 rounded-lg px-3 text-sm text-red-600 transition hover:bg-red-50 disabled:opacity-50"
                >
                  <IconLogout width={16} height={16} /> {loggingOut ? "Logging out…" : "Log out"}
                </button>
              </div>
            </div>
          </div>
        </header>

        <main className="relative flex-1 overflow-y-auto overscroll-contain px-3 pt-5 pb-28 sm:px-4 sm:pt-7 md:pb-10 lg:px-5 lg:pt-8">
          <div className="mx-auto w-full max-w-[1760px]">{children}</div>
        </main>
      </div>

      {/* ================= Mobile bottom navigation ================= */}
      <nav className="fixed inset-x-3 bottom-3 z-30 md:hidden" aria-label="Quick navigation">
        <div className="flex items-stretch justify-around rounded-2xl border border-white/10 bg-navy/95 px-1.5 py-1.5 shadow-[0_20px_40px_-12px_rgba(15,23,42,0.5)] backdrop-blur-xl">
          {BOTTOM.map(({ href, label, icon: Ico, badge }) => {
            const on = isActivePath(path, href);
            const write = href === "/admin/posts/new";
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  "relative flex min-w-0 flex-1 flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-[10px] font-medium transition",
                  on ? "text-white" : "text-white/55",
                )}
              >
                {write ? (
                  <span className="-mt-5 grid size-12 place-items-center rounded-2xl bg-accent text-white shadow-lg shadow-accent/40 ring-4 ring-slate-50">
                    <Ico />
                  </span>
                ) : (
                  <span
                    className={cn(
                      "relative grid h-7 w-12 place-items-center rounded-full transition",
                      on && "bg-[#FAF9F6]/12",
                    )}
                  >
                    <Ico width={19} height={19} className={on ? "text-accent" : ""} />
                    {!!badge && (
                      <span className="absolute -top-0.5 right-1.5 grid h-4 min-w-4 place-items-center rounded-full bg-accent px-1 text-[9px] font-bold text-white ring-2 ring-navy">
                        {badge > 99 ? "99+" : badge}
                      </span>
                    )}
                  </span>
                )}
                <span className={cn("truncate", write && "mt-0.5")}>{label}</span>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* ================= Quick search (Ctrl/⌘ + K) ================= */}
      {paletteOpen && (
        <CommandPalette nav={NAV} onClose={() => setPaletteOpen(false)} onGo={(href) => router.push(href)} />
      )}
    </AdminLayer>
  );
}

/* -------------------------------------------------------------------------- */
/*  Command palette                                                            */
/* -------------------------------------------------------------------------- */
function CommandPalette({
  nav,
  onClose,
  onGo,
}: {
  nav: { group: string; items: NavItem[] }[];
  onClose: () => void;
  onGo: (href: string) => void;
}) {
  const [q, setQ] = useState("");
  const [i, setI] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const all = useMemo(
    () => [
      ...nav.flatMap((g) => g.items.map((it) => ({ ...it, group: g.group }))),
      { href: "/", label: "View website", icon: IconExternal as Icon, group: "Website", keywords: "site live" },
    ],
    [nav],
  );
  const results = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return all;
    return all.filter((r) => `${r.label} ${r.group} ${r.keywords ?? ""}`.toLowerCase().includes(s));
  }, [all, q]);

  useEffect(() => inputRef.current?.focus(), []);
  useEffect(() => setI(0), [q]);

  const go = (href: string) => {
    onClose();
    if (href === "/") window.open("/", "_blank");
    else onGo(href);
  };

  return (
    <div className="fixed inset-0 z-[1200] flex items-start justify-center px-3 pt-[12vh] sm:pt-[15vh]">
      <div className="absolute inset-0 bg-slate-950/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-slate-200 bg-[#FAF9F6] shadow-2xl">
        <div className="flex items-center gap-3 border-b border-slate-100 px-4">
          <IconSearch className="shrink-0 text-slate-400" />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setI((n) => Math.min(n + 1, results.length - 1));
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setI((n) => Math.max(n - 1, 0));
              } else if (e.key === "Enter" && results[i]) {
                go(results[i].href);
              } else if (e.key === "Escape") {
                onClose();
              }
            }}
            placeholder="Where do you want to go?"
            className="h-14 flex-1 bg-transparent text-[15px] outline-none placeholder:text-slate-400"
          />
          <kbd className="rounded-md border border-slate-200 px-1.5 text-[10px] text-slate-400">Esc</kbd>
        </div>
        <ul className="max-h-[50vh] overflow-y-auto p-2">
          {results.length === 0 && <li className="px-3 py-8 text-center text-sm text-slate-500">No results</li>}
          {results.map((r, idx) => {
            const Ico = r.icon;
            return (
              <li key={r.href}>
                <button
                  type="button"
                  onMouseEnter={() => setI(idx)}
                  onClick={() => go(r.href)}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition",
                    idx === i ? "bg-accent/8 text-slate-900" : "text-slate-600",
                  )}
                >
                  <span
                    className={cn(
                      "grid size-9 place-items-center rounded-lg",
                      idx === i ? "bg-accent text-white" : "bg-slate-100 text-slate-500",
                    )}
                  >
                    <Ico width={17} height={17} />
                  </span>
                  <span className="flex-1 font-medium">{r.label}</span>
                  <span className="text-xs text-slate-400">{r.group}</span>
                </button>
              </li>
            );
          })}
        </ul>
        <div className="flex items-center gap-4 border-t border-slate-100 bg-slate-50 px-4 py-2.5 text-[11px] text-slate-400">
          <span>↑↓ move</span>
          <span>↵ open</span>
          <span>Esc close</span>
        </div>
      </div>
    </div>
  );
}