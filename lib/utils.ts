import { clsx, type ClassValue } from "clsx";

/** classNames jodne ke liye: cn("a", isOn && "b") */
export const cn = (...inputs: ClassValue[]) => clsx(inputs);

/** 1 -> "01" */
export const pad2 = (n: number) => String(n).padStart(2, "0");

/** wrap-around index: wrap(-1, 4) === 3 */
export const wrap = (i: number, total: number) => ((i % total) + total) % total;

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"] as const;

/** "2026-11-17" -> "Nov 17, 2026" (server aur browser dono pe same) */
export function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return `${MONTHS[(m ?? 1) - 1]} ${d}, ${y}`;
}

/** Desktop breakpoint (purani site ka >991px) */
export const DESKTOP_QUERY = "(min-width: 992px)";
export const isDesktop = () => typeof window !== "undefined" && window.matchMedia(DESKTOP_QUERY).matches;
