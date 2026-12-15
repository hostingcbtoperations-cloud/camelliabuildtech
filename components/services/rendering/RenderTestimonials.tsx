"use client";

import { useState } from "react";
import type { RenderingService } from "@/lib/content/services/types";
import { cn, pad2, wrap } from "@/lib/utils";
import { pageContainer } from "@/components/ui/container";
import { ArrowLeft, ArrowRight, QuoteMark } from "@/components/ui/Icons";

const MODES = [
  { id: "day", label: "Day", filter: "none" },
  { id: "sunset", label: "Sunset", filter: "sepia(0.35) saturate(1.35) hue-rotate(-12deg) brightness(0.95)" },
  { id: "twilight", label: "Twilight", filter: "brightness(0.7) saturate(1.1) hue-rotate(195deg) contrast(1.05)" },
] as const;

const ModeIcon = ({ id }: { id: (typeof MODES)[number]["id"] }) => (
  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
    {id === "day" && (
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </>
    )}
    {id === "sunset" && <path d="M12 10V2M8 6l4-4 4 4M4 18h16M7 14a5 5 0 0 1 10 0M2 22h20" />}
    {id === "twilight" && <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z" />}
  </svg>
);

export default function RenderTestimonials({ data }: { data: RenderingService["testimonials"] }) {
  const [index, setIndex] = useState(0);
  const [mode, setMode] = useState<(typeof MODES)[number]["id"]>("day");
  const total = data.items.length;
  const t = data.items[index]!;
  const filter = MODES.find((m) => m.id === mode)!.filter;

  return (
    <section className="relative z-2 bg-[#FAF9F6] pt-[100px] pb-[120px] max-md:py-16">
      <div className="mx-auto w-[min(1216px,calc(100%-2*var(--pad-x)))]">
        {total > 1 && (
          <div className="mb-6 flex items-center justify-end gap-4">
            <span className="text-sm font-bold text-slate-900">
              {pad2(index + 1)} <span className="font-medium text-slate-400">/ {pad2(total)}</span>
            </span>
            <button type="button" aria-label="Previous" onClick={() => setIndex((i) => wrap(i - 1, total))} className="grid size-10 place-items-center border border-slate-200 transition-colors hover:border-brand hover:text-brand">
              <ArrowLeft size={16} />
            </button>
            <button type="button" aria-label="Next" onClick={() => setIndex((i) => wrap(i + 1, total))} className="grid size-10 place-items-center border border-slate-200 transition-colors hover:border-brand hover:text-brand">
              <ArrowRight size={16} />
            </button>
          </div>
        )}

        <div className="grid grid-cols-[1fr_632px] items-center gap-x-12 bg-[#FAF9F6] px-12 py-12 shadow-[0_20px_60px_rgba(15,23,42,0.08)] max-lg:grid-cols-[1fr_1fr] max-md:grid-cols-1 max-md:gap-y-8 max-xs:px-5">
          <div>
            <span className="grid size-[52px] place-items-center bg-sky-50">
              <QuoteMark />
            </span>
            <blockquote className="mt-8 text-[26px] leading-[1.5] font-bold tracking-[-0.04em] text-slate-900 max-xs:text-xl">“{t.quote}”</blockquote>
            <ul className="mt-10 space-y-6">
              {t.authors.map((a) => (
                <li key={a.name} className="flex items-center gap-4">
                  <img src={a.avatar} alt="" className="size-[46px] object-cover" />
                  <div>
                    <p className="text-base font-extrabold tracking-[-0.02em] text-slate-900">{a.name}</p>
                    <p className="mt-0.5 text-sm text-slate-500">
                      {a.role}, <b className="font-semibold text-slate-900">{a.company}</b>
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative h-[432px] overflow-hidden bg-slate-800 max-xs:h-[320px]">
            <img src={t.image} alt={t.project} style={{ filter }} className="size-full object-cover transition-[filter] duration-500" />
            <div className="absolute top-4 right-4 flex bg-[#FAF9F6] p-1 shadow-sm">
              {MODES.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  aria-pressed={mode === m.id}
                  onClick={() => setMode(m.id)}
                  className={cn(
                    "inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-extrabold tracking-[0.06em] uppercase transition-colors",
                    mode === m.id ? "bg-brand text-white" : "text-slate-600 hover:text-brand",
                  )}
                >
                  <ModeIcon id={m.id} />
                  {m.label}
                </button>
              ))}
            </div>
            <div className="absolute inset-x-0 bottom-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.8),transparent)] px-5 pt-16 pb-5">
              <p className="text-[13px] font-extrabold tracking-[0.04em] text-cyan-300 uppercase">{t.tag}</p>
              <p className="mt-6 text-[13px] font-extrabold tracking-[0.04em] text-cyan-300 uppercase">{t.location}</p>
              <p className="mt-1 text-[28px] leading-[1.15] font-black tracking-[-0.05em] text-white">{t.project}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
