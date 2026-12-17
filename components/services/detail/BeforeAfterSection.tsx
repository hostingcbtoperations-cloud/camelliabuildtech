"use client";

import { useCallback, useEffect, useRef, type PointerEvent } from "react";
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

/* Slider kitni der me cursor tak pahunche (ms): kam = tez, zyada = zyada smooth */
const EASE_MS = 70;
const START = 50;

/* Sirf transform (GPU): frame khisakta hai, andar ki image ulti taraf, isliye image apni jagah tiki dikhti hai */
const frameX = (pos: number) => `translate3d(${pos - 100}%,0,0)`;
const imageX = (pos: number) => `translate3d(${100 - pos}%,0,0)`;
const lineX = (pos: number) => `translate3d(${pos}%,0,0)`;

/** Text (left) + before/after hover slider (right) */
export default function BeforeAfterSection({ data }: { data: BeforeAfterData }) {
  const frameRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  /* Position ref me hai (state nahi), isliye slider chalne par React re-render nahi hota */
  const anim = useRef({ current: START, target: START, raf: 0, last: 0 });

  const moveTo = useCallback((next: number) => {
    const a = anim.current;
    a.target = Math.min(100, Math.max(0, next));
    if (a.raf) return; // loop pehle se chal raha hai, wo naya target khud pakad lega

    const instant = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    a.last = performance.now();

    const tick = (now: number) => {
      const dt = Math.max(0, now - a.last);
      a.last = now;
      a.current += (a.target - a.current) * (1 - Math.exp(-dt / EASE_MS));
      const done = instant || Math.abs(a.target - a.current) < 0.02;
      if (done) a.current = a.target;

      if (frameRef.current) frameRef.current.style.transform = frameX(a.current);
      if (imageRef.current) imageRef.current.style.transform = imageX(a.current);
      if (lineRef.current) lineRef.current.style.transform = lineX(a.current);

      a.raf = done ? 0 : requestAnimationFrame(tick);
    };
    a.raf = requestAnimationFrame(tick);
  }, []);

  useEffect(() => {
    const a = anim.current;
    return () => {
      cancelAnimationFrame(a.raf);
      a.raf = 0;
    };
  }, []);

  /* Mouse: hover par cursor ke saath. Touch: ungli se drag ya tap (upar-neeche swipe se page scroll hi hoga) */
  const handlePointer = (e: PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const next = ((e.clientX - rect.left) / rect.width) * 100;
    moveTo(next);
    if (inputRef.current) inputRef.current.value = String(Math.round(next));
  };

  return (
    <section className={cn("relative z-2 bg-[#FAF9F6]", sectionY)}>
      <div className={cn(pageContainer, "grid grid-cols-1 items-center gap-y-12 lg:grid-cols-2 lg:gap-x-[clamp(40px,5.5vw,84px)]")}>
        <div className="min-w-0">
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
                <span className="min-w-0 wrap-break-word text-[clamp(18px,1.45vw,24px)] leading-[1.25] font-semibold tracking-[-0.035em] text-[#0b0b0c]">{pt}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Before / After slider */}
        <div
          onPointerMove={handlePointer}
          onPointerUp={handlePointer}
          className={cn(
            "relative w-full min-w-0 cursor-ew-resize touch-pan-y overflow-hidden bg-slate-100 select-none",
            "max-lg:aspect-[4/3] lg:h-[clamp(380px,36vw,560px)]",
            "has-focus-visible:outline-2 has-focus-visible:-outline-offset-4 has-focus-visible:outline-[#027DCD]",
            cut,
          )}
        >
          <img
            src={data.after.image}
            alt={data.after.label}
            draggable={false}
            loading="lazy"
            decoding="async"
            className="pointer-events-none absolute inset-0 size-full object-cover"
          />
          <div
            ref={frameRef}
            className="pointer-events-none absolute inset-0 overflow-hidden will-change-transform"
            style={{ transform: frameX(START) }}
          >
            <img
              ref={imageRef}
              src={data.before.image}
              alt={data.before.label}
              draggable={false}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 size-full object-cover will-change-transform"
              style={{ transform: imageX(START) }}
            />
          </div>

          {/* labels: chhoti screen pe ek upar-left, ek neeche-right (aapas me nahi takrate) */}
          <span
            className={cn(tag, "pointer-events-none top-5 left-5 max-w-[calc(100%-5.5rem)] bg-[#027DCD] max-sm:top-4 max-sm:left-4 xl:max-w-[42%]")}
            style={{ clipPath: TAG_CLIP }}
          >
            {data.before.label}
          </span>
          <span
            className={cn(tag, "pointer-events-none right-5 bottom-5 max-w-[calc(100%-2.5rem)] bg-navy max-sm:right-4 max-sm:bottom-4 xl:top-5 xl:right-16 xl:bottom-auto xl:max-w-[42%]")}
            style={{ clipPath: TAG_CLIP }}
          >
            {data.after.label}
          </span>

          {/* divider + handle: poori width ka layer, isliye translateX(pos%) = slider ki position */}
          <div
            ref={lineRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 will-change-transform"
            style={{ transform: lineX(START) }}
          >
            <span className="absolute inset-y-0 left-0 w-0.5 -translate-x-1/2 bg-[#FAF9F6]" />
            <span className="absolute top-1/2 left-0 grid size-12 -translate-1/2 place-items-center bg-[#FAF9F6] text-brand shadow-[0_10px_30px_rgba(0,0,0,0.25)] max-sm:size-10">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m9 6-6 6 6 6M15 6l6 6-6 6" />
              </svg>
            </span>
          </div>

          {/* keyboard arrows + screen reader (mouse/touch upar wala div sambhalta hai) */}
          <input
            ref={inputRef}
            type="range"
            min={0}
            max={100}
            defaultValue={START}
            onChange={(e) => moveTo(Number(e.target.value))}
            aria-label="Before / after compare"
            className="pointer-events-none absolute inset-0 size-full opacity-0"
          />
        </div>
      </div>
    </section>
  );
}