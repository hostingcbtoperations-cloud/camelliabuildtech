"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { stats, statsBackdrop } from "@/lib/content/home";
import { cn } from "@/lib/utils";
import { CountUp } from "@/components/ui/Reveal";

/* Card hover: peeche image + dark layer aata hai, text white ho jata hai.
   Mobile (Adeco jaisa): cards white rehte hain, sirf PEHLA card image ke saath. */
const card = cn(
  // Original card CSS: display flex / min-height 460px / justify-content space-between /
  // box-shadow 0 0 0 1px #DEDEDE / padding 40px (sab side) / z-index 2
  "group relative z-2 isolate flex h-full min-h-[460px] flex-col justify-between overflow-hidden bg-[#FAF9F6] p-[40px] shadow-[0px_0px_0px_1px_#DEDEDE]",
  "max-md:min-h-[260px] max-md:px-[18px] max-md:pt-5 max-md:pb-[22px]",
  "max-sm:min-h-[clamp(190px,52vw,240px)] max-sm:px-[clamp(16px,4.5vw,22px)] max-sm:pt-[clamp(18px,5vw,24px)] max-sm:pb-[clamp(18px,5vw,24px)]",
  // image layer
  "before:absolute before:inset-0 before:-z-2 before:scale-[1.08] before:bg-(image:--stat-bg) before:bg-cover before:bg-center before:opacity-0 before:content-['']",
  "before:transition-[opacity,transform] before:duration-[500ms,800ms]",
  "hover:before:scale-100 hover:before:opacity-100",
  // dark overlay
  "after:absolute after:inset-0 after:-z-1 after:bg-[linear-gradient(to_bottom,rgba(15,35,75,0.35),rgba(12,28,60,0.75))] after:opacity-0 after:transition-opacity after:duration-500 after:content-['']",
  "hover:after:opacity-100",
);
/* pehla card mobile/tablet pe hamesha "active" (image + white text), Adeco jaisa */
const activeMobile = "max-md:before:scale-100 max-md:before:opacity-100 max-md:after:opacity-100";
const textHover = "transition-colors duration-400 group-hover:text-white";
const textActiveMobile = "max-md:text-white";

/* Header/Hero jaisa font: Switzer */
const statsFont = "font-['Switzer',HelveticaNeue-Light,'Helvetica_Neue_Light','Helvetica_Neue',Helvetica,Arial,sans-serif]";

/* Cards ke beech ki line ab box-shadow (1px #DEDEDE) se aati hai, alag border nahi */

/* ---------------------------------------------------------------------------
   Original (Adeco) jaisa entrance — screenshots se nikala:
   - Saare cards beech wali photo ki taraf se BAHAR ki taraf khulte hain.
   - LEFT ke 2 cards: thoda right se start -> LEFT ki taraf apni jagah pe rukte hain
   - RIGHT ka card : thoda left se start  -> RIGHT ki taraf apni jagah pe rukta hai
   - Saath me opacity 0 -> 1 (fade ke beech photo card ke peeche se dikhti hai)
   - Sab cards lagbhag ek saath chalte hain (bahut chhota stagger)
--------------------------------------------------------------------------- */
const FADE_MS = 1200;
const STAGGER_MS = 100;
const SLIDE = 150; // px: card apni jagah se kitna door se start ho
const EASE = "cubic-bezier(0.215, 0.61, 0.355, 1)"; // smooth ease-out
const RIGHT_CARD_FROM = 2; // idx 0,1 = left cards, idx 2 = right card

function useInView<T extends Element>() {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          io.disconnect(); // sirf ek baar
        }
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, inView };
}

type CardStat = Exclude<(typeof stats)[number], { kind: "gap" }>;

function StatCard({ s, idx }: { s: CardStat; idx: number }) {
  const { ref, inView } = useInView<HTMLDivElement>();
  const first = idx === 0;
  return (
    <div
      ref={ref}
      style={
        {
          "--stat-bg": `url('${s.bg}')`,
          // left cards: +150px (right) se start -> LEFT ki taraf
          // right card: -150px (left) se start -> RIGHT ki taraf
          "--from": `translate3d(${idx >= RIGHT_CARD_FROM ? -SLIDE : SLIDE}px,0,0)`,
          animation: inView
            ? `stats-fade-left ${FADE_MS}ms ${EASE} ${(idx % RIGHT_CARD_FROM) * STAGGER_MS}ms both`
            : undefined,
          opacity: inView ? undefined : 0,
        } as Record<string, string | number | undefined> as CSSProperties
      }
      className={cn(
        card,
        first && activeMobile,
        "will-change-[opacity,transform]",
      )}
    >
      {/* Number count: font-weight 700 (font-bold) */}
      {/* Title: 28px / 700 / -0.04em / #000 (original jaisa) */}
      <h3
        className={cn(
          "clear-both text-[28px] leading-[1] font-bold tracking-[-0.04em] text-black",
          "max-md:text-lg max-md:leading-[1.1] max-sm:text-[clamp(18px,5.4vw,22px)]",
          textHover,
          first && textActiveMobile,
        )}
      >
        {s.line1}
        <br />
        <span className={cn("text-brand", textHover, first && textActiveMobile)}>{s.line2}</span>
      </h3>
      <div
        className={cn(
          // Count number: 120px / 700 / 0.9em / -0.04em (original jaisa)
          // Desktop (1024px+) pe hamesha fixed 120px. Andar ke saare span bhi 700.
          "text-[56px] lg:text-[120px] leading-[0.9em] font-[600] tracking-[-0.04em] whitespace-nowrap text-black [&_span]:font-[600]",
          "max-md:text-[clamp(44px,8vw,70px)] max-sm:text-[clamp(52px,15vw,68px)]",
          textHover,
          first && textActiveMobile,
        )}
      >
        {s.kind === "count" ? (
          <>
            {/* count bhi fade ke saath hi start (original me "0k+" se chalta hai) */}
            <CountUp target={s.count} start={inView} />
            {/* "+" grey (Adeco jaisa: #8d8d8d) */}
            {/* "+" bhi same: 120px (1em = number jitna) / 700 / 0.9em / -0.04em */}
            <span className={cn("text-[1em] leading-[0.9em] font-[600] tracking-[-0.04em] text-[#8d8d8d] transition-colors duration-400 group-hover:text-white/70", first && "max-md:text-white/70")}>
              {s.suffix}
            </span>
          </>
        ) : (
          s.text
        )}
      </div>
    </div>
  );
}

export default function Stats() {
  let n = 0;
  return (
    <section
      id="stats"
      className={cn(
        statsFont,
        "relative z-2 overflow-x-clip bg-mist px-(--pad-x) py-(--stats-pad) shadow-[0_-24px_50px_rgba(0,10,30,0.22)]",
        // Desktop (lg+): poora section = 100vh (svh: mobile browser bar ka issue nahi), cards beech me
        //   upar/neeche ka gap screen height ke hisaab se (original jaisa ~140px @ 875px height)
        "lg:flex lg:h-svh lg:min-h-[640px] lg:flex-col lg:justify-center [--stats-pad:clamp(53px,16svh,140px)]",
        // Tablet / mobile: height content ke hisaab se (stacked layout pe 100vh ka matlab nahi)
        "max-lg:[--stats-pad:53px] max-md:[--stats-pad:40px] max-sm:[--stats-pad:clamp(12px,4vw,18px)]",
      )}
    >
      {/* Elementor fadeInLeft keyframes */}
      <style>{`
        @keyframes stats-fade-left {
          from { opacity: 0; transform: var(--from, translate3d(150px, 0, 0)); }
          to   { opacity: 1; transform: none; }
        }
        @media (prefers-reduced-motion: reduce) {
          #stats [style*="stats-fade-left"] { animation: none !important; opacity: 1 !important; }
        }
      `}</style>
      <div className="relative mx-auto w-full lg:h-full">
        {/* Backdrop image: desktop pe beech me absolute, tablet pe upar; mobile pe cards ke beech (neeche "gap" slot) */}
        <div
          style={{ backgroundImage: `url('${statsBackdrop}')` }}
          className="absolute top-[calc(-1*var(--stats-pad))] bottom-[calc(-1*var(--stats-pad))] left-[41.9%] z-0 w-[44.8%] bg-[#b9bfc6] bg-cover bg-center max-md:static max-md:mb-5 max-md:h-[280px] max-md:w-full max-sm:hidden"
        />

        <div
          className={cn(
            "relative z-1 grid lg:h-full",
            // beech wala photo column: 1920px pe 290px, chhoti screen pe chhota
            "grid-cols-[1fr_1fr_clamp(110px,15.1vw,290px)_1fr]",
            "max-lg:grid-cols-[1fr_1fr_110px_1fr] max-md:grid-cols-3 max-sm:grid-cols-1",
          )}
        >
          {stats.map((s, i) => {
            if (s.kind === "gap")
              return (
                <div
                  key={i}
                  aria-hidden="true"
                  style={{ "--bd": `url('${statsBackdrop}')` } as CSSProperties}
                  className="hidden max-sm:block max-sm:h-[clamp(200px,56vw,300px)] max-sm:bg-[#b9bfc6] max-sm:bg-(image:--bd) max-sm:bg-cover max-sm:bg-center md:block"
                />
              );
            return <StatCard key={i} s={s} idx={n++} />;
          })}
        </div>
      </div>
    </section>
  );
}