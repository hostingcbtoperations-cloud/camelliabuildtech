"use client";

/* Motion helpers: koi CSS file / @keyframes nahi chahiye.
   Custom animation browser ke Web Animations API (el.animate) se chalti hai.
   "Reduce motion" on ho to sab animation skip. */

import { useEffect, useState } from "react";
import { PROMO } from "@/lib/content/promo";

export const EASE = "cubic-bezier(0.16, 1, 0.3, 1)";
export const SPRING = "cubic-bezier(0.34, 1.56, 0.64, 1)";

export const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function play(el: Element | null | undefined, frames: Keyframe[], opts: KeyframeAnimationOptions) {
  if (!el || reducedMotion() || typeof el.animate !== "function") return null;
  return el.animate(frames, opts);
}

/** Confetti burst: (x, y) screen point se rang-birange tukde udte hain */
export function confetti(host: HTMLElement, x: number, y: number, count = 56) {
  if (reducedMotion()) return;
  const colors = ["#d61f2c", "#fbbf24", "#16a34a", "#ffffff", "#38bdf8", "#f472b6"];
  for (let i = 0; i < count; i++) {
    const p = document.createElement("span");
    const size = 6 + Math.random() * 7;
    const round = Math.random() > 0.6;
    p.style.cssText = `position:absolute;left:${x}px;top:${y}px;width:${size}px;height:${round ? size : size * 0.45}px;background:${colors[i % colors.length]};border-radius:${round ? "999px" : "2px"};pointer-events:none;`;
    host.appendChild(p);
    const a = Math.random() * Math.PI * 2;
    const d = 110 + Math.random() * 190;
    const dx = Math.cos(a) * d;
    const dy = Math.sin(a) * d - 80;
    const spin = Math.random() * 900 - 450;
    const anim = p.animate(
      [
        { transform: "translate(-50%,-50%) translate(0,0) rotate(0deg) scale(.4)", opacity: 1 },
        { transform: `translate(-50%,-50%) translate(${dx}px,${dy}px) rotate(${spin}deg) scale(1)`, opacity: 1, offset: 0.55 },
        { transform: `translate(-50%,-50%) translate(${dx * 1.15}px,${dy + 220}px) rotate(${spin * 2}deg) scale(.9)`, opacity: 0 },
      ],
      { duration: 1500 + Math.random() * 800, easing: "cubic-bezier(.2,.7,.3,1)", fill: "forwards" },
    );
    anim.onfinish = () => p.remove();
  }
}

/** Offer khatam hone me kitna time bacha (ms). Mount se pehle null (hydration safe). */
export function useCountdown(stepMs = 1000) {
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    const end = Date.parse(PROMO.end);
    const tick = () => setLeft(Math.max(0, end - Date.now()));
    tick();
    const t = setInterval(tick, stepMs);
    return () => clearInterval(t);
  }, [stepMs]);
  return left;
}

export const splitTime = (ms: number) => ({
  d: Math.floor(ms / 864e5),
  h: Math.floor(ms / 36e5) % 24,
  m: Math.floor(ms / 6e4) % 60,
  s: Math.floor(ms / 1e3) % 60,
});

export const pad = (n: number) => String(n).padStart(2, "0");

/* ---------------------------------------------------------------- */
/*  Spark: chamakti chingari "from" se "to" tak curve me udti hai,   */
/*  peeche chhoti chingariyon ki poonch. Pahunchne pe flash + done() */
/* ---------------------------------------------------------------- */
type Pt = [number, number];
const qpt = (a: Pt, b: Pt, c: Pt, t: number): Pt => [
  (1 - t) ** 2 * a[0] + 2 * (1 - t) * t * b[0] + t * t * c[0],
  (1 - t) ** 2 * a[1] + 2 * (1 - t) * t * b[1] + t * t * c[1],
];

export function spark(host: HTMLElement, from: Pt, to: Pt, done: () => void) {
  if (reducedMotion()) return done();
  const mid: Pt = [(from[0] + to[0]) / 2, Math.min(from[1], to[1]) - 140];
  const frames = Array.from({ length: 16 }, (_, i) => {
    const [x, y] = qpt(from, mid, to, i / 15);
    return { transform: `translate(${x}px,${y}px) translate(-50%,-50%)` };
  });
  for (let k = 0; k < 10; k++) {
    const el = document.createElement("span");
    const head = k === 0;
    const s = head ? 16 : Math.max(3, 10 - k);
    el.style.cssText = `position:absolute;left:0;top:0;width:${s}px;height:${s}px;border-radius:999px;background:${head ? "#fffbe8" : "#ffd166"};box-shadow:0 0 ${head ? 26 : 10}px ${head ? 9 : 3}px rgba(255,209,102,${head ? 0.95 : 0.6});opacity:${1 - k * 0.085};pointer-events:none;`;
    host.appendChild(el);
    const a = el.animate(frames, { duration: 850, delay: k * 26, easing: "cubic-bezier(.45,0,.2,1)", fill: "both" });
    a.onfinish = () => {
      el.remove();
      if (!head) return;
      // star pe flash ring
      const ring = document.createElement("span");
      ring.style.cssText = `position:absolute;left:${to[0]}px;top:${to[1]}px;width:24px;height:24px;border-radius:999px;border:2px solid #ffd166;box-shadow:0 0 30px 10px rgba(255,209,102,.6);pointer-events:none;`;
      host.appendChild(ring);
      ring.animate(
        [
          { transform: "translate(-50%,-50%) scale(.3)", opacity: 1 },
          { transform: "translate(-50%,-50%) scale(5)", opacity: 0 },
        ],
        { duration: 700, easing: "cubic-bezier(.16,1,.3,1)" },
      ).onfinish = () => ring.remove();
      done();
    };
  }
}
