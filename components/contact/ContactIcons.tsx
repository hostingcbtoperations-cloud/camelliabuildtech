import type { ReactNode } from "react";
import type { ContactIconName } from "@/lib/content/contact";

const paths: Record<ContactIconName, ReactNode> = {
  phone: (
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </>
  ),
  mail: (
    <>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-10 6L2 7" />
    </>
  ),
};

export const ContactIcon = ({ name }: { name: ContactIconName }) => (
  <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {paths[name]}
  </svg>
);

/** Form card ke top-right me halke white triangles */
export const TrianglePattern = () => (
  <svg viewBox="0 0 102 102" width="102" height="102" aria-hidden="true" className="fill-white/35">
    <path d="M18 0h24v24z" />
    <path d="M78 0h24v24z" />
    <path d="M42 30v24L18 30z" />
    <path d="M102 30v24L78 30z" />
    <path d="M0 78l24-24v24z" />
    <path d="M60 78l24-24v24z" />
    <path d="M18 78h24v24z" />
    <path d="M78 78h24v24z" />
  </svg>
);
