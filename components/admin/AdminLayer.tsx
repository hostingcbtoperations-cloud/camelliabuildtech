"use client";

import { useEffect, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Full-screen layer for the admin (covers the public site's Header/Footer).
 * - Locks the page behind it.
 * - `data-lenis-prevent`: smooth-scroll libraries (Lenis) leave the mouse wheel alone here.
 */
export default function AdminLayer({ className, children }: { className?: string; children: ReactNode }) {
  useEffect(() => {
    const html = document.documentElement;
    const prev = [html.style.overflow, document.body.style.overflow];
    html.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    return () => {
      html.style.overflow = prev[0] ?? "";
      document.body.style.overflow = prev[1] ?? "";
    };
  }, []);

  return (
    <div data-lenis-prevent className={cn("fixed inset-0 z-[999]", className)}>
      {children}
    </div>
  );
}
