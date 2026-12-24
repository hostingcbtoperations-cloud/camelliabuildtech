"use client";

import { useEffect, useRef } from "react";

/** Counts from 0 to the number when it scrolls into view. The final number is in the HTML from the start. */
export default function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    const target = Number(value.replace(/,/g, ""));
    if (!el || !Number.isFinite(target) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min((now - start) / 1800, 1);
          el.textContent = t < 1 ? Math.round(target * (1 - (1 - t) ** 4)).toLocaleString("en-US") : value;
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
      el.textContent = value;
    };
  }, [value]);

  return <span ref={ref} className="tabular-nums">{value}</span>;
}