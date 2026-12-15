"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { CTA_BRIDGE } from "@/lib/content/assets";
import { Reveal } from "@/components/ui/Reveal";
import CraneHook from "@/components/ui/CraneHook";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

/* -------------------------------------------------------------------------- */
/*  Home CTA — Adeco jaisa (1920px screenshot se naap, sab vw me)             */
/*  · poori width bg image, beech me bada white card (73.5vw x 40vw)          */
/*  · 120px heading (3 lines, last brand), 31px text                          */
/*  · button card ke neeche-right kone se chipka                               */
/*  · SCROLL: bg parallax (upar-neeche), crane hook dheere RIGHT sarakta hai  */
/*    + apni jagah halka jhoolta hai                                          */
/* -------------------------------------------------------------------------- */

/* Header/Hero jaisa font: Switzer */
const sectionFont = "font-['Switzer',HelveticaNeue-Light,'Helvetica_Neue_Light','Helvetica_Neue',Helvetica,Arial,sans-serif]";

export default function Cta() {
  const ref = useRef<HTMLElement>(null);

  // scroll progress (0 = section neeche se aa raha, 1 = upar nikal gaya) -> --p
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      if (r.bottom < 0 || r.top > vh) return;
      const p = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
      el.style.setProperty("--p", p.toFixed(4));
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
      ref={ref}
      id="cta"
      style={{ "--p": 0.5 } as CSSProperties}
      className={cn(sectionFont, "relative z-2 overflow-hidden bg-[#5a86b8] px-(--pad-x) py-[clamp(72px,12.5vw,240px)]")}
    >
      {/* bg image: parallax (scroll ke saath dheere upar-neeche) */}
      <div
        aria-hidden="true"
        style={{ backgroundImage: `url('${CTA_BRIDGE}')` }}
        className="absolute inset-x-0 -top-[18%] -bottom-[18%] bg-cover bg-center will-change-transform [transform:translate3d(0,calc((var(--p)-0.5)*-24%),0)]"
      />
      {/* Adeco jaisi patli vertical lines (left · center · right) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-(--pad-x) w-px bg-[#FAF9F6]/25" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-1/2 w-px bg-[#FAF9F6]/25 max-md:hidden" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-(--pad-x) w-px bg-[#FAF9F6]/25" />

      {/* White card */}
      <Reveal className="relative mx-auto min-h-[clamp(440px,40.2vw,771px)] w-[min(73.5vw,1410px)] bg-[#FAF9F6] px-[clamp(24px,5.47vw,105px)] pt-[clamp(32px,5.2vw,100px)] pb-[clamp(110px,8vw,150px)] max-lg:w-full">
        {/* Title: 80px / line-height 1 / #000 (contrast 21) */}
        <h2 className="relative z-1 text-[clamp(42px,6.2vw,80px)] leading-[1] font-bold tracking-[-0.055em] text-[#000000] lg:text-[80px]">
          Make your
          <br />
          project
          <br />
          <span className="text-brand">extraordinary</span>
        </h2>
        {/* Paragraph: 22px / line-height 1.5 / #454545 (contrast 9.58) */}
        <p className="relative z-1 mt-[clamp(18px,2vw,30px)] max-w-[480px] text-[clamp(16px,1.6vw,22px)] leading-[1.5] tracking-[-0.02em] text-[#454545] lg:text-[22px] max-sm:max-w-[72%]">
          Tell us about your project and we will guide you with the right approach.
        </p>

        {/* Crane hook: scroll shuru me LEFT side, neeche scroll karte-karte smooth RIGHT side jata hai
            (outer = scroll se move, inner = apni jagah halka jhoolna).
            --p: 0 -> 1  =>  translateX: -range/2 -> +range/2 */}
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute top-0 right-[clamp(16px,8vw,154px)] w-[clamp(56px,8.6vw,165px)] will-change-transform",
            "[transform:translate3d(calc((var(--p)-0.5)*clamp(140px,16vw,300px)),0,0)]",
            "transition-transform duration-200 ease-out motion-reduce:transition-none",
          )}
        >
          <div className="origin-top animate-swing">
            <CraneHook id="cta" />
          </div>
        </div>

        {/* Button: card ke neeche-right kone se chipka — same Button component (brand variant) */}
        {/* wrapper absolute hai (Button ke andar "relative" class hai, isliye position wrapper pe) */}
        <div className="absolute right-0 bottom-0 z-2 flex">
          <Button href="/contact" variant="brand">
            Get In Touch
          </Button>
        </div>
      </Reveal>
    </section>
  );
}