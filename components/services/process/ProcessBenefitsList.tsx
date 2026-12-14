"use client";

import { useState } from "react";
import { cn, isDesktop } from "@/lib/utils";

/* Purane Benefits jaisa SAME arrow (→) — box nahi, sirf line icon; size = parent ka size */
const ArrowIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-full">
    <path d="M5 12h14" />
    <path d="M13 6l6 6-6 6" />
  </svg>
);

/* icon size — SIRF YEH BADA kiya (pehle 26–30px, ab 32–38px) */
const ICON = "clamp(32px,2.3vw,38px)";

type Item = { title: string; text: string };

/** Benefits accordion — service page ke purane Benefits jaisa SAME design,
 *  2 column, active item ka text khulta hai (desktop hover / mobile tap) */
export default function ProcessBenefitsList({ items }: { items: Item[] }) {
  const [active, setActive] = useState(0);
  const half = Math.ceil(items.length / 2);
  const cols = [items.slice(0, half), items.slice(half)];

  return (
    <div className="mt-12 grid grid-cols-2 gap-x-16 max-md:grid-cols-1">
      {cols.map((col, c) => (
        <ul key={c}>
          {col.map((b, j) => {
            const i = c * half + j;
            const on = i === active;
            return (
              <li key={b.title} className={cn("border-t", on ? "border-slate-900 pb-7" : "border-slate-200")}>
                <button
                  type="button"
                  aria-expanded={on}
                  onMouseEnter={() => isDesktop() && setActive(i)}
                  onClick={() => setActive(i)}
                  className="flex w-full items-center gap-4 py-7 text-left"
                >
                  {/* icon: band item pe ↘ ghooma hua, khula item pe → */}
                  <span
                    style={{ width: ICON, height: ICON }}
                    className={cn("block shrink-0 transition-transform duration-300", on ? "text-brand" : "rotate-45 text-brand/80")}
                  >
                    <ArrowIcon />
                  </span>
                  <span className="text-[clamp(22px,1.75vw,28px)] leading-[1.2] font-bold tracking-[-0.04em] text-slate-900">{b.title}</span>
                </button>
                <div className={cn("grid transition-[grid-template-rows] duration-300", on ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
                  <div className="overflow-hidden">
                    {/* text indent = icon + gap */}
                    <p
                      className="text-[clamp(17px,1.25vw,20px)] leading-[1.65] text-slate-600"
                      style={{ paddingLeft: `calc(${ICON} + 16px)` }}
                    >
                      {b.text}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      ))}
    </div>
  );
}