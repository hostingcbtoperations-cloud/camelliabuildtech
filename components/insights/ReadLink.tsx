import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** "Read More ↗" style link */
export function ReadLink({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  return (
    <a
      href={href}
      className={cn("inline-flex items-center gap-[7px] text-sm font-bold text-ink transition-all duration-250 hover:gap-[11px] hover:text-brand", className)}
    >
      {children}
    </a>
  );
}
