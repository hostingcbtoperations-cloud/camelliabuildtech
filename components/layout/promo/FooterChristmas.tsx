"use client";

import { useEffect, useRef, type Ref } from "react";
import { PROMO, isPromoLive, openPromo } from "@/lib/content/promo";
import { cn } from "@/lib/utils";
import { MiniTree } from "./ChristmasTree";
import { play } from "./fx";
import { ArrowIcon, GiftIcon } from "./icons";
import { WalkingSanta } from "./SantaFlight";

/* ========================================================================== */
/*  Footer ki Christmas sajawat (Footer.tsx me use hoti hai)                  */
/*   FooterGarland  : upar lights ki jhoolti ladi                             */
/*   FooterSnow     : footer ke andar girti barf (sirf jab dikh raha ho)      */
/*   FooterGreeting : "Merry Christmas" card + offer button                   */
/* ========================================================================== */

const LIGHTS = ["#ff4d5e", "#ffd166", "#4ade80", "#60a5fa", "#f472b6"];

export function FooterGarland() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 z-10 flex">
      {Array.from({ length: 22 }).map((_, i) => (
        <span key={i} className={cn("relative h-7 flex-1 rounded-b-[100%] border-b-[1.5px] border-white/20", i >= 12 && "max-md:hidden")}>
          <span
            className="absolute -right-[4px] bottom-[-9px] h-[11px] w-[7px] rounded-b-full motion-safe:animate-pulse"
            style={{
              background: LIGHTS[i % 5],
              boxShadow: `0 0 12px 3px ${LIGHTS[i % 5]}`,
              animationDelay: `${(i % 5) * 0.35}s`,
            }}
          >
            <span className="absolute -top-[3px] left-1/2 h-[4px] w-[5px] -translate-x-1/2 rounded-[1px] bg-[#9ca3af]" />
          </span>
        </span>
      ))}
    </div>
  );
}

export function FooterSnow() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = ref.current;
    const host = c?.parentElement;
    if (!c || !host || !isPromoLive()) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0;
    let h = 0;
    let raf = 0;
    let t = 0;
    let on = false;
    type Fl = { x: number; y: number; r: number; s: number; d: number; o: number };
    let flakes: Fl[] = [];
    const make = (top = false): Fl => ({
      x: Math.random() * w,
      y: top ? -6 : Math.random() * h,
      r: Math.random() * 1.8 + 0.6,
      s: Math.random() * 0.5 + 0.25,
      d: Math.random() * 6.28,
      o: Math.random() * 0.45 + 0.2,
    });
    const size = () => {
      w = host.clientWidth;
      h = host.clientHeight;
      c.width = w * dpr;
      c.height = h * dpr;
      c.style.width = `${w}px`;
      c.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      flakes = Array.from({ length: Math.round(w / 14) }, () => make());
    };
    const draw = () => {
      if (!on) return;
      raf = requestAnimationFrame(draw);
      t += 0.01;
      ctx.clearRect(0, 0, w, h);
      for (const fl of flakes) {
        fl.y += fl.s;
        fl.x += Math.sin(t + fl.d) * 0.3;
        if (fl.y > h + 4) Object.assign(fl, make(true));
        ctx.beginPath();
        ctx.arc(fl.x, fl.y, fl.r, 0, 6.283);
        ctx.fillStyle = `rgba(255,255,255,${fl.o})`;
        ctx.fill();
      }
    };
    const ro = new ResizeObserver(size);
    ro.observe(host);
    // sirf tab chale jab footer screen pe ho
    const io = new IntersectionObserver(([e]) => {
      on = e?.isIntersecting ?? false;
      cancelAnimationFrame(raf);
      if (on) draw();
    });
    io.observe(host);
    size();
    return () => {
      on = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 z-0" />;
}

export function FooterGreeting() {
  const shine = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const a = play(
      shine.current,
      [{ transform: "translateX(-120%)" }, { transform: "translateX(420%)", offset: 0.45 }, { transform: "translateX(420%)" }],
      { duration: 5200, iterations: Infinity, easing: "ease-in-out" },
    );
    return () => a?.cancel();
  }, []);

  return (
    <div className="relative mb-10 overflow-hidden bg-[linear-gradient(120deg,#0f4a35_0%,#082c20_45%,#3d0a12_100%)] p-8 ring-1 ring-white/10 max-md:mb-8 max-md:p-6">
      <span aria-hidden="true" className="absolute inset-0 opacity-50 bg-[radial-gradient(circle,rgba(255,255,255,.6)_0.8px,transparent_1.4px)] [background-size:22px_22px]" />
      <span aria-hidden="true" className="absolute -top-20 -left-16 size-64 rounded-full bg-[#f5c451]/20 blur-3xl" />
      <span aria-hidden="true" className="absolute -right-10 -bottom-24 size-64 rounded-full bg-[#c8102e]/30 blur-3xl" />
      <span ref={shine} aria-hidden="true" className="absolute inset-y-0 left-0 w-1/5 -skew-x-12 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.08),transparent)]" />

      <div className="relative flex items-center gap-7 max-md:flex-col max-md:items-start max-md:gap-5">
        <span className="relative grid size-24 shrink-0 place-items-center bg-white/[0.06] ring-1 ring-white/10 max-md:size-20">
          <span aria-hidden="true" className="absolute inset-3 rounded-full bg-[#f5c451]/25 blur-xl motion-safe:animate-pulse" />
          <MiniTree className="relative h-16 w-14 drop-shadow-[0_0_10px_rgba(255,209,102,0.55)] max-md:h-14 max-md:w-12" />
        </span>

        <div className="min-w-0 flex-1">
          <p className="text-[12px] font-bold tracking-[0.28em] text-[#f5c451]/90 uppercase">Season&apos;s Greetings</p>
          <p className="mt-2 text-[clamp(24px,2.4vw,34px)] leading-[1.1] font-bold tracking-[-0.04em]">
            Merry Christmas{" "}
            <span className="bg-[linear-gradient(90deg,#fde68a,#f5c451,#fb923c)] bg-clip-text text-transparent">
              & Happy {new Date(PROMO.end).getFullYear()}
            </span>
          </p>
          <p className="mt-2 max-w-[560px] text-[15px] leading-[1.6] text-white/65">
            Thank you for building with us this year. Our holiday gift to you: {PROMO.offer.badge} off with &quot;The Offshore Team&quot;.
          </p>
        </div>

        <button
          type="button"
          onClick={openPromo}
          className="group relative inline-flex h-[52px] shrink-0 items-center gap-2.5 overflow-hidden bg-[linear-gradient(135deg,#ef4444,#b91c1c)] pr-6 pl-2 text-[15px] font-bold tracking-[-0.02em] text-white shadow-[0_16px_32px_-12px_rgba(239,68,68,0.8)] ring-1 ring-[#f5c451]/40 transition-transform duration-300 active:scale-95"
        >
          <span className="grid size-10 place-items-center bg-white/15">
            <GiftIcon className="size-[22px]" />
          </span>
          Unwrap your gift
          <ArrowIcon className="size-5" />
        </button>
      </div>
    </div>
  );
}

/* ========================================================================== */
/*  FooterDrift: footer ke bilkul neeche barf ka dher (page content pe nahi)  */
/*   - 2 layer barf ki lehar + chamakte sparkle                               */
/*   - left: snowman (hilta hai) + chhote gifts                               */
/*   - right: barf se dhaka tree + jalti lantern (lau timtimati hai)          */
/*  Footer.tsx me lagta hai. Footer me neeche jagah chhodi hai taaki          */
/*  copyright / links iske upar dikhein.                                      */
/* ========================================================================== */

function FrostTree({ className }: { className?: string }) {
  const tiers = [
    { a: 8, b: 48, hw: 20 },
    { a: 28, b: 78, hw: 30 },
    { a: 52, b: 110, hw: 40 },
    { a: 80, b: 140, hw: 48 },
  ];
  const scallop = (y: number, hw: number) => {
    const n = 4;
    let d = `L${50 - hw} ${y}`;
    for (let k = 0; k < n; k++) {
      const x0 = 50 - hw + ((2 * hw) / n) * k;
      const x1 = x0 + (2 * hw) / n;
      d += ` Q${(x0 + x1) / 2} ${y + 7} ${x1} ${y}`;
    }
    return d;
  };
  return (
    <svg viewBox="0 0 100 160" aria-hidden="true" className={className}>
      <rect x="45" y="136" width="10" height="16" fill="#5b3a22" />
      {tiers
        .slice()
        .reverse()
        .map((t) => (
          <g key={t.a}>
            <path d={`M50 ${t.a} L${50 - t.hw} ${t.b} Q50 ${t.b + 6} ${50 + t.hw} ${t.b} Z`} fill="#1f5135" />
            <path d={`M50 ${t.a} ${scallop(t.a + (t.b - t.a) * 0.62, t.hw * 0.62)} L50 ${t.a} Z`} fill="#ffffff" />
            <path d={`M${50 - t.hw} ${t.b} Q50 ${t.b + 6} ${50 + t.hw} ${t.b}`} stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" fill="none" />
          </g>
        ))}
      <circle cx="50" cy="7" r="3.5" fill="#ffffff" />
    </svg>
  );
}

function Lantern({ flameRef }: { flameRef: Ref<SVGGElement> }) {
  return (
    <svg viewBox="0 0 44 80" aria-hidden="true" className="h-full w-auto overflow-visible">
      <defs>
        <radialGradient id="ln-glow">
          <stop offset="0" stopColor="#ffe8a3" stopOpacity="1" />
          <stop offset="1" stopColor="#ffb02e" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g ref={flameRef} className="origin-center [transform-box:fill-box]">
        <circle cx="22" cy="46" r="34" fill="url(#ln-glow)" opacity=".55" />
      </g>
      <circle cx="22" cy="6" r="4" fill="none" stroke="#2b2b2b" strokeWidth="2" />
      <path d="M10 18 L22 9 L34 18 Z" fill="#2b2b2b" />
      <rect x="8" y="18" width="28" height="4" rx="1" fill="#c99a3a" />
      <rect x="10" y="22" width="24" height="40" rx="2" fill="#ffd77a" opacity=".35" stroke="#2b2b2b" strokeWidth="2.5" />
      <path d="M22 22v40" stroke="#2b2b2b" strokeWidth="1.5" />
      <ellipse cx="22" cy="46" rx="4.5" ry="8" fill="#ffb02e" />
      <ellipse cx="22" cy="48" rx="2.3" ry="4.5" fill="#fff3c4" />
      <rect x="7" y="62" width="30" height="6" rx="1.5" fill="#2b2b2b" />
      <rect x="7" y="62" width="30" height="2" fill="#c99a3a" />
      <path d="M9 18c3-3 8-3 11-1" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" fill="none" />
    </svg>
  );
}

function Snowman({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 70 100" aria-hidden="true" className={className}>
      <circle cx="35" cy="76" r="22" fill="#ffffff" stroke="#dbe6f2" strokeWidth="1.5" />
      <circle cx="35" cy="46" r="15" fill="#ffffff" stroke="#dbe6f2" strokeWidth="1.5" />
      <circle cx="35" cy="23" r="11" fill="#ffffff" stroke="#dbe6f2" strokeWidth="1.5" />
      {/* topi */}
      <rect x="24" y="11" width="22" height="3.5" rx="1.5" fill="#1f2937" />
      <rect x="27.5" y="0" width="15" height="12" rx="1.5" fill="#1f2937" />
      <rect x="27.5" y="8" width="15" height="3" fill="#c8102e" />
      {/* chehra */}
      <circle cx="31" cy="21" r="1.4" fill="#1f2937" />
      <circle cx="39" cy="21" r="1.4" fill="#1f2937" />
      <path d="M35 24 L44 26 L35 26.5 Z" fill="#f97316" />
      <path d="M30.5 28.5 Q35 31 39.5 28.5" stroke="#1f2937" strokeWidth="1.2" fill="none" strokeLinecap="round" />
      {/* muffler */}
      <path d="M23 33 Q35 38 47 33 L47 37 Q35 42 23 37 Z" fill="#c8102e" />
      <rect x="40" y="36" width="6" height="14" rx="2" fill="#b3121f" />
      {/* button */}
      <circle cx="35" cy="45" r="1.6" fill="#1f2937" />
      <circle cx="35" cy="52" r="1.6" fill="#1f2937" />
      {/* haath */}
      <path d="M21 44 L6 36 M10 38 L7 32" stroke="#6b4226" strokeWidth="2" strokeLinecap="round" />
      <path d="M49 44 L64 34 M60 36 L64 30" stroke="#6b4226" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

const SPARKS = Array.from({ length: 16 }, (_, i) => ({ x: (i * 61.7) % 100, y: 52 + ((i * 29) % 36), d: (i % 6) * 0.45 }));

export function FooterDrift() {
  const flame = useRef<SVGGElement>(null);
  const man = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const a = play(
      flame.current,
      [
        { opacity: 0.85, transform: "scale(1)" },
        { opacity: 0.6, transform: "scale(.93)", offset: 0.3 },
        { opacity: 1, transform: "scale(1.06)", offset: 0.55 },
        { opacity: 0.7, transform: "scale(.96)", offset: 0.8 },
        { opacity: 0.85, transform: "scale(1)" },
      ],
      { duration: 1400, iterations: Infinity, easing: "ease-in-out" },
    );
    const b = play(man.current, [{ transform: "rotate(-3deg)" }, { transform: "rotate(3deg)" }], {
      duration: 2200,
      iterations: Infinity,
      direction: "alternate",
      easing: "ease-in-out",
    });
    return () => {
      a?.cancel();
      b?.cancel();
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-[120px] max-md:h-[78px]">
      {/* barf ki lehar (peeche halki neeli, aage safed) */}
      <svg viewBox="0 0 1440 150" preserveAspectRatio="none" className="absolute inset-0 size-full">
        <defs>
          <linearGradient id="drift-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="1" stopColor="#e3edf7" />
          </linearGradient>
        </defs>
        <path d="M0 70 C180 30 320 60 470 52 S760 20 900 46 S1200 34 1300 48 S1420 40 1440 44 V150 H0 Z" fill="#e4edf7" />
        <path d="M0 88 C160 58 300 82 460 74 S740 48 920 70 S1180 58 1290 72 S1410 66 1440 70 V150 H0 Z" fill="url(#drift-front)" />
        <path d="M0 88 C160 58 300 82 460 74 S740 48 920 70 S1180 58 1290 72 S1410 66 1440 70" stroke="#ffffff" strokeWidth="3" fill="none" />
      </svg>

      {/* sparkle */}
      {SPARKS.map((s, i) => (
        <span
          key={i}
          className="absolute size-[5px] rotate-45 bg-white shadow-[0_0_8px_2px_rgba(186,216,255,0.9)] motion-safe:animate-pulse"
          style={{ left: `${s.x}%`, top: `${s.y}%`, animationDelay: `${s.d}s` }}
        />
      ))}

      {/* left: snowman + gifts (floating gift button ke baad) */}
      <div ref={man} className="absolute bottom-[16px] left-[14%] h-[92px] origin-bottom max-md:left-[34%] max-md:bottom-[10px] max-md:h-[58px]">
        <Snowman className="h-full w-auto drop-shadow-[0_8px_10px_rgba(0,0,0,0.25)]" />
      </div>
      <svg viewBox="0 0 60 36" className="absolute bottom-[14px] left-[calc(14%+72px)] h-[32px] max-md:hidden">
        <rect x="2" y="10" width="26" height="24" rx="2" fill="#16a34a" />
        <rect x="13" y="10" width="5" height="24" fill="#fbbf24" />
        <rect x="30" y="16" width="26" height="18" rx="2" fill="#60a5fa" />
        <rect x="41" y="16" width="5" height="18" fill="#fff" />
        <path d="M15.5 10c-3-6-10-7-10-3s6 3 10 3zM15.5 10c3-6 10-7 10-3s-6 3-10 3z" fill="#fbbf24" />
      </svg>

      {/* barf pe chalta Santa */}
      <WalkingSanta />

      {/* right: frosted tree + lantern */}
      <div className="absolute right-[12%] bottom-[16px] flex items-end gap-1 max-md:right-[22%] max-md:bottom-[10px]">
        <FrostTree className="h-[112px] w-auto drop-shadow-[0_10px_14px_rgba(0,0,0,0.35)] max-md:h-[66px]" />
        <div className="mb-[-4px] h-[54px] max-md:h-[34px]">
          <Lantern flameRef={flame} />
        </div>
      </div>
    </div>
  );
}
