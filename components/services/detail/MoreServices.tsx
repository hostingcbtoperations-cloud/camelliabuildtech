import Link from "next/link";
import type { Link as NavLink } from "@/types/content";
import { cn, pad2 } from "@/lib/utils";

const font =
  "font-['Switzer',HelveticaNeue-Light,'Helvetica_Neue_Light','Helvetica_Neue',Helvetica,Arial,sans-serif]";

const INDIGO = "#273862";

/* Service text (number + naam): 16px / 600 / line-height 24px / -0.18px / break-word */
const itemText =
  "text-[16px] leading-[24px] font-semibold tracking-[-0.18px] normal-case whitespace-normal break-words";

const ArrowUR = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className="size-full"
  >
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

const ArrowR = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className="size-full"
  >
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export default function MoreServices({
  items,
  current,
}: {
  items: NavLink[];
  current: string;
}) {
  // Remove duplicate service URLs
  const uniqueItems = items.filter(
    (item, index, array) =>
      array.findIndex((s) => s.href === item.href) === index,
  );

  return (
    <aside
      style={{ backgroundColor: INDIGO }}
      className={cn(
        font,
        "sticky top-[calc(var(--header-h)+30px)] flex flex-col gap-0 p-[clamp(24px,2.8vw,40px)] text-[16px] leading-[24px] tracking-[-0.18px] text-white max-md:static max-md:mt-14",
      )}
    >
      {/* Heading: 28px / 700 / line-height 1 / -0.04em / margin 0 / padding 0 (sab screen pe same) */}
      <h2 className="m-0 p-0 text-[28px] leading-[1] font-bold tracking-[-0.04em] normal-case whitespace-normal text-[#ffffff]">
        More Services
      </h2>

      <ul className="mt-[clamp(20px,2vw,30px)]">
        {uniqueItems.map((s, i) => {
          const on = s.href === current;
          const next = uniqueItems[i + 1];

          const line =
            !on &&
            next?.href !== current &&
            i < uniqueItems.length - 1;

          return (
            <li
              key={s.href}
              className={cn(line && "border-b border-white/15")}
            >
              <Link prefetch={false}
                href={s.href}
                aria-current={on ? "page" : undefined}
                className={cn(
                  "group flex min-h-[72px] items-center gap-[clamp(14px,1.6vw,24px)] px-[clamp(14px,1.4vw,20px)] py-[clamp(14px,1.2vw,18px)] transition-colors duration-300",
                  on
                    ? "bg-brand text-white"
                    : "text-white/50 hover:text-white",
                )}
              >
                {/* Number */}
                <span className={cn("w-[clamp(28px,2.2vw,36px)] shrink-0 tabular-nums", itemText)}>
                  {pad2(i + 1)}.
                </span>

                {/* Service name: 16px / 600 / 24px / -0.18px */}
                <span className={cn("block min-w-0 flex-1", itemText)}>
                  {s.label}
                </span>

                {/* Arrow */}
                <span
                  className={cn(
                    "block size-[20px] shrink-0 transition-transform duration-300",
                    !on &&
                      "group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
                  )}
                >
                  {on ? <ArrowR /> : <ArrowUR />}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}