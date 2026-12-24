import type { ReactNode } from "react";
import Button from "@/components/ui/Button";

// Sizes, spacing and heading styles copied from the home page.
export const WRAP = "relative z-1 mx-auto w-full max-w-[1920px] px-[var(--pad-x,20px)]";
export const SECTION = "py-[clamp(64px,8vw,150px)]";
export const H2 =
  "m-0 text-[clamp(38px,6.2vw,80px)] leading-[1] font-bold tracking-[-0.055em] text-balance text-black";
export const BODY = "text-[clamp(16px,1.6vw,22px)] leading-[1.5] tracking-[-0.02em] text-[#454545]";

/** Cut corners used by the labels and number badges. */
export const cut = (px: number) =>
  `polygon(0 0,calc(100% - ${px}px) 0,100% ${px}px,100% 100%,${px}px 100%,0 calc(100% - ${px}px))`;

export function ArrowUpRight({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" className={className} aria-hidden="true">
      <path d="M4 12 12 4M5.5 4H12v6.5" />
    </svg>
  );
}

const EASE = "ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none";

/** Photo that slides up over a card on hover, under a blue tint. If the photo is missing, plain blue shows. */
export function HoverPhoto({ src }: { src?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`absolute inset-0 -z-1 overflow-hidden bg-[var(--cb-blue-deep)] transition-[clip-path] duration-700 [clip-path:inset(100%_0_0_0)] group-hover:[clip-path:inset(0)] ${EASE}`}
    >
      {src && (
        <span
          className={`absolute inset-0 scale-125 bg-cover bg-center opacity-45 transition-transform duration-[1400ms] group-hover:scale-100 ${EASE}`}
          style={{ backgroundImage: `url(${JSON.stringify(src)})` }}
        />
      )}
    </span>
  );
}

/** Splits a short title over two lines, as evenly as possible. */
export function twoLines(title = ""): [string, string] {
  const words = title.split(" ");
  if (words.length < 2) return [title, ""];
  let best = 1;
  const width = (i: number) => Math.max(words.slice(0, i).join(" ").length, words.slice(i).join(" ").length);
  for (let i = 2; i < words.length; i++) if (width(i) < width(best)) best = i;
  return [words.slice(0, best).join(" "), words.slice(best).join(" ")];
}

/** Photo card with the place name on the button. Used for countries, states and cities. */
export function PlaceCard({
  picture,
  name,
  text,
  href,
  small = false,
}: {
  picture: ReactNode;
  name: string;
  /** Short line above the button. Leave empty to show only the button. */
  text?: string;
  href: string;
  /** No longer shown: the button carries the place name. */
  button?: string;
  small?: boolean;
}) {
  return (
    <>
      <span className={`absolute inset-0 transition-transform duration-[1400ms] group-hover:scale-[1.08] ${EASE}`}>{picture}</span>
      <span className="absolute inset-0 bg-[var(--cb-blue-deep)] opacity-0 transition-opacity duration-500 group-hover:opacity-45" />
      <div className={`relative mt-auto transition-transform duration-500 group-hover:-translate-y-2 ${EASE} ${small ? "mx-2 mb-2 sm:mx-3 sm:mb-3" : "mx-3 mb-3"}`}>
        {text && (
          <p className={`m-0 bg-[#ffffff] tracking-[-0.02em] text-[#454545] ${small ? "px-[26px] py-2.5 text-[15px] leading-[1.35]" : "px-[26px] py-4 text-[17px] leading-[1.4]"}`}>{text}</p>
        )}
        {/* Full width: the name side grows, the arrow box stays at the right */}
        <Button href={href} variant="brand" className={`w-full [&>span:first-child]:flex-1 ${small ? "text-[17px]" : "text-[20px]"}`}>{name}</Button>
      </div>
    </>
  );
}

export const PLACE_CARD =
  "group relative isolate flex h-full flex-col overflow-hidden bg-[#ffffff] shadow-[0_0_0_1px_var(--cb-edge)]";