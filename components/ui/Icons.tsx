import type { ReactNode, SVGProps } from "react";
import type { ServiceIconName, SocialName } from "@/types/content";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

const Stroke = ({ size = 16, strokeWidth = 2, children, ...rest }: IconProps & { children: ReactNode }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    {...rest}
  >
    {children}
  </svg>
);

export const ArrowUpRight = ({ size = 12, strokeWidth = 1.8, ...p }: IconProps) => (
  <Stroke size={size} strokeWidth={strokeWidth} {...p}>
    <path d="M7 17L17 7M9 7h8v8" />
  </Stroke>
);

export const ChevronDown = ({ size = 14, ...p }: IconProps) => (
  <Stroke size={size} {...p}>
    <path d="M6 9l6 6 6-6" />
  </Stroke>
);

export const ChevronLeft = (p: IconProps) => (
  <Stroke size={18} {...p}>
    <path d="m15 18-6-6 6-6" />
  </Stroke>
);

export const ChevronRight = (p: IconProps) => (
  <Stroke size={18} {...p}>
    <path d="m9 18 6-6-6-6" />
  </Stroke>
);

export const ArrowLeft = (p: IconProps) => (
  <Stroke size={18} {...p}>
    <path d="M19 12H5M11 5l-7 7 7 7" />
  </Stroke>
);

export const ArrowRight = (p: IconProps) => (
  <Stroke size={18} {...p}>
    <path d="M5 12h14M13 5l7 7-7 7" />
  </Stroke>
);

export const ArrowUp = (p: IconProps) => (
  <Stroke size={16} {...p}>
    <path d="M12 19V5M5 12l7-7 7 7" />
  </Stroke>
);

export const SearchIcon = (p: IconProps) => (
  <Stroke size={15} {...p}>
    <circle cx="11" cy="11" r="7" />
    <path d="M20 20l-3.5-3.5" />
  </Stroke>
);

export const ClockIcon = (p: IconProps) => (
  <Stroke size={12} {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </Stroke>
);

export const UserIcon = (p: IconProps) => (
  <Stroke size={13} {...p}>
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21c0-4 4-6 8-6s8 2 8 6" />
  </Stroke>
);

export const ChatIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
    <path fill="#0a95ff" d="M12 3C6.8 3 3 6.6 3 11c0 2.3 1 4.3 2.7 5.8L5 21l4.2-2c.9.2 1.8.3 2.8.3 5.2 0 9-3.6 9-8.3S17.2 3 12 3z" />
    <circle cx="8.5" cy="11.3" r="1.2" fill="#fff" />
    <circle cx="12" cy="11.3" r="1.2" fill="#fff" />
    <circle cx="15.5" cy="11.3" r="1.2" fill="#fff" />
  </svg>
);

export const QuoteMark = () => (
  <svg viewBox="0 0 26 17" width="26" height="17" aria-hidden="true" className="block">
    <path d="M7 0h8.5L11.5 17H3zM17.5 0H26l-4 17h-8.5z" fill="#3d8fea" />
  </svg>
);

/* ----- Services ----- */
const servicePaths: Record<ServiceIconName, ReactNode> = {
  bim: <path d="M3 21h18M5 21V9l5-3v15M10 21V4l9 4v13M13 10h3M13 14h3M13 18h3M7 12h1M7 16h1" />,
  scan: <path d="M4 9V5h4M16 5h4v4M20 15v4h-4M8 19H4v-4" />,
  cad: (
    <>
      <circle cx="12" cy="4.5" r="1.6" />
      <path d="M11 6L5 20M13 6l6 14M8.5 14h7" />
    </>
  ),
  render: <path d="M10 4l1.8 4.7L16.5 10.5l-4.7 1.8L10 17l-1.8-4.7L3.5 10.5l4.7-1.8zM18 3v4M16 5h4M5 19.5a1.5 1.5 0 100-.01" />,
};

export const ServiceIcon = ({ name }: { name: ServiceIconName }) => (
  <Stroke size={name === "render" ? 18 : 16} strokeWidth={1.8}>
    {servicePaths[name]}
  </Stroke>
);

/* ----- Socials ----- */
const socialIcons: Record<SocialName, ReactNode> = {
  facebook: (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.5 2 2 6.5 2 12c0 5 3.7 9.1 8.4 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.3v7C18.3 21.1 22 17 22 12c0-5.5-4.5-10-10-10z" />
    </svg>
  ),
  instagram: (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  ),
  x: (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
      <path d="M18.2 2.5h3.3l-7.2 8.3 8.5 11.2h-6.7l-5.2-6.8-6 6.8H1.6l7.7-8.9L1.2 2.5H8l4.7 6.2 5.5-6.2zm-1.2 17.5h1.8L7 4.4H5l12 15.6z" />
    </svg>
  ),
  linkedin: (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
      <path d="M4.98 3.5a2.5 2.5 0 11-.02 5 2.5 2.5 0 01.02-5zM3 9.75h4V21H3V9.75zM9.5 9.75h3.8v1.6h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.2c0-1.25-.02-2.85-1.74-2.85-1.74 0-2 1.36-2 2.76V21h-4V9.75z" />
    </svg>
  ),
};

export const SocialIcon = ({ name }: { name: SocialName }) => socialIcons[name];

export const GoogleIcon = () => (
  <svg viewBox="0 0 48 48" width="12" height="12" aria-hidden="true">
    <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z" />
    <path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.6 5.9c4.4-4.1 7-10.1 7-17.6z" />
    <path fill="#FBBC05" d="M10.5 28.7A14.5 14.5 0 019.5 24c0-1.6.3-3.2.8-4.7l-7.9-6.1A24 24 0 000 24c0 3.9.9 7.5 2.6 10.8l7.9-6.1z" />
    <path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.6-5.9c-2.1 1.4-4.9 2.3-8.3 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z" />
  </svg>
);
