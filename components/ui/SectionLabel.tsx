"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { TAG_BOX, TAG_TEXT } from "@/components/ui/SectionTag";

/* ---------------------------------------------------------------------------
   SectionLabel — Adeco "OUR FOCUS" jaisa label (screen pe aate hi left se aata hai)
   Styling SectionTag.tsx ke TAG_BOX / TAG_TEXT se — dono ka look same.
   Koi inline style, <style> tag ya CSS file nahi.

   Use:
     <SectionLabel>Our Focus</SectionLabel>                        // 29px (default)
     <SectionLabel className="mb-0">About Us</SectionLabel>        // margin hatana
     <SectionLabel className="bg-[#d84346]">News</SectionLabel>    // dusra color
     <SectionLabel animate={false}>News</SectionLabel>             // bina animation
     <SectionLabel align="center">Find Your Answers</SectionLabel> // beech me
     <SectionLabel large>How We Work</SectionLabel>                // 35px
     <SectionLabel delay={0.2}>...</SectionLabel>                  // 0.2s baad
--------------------------------------------------------------------------- */

type Props = {
  children: ReactNode;
  className?: string;
  /** screen pe aate hi left se fade-in (default: true) */
  animate?: boolean;
  /** animation kitni der baad (seconds) */
  delay?: number;
  /** large: 35px (padding 3px 20px 5px). Default: 29px */
  large?: boolean;
  /** @deprecated ab default hi 29px hai — purane code ke liye */
  compact?: boolean;
  /** "start" (default): left me. "center": beech me */
  align?: "start" | "center";
};

export default function SectionLabel({
  children,
  className,
  animate = true,
  delay = 0,
  large = false,
  align = "start",
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(!animate);

  useEffect(() => {
    if (!animate) return;
    const el = ref.current;
    if (!el) return;
    // delay: badalne wali value Tailwind class nahi ban sakti, isliye element pe seedha
    el.style.transitionDelay = delay ? `${delay}s` : "";
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setOn(true);
          io.disconnect(); // sirf ek baar
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [animate, delay]);

  return (
    <div
      ref={ref}
      className={cn(
        TAG_BOX,
        "mb-[30px]",
        large && "h-[35px] pt-[3px] pb-[5px]",
        align === "center" ? "mx-auto self-center" : "self-start",
        // animation: left (-60px) se fade-in, 0.75s
        animate && "transition-[opacity,transform] duration-[750ms] ease-[cubic-bezier(0.215,0.61,0.355,1)]",
        animate && (on ? "translate-x-0 opacity-100" : "-translate-x-[60px] opacity-0"),
        "motion-reduce:translate-x-0 motion-reduce:opacity-100 motion-reduce:transition-none",
        className,
      )}
    >
      <span className={TAG_TEXT} style={{fontWeight:"600"}}>{children}</span>
    </div>
  );
}