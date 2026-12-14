"use client";

import { Fragment, type ElementType } from "react";
import { useInView } from "@/hooks/useInView";
import { cn } from "@/lib/utils";

interface SplitRevealProps {
  text: string;
  as?: ElementType;
  className?: string;
  /** har letter ke beech delay (ms) */
  stagger?: number;
  /** letter shuru me kis color se aata hai (final color className se) */
  fromClassName?: string;
}

/** Heading jiske letters ek-ek karke neeche se fade-in hote hain */
export default function SplitReveal({ text, as: Tag = "h2", className, stagger = 22, fromClassName = "text-slate-300" }: SplitRevealProps) {
  const [ref, inView] = useInView<HTMLElement>(0.3);
  let i = 0;

  return (
    <Tag ref={ref} aria-label={text} className={className}>
      {text.split(" ").map((word, w, words) => (
        <Fragment key={w}>
        <span aria-hidden="true" className="inline-block whitespace-nowrap text-center">
          {[...word].map((ch) => {
            const delay = i++ * stagger;
            return (
              <span
                key={delay}
                style={{ transitionDelay: inView ? `${delay}ms` : "0ms" }}
                className={cn(
                  "inline-block transition-[opacity,transform,color] duration-600 ease-out",
                  inView ? "translate-y-0 opacity-100" : cn("translate-y-[0.35em] opacity-0", fromClassName),
                )}
              >
                {ch}
              </span>
            );
          })}
        </span>
        {/* words ke beech normal space taaki line wrap ho sake */}
        {w < words.length - 1 && " "}
        </Fragment>
      ))}
    </Tag>
  );
}
