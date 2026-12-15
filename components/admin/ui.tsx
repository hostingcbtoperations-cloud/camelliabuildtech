import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";
import type { LeadSource, LeadStatus } from "@/lib/admin/types";

/* -------------------------------------------------------------------------- */
/*  Admin UI kit — uses the site theme colors (accent + navy)                  */
/* -------------------------------------------------------------------------- */

export const accentMix = (pct: number) => `color-mix(in srgb, var(--color-accent) ${pct}%, transparent)`;

/* Navy + accent glow + fluted glass strips — same look as the public site */
export const brandSurface = {
  glow: {
    background: `radial-gradient(70% 90% at 100% 100%, ${accentMix(70)} 0%, ${accentMix(22)} 40%, transparent 72%)`,
  } satisfies CSSProperties,
  strips: {
    background:
      "repeating-linear-gradient(to right, rgba(255,255,255,0.07) 0px, rgba(255,255,255,0.02) 46px, rgba(0,0,0,0) 84px, rgba(0,0,0,0.2) 100px, rgba(255,255,255,0.08) 101px)",
    maskImage: "radial-gradient(80% 100% at 100% 100%, black 10%, transparent 70%)",
    WebkitMaskImage: "radial-gradient(80% 100% at 100% 100%, black 10%, transparent 70%)",
  } satisfies CSSProperties,
};

/* ---------- class presets ---------- */
export const btn = {
  primary:
    "inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-accent px-4 text-sm font-semibold whitespace-nowrap text-white shadow-[0_8px_20px_-8px] shadow-accent/60 transition hover:brightness-110 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50",
  secondary:
    "inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-[#FAF9F6] px-4 text-sm font-semibold whitespace-nowrap text-slate-700 shadow-sm transition hover:border-slate-300 hover:bg-slate-50 active:scale-[0.98]",
  light:
    "inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-[#FAF9F6]/12 px-4 text-sm font-semibold whitespace-nowrap text-white ring-1 ring-white/20 backdrop-blur-md transition hover:bg-[#FAF9F6]/20",
  icon: "inline-grid size-9 shrink-0 place-items-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-slate-900",
  iconDanger:
    "inline-grid size-9 shrink-0 place-items-center rounded-lg text-slate-500 transition hover:bg-red-50 hover:text-red-600",
};

export const field =
  "h-10 w-full rounded-xl border border-slate-200 bg-[#FAF9F6] px-3.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-accent focus:ring-4 focus:ring-accent/15";

export const labelCls = "mb-1.5 block text-sm font-medium text-slate-700";

/* ---------- layout pieces ---------- */
export function PageHeader({ title, desc, action }: { title: string; desc?: string; action?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4 sm:mb-8">
      <div className="min-w-0">
        <h1 className="text-[26px] leading-tight font-bold tracking-[-0.04em] text-slate-900 sm:text-[30px]">
          {title}
        </h1>
        {desc && <p className="mt-1.5 text-sm text-slate-500 sm:text-[15px]">{desc}</p>}
      </div>
      {action && <div className="flex flex-wrap gap-2">{action}</div>}
    </div>
  );
}

export function Card({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-slate-200/80 bg-[#FAF9F6] shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_24px_-12px_rgba(15,23,42,0.08)]",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function CardHead({ title, desc, action }: { title: string; desc?: string; action?: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-5 py-4 sm:px-6">
      <div className="min-w-0">
        <h2 className="text-[15px] font-semibold text-slate-900">{title}</h2>
        {desc && <p className="mt-0.5 text-xs text-slate-500">{desc}</p>}
      </div>
      {action}
    </div>
  );
}

const iconTones = {
  accent: "bg-accent/10 text-accent",
  violet: "bg-violet-50 text-violet-600",
  emerald: "bg-emerald-50 text-emerald-600",
  amber: "bg-amber-50 text-amber-600",
} as const;

export function StatCard({
  label,
  value,
  note,
  trend,
  icon,
  tone = "accent",
}: {
  label: string;
  value: string | number;
  note?: string;
  trend?: string;
  icon: ReactNode;
  tone?: keyof typeof iconTones;
}) {
  return (
    <Card className="group relative overflow-hidden p-5 transition hover:-translate-y-0.5 hover:shadow-[0_16px_40px_-16px_rgba(15,23,42,0.18)] sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <span className={cn("grid size-11 shrink-0 place-items-center rounded-xl", iconTones[tone])}>{icon}</span>
        {trend && (
          <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-700">{trend}</span>
        )}
      </div>
      <p className="mt-5 text-[32px] leading-none font-bold tracking-[-0.04em] text-slate-900 tabular-nums">{value}</p>
      <p className="mt-2 text-sm font-medium text-slate-600">{label}</p>
      {note && <p className="mt-0.5 text-xs text-slate-400">{note}</p>}
    </Card>
  );
}

/* ---------- badges ---------- */
const tones = {
  green: "bg-emerald-50 text-emerald-700 ring-emerald-600/15",
  amber: "bg-amber-50 text-amber-700 ring-amber-600/20",
  blue: "bg-sky-50 text-sky-700 ring-sky-600/15",
  violet: "bg-violet-50 text-violet-700 ring-violet-600/15",
  gray: "bg-slate-100 text-slate-600 ring-slate-500/15",
} as const;

export function Badge({ tone = "gray", children }: { tone?: keyof typeof tones; children: ReactNode }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium whitespace-nowrap ring-1 ring-inset",
        tones[tone],
      )}
    >
      {children}
    </span>
  );
}

const dot = <span className="size-1.5 rounded-full bg-current" />;

export const PostStatusBadge = ({ published }: { published: boolean }) =>
  published ? <Badge tone="green">{dot}Published</Badge> : <Badge tone="gray">{dot}Draft</Badge>;

export const CategoryBadge = ({ category }: { category: string | null }) =>
  category ? <Badge tone="blue">{category}</Badge> : <span className="text-xs text-slate-400">—</span>;

export const FeaturedBadge = () => (
  <Badge tone="amber">
    <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z" />
    </svg>
    Featured
  </Badge>
);

export const LeadStatusBadge = ({ s }: { s: LeadStatus }) =>
  s === "new" ? (
    <Badge tone="amber">{dot}New</Badge>
  ) : s === "contacted" ? (
    <Badge tone="blue">{dot}Contacted</Badge>
  ) : (
    <Badge tone="green">{dot}Closed</Badge>
  );

export const LeadSourceBadge = ({ s }: { s: LeadSource }) =>
  s === "project" ? <Badge tone="violet">Project Inquiry</Badge> : <Badge tone="gray">Contact Form</Badge>;

/* ---------- avatar (initials, color picked from the name) ---------- */
const avatarColors = [
  "from-sky-500 to-blue-600",
  "from-violet-500 to-purple-600",
  "from-emerald-500 to-teal-600",
  "from-amber-500 to-orange-600",
  "from-rose-500 to-pink-600",
  "from-slate-600 to-slate-800",
];

export function Avatar({ name, className }: { name: string; className?: string }) {
  const initials = name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
  const color = avatarColors[[...name].reduce((n, c) => n + c.charCodeAt(0), 0) % avatarColors.length];
  return (
    <span
      className={cn(
        "grid size-9 shrink-0 place-items-center rounded-full bg-gradient-to-br text-xs font-semibold text-white shadow-sm",
        color,
        className,
      )}
    >
      {initials}
    </span>
  );
}

/* ---------- post thumbnail (cover image or a branded placeholder) ---------- */
export function PostThumb({ title, cover, className }: { title: string; cover?: string | null; className?: string }) {
  if (cover) {
    // eslint-disable-next-line @next/next/no-img-element
    return (
      <img
        src={cover}
        alt=""
        loading="lazy"
        className={cn("size-11 shrink-0 rounded-xl bg-slate-100 object-cover", className)}
      />
    );
  }
  return (
    <span
      className={cn(
        "grid size-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-sky-500 to-blue-700 text-sm font-bold text-white",
        className,
      )}
    >
      {title.charAt(0).toUpperCase() || "?"}
    </span>
  );
}

/* ---------- loading skeleton ---------- */
export function SkeletonRows({ rows = 5 }: { rows?: number }) {
  return (
    <div className="divide-y divide-slate-100">
      {Array.from({ length: rows }, (_, i) => (
        <div key={i} className="flex animate-pulse items-center gap-3 px-5 py-4">
          <span className="size-11 rounded-xl bg-slate-100" />
          <div className="flex-1 space-y-2">
            <span className="block h-3 w-1/2 rounded bg-slate-100" />
            <span className="block h-2.5 w-1/4 rounded bg-slate-100" />
          </div>
          <span className="h-5 w-16 rounded-full bg-slate-100" />
        </div>
      ))}
    </div>
  );
}

/* ---------- error box ---------- */
export function ErrorBox({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <div className="m-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
      <span>{message}</span>
      {onRetry && (
        <button type="button" onClick={onRetry} className="font-semibold underline underline-offset-2">
          Try again
        </button>
      )}
    </div>
  );
}

/* ---------- segmented filter tabs ---------- */
export function Tabs<T extends string>({
  value,
  onChange,
  items,
}: {
  value: T;
  onChange: (v: T) => void;
  items: { value: T; label: string; count?: number }[];
}) {
  return (
    <div className="flex max-w-full gap-1 overflow-x-auto rounded-xl bg-slate-100 p-1">
      {items.map((it) => (
        <button
          key={it.value}
          type="button"
          onClick={() => onChange(it.value)}
          className={cn(
            "flex h-8 shrink-0 items-center gap-2 rounded-lg px-3 text-sm font-medium whitespace-nowrap transition",
            value === it.value ? "bg-[#FAF9F6] text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-900",
          )}
        >
          {it.label}
          {it.count !== undefined && (
            <span
              className={cn(
                "rounded-full px-1.5 text-[11px] leading-[18px] tabular-nums",
                value === it.value ? "bg-accent/10 text-accent" : "bg-slate-200 text-slate-500",
              )}
            >
              {it.count}
            </span>
          )}
        </button>
      ))}
    </div>
  );
}

export function Empty({ title, desc, icon }: { title: string; desc?: string; icon?: ReactNode }) {
  return (
    <div className="flex flex-col items-center px-6 py-16 text-center">
      {icon && (
        <span className="mb-4 grid size-12 place-items-center rounded-2xl bg-slate-100 text-slate-400">{icon}</span>
      )}
      <p className="font-semibold text-slate-900">{title}</p>
      {desc && <p className="mt-1 text-sm text-slate-500">{desc}</p>}
    </div>
  );
}
