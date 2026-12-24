import type { CSSProperties, ReactNode } from "react";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";

// Uses the site's own colors from globals.css; the second value is a fallback.
const theme = {
  "--cb-blue": "var(--color-brand, #0295f4)",
  "--cb-blue-text": "#0069b4", // darker, so small text stays readable
  "--cb-blue-deep": "#0b4f8c", // tint over photos on hover
  "--cb-accent": "var(--color-accent, #3d8fea)",
  // Section backgrounds, used in turn. Cards are white with a thin edge.
  "--cb-bg": "#fdfcf8",
  "--cb-bg-alt": "#f4f5f0",
  "--cb-edge": "#e4e5dd",
  // Line drawings: outline, building fill, darker fill, far buildings
  "--art-line": "#0b5ea6",
  "--art-fill": "#eaf4fc",
  "--art-mid": "#a9d6f8",
  "--art-back": "#d3e7f6",
  // The header sits on top of the page; this keeps content clear of it.
  "--cb-header": "var(--header-h, 80px)",
} as CSSProperties;

// Same movements, timing and easing as the home page.
const motion = `
@media (prefers-reduced-motion: no-preference) and (scripting: enabled) {
  .cb-line { -webkit-mask-image: linear-gradient(90deg,#000 45%,transparent 55%); mask-image: linear-gradient(90deg,#000 45%,transparent 55%); -webkit-mask-size: 230% 100%; mask-size: 230% 100% }
  .cb-now .cb-line, .cb-view[data-in] .cb-line { animation: cb-line 1.1s cubic-bezier(.215,.61,.355,1) both; animation-delay: var(--d,0ms) }
  .cb-now .cb-up, .cb-view[data-in] .cb-up { animation: cb-up .8s cubic-bezier(.215,.61,.355,1) both; animation-delay: var(--d,0ms) }
  .cb-view[data-in] .cb-side { animation: cb-side 1.2s cubic-bezier(.215,.61,.355,1) both; animation-delay: var(--d,0ms) }
  .cb-view:not([data-in]) :is(.cb-line,.cb-up,.cb-side) { opacity: 0 }
  .cb-bar { transform-origin: 0 50% }
  .cb-view[data-in] .cb-bar { animation: cb-bar 1.4s cubic-bezier(.215,.61,.355,1) both; animation-delay: var(--d,0ms) }
  /* Drawings: lines draw themselves, then the fill appears */
  .cb-now .cb-draw :is(path,rect,circle), .cb-view[data-in] .cb-draw :is(path,rect,circle) { animation: cb-draw 2.6s cubic-bezier(.4,.1,.2,1) backwards; animation-delay: inherit }
  .cb-view:not([data-in]) .cb-draw { opacity: 0 }
  ${Array.from({ length: 24 }, (_, i) => `.cb-draw > :nth-child(${i + 1}), .cb-draw > svg > :nth-child(${i + 1}) { animation-delay: ${i * 90}ms }`).join("\n  ")}
  .cb-zoom { animation: cb-zoom 12s cubic-bezier(.2,.6,.3,1) both }
  .cb-sheet { animation: cb-sheet 1.1s cubic-bezier(.16,1,.3,1) both }
  .cb-trolley { animation: cb-trolley 9s ease-in-out infinite alternate }
  .cb-marquee { animation: cb-marquee 60s linear infinite }
  .cb-float { animation: cb-float 7s ease-in-out infinite alternate }
  @supports (animation-timeline: scroll()) {
    .cb-leave { animation: cb-leave linear both; animation-timeline: scroll(); animation-range: 0 100vh }
  }
  .cb-swing { transform-origin: 50% 0; animation: cb-swing 4s ease-in-out infinite }
}
@keyframes cb-line { 0% { opacity: 0; transform: translateX(-24px); -webkit-mask-position: 100% 0; mask-position: 100% 0 } 15% { opacity: 1 } 100% { opacity: 1; transform: none; -webkit-mask-position: 0 0; mask-position: 0 0 } }
@keyframes cb-up { from { opacity: 0; transform: translateY(60px) } }
@keyframes cb-side { from { opacity: 0; transform: translate3d(150px,0,0) } }
@keyframes cb-bar { from { transform: scaleX(0) } }
@keyframes cb-draw { from { stroke-dasharray: 1400; stroke-dashoffset: 1400; fill-opacity: 0 } 60% { fill-opacity: 0 } to { stroke-dasharray: 1400; stroke-dashoffset: 0 } }
@keyframes cb-zoom { from { transform: scale(1.12) } }
@keyframes cb-sheet { from { transform: translateX(-40%) } }
@keyframes cb-trolley { 0%,8% { transform: translateX(-40px) } 92%,100% { transform: translateX(86px) } }
@keyframes cb-marquee { to { transform: translateX(-50%) } }
@keyframes cb-float { from { transform: translateY(-10px) } to { transform: translateY(10px) } }
@keyframes cb-leave { to { transform: translateY(90px) } }
@keyframes cb-swing { 0%,100% { transform: rotate(-4deg) } 50% { transform: rotate(4deg) } }
`;

// Header and Footer live here, so do not add them again inside the pages.
export default function LocationsLayout({ children }: { children: ReactNode }) {
  return (
    <div style={theme}>
      <style dangerouslySetInnerHTML={{ __html: motion }} />
      <Header />
      {children}
      <Footer />
    </div>
  );
}
