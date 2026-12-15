"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import type { RenderingService } from "@/lib/content/services/types";
import { cn, pad2 } from "@/lib/utils";
import SplitReveal from "@/components/ui/SplitReveal";

/* -------------------------------------------------------------------------- */
/*  Why Work — scroll pe PIN (desktop):                                       */
/*  section screen pe ruka rehta hai, har scroll step pe agla item khulta hai */
/*  aur right image badalti hai. Saare items ke baad page aage badhta hai.    */
/*  Mobile/tablet (<992px): normal section, tap se item khulta hai.           */
/* -------------------------------------------------------------------------- */

const STEP = 70; // har item ke liye kitna scroll (svh) — kam = jaldi badlega
const DESKTOP = "(min-width: 62rem)"; // md breakpoint (globals.css)

export default function WhyWork({ data }: { data: RenderingService["why"] }) {
  const [active, setActive] = useState(0);
  const [pinned, setPinned] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const n = data.items.length;

  // scroll position -> active item (sirf desktop pe)
  useEffect(() => {
    const mq = window.matchMedia(DESKTOP);
    let raf = 0;

    const update = () => {
      raf = 0;
      const el = wrapRef.current;
      if (!el || !mq.matches) return;
      const total = el.offsetHeight - window.innerHeight;
      if (total <= 0) return;
      const progress = Math.min(1, Math.max(0, -el.getBoundingClientRect().top / total));
      const idx = Math.min(n - 1, Math.floor(progress * n));
      setActive((cur) => (cur === idx ? cur : idx));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    const onMq = () => {
      setPinned(mq.matches);
      update();
    };

    onMq();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    mq.addEventListener("change", onMq);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      mq.removeEventListener("change", onMq);
    };
  }, [n]);

  /** click: desktop pe us item ki scroll position tak jao, mobile pe seedha khol do */
  const select = useCallback(
    (i: number) => {
      const el = wrapRef.current;
      if (!pinned || !el) {
        setActive(i);
        return;
      }
      const total = el.offsetHeight - window.innerHeight;
      const top = el.getBoundingClientRect().top + window.scrollY + (total * (i + 0.5)) / n;
      window.scrollTo({ top, behavior: "smooth" });
    },
    [pinned, n],
  );

  return (
    <div
      ref={wrapRef}
      style={{ "--n": n, "--step": `${STEP}svh` } as CSSProperties}
      className="relative z-2 md:h-[calc(var(--n)*var(--step)+100svh)]"
    >
      <section className="grid grid-cols-2 border-y border-slate-100 bg-[#FAF9F6] max-md:grid-cols-1 md:sticky md:top-0 md:h-svh">
        {/* ---------------- Left: list ---------------- */}
        <div className="flex flex-col justify-center py-[82px] pr-16 pl-(--pad-x) max-md:py-16 max-md:pr-(--pad-x) lg:pl-16">
          <SplitReveal text={data.title} className="text-[52px] leading-[1.1] font-black tracking-[-0.05em] text-slate-900 max-md:text-[38px]" />

          <ul className="mt-5 border-t-2 border-brand">
            {data.items.map((it, i) => {
              const on = i === active;
              return (
                <li key={it.title} className="relative border-b border-slate-100 last:border-b-0">
                  {/* progress line: active item ke neeche brand line bharti hai (desktop) */}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute bottom-[-1px] left-0 h-0.5 bg-brand transition-[width] duration-700 ease-out max-md:hidden",
                      on ? "w-full" : "w-0",
                    )}
                  />
                  <button
                    type="button"
                    aria-expanded={on}
                    onClick={() => select(i)}
                    className="flex w-full items-center gap-5 py-4 text-left"
                  >
                    <span
                      className={cn(
                        "grid size-10 shrink-0 place-items-center text-sm font-extrabold clip-corner-8 transition-colors duration-500",
                        on ? "bg-brand text-white" : "bg-slate-50 text-brand",
                      )}
                    >
                      {pad2(i + 1)}
                    </span>
                    <span
                      className={cn(
                        "text-[28px] leading-[1.2] font-black tracking-[-0.05em] transition-colors duration-500 max-xs:text-[22px]",
                        on ? "text-slate-900" : "text-slate-300 hover:text-slate-400",
                      )}
                    >
                      {it.title}
                    </span>
                  </button>
                  <div className={cn("grid transition-[grid-template-rows] duration-500 ease-out", on ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
                    <div className="overflow-hidden">
                      <p className={cn("pr-4 pb-5 pl-[60px] text-[17px] leading-[1.65] text-slate-600 transition-opacity duration-500", on ? "opacity-100" : "opacity-0")}>
                        {it.text}
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          {/* chhota counter: 02 / 05 (desktop) */}
          <p className="mt-6 text-[13px] font-semibold tracking-[0.12em] text-slate-400 max-md:hidden">
            <span className="text-brand">{pad2(active + 1)}</span> / {pad2(n)}
          </p>
        </div>

        {/* ---------------- Right: image (crossfade + halka zoom) ---------------- */}
        <div className="relative min-h-[585px] overflow-hidden bg-slate-800 max-md:min-h-[360px] md:min-h-0">
          {data.items.map((it, i) => (
            <img
              key={it.image}
              src={it.image}
              alt={i === active ? it.title : ""}
              loading={i === 0 ? "eager" : "lazy"}
              className={cn(
                "absolute inset-0 size-full object-cover transition-[opacity,transform] duration-[800ms,1600ms] ease-out",
                i === active ? "scale-100 opacity-100" : "scale-[1.06] opacity-0",
              )}
            />
          ))}
          <span className="absolute right-6 bottom-6 bg-ink-deep/90 px-4 py-2.5 text-[13px] font-bold text-white">{data.items[active]?.caption}</span>
        </div>
      </section>
    </div>
  );
}