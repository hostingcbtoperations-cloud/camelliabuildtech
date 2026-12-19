"use client";

import { useEffect, useRef, useState } from "react";
import { PROMO, isPromoLive, openPromo } from "@/lib/content/promo";
import { cn } from "@/lib/utils";
import { MiniTree } from "./ChristmasTree";
import { pad, play, splitTime, useCountdown } from "./fx";
import { ArrowIcon, ClockIcon, GiftIcon } from "./icons";

/* ========================================================================== */
/*  Header ke upar offer patti (48px = h-12). Emerald + gold theme.           */
/*   - jhilmil tree icon, golden greeting                                     */
/*   - messages ek ke baad ek slide, live "Ends in" timer                     */
/*   - red CTA pe shine, neeche lights ki ladi                                 */
/*  Bar apni asli height --promo-h me daalti hai; Header usi pe chipakta hai   */
/* ========================================================================== */

const LIGHTS = ["#ff4d5e", "#ffd166", "#4ade80", "#60a5fa", "#f472b6"];

export default function ChristmasBar() {
  const [hidden, setHidden] = useState(false);
  const [closing, setClosing] = useState(false);
  const [i, setI] = useState(0);
  const shine = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const left = useCountdown(30_000);
  const msgs = PROMO.bar.messages;

  useEffect(() => {
    try {
      // × se band karna yaad nahi rakhte: refresh / agle page pe bar wapas dikhegi
      if (!isPromoLive()) setHidden(true);
    } catch {}
  }, []);

  useEffect(() => {
    if (hidden) return;
    const a = play(
      shine.current,
      [{ transform: "translateX(-120%)" }, { transform: "translateX(260%)", offset: 0.5 }, { transform: "translateX(260%)" }],
      { duration: 4200, delay: 1500, iterations: Infinity, easing: "ease-in-out" },
    );
    const t = setInterval(() => setI((v) => (v + 1) % msgs.length), 3800);
    return () => {
      a?.cancel();
      clearInterval(t);
    };
  }, [hidden, msgs.length]);

  // bar ki asli height naap ke header ko theek iske neeche chipkao (koi gap nahi)
  useEffect(() => {
    const el = bar.current;
    if (hidden || !el) return;
    const root = document.documentElement;
    // offsetTop + offsetHeight: layout px me (zoom / scale ka asar nahi)
    const set = () => root.style.setProperty("--promo-h", `${el.offsetTop + el.offsetHeight}px`);
    set();
    const ro = new ResizeObserver(set);
    ro.observe(el);
    window.addEventListener("resize", set);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", set);
      root.style.removeProperty("--promo-h");
    };
  }, [hidden]);

  if (hidden) return null;

  const close = () => {
    setClosing(true);
    setTimeout(() => setHidden(true), 520);
  };

  const prev = (i - 1 + msgs.length) % msgs.length;
  const t = left ? splitTime(left) : null;

  return (
    <div
      ref={bar}
      id={closing ? "promo-bar-closing" : "promo-bar"}
      role="region"
      aria-label="Christmas offer"
      className={cn(
        "relative z-[101] overflow-hidden text-white transition-[height,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
        "bg-[linear-gradient(90deg,#03251a_0%,#0b4430_30%,#12573f_50%,#0b4430_70%,#03251a_100%)]",
        closing ? "h-0 opacity-0" : "h-[48px] opacity-100",
      )}
    >
      {/* halki barf ke dots */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40 bg-[radial-gradient(circle,rgba(255,255,255,.7)_0.8px,transparent_1.3px)] [background-size:18px_18px]"
      />

      {/* upar kinare pe lights ki ladi (text se door) */}
      <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 flex justify-around">
        {Array.from({ length: 36 }).map((_, k) => (
          <span
            key={k}
            className={cn("h-[4px] w-[3px] rounded-b-full motion-safe:animate-pulse", k % 2 === 1 && "max-md:hidden")}
            style={{ background: LIGHTS[k % 5], boxShadow: `0 0 7px 1px ${LIGHTS[k % 5]}`, animationDelay: `${(k % 5) * 0.3}s` }}
          />
        ))}
      </span>

      <div className="relative mx-auto flex h-full max-w-[1440px] items-center justify-center gap-5 px-14 leading-none max-lg:gap-3.5 max-md:justify-start max-md:gap-2.5 max-md:pr-11 max-md:pl-3">
        <MiniTree className="h-6 w-5 shrink-0" />

        <span className="shrink-0 bg-[linear-gradient(90deg,#fde68a,#f5c451,#fde68a)] bg-clip-text text-[15px] font-bold tracking-[-0.01em] text-transparent max-lg:hidden">
          {PROMO.bar.greeting}
        </span>
        <span aria-hidden="true" className="shrink-0 text-[10px] text-[#f5c451]/70 max-lg:hidden">
          ✦
        </span>

        {/* rotating messages */}
        <span className="grid min-w-0 overflow-hidden" aria-live="polite">
          {msgs.map((m, k) => (
            <span
              key={m}
              aria-hidden={k !== i}
              className={cn(
                "col-start-1 row-start-1 truncate py-1 text-[15px] leading-[1.2] font-medium tracking-[-0.01em] text-white/95 transition-[transform,opacity,filter] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] max-sm:text-[13px]",
                k === i
                  ? "translate-y-0 opacity-100 blur-0"
                  : k === prev
                    ? "-translate-y-full opacity-0 blur-[2px]"
                    : "translate-y-full opacity-0 blur-[2px]",
              )}
            >
              {m}
            </span>
          ))}
        </span>

        {/* timer */}
        {t && (
          <span className="hidden h-8 shrink-0 items-center gap-1 bg-black/25 pr-3 pl-1.5 text-[12.5px] leading-none font-semibold tabular-nums ring-1 ring-[#f5c451]/30 xl:inline-flex">
            <span className="mr-1 grid size-6 place-items-center bg-white text-[#0b4430]">
              <ClockIcon className="size-4" />
            </span>
            {[`${t.d}d`, `${pad(t.h)}h`, `${pad(t.m)}m`].map((v) => (
              <span key={v.slice(-1)} className="bg-white/10 px-1.5 py-[3px]">
                {v}
              </span>
            ))}
          </span>
        )}

        {/* CTA */}
        <button
          type="button"
          onClick={openPromo}
          className="group relative inline-flex h-8 shrink-0 items-center gap-1.5 overflow-hidden bg-[linear-gradient(135deg,#ef4444,#c8102e)] pr-4 pl-3 text-[14px] leading-none font-bold tracking-[-0.01em] text-white shadow-[0_4px_16px_rgba(239,68,68,0.45)] ring-1 ring-[#f5c451]/50 transition-[transform,box-shadow] duration-300 hover:shadow-[0_8px_24px_rgba(239,68,68,0.6)] active:scale-95 max-md:ml-auto max-sm:h-7 max-sm:pr-3 max-sm:pl-2 max-sm:text-[12px]"
        >
          <span ref={shine} aria-hidden="true" className="absolute inset-y-0 left-0 w-1/2 -skew-x-12 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.45),transparent)]" />
          <GiftIcon className="relative size-[18px] max-sm:size-4" />
          <span className="relative max-md:hidden">{PROMO.bar.cta}</span>
          <span className="relative md:hidden">Claim</span>
          <ArrowIcon className="relative size-[18px] max-sm:size-4" />
        </button>
      </div>

      <button
        type="button"
        aria-label="Close offer bar"
        onClick={close}
        className="absolute top-1/2 right-3 grid size-7 -translate-y-1/2 place-items-center text-white/70 transition-[background-color,color,transform] duration-300 hover:bg-white/15 hover:text-white max-md:right-2"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" className="size-4">
          <path d="M6 6l12 12M18 6 6 18" />
        </svg>
      </button>
    </div>
  );
}
