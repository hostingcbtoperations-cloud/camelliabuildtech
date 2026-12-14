"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** Renders nothing on /admin pages — keeps tracking codes out of the admin panel. */
export default function NotOnAdmin({ children }: { children: ReactNode }) {
  const path = usePathname();
  if (path?.startsWith("/admin")) return null;
  return <>{children}</>;
}
