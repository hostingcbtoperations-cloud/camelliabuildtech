"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { ProcessService } from "@/lib/content/services/types";
import { pageContainer } from "@/components/ui/container";

const h2 = "text-5xl leading-[1.1] font-black tracking-[-0.05em] text-slate-900 max-md:text-3xl";
const lead = "text-lg leading-[1.625] text-slate-600";
const clamp = (n: number) => Math.min(1, Math.max(0, n));
const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const R = 36; // corner radius of the snake path
const ANCHOR = 0.65; // line ka head viewport ke 65% par rehta hai
const H_RUN = 220; // horizontal run ko cross karne me kitna scroll (px) lage

/** scroll par 0 → 1 progress (card ke fade / number colour ke liye) */
function useScrollProgress<T extends HTMLElement>(startAt: number, span: number) {
  const ref = useRef<T>(null);
  const [p, setP] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      if (reduced()) return setP(1);
      const r = el.getBoundingClientRect();
      setP(clamp((window.innerHeight * startAt - r.top) / (r.height * span)));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [startAt, span]);

  return [ref, p] as const;
}

/**
 * Snake path: card 1 ki left side se neeche → bottom pe right → card 2 ki right side se neeche
 * → bottom pe left → card 3 ki left side ... (alternate)
 */
type CardBox = { top: number; height: number };

function buildPath(cards: CardBox[], W: number) {
  if (!cards.length || W <= 0) return "";
  const r = R;
  let d = "";
  for (const [i, { top, height }] of cards.entries()) {
    const b = top + height;
    const last = i === cards.length - 1;
    const leftRun = i % 2 === 0;

    if (i === 0) d += `M ${r} ${top} A ${r} ${r} 0 0 0 0 ${top + r}`;

    if (leftRun) {
      d += ` L 0 ${b - r}`;
      if (!last) d += ` A ${r} ${r} 0 0 0 ${r} ${b} L ${W - r} ${b} A ${r} ${r} 0 0 1 ${W} ${b + r}`;
    } else {
      d += ` L ${W} ${b - r}`;
      if (!last) d += ` A ${r} ${r} 0 0 1 ${W - r} ${b} L ${r} ${b} A ${r} ${r} 0 0 0 0 ${b + r}`;
    }
  }
  return d;
}

function StepCard({ step, index }: { step: ProcessService["process"]["steps"][number]; index: number }) {
  const [ref, p] = useScrollProgress<HTMLElement>(0.9, 0.5);
  const show = clamp(p * 2);

  return (
    <article
      ref={ref}
      style={{ opacity: 0.3 + 0.7 * show, transform: `translateY(${(1 - show) * 24}px)` }}
      className={`flex items-center gap-10 p-8 will-change-transform max-md:flex-col max-md:p-6 ${index % 2 === 1 ? "md:flex-row-reverse" : ""}`}
    >
      <div className="flex-1">
        <span className={`block text-6xl font-black tracking-[-0.05em] transition-colors duration-500 ${p > 0.05 ? "text-brand" : "text-slate-300"}`}>
          {step.number}
        </span>
        <h3 className="mt-3 text-3xl leading-[1.15] font-black tracking-[-0.04em] text-slate-900 max-md:text-2xl">{step.title}</h3>
        <p className="mt-4 text-[15px] leading-[1.7] text-slate-600">{step.text}</p>
      </div>
      <div className="w-full max-w-[560px] flex-1 overflow-hidden rounded-2xl">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={step.image}
          alt={step.title}
          style={{ transform: `scale(${1.1 - 0.1 * show})` }}
          className="aspect-[3/2] w-full object-cover will-change-transform"
        />
      </div>
    </article>
  );
}

export default function ProcessSteps({ data }: { data: ProcessService["process"] }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const fillRef = useRef<SVGPathElement>(null);
  const dotRef = useRef<SVGGElement>(null);
  const [geo, setGeo] = useState({ d: "", W: 0, H: 0 });

  /* cards ki position measure karke snake path banao */
  const measure = useCallback(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const cards = Array.from(wrap.querySelectorAll<HTMLElement>(":scope > article")).map((el) => ({ top: el.offsetTop, height: el.offsetHeight }));
    const W = wrap.offsetWidth;
    const H = wrap.offsetHeight;
    const d = buildPath(cards, W);
    setGeo((g) => (g.d === d && g.W === W && g.H === H ? g : { d, W, H }));
  }, []);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(wrap);
    wrap.querySelectorAll("article").forEach((el) => ro.observe(el));
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [measure, data.steps.length]);

  /* scroll → progress. Line aur dot dono EK hi length se draw hote hain, isliye kabhi alag nahi hote */
  useEffect(() => {
    const path = pathRef.current;
    const fill = fillRef.current;
    const dot = dotRef.current;
    const wrap = wrapRef.current;
    if (!path || !fill || !dot || !wrap || !geo.d) return;

    const total = path.getTotalLength();

    // Path ko sample karo. "virtual" distance = vertical px + horizontal px ka chhota hissa,
    // taaki horizontal run bhi scroll ke saath dheere bhare (ek jhatke me nahi)
    const N = Math.max(200, Math.ceil(total / 4));
    const lens: number[] = [0];
    const virt: number[] = [0];
    const at = (a: number[], i: number) => a[i] ?? 0;
    const kx = H_RUN / Math.max(1, geo.W);
    let prev = path.getPointAtLength(0);
    const startY = prev.y;
    for (let i = 1; i <= N; i++) {
      const l = (total * i) / N;
      const pt = path.getPointAtLength(l);
      lens.push(l);
      virt.push(at(virt, i - 1) + Math.abs(pt.y - prev.y) + Math.abs(pt.x - prev.x) * kx);
      prev = pt;
    }
    const endY = prev.y;
    const vTotal = at(virt, N);

    const lengthAt = (v: number) => {
      let lo = 0;
      let hi = N;
      while (hi - lo > 1) {
        const mid = (lo + hi) >> 1;
        if (at(virt, mid) < v) lo = mid;
        else hi = mid;
      }
      const span = at(virt, hi) - at(virt, lo) || 1;
      return at(lens, lo) + ((v - at(virt, lo)) / span) * (at(lens, hi) - at(lens, lo));
    };

    const computeTarget = () => {
      if (reduced()) return total;
      const rect = wrap.getBoundingClientRect();
      const atPageEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      // last card poora dikh gaya → line poori bhar do
      if (atPageEnd || rect.bottom <= window.innerHeight * 0.9) return total;
      const y = window.innerHeight * ANCHOR - rect.top;
      return lengthAt(clamp((y - startY) / (endY - startY || 1)) * vTotal);
    };

    fill.style.strokeDasharray = `${total}`;
    const draw = (L: number) => {
      fill.style.strokeDashoffset = `${total - L}`;
      const pt = path.getPointAtLength(L);
      dot.setAttribute("transform", `translate(${pt.x} ${pt.y})`);
    };

    let current = computeTarget();
    let target = current;
    let raf = 0;
    draw(current);

    // smooth follow (corners par bhi dot path ke upar hi chalta hai)
    const tick = () => {
      raf = 0;
      const diff = target - current;
      current = Math.abs(diff) < 0.5 ? target : current + diff * 0.15;
      draw(current);
      if (current !== target) raf = requestAnimationFrame(tick);
    };
    const onScroll = () => {
      target = computeTarget();
      if (!raf) raf = requestAnimationFrame(tick);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [geo.d, geo.W]);

  return (
    <section className="relative z-2 overflow-hidden bg-[#FAF9F6] py-28 max-md:py-16">
      <div className={pageContainer}>
        <div className="mx-auto max-w-[760px] text-center">
          <h2 className={h2}>{data.title}</h2>
          {data.text && <p className={`mt-5 ${lead}`}>{data.text}</p>}
        </div>

        <div ref={wrapRef} className="relative mt-20 flex flex-col gap-10 max-md:mt-12">
          {/* snake border: grey base + scroll ke saath bharta blue + dot */}
          {geo.d && (
            <svg width={geo.W} height={geo.H} className="pointer-events-none absolute top-0 left-0 overflow-visible text-brand" aria-hidden>
              <path ref={pathRef} d={geo.d} fill="none" stroke="#e2e8f0" strokeWidth={3} />
              <path
                ref={fillRef}
                d={geo.d}
                fill="none"
                stroke="currentColor"
                strokeWidth={3}
                strokeLinecap="round"
                strokeDasharray={99999}
                strokeDashoffset={99999}
              />
              <g ref={dotRef}>
                <circle r={13} fill="currentColor" opacity={0.2} />
                <circle r={6} fill="currentColor" />
              </g>
            </svg>
          )}

          {data.steps.map((s, i) => (
            <StepCard key={s.number} step={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}