import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/* ---------------------------------------------------------------------------
   Section label ki saari styling yahin (Tailwind classes) — koi CSS file nahi.
   SectionLabel bhi yahi 2 constant import karta hai, isliye dono same dikhte hain.

   Note: font family `font-[family-name:...]` se di hai. Sirf `font-['Switzer'...]`
   likhne pe tailwind-merge (cn) use font-WEIGHT samajh leta hai aur
   font-semibold ko hata deta tha -> yahi override wali problem thi.
--------------------------------------------------------------------------- */

/** box: 29px | padding 0 20px 2px | 18px / 27px / -0.18px | 10px kate corners */
export const TAG_BOX = cn(
  "block box-border w-fit h-[29px] whitespace-nowrap px-5 pt-0 pb-[2px]",
  "bg-brand text-white",
  "font-[family-name:'Switzer',Helvetica,Arial,sans-serif] text-[18px] leading-[27px] tracking-[-0.18px]",
  "[clip-path:polygon(0_0,calc(100%-10px)_0,100%_10px,100%_100%,10px_100%,0_calc(100%-10px))]",
);

/** andar ka text: 14px / 700 / 14px / -0.28px / uppercase (inline rehna zaroori) */
export const TAG_TEXT = "inline text-[14px] leading-[14px]  tracking-[-0.28px] uppercase";

const variants = {
  /** default section tag (Our Focus, How We Work, FAQ ...) */
  brand: "bg-brand",
  /** News section */
  accent: "bg-accent",
  /** Insights page top */
  compact: "bg-brand",
} as const;

interface SectionTagProps {
  children: ReactNode;
  variant?: keyof typeof variants;
  className?: string;
}

/** Chhota label jiske corners kate hue hain (bina animation) */
export function SectionTag({ children, variant = "brand", className }: SectionTagProps) {
  return (
    <span className={cn(TAG_BOX, "inline-block", variants[variant], className)}>
      <span className={TAG_TEXT} style={{fontWeight:"600"}}>{children}</span>
    </span>
  );
}