"use client";

import { useEffect, useRef } from "react";
import { isPromoLive } from "@/lib/content/promo";

/* ========================================================================== */
/*  Snowfall (canvas, koi CSS nahi)                                            */
/*   - safed flakes + halki neeli parchhai: cream/white aur dark dono pe dikhe */
/*   - 3 tarah: chhote gol, bade soft gol, aur 6-bahu wale ❄ crystal (ghoomte) */
/*   - 3 layer depth: dur wale chhote/dheere, paas wale bade/tez               */
/*   - mouse ki taraf halki hawa                                               */
/*   - poore page pe girti hai (hero ke baad thodi kam)                        */
/*   - tab chhupa ho to ruk jaati hai                                          */
/* ========================================================================== */
export default function Snowfall() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = ref.current;
    if (!c || !isPromoLive()) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = c.getContext("2d");
    if (!ctx) return;

    type Flake = { x: number; y: number; r: number; s: number; d: number; o: number; z: number; kind: 0 | 1 | 2; rot: number; vr: number };
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0;
    let h = 0;
    let raf = 0;
    let t = 0;
    let wind = 0;
    let windTarget = 0;
    let flakes: Flake[] = [];

    const make = (top = false): Flake => {
      const z = Math.random(); // 0 = dur, 1 = paas
      const kind: 0 | 1 | 2 = z > 0.82 ? 2 : z > 0.5 ? 1 : 0;
      return {
        x: Math.random() * w,
        y: top ? -20 : Math.random() * h,
        r: kind === 2 ? 5 + z * 5 : 1.2 + z * 3,
        s: 0.35 + z * 1.1,
        d: Math.random() * Math.PI * 2,
        o: 0.55 + z * 0.45,
        z,
        kind,
        rot: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.02,
      };
    };

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      c.width = w * dpr;
      c.height = h * dpr;
      c.style.width = `${w}px`;
      c.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      flakes = Array.from({ length: w < 768 ? 45 : 110 }, () => make());
    };

    /* ❄ crystal: 6 bahu, har bahu pe 2 chhoti shaakhein */
    const crystal = (f: Flake) => {
      ctx.save();
      ctx.translate(f.x, f.y);
      ctx.rotate(f.rot);
      ctx.lineCap = "round";
      ctx.lineWidth = Math.max(1, f.r / 5);
      for (let k = 0; k < 6; k++) {
        ctx.rotate(Math.PI / 3);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, -f.r);
        ctx.moveTo(0, -f.r * 0.55);
        ctx.lineTo(-f.r * 0.28, -f.r * 0.8);
        ctx.moveTo(0, -f.r * 0.55);
        ctx.lineTo(f.r * 0.28, -f.r * 0.8);
        ctx.stroke();
      }
      ctx.restore();
    };

    const paint = (dense: number) => {
      ctx.clearRect(0, 0, w, h);
      const n = Math.round(flakes.length * dense);
      for (let i = 0; i < n; i++) {
        const f = flakes[i];
        if (!f) continue;
        // halki neeli parchhai -> safed flake light background pe bhi dikhe
        ctx.shadowColor = "rgba(40,80,130,0.35)";
        ctx.shadowBlur = f.kind === 0 ? 2 : 4;
        if (f.kind === 2) {
          ctx.strokeStyle = `rgba(255,255,255,${f.o})`;
          crystal(f);
        } else {
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          if (f.kind === 1) {
            const g = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r);
            g.addColorStop(0, `rgba(255,255,255,${f.o})`);
            g.addColorStop(1, `rgba(235,244,255,${f.o * 0.55})`);
            ctx.fillStyle = g;
          } else {
            ctx.fillStyle = `rgba(255,255,255,${f.o})`;
          }
          ctx.fill();
        }
      }
    };

    const onMove = (e: PointerEvent) => {
      windTarget = (e.clientX / w - 0.5) * 1.4;
    };

    const draw = () => {
      raf = requestAnimationFrame(draw);
      if (document.hidden) return;
      // hero me poori barf, neeche scroll pe 45% (khatam nahi hoti)
      const dense = 0.45 + 0.55 * Math.max(0, 1 - window.scrollY / h);
      t += 0.01;
      wind += (windTarget - wind) * 0.02;
      for (const f of flakes) {
        f.y += f.s;
        f.x += Math.sin(t + f.d) * (0.3 + f.z * 0.4) + wind * (0.3 + f.z);
        f.rot += f.vr;
        if (f.y > h + 20) Object.assign(f, make(true));
        if (f.x > w + 20) f.x = -20;
        if (f.x < -20) f.x = w + 20;
      }
      paint(dense);
    };

    resize();
    if (reduce) {
      paint(0.5); // "reduce motion": halki ruki hui barf, koi movement nahi
    } else {
      draw();
      window.addEventListener("pointermove", onMove, { passive: true });
    }
    const onResize = () => {
      resize();
      if (reduce) paint(0.5);
    };
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[99]" />;
}
