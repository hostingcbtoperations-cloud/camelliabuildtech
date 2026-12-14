import { ArrowUpRight } from "@/components/ui/Icons";

const SIZE = 184;
const R = 64; // text circle radius
const CIRC = 2 * Math.PI * R;

/** Gol ghoomta text badge ("WE BUILD THE FUTURE •") beech me arrow */
export default function RotatingBadge({ text, href = "#" }: { text: string; href?: string }) {
  const c = SIZE / 2;
  return (
    <a href={href} aria-label={text} className="group relative grid size-[184px] shrink-0 place-items-center rounded-full border-[1.5px] border-slate-900">
      <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="absolute inset-0 size-full animate-[spin_22s_linear_infinite]" aria-hidden="true">
        <defs>
          <path id="about-badge-circle" d={`M ${c},${c - R} a ${R},${R} 0 1,1 0,${2 * R} a ${R},${R} 0 1,1 0,-${2 * R}`} />
        </defs>
        <text className="fill-slate-900 text-[11px] font-bold uppercase">
          <textPath href="#about-badge-circle" textLength={CIRC - 4} lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </svg>
      <span className="text-brand transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
        <ArrowUpRight size={24} strokeWidth={2.2} />
      </span>
    </a>
  );
}
