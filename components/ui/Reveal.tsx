"use client";

import type { CSSProperties, ReactNode } from "react";
import { useInView } from "@/hooks/useInView";
import { useCountUp } from "@/hooks/useCountUp";
import { cn } from "@/lib/utils";

interface RevealProps {
  className?: string;
  style?: CSSProperties;
  /** stagger delay (ms) */
  delay?: number;
  /** children function ho to `inView` milta hai (count-up ke liye) */
  children: ReactNode | ((inView: boolean) => ReactNode);
}

/** Scroll pe fade-up hone wala wrapper */
export function Reveal({ className, style, delay = 0, children }: RevealProps) {
  const [ref, inView] = useInView<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={cn("reveal", inView && "is-in", className)}
      style={{ ...style, transitionDelay: inView && delay ? `${delay}ms` : undefined }}
    >
      {typeof children === "function" ? children(inView) : children}
    </div>
  );
}

/** Number jo 0 se target tak count hota hai */
export function CountUp({ target, start }: { target: number; start: boolean }) {
  const value = useCountUp(target, start);
  return <span>{value}</span>;
}
