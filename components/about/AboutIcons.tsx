import type { ReactNode } from "react";
import type { ValueIcon } from "@/lib/content/about";

const Stroke = ({ size, children }: { size: number; children: ReactNode }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);



const valuePaths: Record<ValueIcon, ReactNode> = {
  rocket: (
    <>
      <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
      <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
      <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
      <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
    </>
  ),
  shield: (
    <>
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  award: (
    <>
      <circle cx="12" cy="8" r="6" />
      <path d="M15.48 12.89 17 22l-5-3-5 3 1.52-9.11" />
    </>
  ),
  hardhat: (
    <>
      <path d="M2 18a1 1 0 0 0 1 1h18a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v2z" />
      <path d="M10 10V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5" />
      <path d="M4 15v-3a6 6 0 0 1 6-6" />
      <path d="M14 6a6 6 0 0 1 6 6v3" />
    </>
  ),
};

export const ValueIconSvg = ({ name }: { name: ValueIcon }) => <Stroke size={48}>{valuePaths[name]}</Stroke>;

export const BookmarkIcon = () => (
  <svg viewBox="0 0 14 15" width="14" height="15" aria-hidden="true">
    <path d="M0 0h14v15l-7-4.5L0 15z" fill="currentColor" />
  </svg>
);

export const StarIcon = () => (
  <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true">
    <path fill="currentColor" d="M12 2.5l2.94 6.1 6.56.92-4.8 4.6 1.18 6.58L12 17.6l-5.88 3.1 1.18-6.58-4.8-4.6 6.56-.92z" />
  </svg>
);

/** Testimonial card ke upar wale bade white quote marks */
export const BigQuote = () => (
  <svg viewBox="0 0 170 100" width="170" height="100" aria-hidden="true">
    <path d="M0 0h28l38 44v56L0 32zM52 0h28l38 44v56L52 32z" fill="#fff" />
    <path d="M170 0h-28l-38 44v56l66-68z" fill="#fff" />
  </svg>
);

/** Camellia emblem jaisa simple logo mark (dummy) */
export const EmblemMark = () => (
  <svg viewBox="0 0 40 40" width="38" height="38" aria-hidden="true">
    <path d="M20 3 35 11.5v17L20 37 5 28.5v-17z" fill="none" stroke="#fff" strokeWidth="3" />
    <path d="M20 12a8 8 0 1 0 6.9 12" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" />
    <circle cx="20" cy="20" r="2.6" fill="#fff" />
  </svg>
);
