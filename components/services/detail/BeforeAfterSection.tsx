"use client";

import { useState, type PointerEvent } from "react";
import { cn, pad2 } from "@/lib/utils";
import { pageContainer } from "@/components/ui/container";
import SplitReveal from "@/components/ui/SplitReveal";
import { headGap, sectionY } from "./Typography";
import { bodyText, sectionTitle } from "./Approach";

export interface BeforeAfterData {
  title: string;
  paragraphs: string[];
  points: string[];
  before: { image: string; label: string }; // field data / scan
  after: { image: string; label: string }; // final CAD
}

/* Same label (TESTIMONIALS / card tag jaisa): upar-right + neeche-left kone kate */
const TAG_CLIP = "polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px))";
const tag = "absolute px-[clamp(16px,1.4vw,22px)] py-[clamp(9px,0.8vw,12px)] text-[clamp(13px,1vw,16px)] leading-none font-bold tracking-[-0.01em] text-white uppercase";

const cut = "[clip-path:polygon(0_0,calc(100%-40px)_0,100%_40px,100%_100%,0_100%)] max-sm:[clip-path:polygon(0_0,calc(100%-24px)_0,100%_24px,100%_100%,0_100%)]";

/** Text (left) + before/after hover slider (right) */
export default function BeforeAfterSection({ data }: { data: BeforeAfterData }) {
  const [pos, setPos] = useState(50);

  /* Mouse hover par slider cursor ke saath chale (touch par drag hi rahega) */
  const handleHover = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const next = ((e.clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(100, Math.max(0, next)));
  };

  return (
    <section className={cn("relative z-2 bg-[#FAF9F6]", sectionY)}>
      <div className={cn(pageContainer, "grid grid-cols-1 items-center gap-y-12 lg:grid-cols-2 lg:gap-x-[clamp(40px,5.5vw,84px)]")}>
        <div>
          <SplitReveal text={data.title} className={sectionTitle} />
          <div className={cn(headGap, "space-y-[clamp(16px,1.5vw,22px)]", bodyText)}>
            {data.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
          <ul className="mt-[clamp(24px,2.6vw,40px)] border-t border-[#e2e3e6]">
            {data.points.map((pt, i) => (
              <li key={pt} className="flex items-center gap-[clamp(14px,1.3vw,20px)] border-b border-[#e2e3e6] py-[clamp(14px,1.4vw,22px)]">
                {/* number box: label jaisa cut (upar-right + neeche-left kone kate), andar 01 / 02 / 03 */}
                <span
                  className="grid size-[clamp(38px,2.9vw,46px)] shrink-0 place-items-center bg-[#027DCD] text-[clamp(14px,1.05vw,17px)] leading-none font-bold tracking-[-0.03em] text-white tabular-nums"
                  style={{ clipPath: TAG_CLIP }}
                >
                  {pad2(i + 1)}
                </span>
                <span className="text-[clamp(18px,1.45vw,24px)] leading-[1.25] font-semibold tracking-[-0.035em] text-[#0b0b0c]">{pt}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Before / After slider */}
        <div
          onPointerMove={handleHover}
          className={cn("relative h-[clamp(300px,36vw,560px)] select-none overflow-hidden bg-slate-100", cut)}
        >
          <img src={data.after.image} alt={data.after.label} className="absolute inset-0 size-full object-cover" />
          <img
            src={data.before.image}
            alt={data.before.label}
            className="absolute inset-0 size-full object-cover transition-[clip-path] duration-150 ease-out"
            style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
          />

          {/* labels */}
          <span className={cn(tag, "top-5 left-5 bg-[#027DCD]")} style={{ clipPath: TAG_CLIP }}>
            {data.before.label}
          </span>
          <span
            className={cn(tag, "top-5 right-16 bg-navy max-sm:top-auto max-sm:right-4 max-sm:bottom-4")}
            style={{ clipPath: TAG_CLIP }}
          >
            {data.after.label}
          </span>

          {/* divider + handle */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-[#FAF9F6] transition-[left] duration-150 ease-out"
            style={{ left: `${pos}%` }}
          >
            <span className="absolute top-1/2 left-1/2 grid size-12 -translate-1/2 place-items-center bg-[#FAF9F6] text-brand shadow-[0_10px_30px_rgba(0,0,0,0.25)]">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m9 6-6 6 6 6M15 6l6 6-6 6" />
              </svg>
            </span>
          </div>

          {/* touch drag + keyboard arrows */}
          <input
            type="range"
            min={0}
            max={100}
            value={Math.round(pos)}
            onChange={(e) => setPos(Number(e.target.value))}
            aria-label="Before / after compare"
            className="absolute inset-0 size-full cursor-ew-resize opacity-0"
          />
        </div>
      </div>
    </section>
  );
}