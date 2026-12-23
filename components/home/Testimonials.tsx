"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { clientLogos, testimonials, testimonialsBg } from "@/lib/content/home";
import { cn, pad2, wrap } from "@/lib/utils";
import { ArrowLeft, ArrowRight, QuoteMark } from "@/components/ui/Icons";
import SectionLabel from "@/components/ui/SectionLabel";

/* -------------------------------------------------------------------------- */
/*  Testimonials — modern, same theme (navy + brand blue + Switzer + Adeco)   */
/*                                                                            */
/*  Desktop:  [ label + bada title           |  02 / 03  ← → ]                */
/*            [ BADA white quote card         |  people list (click/auto) ]   */
/*            [ ——— trusted by: logos marquee ——— ]                           */
/*  Mobile:   sab ek column me, people list side-scroll                       */
/*                                                                            */
/*  · Autoplay 6s, hover pe bhi nahi rukta (lagatar chalta hai)                */
/*  · Quote badalte waqt smooth fade + slide                                   */
/*  · Background: photo + navy shade + brand glow + vertical glass strips      */
/* -------------------------------------------------------------------------- */

/* ---- EK AUR testimonial (list me 4th) — naam, role, text, photo apne hisaab se badlo ---- */
const EXTRA_TESTIMONIAL = {
  ...testimonials[0]!, // type same rahe isliye (neeche sab dummy se override)
  name: "Rahul Sharma",
  role: "Project Director, XYZ Infra",
  img: "https://i.pravatar.cc/150?img=12", // DUMMY photo — baad me apni lagao
  pre: "Their team delivered our project ",
  mark: "on time and within budget",
  post: ", with great attention to detail at every stage.",
};
const items = [...testimonials, EXTRA_TESTIMONIAL];

const AUTOPLAY = 6000;
const FADE = 300;
const total = items.length;

/* Header/Hero jaisa font */
const sectionFont = "font-['Switzer',HelveticaNeue-Light,'Helvetica_Neue_Light','Helvetica_Neue',Helvetica,Arial,sans-serif]";
const EASE = "ease-[cubic-bezier(0.16,1,0.3,1)]";

/* Hero jaise 50px arrow box */
const arrowBox =
  "grid size-[50px] place-items-center border border-white/80 text-white transition-colors duration-300 hover:border-brand hover:bg-brand focus-visible:border-brand focus-visible:bg-brand focus-visible:outline-none [&_svg]:size-5";

/* Logos: asli rang me, har logo ek white "chip" me.
   (brightness-0 invert lagane se jin logos ka apna background hai wo
    sirf grey dabba ban jate the — isliye filter hata diya) */
function LogoGroup({ hidden = false }: { hidden?: boolean }) {
  const logos = [...clientLogos, ...clientLogos];
  return (
    <div aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-[clamp(12px,1.2vw,20px)] pr-[clamp(12px,1.2vw,20px)]">
      {logos.map((src, i) => (
        <span
          key={i}
          className="grid h-[clamp(56px,4.4vw,76px)] w-[clamp(130px,10vw,180px)] shrink-0 place-items-center bg-[#FAF9F6] px-[clamp(14px,1.2vw,22px)] transition-transform duration-300 hover:-translate-y-1"
          style={{ clipPath: "polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 0 100%)" }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={hidden ? "" : `Client logo ${(i % clientLogos.length) + 1}`}
            loading="lazy"
            className="max-h-[60%] w-auto max-w-full object-contain"
          />
        </span>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const [index, setIndex] = useState(Math.min(1, total - 1)); // 2/3 se start
  const [fading, setFading] = useState(false);
  const [cycle, setCycle] = useState(0); // har manual change pe timer + progress restart
  const indexRef = useRef(index);
  const fadeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  indexRef.current = index;

  const change = useCallback((i: number) => {
    const next = wrap(i, total);
    if (next === indexRef.current) return;
    setFading(true);
    clearTimeout(fadeTimer.current);
    fadeTimer.current = setTimeout(() => {
      setIndex(next);
      setFading(false);
    }, FADE);
  }, []);

  useEffect(() => () => clearTimeout(fadeTimer.current), []);

  // autoplay (hover pe nahi rukta)
  useEffect(() => {
    if (total < 2) return;
    const t = setTimeout(() => change(indexRef.current + 1), AUTOPLAY);
    return () => clearTimeout(t);
  }, [cycle, index, change]);

  const go = (i: number) => {
    change(i);
    setCycle((c) => c + 1);
  };

  const t = items[index]!;

  return (
    <section
      id="testimonials"
      aria-roledescription="carousel"
      className={cn(sectionFont, "relative z-3 isolate overflow-hidden bg-[#0a1625] text-white")}
    >
      {/* progress line animation (sirf is section ke liye) */}
      <style>{`@keyframes t-progress{from{transform:scaleX(0)}to{transform:scaleX(1)}}`}</style>

      {/* ---------- background: photo + navy shade + brand glow + glass strips ---------- */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-1">
        <div style={{ backgroundImage: `url('${testimonialsBg}')` }} className="absolute inset-0 bg-cover bg-[center_28%] opacity-35" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,22,37,0.92)_0%,rgba(10,22,37,0.78)_45%,rgba(10,22,37,0.95)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(60%_70%_at_100%_100%,color-mix(in_srgb,var(--color-brand)_55%,transparent)_0%,transparent_70%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(40%_50%_at_0%_0%,color-mix(in_srgb,var(--color-brand)_18%,transparent)_0%,transparent_70%)]" />
        <div
          className="absolute inset-0"
          style={{
            background:
              "repeating-linear-gradient(to right, rgba(255,255,255,0.05) 0px, rgba(255,255,255,0.015) 50px, transparent 100px, rgba(0,0,0,0.12) 139px, rgba(255,255,255,0.07) 140px)",
            maskImage: "linear-gradient(to top, #000 0%, transparent 65%)",
            WebkitMaskImage: "linear-gradient(to top, #000 0%, transparent 65%)",
          }}
        />
      </div>

      <div className="mx-auto w-full max-w-[1720px] px-(--pad-x) pt-[clamp(72px,8vw,150px)] pb-[clamp(40px,4vw,70px)]">
        {/* ================= Header ================= */}
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            {/* Shared label (baaki sections jaisa shape): neeche 30px gap khud deta hai */}
            <SectionLabel>Testimonials</SectionLabel>
            <h2 className="m-0 text-[clamp(40px,6.2vw,80px)] leading-[1] font-bold tracking-[-0.055em] text-white lg:text-[80px]">
              What our
              <br />
              customers <span className="text-brand">say</span>
            </h2>
          </div>

          {/* counter + arrows */}
          <div className="flex items-center gap-5">
            <p className="text-[16px] font-semibold tabular-nums tracking-[-0.02em]">
              <span className="text-[clamp(28px,2.4vw,40px)] leading-none font-bold text-white">{pad2(index + 1)}</span>
              <span className="text-white/45"> / {pad2(total)}</span>
            </p>
            <div className="flex">
              <button type="button" aria-label="Previous testimonial" onClick={() => go(indexRef.current - 1)} className={arrowBox}>
                <ArrowLeft />
              </button>
              <button type="button" aria-label="Next testimonial" onClick={() => go(indexRef.current + 1)} className={cn(arrowBox, "-ml-px")}>
                <ArrowRight />
              </button>
            </div>
          </div>
        </div>

        {/* ================= Quote card + people ================= */}
        <div className="mt-[clamp(40px,4.5vw,80px)] grid grid-cols-1 gap-[clamp(16px,1.6vw,30px)] lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
          {/* ---------- big quote card ---------- */}
          <div
            className="relative isolate overflow-hidden bg-[#FAF9F6] text-[#000] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)]"
            style={{ clipPath: "polygon(0 0, calc(100% - 48px) 0, 100% 48px, 100% 100%, 0 100%)" }}
          >
            {/* kate kone me brand triangle */}
            <span aria-hidden="true" className="absolute top-0 right-0 size-12 bg-brand [clip-path:polygon(0_0,100%_100%,100%_0)]" />
            {/* halka bada quote watermark */}
            <span aria-hidden="true" className="pointer-events-none absolute -right-4 -bottom-16 -z-1 text-[clamp(220px,22vw,380px)] leading-none font-bold text-brand/[0.06] select-none">
              ”
            </span>

            <div className="flex min-h-full flex-col px-[clamp(24px,3.6vw,64px)] pt-[clamp(28px,3.4vw,60px)] pb-[clamp(24px,2.8vw,48px)]">
              <div className="flex items-center gap-4">
                <span className="grid size-[clamp(48px,3.6vw,64px)] shrink-0 place-items-center bg-brand text-white [&_svg]:size-1/2 [&_svg]:fill-current">
                  <QuoteMark />
                </span>
                {/* 5 stars (decorative) */}
                <span aria-hidden="true" className="flex gap-0.5 text-[#f5a524]">
                  {Array.from({ length: 5 }, (_, i) => (
                    <svg key={i} viewBox="0 0 20 20" className="size-[18px] fill-current">
                      <path d="m10 1.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9z" />
                    </svg>
                  ))}
                </span>
              </div>

              {/* Poora quote dikhta hai. Saare quotes invisible stack hain, taaki card ki height
                  sabse lambe quote jitni fix rahe */}
              <div className="mt-[clamp(24px,2.6vw,44px)] grid w-full text-[clamp(18px,1.85vw,30px)] leading-[1.25] font-semibold tracking-[-0.04em] text-[#000] lg:mb-[clamp(28px,3vw,52px)]">
                {items.map((q, i) => (
                  <p key={i} aria-hidden="true" className="invisible col-start-1 row-start-1">
                    “{q.pre}
                    <span className="font-bold">{q.mark}</span>
                    {q.post}”
                  </p>
                ))}

                <blockquote
                  aria-live="polite"
                  className={cn(
                    "col-start-1 row-start-1",
                    "transition-[opacity,transform,filter] duration-300",
                    EASE,
                    fading ? "translate-y-3 opacity-0 blur-[2px]" : "translate-y-0 opacity-100 blur-0",
                  )}
                >
                  “{t.pre}
                  <span className="bg-[linear-gradient(transparent_62%,color-mix(in_srgb,var(--color-brand)_28%,transparent)_62%)] font-bold">
                    {t.mark}
                  </span>
                  {t.post}”
                </blockquote>
              </div>

              {/* author */}
              <div
                className={cn(
                  // lg pe card lamba ho to author hamesha neeche (mt-auto), chhoti screen pe normal gap
                  "mt-[clamp(28px,3vw,52px)] flex items-center gap-4 border-t border-[#e5e5e5] pt-[clamp(20px,2vw,32px)] lg:mt-auto",
                  "transition-opacity duration-300",
                  fading ? "opacity-0" : "opacity-100",
                )}
              >
                <span
                  style={{ backgroundImage: `url('${t.img}')` }}
                  className="size-[clamp(52px,4vw,68px)] shrink-0 rounded-full bg-[#3d4a63] bg-cover bg-center ring-4 ring-brand/15"
                />
                <div className="min-w-0">
                  <p className="truncate text-[20px] leading-[1.2] font-bold tracking-[-0.04em] text-[#000]">{t.name}</p>
                  <p className="mt-0.5 truncate text-[16px] leading-[1.4] tracking-[-0.02em] text-[#8D8D8D]">{t.role}</p>
                </div>
              </div>
            </div>

            {/* autoplay progress line (card ke neeche) */}
            <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[3px] bg-[#e5e5e5]">
              <span
                key={`${index}-${cycle}`}
                className="block h-full origin-left bg-brand"
                style={
                  {
                    animation: total > 1 ? `t-progress ${AUTOPLAY}ms linear forwards` : "none",
                  } as CSSProperties
                }
              />
            </span>
          </div>

          {/* ---------- people list (click se badlo) ---------- */}
          <ul
            // desktop: list quote card ke saath vertically CENTER (card ki beech wali line pe list ka beech)
            className="-mx-(--pad-x) flex snap-x gap-3 overflow-x-auto px-(--pad-x) pb-1 lg:mx-0 lg:flex-col lg:justify-center lg:self-center lg:gap-[clamp(10px,1vw,16px)] lg:overflow-visible lg:px-0 lg:pb-0"
          >
            {items.map((p, i) => {
              const on = i === index;
              return (
                <li key={`${p.name}-${i}`} className="w-[min(78vw,320px)] shrink-0 snap-start lg:w-auto">
                  <button
                    type="button"
                    aria-current={on}
                    onClick={() => go(i)}
                    className={cn(
                      "group relative flex w-full items-center gap-4 overflow-hidden border px-[clamp(16px,1.4vw,24px)] py-[clamp(14px,1.2vw,20px)] text-left",
                      "transition-[background-color,border-color,transform] duration-300",
                      EASE,
                      on
                        ? "border-brand bg-brand/15 backdrop-blur-sm lg:translate-x-0"
                        : "border-white/15 bg-[#FAF9F6]/[0.04] hover:border-white/40 hover:bg-[#FAF9F6]/[0.08] lg:hover:-translate-x-1",
                    )}
                  >
                    {/* active: left me brand patti */}
                    <span
                      aria-hidden="true"
                      className={cn("absolute inset-y-0 left-0 w-1 bg-brand transition-transform duration-300", on ? "scale-y-100" : "scale-y-0")}
                    />
                    <span
                      style={{ backgroundImage: `url('${p.img}')` }}
                      className={cn(
                        "size-12 shrink-0 rounded-full bg-[#3d4a63] bg-cover bg-center transition-[filter,box-shadow] duration-300",
                        on ? "ring-2 ring-brand" : "grayscale group-hover:grayscale-0",
                      )}
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[18px] leading-[1.2] font-bold tracking-[-0.04em] text-white">{p.name}</span>
                      <span className="mt-0.5 block truncate text-[14px] text-white/55">{p.role}</span>
                    </span>
                    <span className={cn("shrink-0 text-[14px] font-semibold tabular-nums", on ? "text-white" : "text-white/35")}>{pad2(i + 1)}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* ================= Trusted by: logos ================= */}
        <div className="mt-[clamp(48px,5vw,96px)] flex flex-col gap-5 border-t border-white/15 pt-[clamp(28px,2.6vw,44px)] md:flex-row md:items-center md:gap-[clamp(24px,3vw,56px)]">
          <p className="shrink-0 text-[16px] leading-[1.4] tracking-[-0.02em] text-white/70">
            Trusted by
            <br className="max-md:hidden" /> <b className="font-bold text-white">world leading companies</b>
          </p>
          <div className="min-w-0 flex-1 overflow-hidden mask-fade-x">
            <div className="flex w-max animate-logo-marquee hover:[animation-play-state:paused]">
              <LogoGroup />
              <LogoGroup hidden />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}