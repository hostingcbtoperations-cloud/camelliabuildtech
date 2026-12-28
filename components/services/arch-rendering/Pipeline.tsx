"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { ArchRenderingService } from "@/lib/content/services/arch-rendering.types";

const R = 100; // dial radius in SVG units

/** Pinned section: scrolling turns the dial and swaps the text and image. */
export default function Pipeline({ data }: { data: ArchRenderingService["pipeline"] }) {
  const ref = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0); // 0 .. steps - 1
  const count = data.steps.length;
  const active = Math.round(progress);
  const slice = 360 / count;

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      const p = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0;
      setProgress(p * (count - 1));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [count]);

  const goTo = (i: number) => {
    const el = ref.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const total = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + (total * i) / Math.max(1, count - 1), behavior: "smooth" });
  };

  const step = data.steps[active] as any;

  return (
    <section ref={ref} className="relative bg-[#FAF9F6] text-[#10182b]" style={{ height: `${count * 80}vh` }}>
      <div className="sticky top-0 grid h-screen grid-cols-1 grid-rows-[auto_1fr] lg:grid-cols-2 lg:grid-rows-1">
        <div className="flex min-h-0 flex-col justify-center px-6 pb-3 pt-[88px] lg:px-14 lg:pb-6 lg:pt-20">
          <h2 className="m-0 font-extrabold leading-[1.15] tracking-tight text-[clamp(28px,3.4vw,40px)] mb-[18px] max-w-[440px]">{data.title}</h2>
          <div key={active} className="min-h-[108px] max-w-[520px] animate-[arch-rise_.5s_ease_both] motion-reduce:animate-none" aria-live="polite">
            <p className="m-0 mb-3 text-sm text-[#556075]">Stage {active + 1}: {step.heading}</p>
            <p className="m-0 mb-4 text-sm leading-[1.8] text-[#556075]">{step.text}</p>
          </div>

          <svg className="w-[min(240px,26vh)] self-center overflow-visible text-[15px] lg:w-[min(360px,100%,44vh)] lg:self-start" viewBox="-170 -170 340 340">
            {/* the active step sits at the upper right, like the design */}
            <g style={{ transform: `rotate(${45 - progress * slice}deg)`, transition: "transform .25s linear" }}>
              {data.steps.map((item, i) => (
                <g
                  key={item.label}
                  transform={`rotate(${i * slice})`}
                  className={`cursor-pointer transition-colors duration-300 ${i === active ? "fill-[#0a0f1c] font-bold" : "fill-[#b7bfcc]"}`}
                  role="button"
                  tabIndex={0}
                  aria-label={`Go to stage ${i + 1}: ${item.label}`}
                  onClick={() => goTo(i)}
                  onKeyDown={(e) => e.key === "Enter" && goTo(i)}
                >
                  <path id={`arc-${i}`} fill="none" d={arc(R, slice)} />
                  <text>
                    <textPath href={`#arc-${i}`} startOffset="50%" textAnchor="middle">{item.label}</textPath>
                  </text>
                  <text x="0" y={-(R + 28)} textAnchor="middle">{String(i + 1).padStart(2, "0")}</text>
                </g>
              ))}
            </g>
          </svg>
        </div>

        <div className="relative overflow-hidden bg-[#cfc6b8]">
          {data.steps.map((item, i) => (
            <img key={item.label} src={item.image} alt={item.heading} className={`absolute inset-0 h-full w-full object-cover transition duration-700 ${i === active ? "scale-100 opacity-100" : "scale-[1.08] opacity-0"}`} />
          ))}
          <Link prefetch={false} href={data.button.href} className="group/btn flex items-stretch bg-[#0096f5] text-[13px] font-extrabold text-white no-underline transition-colors hover:bg-[#007dd1] absolute bottom-8 right-6">
            <span className="px-8 py-[17px]">{data.button.label}</span><i className="grid w-[52px] place-items-center border-l border-white/30 not-italic transition-transform group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5">↗</i>
          </Link>
        </div>
      </div>
    </section>
  );
}

/** Arc centred on 12 o'clock, slightly shorter than one slice. */
function arc(r: number, slice: number) {
  const half = ((slice - 6) / 2) * (Math.PI / 180);
  const x = (r * Math.sin(half)).toFixed(2);
  const y = (-r * Math.cos(half)).toFixed(2);
  return `M ${-Number(x)} ${y} A ${r} ${r} 0 0 1 ${x} ${y}`;
}
