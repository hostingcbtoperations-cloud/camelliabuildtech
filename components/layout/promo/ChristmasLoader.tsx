"use client";

import { useEffect, useRef, useState } from "react";
import { PROMO, isPromoLive } from "@/lib/content/promo";
import { LOGO } from "@/lib/content/assets";
import ChristmasTree from "./ChristmasTree";
import { EASE, play, reducedMotion } from "./fx";

/* ========================================================================== */
/*  Christmas loading intro: site khulte hi + har reload pe                    */
/*   - safed background, upar site ka logo, halki neeli girti barf            */
/*   - tree ki lights loading ke saath ek-ek karke jalti hain                  */
/*   - sunehri progress bar + % + badalte message                              */
/*   - page load hote hi: tree chamakta hai, curtain barf wali lehar ke saath  */
/*     upar uthta hai aur site dikhti hai                                      */
/*  Kam se kam ~2.2 sec dikhta hai, zyada se zyada 5 sec (slow net pe bhi).    */
/*  JavaScript band ho to bilkul nahi dikhta (noscript).                       */
/*  SIRF PEHLI BAAR: ek baar dikhne ke baad browser yaad rakhta hai            */
/*  (localStorage). Reload / dobara aane pe loader ek pal bhi nahi dikhta.     */
/*  Naya offer (PROMO.id badla) -> sabko ek baar phir dikhega.                 */
/* ========================================================================== */

const MIN_MS = 2200;
const SEEN_KEY = `${PROMO.id}:intro-seen`;

/* Page render hote hi (React se pehle) chalta hai: pehle dekh chuka -> loader turant chhupao,
   taaki dobara aane wale ko ek pal ke liye bhi na dikhe. */
const HIDE_IF_SEEN = `try{if(localStorage.getItem(${JSON.stringify(SEEN_KEY)})){var l=document.getElementById("xmas-loader");if(l)l.style.display="none"}}catch(e){}`;
const MAX_MS = 5000;

const STEPS: [number, string][] = [
  [0, "Lighting the fireplace…"],
  [25, "Hanging the lights…"],
  [50, "Wrapping your gift…"],
  [75, "Waking up the reindeer…"],
  [95, "Merry Christmas!"],
];

/* taare (fixed jagah) */

export default function ChristmasLoader() {
  const [gone, setGone] = useState(false);
  const [pct, setPct] = useState(0);
  const [lit, setLit] = useState(false);
  const [done, setDone] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let seen = false;
    try {
      seen = localStorage.getItem(SEEN_KEY) === "1";
    } catch {
      /* storage band ho to har baar dikhega */
    }
    if (!isPromoLive() || seen) {
      setGone(true);
      return;
    }
    // ek baar dikh gaya -> yaad rakho (beech me band kare tab bhi dobara na aaye)
    try {
      localStorage.setItem(SEEN_KEY, "1");
    } catch {}
    const reduce = reducedMotion();
    const t0 = performance.now();
    const min = reduce ? 600 : MIN_MS;
    const html = document.documentElement;
    const prevOverflow = html.style.overflow;
    html.style.overflow = "hidden"; // loading ke waqt scroll band

    const lightT = setTimeout(() => setLit(true), 250);

    // girti barf
    const flakes = Array.from(root.current?.querySelectorAll("[data-flake]") ?? []).map((f, i) =>
      play(f, [{ transform: "translate(0,-20px)" }, { transform: `translate(${(i % 2 ? 1 : -1) * 24}px, 105vh)` }], {
        duration: 5000 + ((i * 731) % 4000),
        delay: -((i * 977) % 5000),
        iterations: Infinity,
        easing: "linear",
      }),
    );

    let loaded = document.readyState === "complete";
    const onLoad = () => (loaded = true);
    window.addEventListener("load", onLoad);

    let raf = 0;
    let p = 0;
    let finished = false;

    const finish = () => {
      if (finished) return;
      finished = true;
      setPct(100);
      setDone(true);
      // tree upar uthke chamakta hai, phir poora curtain upar
      play(inner.current, [{ transform: "none", opacity: 1 }, { transform: "translateY(-30px) scale(1.06)", opacity: 0 }], {
        duration: 700,
        delay: 350,
        easing: EASE,
        fill: "forwards",
      });
      const a = play(root.current, [{ transform: "translateY(0)" }, { transform: "translateY(-115%)" }], {
        duration: 1100,
        delay: 650,
        easing: "cubic-bezier(0.76,0,0.24,1)",
        fill: "forwards",
      });
      const end = () => {
        html.style.overflow = prevOverflow;
        setGone(true);
      };
      if (a) a.onfinish = end;
      else setTimeout(end, 300);
    };

    const tick = () => {
      const el = performance.now() - t0;
      // time ke saath barabar badhe: load se pehle 92% tak ruke, load hone pe ~min time pe 100
      const byTime = (el / min) * 100;
      const target = loaded ? Math.min(100, byTime) : Math.min(92, byTime, (el / MAX_MS) * 120 + 10);
      p = Math.min(100, Math.max(p, p + (target - p) * 0.15));
      if (loaded && el >= min) p = Math.max(p, 99.6);
      setPct(Math.floor(p));
      if ((loaded && el >= min && p >= 99.5) || el >= MAX_MS) return finish();
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(lightT);
      window.removeEventListener("load", onLoad);
      flakes.forEach((f) => f?.cancel());
      html.style.overflow = prevOverflow;
    };
  }, []);

  if (gone) return null;

  const msg = [...STEPS].reverse().find(([at]) => pct >= at)?.[1] ?? "Lighting the fireplace…";

  return (
    <div
      id="xmas-loader"
      ref={root}
      role="status"
      aria-live="polite"
      aria-label={`Loading ${pct}%`}
      className="fixed inset-0 z-[300] text-slate-900"
      suppressHydrationWarning
    >
      {/* dobara aane wale ke liye turant chhupao (React load hone se pehle) */}
      <script dangerouslySetInnerHTML={{ __html: HIDE_IF_SEEN }} />
      {/* JavaScript band ho to loader na dikhe */}
      <noscript dangerouslySetInnerHTML={{ __html: "<style>#xmas-loader{display:none!important}</style>" }} />

      {/* background */}
      <div className="absolute inset-0 overflow-hidden bg-[radial-gradient(120%_90%_at_50%_0%,#ffffff_0%,#FAF9F6_55%,#eef3f8_100%)]">
        {/* tree jalne pe garam roshni */}
        <span
          aria-hidden="true"
          className={`absolute inset-0 bg-[radial-gradient(38%_38%_at_50%_48%,rgba(255,196,80,0.28),transparent_70%)] transition-opacity duration-[1800ms] ${lit ? "opacity-100" : "opacity-0"}`}
        />
        {Array.from({ length: 50 }).map((_, i) => (
          <span
            key={i}
            data-flake
            aria-hidden="true"
            className="absolute -top-4 rounded-full bg-[#9db9dc]"
            style={{ left: `${(i * 41.7) % 100}%`, width: 2 + (i % 3), height: 2 + (i % 3), opacity: 0.3 + (i % 4) * 0.15 }}
          />
        ))}
        {/* neeche barf ki zameen */}
        <svg aria-hidden="true" viewBox="0 0 1440 120" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[16vh] w-full">
          <path d="M0 60 C200 20 380 70 600 46 S980 18 1180 50 S1400 40 1440 44 V120 H0 Z" fill="#dde8f4" />
          <path d="M0 84 C220 52 420 92 660 72 S1040 50 1240 76 S1410 68 1440 70 V120 H0 Z" fill="#eef4fa" />
        </svg>
      </div>

      {/* curtain ka neeche wala kinara: barf jaisi lehar (upar uthte waqt dikhta hai) */}
      <svg aria-hidden="true" viewBox="0 0 1440 60" preserveAspectRatio="none" className="absolute inset-x-0 top-full h-14 w-full">
        <path d="M0 0 H1440 V18 C1320 48 1200 20 1080 38 S840 58 720 34 S480 10 360 36 S120 54 0 24 Z" fill="#eef4fa" />
      </svg>

      {/* beech ka content */}
      <div ref={inner} className="relative flex h-full flex-col items-center justify-center px-6 pb-[8vh] text-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={LOGO} alt="Camellia Buildtech" className="h-14 w-auto max-w-[260px] max-sm:h-11" />

        <div className="relative mt-6 h-[min(38vh,300px)] max-sm:h-[30vh]">
          <span aria-hidden="true" className="absolute inset-x-[-18%] bottom-[-5%] h-[16%] rounded-[50%] bg-[#dbe6f2] blur-[2px]" />
          <ChristmasTree lit={lit} className="relative h-full w-auto drop-shadow-[0_18px_22px_rgba(6,40,26,0.25)]" />
        </div>

        <h2 className="mt-8 text-[clamp(24px,3.4vw,36px)] leading-[1.1] font-bold tracking-[-0.04em]">
          {done ? (
            <>
              Merry Christmas{" "}
              <span className="bg-[linear-gradient(90deg,#c8102e,#f59e0b)] bg-clip-text text-transparent">& Happy {new Date(PROMO.end).getFullYear()}</span>
            </>
          ) : (
            <>
              Your holiday surprise is <span className="bg-[linear-gradient(90deg,#c8102e,#f59e0b)] bg-clip-text text-transparent">almost ready</span>
            </>
          )}
        </h2>

        {/* progress bar */}
        <div className="mt-7 w-[min(340px,80vw)]">
          <div className="relative h-[3px] w-full bg-slate-200">
            <div
              className="absolute inset-y-0 left-0 bg-[linear-gradient(90deg,#22c55e,#f5c451,#ef4444)] shadow-[0_0_12px_rgba(245,196,81,0.8)]"
              style={{ width: `${pct}%` }}
            />
            <span
              aria-hidden="true"
              className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 text-[16px] leading-none text-[#f59e0b] [text-shadow:0_0_10px_#ffd166] motion-safe:animate-pulse"
              style={{ left: `${pct}%` }}
            >
              ✦
            </span>
          </div>
          <div className="mt-3 flex items-center justify-between text-[13px] font-medium text-slate-500">
            <span key={msg} className="motion-safe:animate-pulse">
              {msg}
            </span>
            <span className="font-bold tabular-nums text-[#0b4430]">{pct}%</span>
          </div>
        </div>
      </div>
    </div>
  );
}