"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState, type CSSProperties, type FormEvent } from "react";
import { cn } from "@/lib/utils";
import { heroSlides } from "@/lib/content/home";
import { field } from "@/components/admin/ui";
import AdminLayer from "@/components/admin/AdminLayer";
import {
  IconArrowRight,
  IconCheck,
  IconEye,
  IconEyeOff,
  IconLock,
  IconMail,
  IconShield,
} from "@/components/admin/icons";

/* -------------------------------------------------------------------------- */
/*  Admin Login — full screen (100dvh), responsive on every device            */
/*   • Mobile / tablet: logo + heading on top, form card below                */
/*   • Desktop (lg+): brand content on the left, form card on the right       */
/*   • Short screens (laptops ≤ 900px tall): tighter spacing so it fits       */
/*     without scrolling; very small screens can still scroll                 */
/* -------------------------------------------------------------------------- */

const BG = heroSlides[0]?.bg ?? ""; // first hero photo from the site
const LOGO = "/camellia-logo.webp"; // public/camellia-logo.webp
const accent = (pct: number) => `color-mix(in srgb, var(--color-accent) ${pct}%, transparent)`;

/* overlays: navy shade + accent glow + glass strips (matches the public site) */
const shade: CSSProperties = {
  background: "linear-gradient(100deg, rgba(10,18,40,0.95) 0%, rgba(10,18,40,0.84) 45%, rgba(10,18,40,0.6) 100%)",
};
const glow: CSSProperties = {
  background: `radial-gradient(80% 60% at 0% 100%, ${accent(75)} 0%, ${accent(25)} 40%, transparent 70%)`,
};
const strips: CSSProperties = {
  background:
    "repeating-linear-gradient(to right, rgba(255,255,255,0.07) 0px, rgba(255,255,255,0.02) 46px, rgba(0,0,0,0) 84px, rgba(0,0,0,0.22) 100px, rgba(255,255,255,0.09) 101px)",
  maskImage: "radial-gradient(90% 75% at 0% 100%, black 10%, transparent 70%)",
  WebkitMaskImage: "radial-gradient(90% 75% at 0% 100%, black 10%, transparent 70%)",
};

const FEATURES = ["Blog & Insights", "Leads inbox", "Secure access"];

export default function AdminLogin() {
  const router = useRouter();
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [mounted, setMounted] = useState(false); // entry animation
  const [error, setError] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  // POST /api/auth/login → Supabase Auth sets the session cookie
  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const json = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(json.error || "Login failed. Please try again.");

      // go back to the page the admin wanted (only internal /admin paths)
      const next = new URLSearchParams(window.location.search).get("next");
      router.replace(next && next.startsWith("/admin") && !next.startsWith("/admin/login") ? next : "/admin");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed. Please try again.");
      setLoading(false);
    }
  };

  /* fade-up entry animation with a delay (ms) */
  const fx = (delay: number) => ({
    className: cn(
      "transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none",
      mounted ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0",
    ),
    style: { transitionDelay: `${delay}ms` } as CSSProperties,
  });

  return (
    <AdminLayer className="overflow-y-auto overscroll-contain bg-[#0a1228]">
      <div className="relative isolate flex min-h-dvh flex-col overflow-hidden text-white">
        {/* ================= Background ================= */}
        {BG && (
          <div
            aria-hidden="true"
            style={{ backgroundImage: `url('${BG}')` }}
            className={cn(
              "absolute inset-0 -z-10 bg-cover bg-center transition-transform duration-[2500ms] ease-out motion-reduce:transition-none",
              mounted ? "scale-100" : "scale-110",
            )}
          />
        )}
        <div aria-hidden="true" className="absolute inset-0 -z-10" style={shade} />
        <div aria-hidden="true" className="absolute inset-0 -z-10" style={glow} />
        <div aria-hidden="true" className="absolute inset-0 -z-10" style={strips} />

        {/* ================= Content ================= */}
        <div
          className={cn(
            "mx-auto grid w-full max-w-[1440px] flex-1 content-center gap-8 px-4 py-8 sm:gap-10 sm:px-8 sm:py-12",
            "lg:grid-cols-[minmax(0,1fr)_minmax(400px,460px)] lg:content-stretch lg:items-center lg:gap-16 lg:px-12 lg:py-12 xl:gap-24 xl:px-16",
            "[@media(min-width:1024px)_and_(max-height:900px)]:py-7",
          )}
        >
          {/* ---------- Brand (left on desktop, top on mobile) ---------- */}
          <div className="flex flex-col max-lg:items-center max-lg:text-center lg:h-full lg:justify-between">
            <div {...fx(0)} className={cn(fx(0).className, "flex items-center gap-3")}>
              {/* logo sits on a white chip so it stays readable on the dark background */}
              <span className="inline-flex items-center rounded-2xl bg-[#FAF9F6] px-3.5 py-2 shadow-xl shadow-black/25">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={LOGO} alt="Camellia Buildtech" className="h-9 w-auto max-w-[180px] object-contain sm:h-10" />
              </span>
              <span className="hidden rounded-full bg-[#FAF9F6]/10 px-3 py-1 text-xs font-medium text-white/80 ring-1 ring-white/15 backdrop-blur-md sm:inline-flex">
                Admin Panel
              </span>
            </div>

            <div className="mt-8 sm:mt-10 lg:my-10">
              <h1
                {...fx(120)}
                className={cn(
                  fx(120).className,
                  "text-[clamp(30px,7.4vw,46px)] leading-[1.03] font-black tracking-[-0.05em]",
                  "lg:text-[clamp(44px,min(4.6vw,8.5vh),80px)]",
                )}
              >
                Manage your website,
                <br />
                <span className="text-accent">from one place.</span>
              </h1>
              <p
                {...fx(200)}
                className={cn(
                  fx(200).className,
                  "mx-auto mt-4 max-w-[480px] text-[15px] leading-relaxed text-white/70 sm:text-base lg:mx-0 lg:mt-6 lg:text-lg",
                  "[@media(min-width:1024px)_and_(max-height:900px)]:mt-4 [@media(min-width:1024px)_and_(max-height:900px)]:text-base",
                )}
              >
                Publish blog posts and insights, and follow up on every enquiry — all from one simple dashboard.
              </p>

              {/* feature pills (hidden on phones to save space) */}
              <ul
                {...fx(280)}
                className={cn(
                  fx(280).className,
                  "mt-8 hidden flex-wrap gap-3 sm:flex max-lg:justify-center",
                  "[@media(min-width:1024px)_and_(max-height:900px)]:mt-6",
                )}
              >
                {FEATURES.map((f) => (
                  <li
                    key={f}
                    className="flex items-center gap-2 rounded-full bg-[#FAF9F6]/10 py-2 pr-4 pl-2 text-sm font-medium ring-1 ring-white/15 backdrop-blur-md"
                  >
                    <span className="grid size-6 place-items-center rounded-full bg-accent">
                      <IconCheck width={13} height={13} strokeWidth={3} />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            <p className="hidden text-sm text-white/40 lg:block">
              © {new Date().getFullYear()} Camellia Buildtech. All rights reserved.
            </p>
          </div>

          {/* ---------- Form card (right on desktop, bottom on mobile) ---------- */}
          <div {...fx(160)} className={cn(fx(160).className, "mx-auto w-full max-w-[460px] lg:mx-0")}>
            <form
              onSubmit={onSubmit}
              className={cn(
                "rounded-3xl bg-[#FAF9F6] p-6 text-slate-900 shadow-[0_40px_100px_-30px_rgba(0,0,0,0.7)] ring-1 ring-black/5 sm:p-9 lg:p-10",
                "[@media(min-width:1024px)_and_(max-height:900px)]:p-8",
              )}
            >
              <div className={cn("mb-7 sm:mb-8", "[@media(min-width:1024px)_and_(max-height:900px)]:mb-6")}>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
                  <span className="size-1.5 rounded-full bg-current" /> Admin access
                </span>
                <h2 className="mt-4 text-[26px] leading-tight font-bold tracking-[-0.04em] sm:text-[30px]">
                  Welcome back 👋
                </h2>
                <p className="mt-1.5 text-sm text-slate-500">Sign in to your admin account to continue.</p>
              </div>

              {error && (
                <div
                  role="alert"
                  className="mb-5 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                >
                  <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-red-600 text-[10px] font-bold text-white">
                    !
                  </span>
                  {error}
                </div>
              )}

              <div
                className={cn("space-y-4 sm:space-y-5", "[@media(min-width:1024px)_and_(max-height:900px)]:space-y-4")}
              >
                <div>
                  <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-slate-700">
                    Email address
                  </label>
                  <div className="relative">
                    <IconMail className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-slate-400" />
                    <input
                      id="email"
                      type="email"
                      required
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="admin@camellia.in"
                      className={cn(
                        field,
                        "h-12 bg-slate-50 pl-11 text-[15px] focus:bg-[#FAF9F6]",
                        "[@media(min-width:1024px)_and_(max-height:900px)]:h-11",
                      )}
                    />
                  </div>
                </div>

                <div>
                  <div className="mb-1.5 flex items-center justify-between">
                    <label htmlFor="password" className="text-sm font-medium text-slate-700">
                      Password
                    </label>
                    <span className="text-xs text-slate-400">Reset in Supabase → Authentication</span>
                  </div>
                  <div className="relative">
                    <IconLock className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-slate-400" />
                    <input
                      id="password"
                      type={show ? "text" : "password"}
                      required
                      autoComplete="current-password"
                      minLength={6}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
                      className={cn(
                        field,
                        "h-12 bg-slate-50 pr-12 pl-11 text-[15px] focus:bg-[#FAF9F6]",
                        "[@media(min-width:1024px)_and_(max-height:900px)]:h-11",
                      )}
                    />
                    <button
                      type="button"
                      onClick={() => setShow((s) => !s)}
                      aria-label={show ? "Hide password" : "Show password"}
                      className="absolute top-1/2 right-1.5 grid size-9 -translate-y-1/2 place-items-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                    >
                      {show ? <IconEyeOff /> : <IconEye />}
                    </button>
                  </div>
                </div>

                <p className="text-xs text-slate-400">You stay signed in on this device until you log out.</p>
              </div>

              <button
                type="submit"
                disabled={loading}
                className={cn(
                  "group mt-7 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-accent text-[15px] font-semibold text-white shadow-[0_12px_28px_-10px] shadow-accent/70 transition hover:brightness-110 active:scale-[0.99] disabled:cursor-wait disabled:opacity-80 sm:mt-8",
                  "[@media(min-width:1024px)_and_(max-height:900px)]:mt-6",
                )}
              >
                {loading ? (
                  <>
                    <span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                    Signing in…
                  </>
                ) : (
                  <>
                    Sign in
                    <IconArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
                  </>
                )}
              </button>

              <p
                className={cn(
                  "mt-6 flex items-center justify-center gap-2 border-t border-slate-100 pt-5 text-xs text-slate-400",
                  "[@media(min-width:1024px)_and_(max-height:900px)]:mt-5 [@media(min-width:1024px)_and_(max-height:900px)]:pt-4",
                )}
              >
                <IconShield width={15} height={15} /> Authorised staff only
              </p>
            </form>

            <p className="mt-6 text-center text-xs text-white/45 lg:hidden">
              © {new Date().getFullYear()} Camellia Buildtech
            </p>
          </div>
        </div>
      </div>
    </AdminLayer>
  );
}
