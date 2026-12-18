"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { aboutImages, breadcrumb } from "@/lib/content/about";
import { aboutContainer } from "../container";
import { cn } from "@/lib/utils";

/* -------------------------------------------------------------------------- */
/*  Adeco style overlay: upar photo saaf, neeche-right brand blue fade +       */
/*  vertical glass strips (Contact page ke hero jaisa hi)                      */
/* -------------------------------------------------------------------------- */
const BRAND = "0,140,235";
const mask = (v: string): CSSProperties => ({
  maskImage: v,
  WebkitMaskImage: v,
});

const shadeLayer: CSSProperties = {
  background:
    "linear-gradient(to bottom, rgba(3,10,20,0.18) 0%, rgba(3,10,20,0.08) 40%, transparent 60%)",
};
/* Adeco fade (screenshot se naap): neeche-right kone se tirchha (164deg) brand color,
   left-neeche photo saaf rehti hai (left mask) */
const brandLayer: CSSProperties = {
  background: `linear-gradient(164deg, transparent 52%, rgba(${BRAND},0.12) 58%, rgba(${BRAND},0.25) 64%, rgba(${BRAND},0.45) 69%, rgba(${BRAND},0.58) 73%, rgba(${BRAND},0.9) 81%, rgba(${BRAND},1) 87%)`,
  ...mask(
    "linear-gradient(to right, transparent 4%, rgba(0,0,0,0.25) 16%, rgba(0,0,0,0.65) 24%, black 36%)",
  ),
};
/* glass strips: har 125px pe, sirf fade wale hisse me dikhti hain */
const stripLayer: CSSProperties = {
  background:
    "repeating-linear-gradient(to right, rgba(255,255,255,0.07) 0px, rgba(255,255,255,0.02) 40px, rgba(0,0,0,0) 80px, rgba(0,0,0,0.06) 124px, rgba(255,255,255,0.10) 125px)",
  ...mask(
    "linear-gradient(164deg, transparent 50%, rgba(0,0,0,0.6) 65%, black 75%)",
  ),
};

/* ===== NAYI BG LAYERS (Home Hero jaisi) =====
   1) dark filter: left/upar zyada dark, right/neeche halka -> white title saaf padhe
   2) shape overlay: sirf neeche ke 656px me (Home hero wali /shape_2.webp) */
const darkLayer: CSSProperties = {
  background:
    "linear-gradient(90deg, rgba(3,10,20,0.62) 0%, rgba(3,10,20,0.4) 40%, rgba(3, 10, 20, 0.06) 75%, transparent 100%), linear-gradient(180deg, rgba(3,10,20,0.35) 0%, rgba(3,10,20,0.1) 45%, transparent 60%)",
};
const SHAPE = "/shape_2.webp";

/* Header/Hero jaisa font: Switzer */
const heroFont =
  "font-['Switzer',HelveticaNeue-Light,'Helvetica_Neue_Light','Helvetica_Neue',Helvetica,Arial,sans-serif]";

/* Parallax speed: 0 = page ke saath, 0.4 = image 40% dheere chalti hai */
const PARALLAX = 0.4;

export default function AboutHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  // scroll pe bg image upar-niche (parallax)
  useEffect(() => {
    const section = sectionRef.current;
    const bg = bgRef.current;
    if (!section || !bg) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = section.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) return;
      bg.style.transform = `translate3d(0, ${Math.max(0, -rect.top) * PARALLAX}px, 0)`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className={cn(
        heroFont,
        "relative overflow-hidden bg-[#0a1828] text-white",
        // Adeco: screen se lamba (breadcrumb dekhne ke liye scroll karna padta hai)
        "h-[max(112svh,clamp(440px,50.8vw,975px))] max-md:h-[480px] max-xs:h-[420px]",
        "pt-[calc(var(--header-h)+40px)] max-md:pt-[calc(var(--header-h)+12px)]",
      )}
    >
      {/* bg image: upar extra jagah, kyunki scroll pe ye niche khisakti hai */}
      <div
        ref={bgRef}
        style={{ backgroundImage: `url('/about.webp')` }}
        className="absolute inset-x-0 -top-[0%] bottom-0 bg-cover bg-top will-change-transform"
      />

      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        
        <div
          className="absolute bottom-0 left-0 h-full max-h-[656px] w-full bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url('${SHAPE}')` }}
        />
      </div>

      {/* title header aur breadcrumb ke beech vertically center */}
      <div
        className={cn(
          aboutContainer,
          "relative flex h-full items-center pb-[clamp(40px,4vw,80px)]",
        )}
      >
        {/* Title: 120px / white / Switzer (Adeco jaisa) */}
        <h1 className="max-w-[1200px] text-[clamp(52px,8.6vw,120px)] leading-[1] font-bold tracking-[-0.055em] text-[#ffffff] lg:text-[120px]">
          About Us
        </h1>

        {/* Breadcrumb: neeche-left white tab, top-right kona kata hua */}
        <nav aria-label="Breadcrumb" className="absolute bottom-0 left-0">
          <ol
            className={cn(
              "flex h-[clamp(44px,2.8vw,54px)] items-center gap-[clamp(10px,0.8vw,14px)] bg-[#FAF9F6] px-[clamp(20px,1.6vw,30px)]",
              "text-[clamp(14px,0.9vw,17px)] font-medium tracking-[-0.01em] text-slate-500",
              "[clip-path:polygon(0_0,calc(100%-14px)_0,100%_14px,100%_100%,0_100%)]",
            )}
          >
            {breadcrumb.map((item, i) => {
              const last = i === breadcrumb.length - 1;
              return (
                <li
                  key={item.href}
                  className="flex items-center gap-[clamp(10px,0.8vw,14px)]"
                >
                  {i > 0 && (
                    <span
                      aria-hidden="true"
                      className="size-[3px] rounded-full bg-slate-400"
                    />
                  )}
                  {last ? (
                    <span aria-current="page" className="text-slate-900">
                      {item.label}
                    </span>
                  ) : (
                    <a
                      href={item.href}
                      className="underline decoration-1 underline-offset-[3px] transition-colors hover:text-brand"
                    >
                      {item.label}
                    </a>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>
      </div>
    </section>
  );
}