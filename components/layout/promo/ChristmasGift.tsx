"use client";

import { useEffect, useRef, useState, type FormEvent, type Ref } from "react";
import Link from "next/link";
import { createPortal } from "react-dom";
import { PROMO, isPromoLive } from "@/lib/content/promo";
import { megaMenu } from "@/lib/content/site";
import { cn } from "@/lib/utils";
import ChristmasTree from "./ChristmasTree";
import { EASE, SPRING, confetti, pad, play, reducedMotion, spark, splitTime, useCountdown } from "./fx";
import { ArrowIcon, LockIcon, SparkleIcon, TapIcon, TicketIcon } from "./icons";

/* ========================================================================== */
/*  1) Floating launcher (neeche-left): barf ke dher pe gifts + bubble        */
/*  2) Popup: raat + Christmas tree. "Light up the tree" -> chingari star tak */
/*     udti hai, lights jalti hain, confetti, offer khulta hai                */
/*  3) "Claim My Offer" -> popup ke andar hi contact form (/api/leads)        */
/*  4) Form gaya -> thank-you screen + confetti                               */
/*  Top bar / footer ka button bhi yahi popup kholta hai ("promo:open").      */
/* ========================================================================== */

type Stage = "teaser" | "offer" | "form" | "sent";
const KEY = `${PROMO.id}:opened`;

/* Barf ke dher pe do gift + pinecone (apna banaya SVG) */
function GiftPile({ className, lidRef }: { className?: string; lidRef?: Ref<SVGGElement> }) {
  return (
    <svg viewBox="0 0 160 128" aria-hidden="true" className={className}>
      <defs>
        <radialGradient id="gp-snow" cx="50%" cy="35%" r="70%">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#dbe7f3" />
        </radialGradient>
      </defs>
      {/* barf */}
      <ellipse cx="80" cy="110" rx="76" ry="17" fill="#c7d6e6" opacity=".6" />
      <path d="M6 110c6-14 30-20 52-18 10-8 34-9 48-2 22-3 44 4 48 20-20 12-128 12-148 0z" fill="url(#gp-snow)" />
      {/* peeche wala safed gift */}
      <g>
        <rect x="26" y="42" width="58" height="56" rx="3" fill="#f8fafc" stroke="#e2e8f0" />
        <rect x="50" y="42" width="10" height="56" fill="#d61f2c" />
        <rect x="22" y="34" width="66" height="13" rx="2.5" fill="#ffffff" stroke="#e2e8f0" />
        <rect x="50" y="34" width="10" height="13" fill="#b3121f" />
        <path d="M55 34c-6-12-22-16-24-8-2 7 12 9 24 8z" fill="#d61f2c" />
        <path d="M55 34c6-12 22-16 24-8 2 7-12 9-24 8z" fill="#b3121f" />
        <circle cx="55" cy="33" r="3.4" fill="#ef4444" />
      </g>
      {/* aage wala laal gift (dhakkan alag hilta hai) */}
      <g>
        <rect x="70" y="64" width="54" height="42" rx="3" fill="#d61f2c" />
        <rect x="70" y="64" width="54" height="6" fill="#7f0b18" opacity=".35" />
        <rect x="93" y="64" width="8" height="42" fill="#fbbf24" />
        <g ref={lidRef} className="origin-bottom [transform-box:fill-box]">
          <rect x="66" y="55" width="62" height="12" rx="2.5" fill="#b3121f" />
          <rect x="93" y="55" width="8" height="12" fill="#fbbf24" />
          <path d="M97 55c-5-11-19-14-21-7-2 6 10 8 21 7z" fill="#fbbf24" />
          <path d="M97 55c5-11 19-14 21-7 2 6-10 8-21 7z" fill="#f59e0b" />
          <circle cx="97" cy="54.5" r="3" fill="#fde68a" />
        </g>
      </g>
      {/* pinecone */}
      <g transform="translate(128 92) rotate(28)">
        <ellipse cx="0" cy="0" rx="8" ry="12" fill="#7c4a2d" />
        {[-7, -2, 3, 8].map((y) => (
          <path key={y} d={`M-7 ${y} Q0 ${y + 4} 7 ${y}`} stroke="#4a2a17" strokeWidth="1.4" fill="none" />
        ))}
      </g>
      {/* gifts pe thodi barf */}
      <path d="M22 36c8-4 16 1 24-2s14 2 20-1 14 1 22 1" stroke="#fff" strokeWidth="3" strokeLinecap="round" fill="none" />
      <path d="M68 57c8-3 14 1 22-1s14 2 20 0 12 1 18 1" stroke="#fff" strokeWidth="3" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export default function ChristmasGift() {
  const [live, setLive] = useState(false);
  const [shown, setShown] = useState(false);
  const [opened, setOpened] = useState(false);
  const [open, setOpen] = useState(false);
  const pile = useRef<HTMLSpanElement>(null);
  const lid = useRef<SVGGElement>(null);

  useEffect(() => {
    if (!isPromoLive()) return;
    setLive(true);
    try {
      setOpened(localStorage.getItem(KEY) === "1");
    } catch {}
    const t = setTimeout(() => setShown(true), 1600);
    const onOpen = () => setOpen(true);
    window.addEventListener("promo:open", onOpen);
    return () => {
      clearTimeout(t);
      window.removeEventListener("promo:open", onOpen);
    };
  }, []);

  // har 4 sec: gifts hilte hain, dhakkan halka uchhalta hai
  useEffect(() => {
    if (!shown || open) return;
    const jiggle = () => {
      play(
        pile.current,
        [
          { transform: "rotate(0) translateY(0)" },
          { transform: "rotate(-4deg) translateY(-6px)", offset: 0.25 },
          { transform: "rotate(3deg) translateY(0)", offset: 0.5 },
          { transform: "rotate(-2deg) translateY(-2px)", offset: 0.75 },
          { transform: "rotate(0) translateY(0)" },
        ],
        { duration: 900, easing: "ease-in-out" },
      );
      play(lid.current, [{ transform: "none" }, { transform: "translateY(-7px) rotate(-8deg)", offset: 0.35 }, { transform: "none" }], {
        duration: 700,
        delay: 120,
        easing: SPRING,
      });
    };
    const t = setInterval(jiggle, 4200);
    return () => clearInterval(t);
  }, [shown, open]);

  if (!live) return null;

  const onClose = () => {
    setOpen(false);
    setOpened(true);
    try {
      localStorage.setItem(KEY, "1");
    } catch {}
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open Christmas offer"
        className={cn(
          "group fixed bottom-2 left-2 z-[95] w-[150px] transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] max-md:w-[112px]",
          shown && !open ? "translate-y-0 scale-100 opacity-100" : "pointer-events-none translate-y-12 scale-75 opacity-0",
        )}
      >
        {/* speech bubble */}
        <span className="absolute -top-12 left-2 z-20 whitespace-nowrap max-md:-top-9 max-md:left-1">
          <span className="relative block bg-[linear-gradient(135deg,#ef4444,#c8102e)] px-4 py-2 text-[13.5px] font-bold tracking-[-0.01em] text-white shadow-[0_10px_24px_-6px_rgba(200,16,46,0.7)] ring-2 ring-white/70 motion-safe:animate-bounce max-md:px-3 max-md:py-1.5 max-md:text-[11.5px]">
            {opened ? "Your Christmas offer" : "A gift for you. Tap to open"}
            <span className="absolute -bottom-[5px] left-14 size-2.5 rotate-45 bg-[#d01a33] max-md:left-10" />
          </span>
        </span>

        {/* glow ring */}
        <span aria-hidden="true" className="absolute inset-x-3 top-3 bottom-1 rounded-full bg-[#ef4444]/15 blur-xl transition-colors group-hover:bg-[#ef4444]/25" />
        {!opened && (
          <span aria-hidden="true" className="absolute top-[18%] left-1/2 size-[70%] -translate-x-1/2 rounded-full border-2 border-[#ef4444]/40 motion-safe:animate-ping" />
        )}

        <span ref={pile} className="relative block origin-bottom transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]">
          <GiftPile lidRef={lid} className="w-full drop-shadow-[0_12px_18px_rgba(0,0,0,0.25)]" />
        </span>

        {!opened && (
          <span className="absolute top-[22%] right-[10%] grid size-7 place-items-center bg-[linear-gradient(135deg,#22c55e,#15803d)] text-[13px] font-bold text-white shadow-md ring-[3px] ring-white max-md:size-6 max-md:text-[11px]">
            1
          </span>
        )}
      </button>

      {open && <OfferModal preLit={opened} onClose={onClose} />}
    </>
  );
}

/* ========================================================================== */
/*  Popup: koi scrollbar nahi. Desktop pe fixed height (screen me fit),        */
/*  chhoti screen pe andar scroll hota hai par scrollbar chhupa rehta hai.    */
/* ========================================================================== */

/* aasmaan ke taare (fixed jagah) */
const SKY = Array.from({ length: 30 }, (_, i) => ({
  x: (i * 37.3) % 100,
  y: (i * 23.7) % 55,
  s: i % 4 === 0 ? 3 : 2,
  d: (i % 7) * 0.4,
}));

const noBar = "[scrollbar-width:none] [&::-webkit-scrollbar]:hidden";

function CloseBtn({ onClick, btnRef }: { onClick: () => void; btnRef?: Ref<HTMLButtonElement> }) {
  return (
    <button
      ref={btnRef}
      type="button"
      aria-label="Close"
      onClick={onClick}
      className="absolute top-4 right-4 z-30 grid size-10 place-items-center bg-white/15 text-white ring-1 ring-white/20 backdrop-blur-md transition-[transform,background-color] duration-300 hover:bg-white/30 md:bg-black/[0.05] md:text-slate-600 md:ring-black/5 md:hover:bg-black/10"
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" className="size-[18px]">
        <path d="M6 6l12 12M18 6 6 18" />
      </svg>
    </button>
  );
}

function OfferModal({ preLit, onClose }: { preLit: boolean; onClose: () => void }) {
  const instant = preLit || reducedMotion();
  const [lit, setLit] = useState(instant);
  const [stage, setStage] = useState<Stage>(instant ? "offer" : "teaser");
  const [who, setWho] = useState(""); // form bharne wale ka naam (thank-you me)
  const compact = stage === "form" || stage === "sent"; // mobile pe scene chhota
  const backdrop = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  const right = useRef<HTMLDivElement>(null);
  const burst = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lightBtn = useRef<HTMLButtonElement>(null);
  const closing = useRef(false);
  const igniting = useRef(false);
  const left = useCountdown(1000);
  const t = left ? splitTime(left) : null;

  const close = () => {
    if (closing.current) return;
    closing.current = true;
    play(backdrop.current, [{ opacity: 1 }, { opacity: 0 }], { duration: 260, fill: "forwards" });
    const a = play(panel.current, [{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateY(24px) scale(.96)" }], {
      duration: 260,
      easing: "ease-in",
      fill: "forwards",
    });
    if (a) a.onfinish = onClose;
    else onClose();
  };

  useEffect(() => {
    play(backdrop.current, [{ opacity: 0 }, { opacity: 1 }], { duration: 350, easing: "ease-out" });
    play(panel.current, [{ opacity: 0, transform: "translateY(44px) scale(.93)" }, { opacity: 1, transform: "none" }], {
      duration: 800,
      easing: SPRING,
    });
    closeRef.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);

    const el = scene.current;
    // girti barf
    const anims = Array.from(el?.querySelectorAll("[data-flake]") ?? []).map((f, i) =>
      play(f, [{ transform: "translate(0,-20px)" }, { transform: `translate(${(i % 2 ? 1 : -1) * 20}px, 680px)` }], {
        duration: 6000 + ((i * 731) % 5000),
        delay: -((i * 977) % 6000),
        iterations: Infinity,
        easing: "linear",
      }),
    );
    // tootta taara (har ~6 sec)
    anims.push(
      play(
        el?.querySelector("[data-shoot]"),
        [
          { transform: "translateX(0)", opacity: 0 },
          { transform: "translateX(-40px)", opacity: 1, offset: 0.03 },
          { transform: "translateX(-320px)", opacity: 0, offset: 0.13 },
          { transform: "translateX(-320px)", opacity: 0 },
        ],
        { duration: 6500, delay: 1800, iterations: Infinity, easing: "ease-out" },
      ),
    );
    // mouse ke saath halka parallax (tree aage, taare peeche)
    const onMove = (e: PointerEvent) => {
      if (!el || reducedMotion()) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--px", (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
      el.style.setProperty("--py", (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
    };
    el?.addEventListener("pointermove", onMove);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      el?.removeEventListener("pointermove", onMove);
      anims.forEach((a) => a?.cancel());
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // right side: shabd ek-ek karke upar, baaki cheezein stagger
  useEffect(() => {
    const r = right.current;
    if (!r) return;
    r.querySelectorAll("[data-word]").forEach((w, k) =>
      play(w, [{ transform: "translateY(110%)", opacity: 0 }, { transform: "none", opacity: 1 }], {
        duration: 700,
        delay: 150 + k * 55,
        easing: EASE,
        fill: "backwards",
      }),
    );
    r.querySelectorAll("[data-reveal]").forEach((el, k) =>
      play(el, [{ opacity: 0, transform: "translateY(18px)", filter: "blur(6px)" }, { opacity: 1, transform: "none", filter: "blur(0)" }], {
        duration: 700,
        delay: 260 + k * 80,
        easing: EASE,
        fill: "backwards",
      }),
    );
    play(r.querySelector("[data-stamp]"), [{ transform: "scale(0) rotate(-45deg)" }, { transform: "scale(1) rotate(-10deg)" }], {
      duration: 900,
      delay: 420,
      easing: SPRING,
      fill: "backwards",
    });
    // discount tag: halka jhoolna + chamak
    const tagSwing = play(r.querySelector("[data-tag]"), [{ transform: "rotate(-3deg)" }, { transform: "rotate(3deg)" }], {
      duration: 1600,
      delay: 1300,
      iterations: Infinity,
      direction: "alternate",
      easing: "ease-in-out",
    });
    const tagShine = play(r.querySelector("[data-tag-shine]"), [{ transform: "translateX(-120%) skewX(-12deg)" }, { transform: "translateX(260%) skewX(-12deg)", offset: 0.4 }, { transform: "translateX(260%) skewX(-12deg)" }], {
      duration: 3200,
      delay: 1200,
      iterations: Infinity,
      easing: "ease-in-out",
    });
    // locked coupon pe shine
    const sh = play(r.querySelector("[data-shine]"), [{ transform: "translateX(-100%)" }, { transform: "translateX(300%)", offset: 0.5 }, { transform: "translateX(300%)" }], {
      duration: 2600,
      iterations: Infinity,
      easing: "ease-in-out",
    });
    return () => {
      sh?.cancel();
      tagSwing?.cancel();
      tagShine?.cancel();
    };
  }, [stage]);

  const ignite = (fromButton: boolean) => {
    if (lit || igniting.current) return;
    igniting.current = true;
    const starEl = scene.current?.querySelector("[data-star]");
    const s = starEl?.getBoundingClientRect();
    const b = lightBtn.current?.getBoundingClientRect();
    const go = () => {
      setLit(true);
      setTimeout(() => setStage("offer"), 1300);
      setTimeout(() => {
        const r = starEl?.getBoundingClientRect();
        if (burst.current && r) confetti(burst.current, r.left + r.width / 2, r.top + r.height / 2, 80);
      }, 1650);
    };
    // button se chingari udke star tak, phir lights
    if (fromButton && s && b && burst.current && b.width > 0) {
      spark(burst.current, [b.left + 30, b.top + b.height / 2], [s.left + s.width / 2, s.top + s.height / 2], go);
    } else go();
  };

  // form chala gaya -> thank-you + confetti
  const sent = (name: string) => {
    setWho(name);
    setStage("sent");
    setTimeout(() => {
      const r = right.current?.getBoundingClientRect();
      if (burst.current && r) confetti(burst.current, r.left + r.width / 2, r.top + r.height * 0.3, 90);
    }, 250);
  };

  return (
    <div role="dialog" aria-modal="true" aria-labelledby="promo-title" className="fixed inset-0 z-[200] grid place-items-center p-5 max-sm:p-2.5">
      <div ref={backdrop} aria-hidden="true" onClick={close} className="absolute inset-0 bg-[#020b12]/75 backdrop-blur-[10px]" />

      <div
        ref={panel}
        className={cn(
          "relative flex w-full max-w-[960px] flex-col overflow-hidden bg-[#FAF9F6] shadow-[0_60px_140px_-30px_rgba(0,0,0,0.7)] ring-1 ring-white/10",
          "md:grid md:h-[min(620px,calc(100dvh-40px))] md:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]",
          "max-md:max-h-[calc(100dvh-20px)] max-md:overflow-y-auto",
          noBar,
        )}
      >
        <CloseBtn onClick={close} btnRef={closeRef} />

        {/* ================= LEFT: raat + tree ================= */}
        <div
          ref={scene}
          className={cn(
            "relative isolate shrink-0 overflow-hidden bg-[radial-gradient(120%_90%_at_50%_0%,#1f5280_0%,#0d2740_45%,#05111c_100%)] transition-[height] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] md:h-full",
            compact ? "h-[118px]" : "h-[clamp(190px,28dvh,240px)]",
          )}
        >
          {/* tree jalne pe garam roshni */}
          <span
            aria-hidden="true"
            className={cn(
              "absolute inset-0 bg-[radial-gradient(55%_50%_at_50%_62%,rgba(255,196,80,0.42),transparent_70%)] transition-opacity duration-[1600ms] max-md:bg-[radial-gradient(40%_70%_at_70%_60%,rgba(255,196,80,0.42),transparent_70%)]",
              lit ? "opacity-100" : "opacity-0",
            )}
          />

          {/* taare + chaand (parallax: peeche) */}
          <div aria-hidden="true" className="absolute inset-0 transition-transform duration-700 ease-out [transform:translate3d(calc(var(--px,0)*-14px),calc(var(--py,0)*-8px),0)]">
            <span className="absolute top-9 left-9 size-11 rounded-full bg-[#fdf3c8] shadow-[0_0_50px_14px_rgba(253,243,200,0.25)] max-md:hidden">
              <span className="absolute top-1 left-2.5 size-9 rounded-full bg-[#123257]" />
            </span>
            {SKY.map((s, i) => (
              <span
                key={i}
                className="absolute rounded-full bg-white motion-safe:animate-pulse"
                style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.s, height: s.s, animationDelay: `${s.d}s` }}
              />
            ))}
            <span className="absolute top-[12%] right-[8%] rotate-[-28deg]">
              <span data-shoot className="block h-[2px] w-28 rounded-full bg-[linear-gradient(90deg,#fff,rgba(255,255,255,0))] opacity-0" />
            </span>
          </div>

          {/* girti barf */}
          {Array.from({ length: 30 }).map((_, i) => (
            <span
              key={i}
              data-flake
              aria-hidden="true"
              className="absolute -top-4 rounded-full bg-white"
              style={{ left: `${(i * 41.7) % 100}%`, width: 2 + (i % 3), height: 2 + (i % 3), opacity: 0.35 + (i % 4) * 0.15 }}
            />
          ))}

          {/* Merry Christmas + timer (desktop: upar beech me, mobile: left side) */}
          <div
            className={cn(
              "absolute z-10 transition-[opacity,filter] duration-1000",
              "md:inset-x-0 md:top-9 md:flex md:flex-col md:items-center md:text-center",
              "max-md:top-1/2 max-md:left-5 max-md:-translate-y-1/2",
              lit ? "opacity-100 blur-0" : "opacity-0 blur-sm",
            )}
            style={{ transitionDelay: lit && !instant ? "1700ms" : "0ms" }}
          >
            <span className="block text-[12px] font-bold tracking-[0.32em] text-[#f5c451] uppercase max-md:text-[11px] max-md:tracking-[0.22em]">Merry Christmas</span>
            <span className="mt-1 block text-[13px] font-medium text-white/70">& a happy {new Date(PROMO.end).getFullYear()}</span>
            {t && (left ?? 0) > 0 && (
              <span className={cn(compact && "max-md:hidden", "mt-4 inline-flex items-center gap-1 bg-white/10 p-1.5 ring-1 ring-white/15 backdrop-blur-md max-md:mt-3")}>
                {(
                  [
                    ["days", t.d],
                    ["hrs", t.h],
                    ["min", t.m],
                    ["sec", t.s],
                  ] as const
                ).map(([l, v]) => (
                  <span key={l} className="grid min-w-[44px] bg-black/25 px-1.5 py-1.5 text-center text-white max-md:min-w-[38px] max-md:py-1">
                    <span className="text-[17px] leading-none font-bold tabular-nums max-md:text-[15px]">{pad(v)}</span>
                    <span className="mt-1 text-[9px] font-bold tracking-[0.12em] text-[#f5c451] uppercase">{l}</span>
                  </span>
                ))}
              </span>
            )}
          </div>

          {/* mobile hint (tree band ho to) */}
          {!lit && (
            <span className="absolute top-1/2 left-5 z-10 -translate-y-1/2 md:hidden">
              <span className="block text-[11px] font-bold tracking-[0.22em] text-[#f5c451] uppercase">Holiday surprise</span>
              <span className="mt-2 inline-flex items-center gap-2 bg-white/10 px-3.5 py-2 text-[13px] font-semibold text-white ring-1 ring-white/20 backdrop-blur-md">
                <TapIcon className="size-[18px] motion-safe:animate-bounce" /> Tap the tree
              </span>
            </span>
          )}

          {/* tree (parallax: aage) */}
          <div className="absolute inset-0 transition-transform duration-700 ease-out [transform:translate3d(calc(var(--px,0)*10px),calc(var(--py,0)*6px),0)]">
            <button
              type="button"
              onClick={() => ignite(false)}
              disabled={lit}
              aria-label="Light up the Christmas tree"
              className="absolute bottom-6 left-1/2 z-10 aspect-[240/320] h-[70%] -translate-x-1/2 cursor-pointer transition-transform duration-500 enabled:hover:scale-[1.03] disabled:cursor-default max-md:right-[12%] max-md:bottom-2 max-md:left-auto max-md:h-[88%] max-md:translate-x-0"
            >
              <ChristmasTree lit={lit} className="size-full drop-shadow-[0_24px_30px_rgba(0,0,0,0.5)]" />
            </button>
          </div>

          {/* zameen ki barf */}
          <svg aria-hidden="true" viewBox="0 0 400 60" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-12 w-full max-md:h-7">
            <path d="M0 30 Q60 10 120 26 T240 22 T400 20 V60 H0 Z" fill="#e8f0f9" />
            <path d="M0 42 Q80 26 160 40 T320 36 T400 38 V60 H0 Z" fill="#ffffff" />
          </svg>
        </div>

        {/* ================= RIGHT ================= */}
        <div
          ref={right}
          key={stage}
          className={cn("relative flex min-h-0 flex-col justify-center px-12 py-9 max-lg:px-8 max-md:px-5 max-md:pt-6 max-md:pb-6 md:overflow-y-auto", noBar)}
        >
          {stage === "teaser" && <Teaser btnRef={lightBtn} onLight={() => ignite(true)} lit={lit} />}
          {stage === "offer" && <Offer onClaim={() => setStage("form")} />}
          {stage === "form" && <OfferForm onBack={() => setStage("offer")} onSent={sent} />}
          {stage === "sent" && <Sent name={who} onClose={close} />}
        </div>
      </div>

      <div ref={burst} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[210] overflow-hidden" />
    </div>
  );
}

/* ---------------- Teaser (tree band) ---------------- */
const HEADLINE: [string, boolean][] = [
  ["Something", false],
  ["special", false],
  ["is", false],
  ["hiding", true],
  ["in", true],
  ["this", true],
  ["tree.", true],
];

function Teaser({ onLight, lit, btnRef }: { onLight: () => void; lit: boolean; btnRef: Ref<HTMLButtonElement> }) {
  return (
    <div className="grid gap-[clamp(14px,2.4dvh,22px)]">
      <p data-reveal className="inline-flex w-fit items-center gap-2 bg-[#0b4430]/[0.08] px-3.5 py-1.5 text-[11.5px] font-bold tracking-[0.16em] text-[#0b4430] uppercase max-md:hidden">
        <span className="size-1.5 rounded-full bg-[#c8102e] motion-safe:animate-pulse" />
        Holiday surprise
      </p>

      <h3 id="promo-title" className="text-[clamp(28px,5dvh,42px)] leading-[1.06] font-bold tracking-[-0.045em] text-slate-950">
        {HEADLINE.map(([w, hot]) => (
          <span key={w} className="mr-[0.24em] inline-flex overflow-hidden pb-[0.08em] align-top">
            <span data-word className={cn("inline-block", hot && "bg-[linear-gradient(135deg,#c8102e,#f59e0b)] bg-clip-text text-transparent")}>
              {w}
            </span>
          </span>
        ))}
      </h3>

      <p data-reveal className="max-w-[420px] text-[15.5px] leading-[1.6] tracking-[-0.01em] text-slate-600">
        Light it up to unlock your exclusive Christmas offer from Camellia Buildtech.
      </p>

      {/* locked coupon (blur + taala + shine) */}
      <div data-reveal className="relative flex items-center gap-5 overflow-hidden border-l-4 border-[#0b4430] bg-white px-6 py-4 shadow-[0_10px_24px_-14px_rgba(15,23,42,0.35)]">
        <span data-shine aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -skew-x-12 bg-[linear-gradient(90deg,transparent,rgba(245,196,81,0.35),transparent)]" />
        <span className="grid size-11 shrink-0 place-items-center bg-[linear-gradient(135deg,#12573f,#03251a)] text-[#f5c451] shadow-[0_6px_14px_-4px_rgba(6,50,34,0.6)]">
          <LockIcon className="size-[22px]" />
        </span>
        <div className="min-w-0">
          <p className="text-[10.5px] font-bold tracking-[0.14em] text-slate-400 uppercase">Your secret code</p>
          <p className="font-mono text-[20px] font-bold tracking-[0.14em] text-[#c8102e] blur-[6px] select-none" aria-hidden="true">
            XMAS2026
          </p>
        </div>
        <span className="ml-auto shrink-0 bg-[#f5c451]/20 px-2.5 py-1 text-[11px] font-bold text-[#8a5a00] max-sm:hidden">Locked</span>
      </div>

      <div data-reveal className="flex flex-wrap items-center gap-4 pt-1">
        <button
          ref={btnRef}
          type="button"
          onClick={onLight}
          disabled={lit}
          className="group relative inline-flex h-[58px] items-center gap-3 bg-[linear-gradient(135deg,#15603f,#03251a)] pr-7 pl-2 text-[16px] font-bold tracking-[-0.02em] text-white shadow-[0_20px_40px_-14px_rgba(6,50,34,0.8)] ring-1 ring-[#f5c451]/45 transition-[transform,box-shadow] duration-300 active:scale-[0.97] disabled:opacity-85 max-sm:w-full max-sm:justify-center"
        >
          <span aria-hidden="true" className="absolute -inset-1 bg-[#f5c451]/25 blur-md motion-safe:animate-pulse" />
          <span aria-hidden="true" className="absolute inset-0 overflow-hidden">
            <span className="absolute inset-y-0 left-0 w-1/3 -translate-x-full -skew-x-12 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.3),transparent)] transition-transform duration-700 group-hover:translate-x-[400%]" />
          </span>
          <span className="relative grid size-[44px] place-items-center bg-[radial-gradient(circle_at_35%_30%,#fff3c4,#f5c451_60%,#d99a1e)] text-[#03251a] shadow-[0_0_22px_rgba(245,196,81,0.8)] max-sm:absolute max-sm:left-2">
            <SparkleIcon className="size-[26px]" />
          </span>
          <span className="relative">{lit ? "Lighting up…" : "Light up the tree"}</span>
        </button>
        <span className="text-[13px] font-medium text-slate-400 max-md:hidden">← or tap the star</span>
      </div>
    </div>
  );
}

/* ---------------- Offer (tree jalne ke baad) ---------------- */
function Offer({ onClaim }: { onClaim: () => void }) {
  const o = PROMO.offer;
  return (
    <div className="grid gap-[clamp(12px,2dvh,16px)]">
      <p data-reveal className="inline-flex w-fit items-center gap-2 bg-[#0b4430]/[0.08] px-3.5 py-1.5 text-[11.5px] font-bold tracking-[0.16em] text-[#0b4430] uppercase">
        <span className="size-1.5 rounded-full bg-[#c8102e] motion-safe:animate-pulse" />
        {o.eyebrow}
      </p>

      <div data-reveal className="flex items-end gap-3">
        <p className="bg-[linear-gradient(135deg,#c8102e_20%,#f59e0b)] bg-clip-text pr-1 text-[clamp(60px,11dvh,92px)] leading-[0.82] font-black tracking-[-0.065em] text-transparent">
          {o.badge}
        </p>
        {/* discount price-tag: noki shape, dori ka chhed, halka jhoolta hai */}
        <span data-stamp className="relative mb-1 origin-left -rotate-10 drop-shadow-[0_10px_14px_rgba(6,50,34,0.45)]">
          {/* dori */}
          <span aria-hidden="true" className="absolute top-1/2 -left-3 h-px w-4 -translate-y-1/2 -rotate-[25deg] bg-[#b4872a]" />
          <span
            data-tag
            className="relative flex flex-col items-start bg-[linear-gradient(135deg,#12573f,#06301f)] py-1.5 pr-3.5 pl-7 leading-none [clip-path:polygon(16px_0,100%_0,100%_100%,16px_100%,0_50%)]"
          >
            {/* chhed */}
            <span aria-hidden="true" className="absolute top-1/2 left-[9px] size-[7px] -translate-y-1/2 rounded-full bg-[#FAF9F6] ring-2 ring-[#f5c451]/70" />
            {/* chamakti patti */}
            <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1/2 -skew-x-12 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.25),transparent)]" data-tag-shine />
            <span className="text-[8.5px] font-bold tracking-[0.22em] text-[#f5c451]/80 uppercase">Discount</span>
            <span className="mt-0.5 text-[20px] font-black tracking-[0.04em] text-[#f5c451]">{o.badgeSub}</span>
            {/* dashed seam */}
            <span aria-hidden="true" className="absolute inset-y-1 left-[20px] border-l border-dashed border-[#f5c451]/40" />
          </span>
        </span>
      </div>

      <div data-reveal>
        <h3 id="promo-title" className="text-[clamp(21px,3.4dvh,26px)] leading-[1.15] font-bold tracking-[-0.04em] text-slate-950">
          {o.title}
        </h3>
        <p className="mt-2 text-[15px] leading-[1.55] tracking-[-0.01em] text-slate-600 max-md:hidden [@media(max-height:700px)]:hidden">{o.desc}</p>
      </div>

      <ul data-reveal className="flex flex-wrap gap-2">
        {o.perks.map((p) => (
          <li
            key={p}
            className="inline-flex items-center gap-2 bg-white py-1.5 pr-3.5 pl-1.5 text-[13.5px] font-semibold tracking-[-0.01em] text-slate-800 shadow-[0_0_0_1px_rgba(15,23,42,0.07),0_6px_14px_-8px_rgba(15,23,42,0.2)]"
          >
            <span className="grid size-5 shrink-0 place-items-center bg-[linear-gradient(135deg,#22c55e,#15803d)] text-white">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-2.5">
                <path d="m5 12 5 5 9-10" />
              </svg>
            </span>
            {p}
          </li>
        ))}
      </ul>

      <div data-reveal className="grid gap-2.5">
        <button
          type="button"
          onClick={onClaim}
          className="group relative flex h-14 items-center justify-center gap-3 overflow-hidden bg-[linear-gradient(135deg,#ef4444,#b91c1c)] text-[16px] font-bold tracking-[-0.02em] text-white shadow-[0_18px_36px_-12px_rgba(200,16,46,0.7)] transition-[transform,box-shadow] duration-300 active:scale-[0.98]"
        >
          <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1/3 -translate-x-full -skew-x-12 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.35),transparent)] transition-transform duration-700 group-hover:translate-x-[400%]" />
          <span className="relative">{o.ctaLabel}</span>
          <span className="relative grid size-10 place-items-center bg-white/20 transition-transform duration-300 group-hover:translate-x-1">
            <ArrowIcon className="size-[22px]" />
          </span>
        </button>
        <p className="text-center text-[12px] leading-[1.5] text-slate-400">{o.terms}</p>
      </div>
    </div>
  );
}

/* ---------------- Contact form (popup ke andar) ---------------- */

type Status = { state: "idle" } | { state: "sending" } | { state: "sent" } | { state: "error"; message: string };

/* Country code: flag flagcdn se (Footer jaisa). US aur Canada dono +1 */
const COUNTRIES = [
  { iso: "US", dial: "+1", name: "United States" },
  { iso: "CA", dial: "+1", name: "Canada" },
  { iso: "IN", dial: "+91", name: "India" },
  { iso: "GB", dial: "+44", name: "United Kingdom" },
  { iso: "AU", dial: "+61", name: "Australia" },
  { iso: "AE", dial: "+971", name: "UAE" },
];

/* Floating label input: label andar se upar chhota ho jaata hai, neeche gradient line bharti hai */
const input =
  "peer block w-full border-0 bg-transparent px-0 pt-5 pb-2 text-[15px] font-medium tracking-[-0.01em] text-slate-900 outline-none placeholder:text-transparent";
const floatLabel =
  "pointer-events-none absolute top-5 left-0 text-[15px] font-semibold tracking-[-0.01em] text-slate-500 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] peer-focus:top-0 peer-focus:text-[10.5px] peer-focus:tracking-[0.12em] peer-focus:text-[#0b4430] peer-focus:uppercase peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-[10.5px] peer-[:not(:placeholder-shown)]:tracking-[0.12em] peer-[:not(:placeholder-shown)]:uppercase";
const line = "pointer-events-none absolute inset-x-0 bottom-0 h-px bg-slate-300";
const lineFill =
  "pointer-events-none absolute bottom-0 left-0 h-[2px] w-0 bg-[linear-gradient(90deg,#0b4430,#22c55e,#f5c451)] transition-[width] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] peer-focus:w-full";

function Field({ name, label, type = "text", required, autoComplete }: { name: string; label: string; type?: string; required?: boolean; autoComplete?: string }) {
  return (
    <label className="relative block">
      <input name={name} type={type} required={required} autoComplete={autoComplete} placeholder=" " className={input} />
      <span className={floatLabel}>
        {label}
        {required && " *"}
      </span>
      <span className={line} />
      <span className={lineFill} />
    </label>
  );
}

function OfferForm({ onBack, onSent }: { onBack: () => void; onSent: (name: string) => void }) {
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const [subject, setSubject] = useState("");
  const [country, setCountry] = useState("US"); // ISO code: US aur Canada dono +1 hain
  const c = COUNTRIES.find((x) => x.iso === country) ?? { iso: "US", dial: "+1", name: "United States" };
  const services = megaMenu.map((m) => m.title);
  const F = PROMO.form;

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const get = (k: string) => String(f.get(k) ?? "").trim();

    setStatus({ state: "sending" });
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: F.source,
          name: get("name"),
          email: get("email"),
          phone: `${get("countryCode")} ${get("phone")}`.trim(),
          subject: get("subject") || "Christmas offer",
          message: `${F.tag}\n${get("message")}`.trim(),
          website: get("website"), // honeypot (hidden)
        }),
      });
      const json = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(json.error || "Something went wrong. Please try again.");
      const name = get("name").split(" ")[0] ?? "";
      form.reset();
      setSubject("");
      setCountry("US");
      setStatus({ state: "sent" });
      onSent(name);
    } catch (err) {
      setStatus({ state: "error", message: err instanceof Error ? err.message : "Something went wrong." });
    }
  };

  const sending = status.state === "sending";

  return (
    <form onSubmit={onSubmit} className="grid gap-[clamp(10px,1.8dvh,16px)]" noValidate={false}>
      <div data-reveal className="flex items-center justify-between gap-3">
        <button type="button" onClick={onBack} className="group inline-flex items-center gap-1.5 text-[13px] font-semibold text-slate-500 transition-colors hover:text-slate-900">
          <span className="transition-transform duration-300 group-hover:-translate-x-1">←</span> Back to offer
        </button>
        <span className="inline-flex items-center gap-1.5 bg-[#16a34a]/10 px-3 py-1 text-[12px] font-bold text-[#15803d] max-md:mr-12">
          <TicketIcon className="size-4" /> {PROMO.offer.code} applied
        </span>
      </div>

      <div data-reveal>
        <h3 id="promo-title" className="text-[clamp(24px,4dvh,32px)] leading-[1.08] font-bold tracking-[-0.045em] text-slate-950">
          {F.title.split(" ").slice(0, -2).join(" ")}{" "}
          <span className="bg-[linear-gradient(135deg,#c8102e,#f59e0b)] bg-clip-text text-transparent">{F.title.split(" ").slice(-2).join(" ")}</span>
        </h3>
        <p className="mt-1.5 text-[14px] leading-[1.5] text-slate-500">{F.sub}</p>
      </div>

      {/* honeypot (bots ke liye, chhupa hua) */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] size-px opacity-0" />

      <div data-reveal className="grid grid-cols-2 gap-x-5 gap-y-[clamp(8px,1.4dvh,14px)]">
        <Field name="name" label="Name" required autoComplete="name" />
        <Field name="email" label="Email" type="email" required autoComplete="email" />

        {/* phone: flag + code picker | number */}
        <div className="relative col-span-2 flex items-end">
          <label className="relative mr-3 flex shrink-0 items-center gap-1.5 pt-5 pb-2 text-[15px] font-semibold text-slate-900">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`https://flagcdn.com/w40/${c.iso.toLowerCase()}.png`} alt="" className="h-[14px] w-[21px] rounded-[2px] object-cover ring-1 ring-black/10" />
            {c.dial}
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-3.5 text-slate-500">
              <path d="m6 9 6 6 6-6" />
            </svg>
            <select
              aria-label="Country code"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              className="absolute inset-0 cursor-pointer opacity-0"
            >
              {COUNTRIES.map((x) => (
                <option key={x.iso} value={x.iso}>
                  {x.name} ({x.dial})
                </option>
              ))}
            </select>
            <input type="hidden" name="countryCode" value={c.dial} />
          </label>
          <span aria-hidden="true" className="mr-3 mb-2.5 h-5 w-px bg-slate-300" />
          <label className="relative block min-w-0 flex-1">
            <input name="phone" type="tel" required autoComplete="tel-national" placeholder=" " className={input} />
            <span className={floatLabel}>Phone Number *</span>
            <span className={lineFill} />
          </label>
          <span className={line} />
        </div>

        {/* service: custom dropdown (sharp, khuli spacing) */}
        <ServiceSelect value={subject} onChange={setSubject} options={[...services, "Other"]} />

        {/* message */}
        <label className="relative col-span-2 block">
          <textarea name="message" rows={2} placeholder=" " className={cn(input, "resize-none")} />
          <span className={floatLabel}>Your Message</span>
          <span className={line} />
          <span className={lineFill} />
        </label>
      </div>

      <div data-reveal className="grid gap-2 pt-1">
        <button
          type="submit"
          disabled={sending}
          className="group relative flex h-14 items-center justify-center gap-3 overflow-hidden bg-[linear-gradient(135deg,#ef4444,#b91c1c)] text-[16px] font-bold tracking-[-0.02em] text-white shadow-[0_18px_36px_-12px_rgba(200,16,46,0.7)] transition-[transform,box-shadow,opacity] duration-300 active:scale-[0.98] disabled:cursor-wait disabled:opacity-80"
        >
          <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1/3 -translate-x-full -skew-x-12 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.35),transparent)] transition-transform duration-700 group-hover:translate-x-[400%]" />
          <span className="relative">{sending ? "Sending…" : F.submit}</span>
          <span className="relative grid size-10 place-items-center bg-white/20 transition-transform duration-300 group-hover:translate-x-1">
            {sending ? (
              <span className="size-4 rounded-full border-2 border-white/40 border-t-white motion-safe:animate-spin" />
            ) : (
              <ArrowIcon className="size-[22px]" />
            )}
          </span>
        </button>
        {status.state === "error" ? (
          <p role="alert" className="bg-[#c8102e]/[0.07] px-3 py-2 text-center text-[13px] font-semibold text-[#b91c1c]">
            {status.message}
          </p>
        ) : (
          <p className="flex items-center justify-center gap-1.5 text-center text-[12px] text-slate-400">
            <LockIcon className="size-3.5" /> No spam. We only use this to reply to you.
          </p>
        )}
      </div>
    </form>
  );
}

/* Service dropdown: apna list, screen ke upar (portal) khulta hai -> popup me kabhi nahi kat-ta.
   Jahan jagah zyada (upar / neeche) wahin khulta hai, height bhi utni hi. */
function ServiceSelect({ value, onChange, options }: { value: string; onChange: (v: string) => void; options: string[] }) {
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState<{ left: number; width: number; top?: number; bottom?: number; max: number; down: boolean } | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLDivElement>(null);

  // jagah naap ke position
  useEffect(() => {
    if (!open) return;
    const place = () => {
      const r = btn.current?.getBoundingClientRect();
      if (!r) return;
      const below = window.innerHeight - r.bottom - 16;
      const above = r.top - 16;
      const want = Math.min(360, options.length * 58 + 56);
      const down = below >= want || below >= above;
      setPos({
        left: r.left,
        width: r.width,
        top: down ? r.bottom + 8 : undefined,
        bottom: down ? undefined : window.innerHeight - r.top + 8,
        max: Math.max(160, Math.min(want, down ? below : above)),
        down,
      });
    };
    place();
    window.addEventListener("resize", place);
    window.addEventListener("scroll", place, true);
    const off = (e: globalThis.MouseEvent) => {
      const t = e.target as Node;
      if (!box.current?.contains(t) && !list.current?.contains(t)) setOpen(false);
    };
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation(); // sirf list band ho, popup nahi
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", off);
    document.addEventListener("keydown", key, true);
    return () => {
      window.removeEventListener("resize", place);
      window.removeEventListener("scroll", place, true);
      document.removeEventListener("mousedown", off);
      document.removeEventListener("keydown", key, true);
    };
  }, [open, options.length]);

  // khulte waqt list + har option ek-ek karke aata hai
  useEffect(() => {
    if (!open || !pos || !list.current) return;
    play(list.current, [{ opacity: 0, transform: `translateY(${pos.down ? -10 : 10}px) scale(.97)` }, { opacity: 1, transform: "none" }], {
      duration: 320,
      easing: EASE,
    });
    list.current.querySelectorAll("[data-opt]").forEach((el, i) =>
      play(el, [{ opacity: 0, transform: "translateX(-14px)" }, { opacity: 1, transform: "none" }], { duration: 380, delay: 40 + i * 45, easing: EASE, fill: "backwards" }),
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, pos?.down]);

  return (
    <div ref={box} className="relative col-span-2">
      <input type="hidden" name="subject" value={value} />
      <button
        ref={btn}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="relative flex w-full items-center justify-between pt-5 pb-2 text-left text-[15px] font-medium tracking-[-0.01em] outline-none"
      >
        <span className={cn("pointer-events-none absolute top-0 left-0 text-[10.5px] font-semibold tracking-[0.12em] uppercase", open ? "text-[#0b4430]" : "text-slate-500")}>
          Service you need
        </span>
        <span className={value ? "text-slate-900" : "text-slate-400"}>{value || "Select a service"}</span>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={cn("size-4 text-slate-500 transition-transform duration-300", open && "rotate-180")}>
          <path d="m6 9 6 6 6-6" />
        </svg>
        <span className={line} />
        <span className={cn("pointer-events-none absolute bottom-0 left-0 h-[2px] bg-[linear-gradient(90deg,#0b4430,#22c55e,#f5c451)] transition-[width] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]", open ? "w-full" : "w-0")} />
      </button>

      {open &&
        pos &&
        createPortal(
          <div
            ref={list}
            role="listbox"
            className={cn("fixed z-[260] flex flex-col overflow-hidden bg-white shadow-[0_30px_60px_-15px_rgba(2,11,18,0.55)] ring-1 ring-black/5", pos.down ? "origin-top" : "origin-bottom")}
            style={{ left: pos.left, width: pos.width, top: pos.top, bottom: pos.bottom, maxHeight: pos.max }}
          >
            {/* upar chhota festive header */}
            <div className="flex shrink-0 items-center justify-between bg-[linear-gradient(90deg,#0b4430,#12573f)] px-5 py-2.5 text-[10.5px] font-bold tracking-[0.16em] text-[#f5c451] uppercase">
              <span>✦ Choose a service</span>
              <span className="text-white/60">{options.length} options</span>
            </div>
            <div className={cn("min-h-0 flex-1 overflow-y-auto py-1.5", noBar)}>
              {options.map((o, i) => {
                const on = o === value;
                return (
                  <button
                    key={o}
                    data-opt
                    type="button"
                    role="option"
                    aria-selected={on}
                    onClick={() => {
                      onChange(o);
                      setOpen(false);
                    }}
                    className={cn(
                      "group/opt relative flex w-full items-center gap-4 px-5 py-3.5 text-left text-[15px] font-semibold tracking-[-0.01em] transition-colors",
                      on ? "bg-[#0b4430]/[0.07] text-[#0b4430]" : "text-slate-700 hover:bg-[#f5c451]/[0.12] hover:text-slate-950",
                    )}
                  >
                    {/* left patta: hover pe bharta hai */}
                    <span className={cn("absolute inset-y-0 left-0 w-[3px] origin-bottom bg-[linear-gradient(180deg,#22c55e,#0b4430)] transition-transform duration-300", on ? "scale-y-100" : "scale-y-0 group-hover/opt:scale-y-100")} />
                    <span className={cn("w-6 shrink-0 font-mono text-[12px] font-bold transition-colors", on ? "text-[#16a34a]" : "text-slate-300 group-hover/opt:text-[#d99a1e]")}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="flex-1 transition-transform duration-300 group-hover/opt:translate-x-1">{o}</span>
                    {on ? (
                      <span className="grid size-6 place-items-center bg-[#16a34a] text-white">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-3.5">
                          <path d="m5 12 5 5 9-10" />
                        </svg>
                      </span>
                    ) : (
                      <span aria-hidden="true" className="-translate-x-2 text-[#c8102e] opacity-0 transition-[opacity,transform] duration-300 group-hover/opt:translate-x-0 group-hover/opt:opacity-100">
                        →
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}

/* ---------------- Thank-you (form jaane ke baad) ---------------- */
function Sent({ name, onClose }: { name: string; onClose: () => void }) {
  const F = PROMO.form;
  const ring = useRef<SVGCircleElement>(null);
  const tick = useRef<SVGPathElement>(null);

  useEffect(() => {
    play(ring.current, [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 700, easing: EASE, fill: "both" });
    play(tick.current, [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 500, delay: 550, easing: EASE, fill: "both" });
  }, []);

  return (
    <div className="grid justify-items-start gap-5">
      <span data-reveal className="relative grid size-20 place-items-center">
        <span aria-hidden="true" className="absolute inset-0 rounded-full bg-[#22c55e]/20 motion-safe:animate-ping" />
        <svg viewBox="0 0 80 80" className="relative size-20" aria-hidden="true">
          <circle cx="40" cy="40" r="36" fill="#16a34a" />
          <circle ref={ring} cx="40" cy="40" r="36" fill="none" stroke="#bbf7d0" strokeWidth="4" pathLength={1} strokeDasharray="1" className="-rotate-90 origin-center" />
          <path ref={tick} d="M25 41l10 10 20-22" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1" />
        </svg>
      </span>

      <div data-reveal>
        <p className="text-[12px] font-bold tracking-[0.2em] text-[#15803d] uppercase">{name ? `Thank you, ${name}!` : "Thank you!"}</p>
        <h3 id="promo-title" className="mt-2 text-[clamp(26px,4.4dvh,36px)] leading-[1.08] font-bold tracking-[-0.045em] text-slate-950">
          {F.successTitle}
        </h3>
        <p className="mt-3 max-w-[420px] text-[15.5px] leading-[1.6] text-slate-600">{F.successText}</p>
      </div>

      <div data-reveal className="flex items-center gap-4 border-l-4 border-[#16a34a] bg-white px-5 py-4 shadow-[0_10px_24px_-14px_rgba(22,163,74,0.45)]">
        <TicketIcon className="size-6 shrink-0 text-[#16a34a]" />
        <span className="text-[14px] font-semibold text-slate-700">
          Code <span className="font-mono font-bold tracking-[0.1em] text-[#c8102e]">{PROMO.offer.code}</span> is saved with your request
        </span>
      </div>

      <div data-reveal className="flex flex-wrap gap-3 pt-1">
        <button
          type="button"
          onClick={onClose}
          className="h-12 bg-slate-950 px-7 text-[15px] font-bold text-white transition-[transform,background-color] duration-300 hover:bg-[#0b4430]"
        >
          Done
        </button>
        <Link prefetch={false}
          href="/services"
          onClick={onClose}
          className="inline-flex h-12 items-center gap-2 px-6 text-[15px] font-bold text-slate-700 ring-1 ring-slate-300 transition-colors hover:bg-white hover:text-slate-950"
        >
          Explore services →
        </Link>
      </div>
    </div>
  );
}

