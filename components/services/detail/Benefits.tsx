"use client";

import { useState } from "react";
import type { DetailService } from "@/lib/content/services/types";
import { cn, isDesktop } from "@/lib/utils";
import { pageContainer } from "@/components/ui/container";
import SectionHead from "../shared/SectionHead";

/* Bada arrow icon (→) — line icon, size = parent ka size */
const ArrowIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-full">
    <path d="M5 12h14" />
    <path d="M13 6l6 6-6 6" />
  </svg>
);

/** 2 columns; active item ka description khulta hai (desktop hover / mobile tap) */
export default function Benefits({ data }: { data: DetailService["benefits"] }) {
  const [active, setActive] = useState(0);
  const half = Math.ceil(data.items.length / 2);
  const cols = [data.items.slice(0, half), data.items.slice(half)];

  return (
    <section className="relative z-2 overflow-hidden bg-[#FAF9F6] pt-[117px] pb-[140px] max-md:py-20">
      {/* halka blueprint drawing (right) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[150px] right-0 h-[355px] w-[440px] border border-slate-200 opacity-60 [background-image:linear-gradient(rgba(15,23,42,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.06)_1px,transparent_1px)] [background-size:22px_22px] max-md:hidden"
      />
      <div className={cn(pageContainer, "relative")}>
        <SectionHead title={data.title} align="center" titleWidth="max-w-[900px]" />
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
                      {/* icon: bada (pehle 18px text arrow, ab 26–30px svg); band item pe ↘ ghooma hua */}
                      <span
                        className={cn(
                          "block size-[clamp(26px,1.9vw,30px)] shrink-0 transition-transform duration-300",
                          on ? "text-brand" : "rotate-45 text-brand/80",
                        )}
                      >
                        <ArrowIcon />
                      </span>
                      {/* title: bada (pehle 18px, ab 22–28px) */}
                      <span className="text-[clamp(22px,1.75vw,28px)] leading-[1.2] font-bold tracking-[-0.04em] text-slate-900">
                        {b.title}
                      </span>
                    </button>
                    <div className={cn("grid transition-[grid-template-rows] duration-300", on ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
                      <div className="overflow-hidden">
                        {/* text: bada (pehle 15px, ab 17–20px); indent = icon + gap */}
                        <p className="pl-[calc(clamp(26px,1.9vw,30px)+16px)] text-[clamp(17px,1.25vw,20px)] leading-[1.65] text-slate-600">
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
      </div>
    </section>
  );
}