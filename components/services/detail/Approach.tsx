import type { ReactNode } from "react";
import type { DetailService } from "@/lib/content/services/types";
import { cn } from "@/lib/utils";
import { pageContainer } from "@/components/ui/container";
import SplitReveal from "@/components/ui/SplitReveal";
import MoreServices from "./MoreServices";

/* ================= SHARED STYLES ================= */

export const bodyText =
  "text-[clamp(15px,1.2vw,18px)] leading-[1.8] tracking-[-0.01em] text-[#5c6068]";

export const sectionTitle =
  "text-[clamp(32px,3.3vw,50px)] leading-[1.08] font-bold tracking-[-0.055em] text-[#0b0b0c]";

/* ================= PROPS ================= */

interface ApproachProps {
  data: DetailService["approach"];
  current: string;
  children?: ReactNode;
}

/* ================= STEP ICONS ================= */

const icons: ReactNode[] = [
  // 1. Design
  <svg
    key="pen"
    viewBox="0 0 48 48"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M24 6v12" />
    <circle cx="24" cy="21" r="3" />
    <path d="M14 22l10 20 10-20-6-6h-8z" />
    <path d="M24 24v18" />
    <path d="M6 10h12M30 10h12" />
    <circle cx="6" cy="10" r="2" />
    <circle cx="42" cy="10" r="2" />
  </svg>,

  // 2. Planning
  <svg
    key="plan"
    viewBox="0 0 48 48"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="9" y="8" width="30" height="35" rx="2" />
    <path d="M18 5h12v6H18z" />
    <path d="M15 20l2 2 4-4M15 29l2 2 4-4M15 38l2 2" />
    <path d="M25 20h9M25 29h9M25 38h9" />
  </svg>,

  // 3. Material
  <svg
    key="layers"
    viewBox="0 0 48 48"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M24 6L5 15l19 9 19-9z" />
    <path d="M5 24l19 9 19-9" />
    <path d="M5 33l19 9 19-9" />
  </svg>,

  // 4. Execution
  <svg
    key="crane"
    viewBox="0 0 48 48"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M12 44V8l-6 6h38" />
    <path d="M18 8v6M12 8l6 6" />
    <path d="M12 20l6-6M12 26l6-6M12 32l6-6M12 38l6-6M18 14v30" />
    <path d="M36 14v10" />
    <path d="M33 24h6l-3 5z" />
    <path d="M6 44h18" />
    <path d="M26 44l6-10 6 10z" />
  </svg>,
];

/* ================= MAIN COMPONENT ================= */

export default function Approach({
  data,
  current,
  children,
}: ApproachProps) {

  /* ================= UNDEFINED CHECK ================= */

  if (!data) {
    return null;
  }

  const {
    title,
    text,
    steps,
    image,
    moreServices,
  } = data;

  return (
    <section className="relative z-2 bg-[#FAF9F6] pb-[clamp(64px,7.5vw,115px)]">

      <div
        className={cn(
          pageContainer,
          "grid grid-cols-1 items-start gap-y-14",
          "lg:grid-cols-[minmax(0,1fr)_clamp(300px,28.5vw,437px)] lg:gap-x-[clamp(24px,2.4vw,36px)]"
        )}
      >

        {/* ================= LEFT COLUMN ================= */}

        <div className="min-w-0">

          {/* Section title */}

          <SplitReveal
            text={title}
            className={sectionTitle}
          />

          {/* Description */}

          <p
            className={cn(
              "mt-[clamp(16px,1.8vw,28px)]",
              bodyText
            )}
          >
            {text}
          </p>

          {/* ================= STEPS ================= */}

          <div className="mt-[clamp(28px,3.4vw,52px)]">

            {steps.map((step, index) => (

              <div
                key={`${step.title}-${index}`}
                className={cn(
                  "grid items-start border-t border-[#e2e3e6] py-[clamp(24px,2.6vw,40px)]",
                  // icon column patla (pehle 267px tak) -> icon aur text ke beech kam jagah
                  "grid-cols-[clamp(88px,12%,140px)_1fr] gap-x-[clamp(12px,1.6vw,24px)] max-sm:grid-cols-1 max-sm:gap-y-4",
                  index === steps.length - 1 && "pb-0"
                )}
              >

                {/* Step icon — BADA (pehle 36–50px, ab 64–96px) */}

                <span
                  aria-hidden="true"
                  className="block size-[clamp(64px,6.2vw,96px)] text-[#0b0b0c] [&_svg]:size-full"
                >
                  {icons[index % icons.length]}
                </span>

                {/* Step content */}

                <div>

                  <h3 className="text-[clamp(22px,2.1vw,32px)] leading-[1.15] font-bold tracking-[-0.055em] text-[#0b0b0c]">
                    {step.title}
                  </h3>

                  <ul
                    className={cn(
                      "mt-[clamp(12px,1.3vw,20px)] list-disc pl-[1.1em] marker:text-[#5c6068]",
                      bodyText
                    )}
                  >

                    {step.points.map((point, pointIndex) => (

                      <li
                        key={`${pointIndex}-${point}`}
                        className="pl-1"
                      >
                        {point}
                      </li>

                    ))}

                  </ul>

                </div>

              </div>

            ))}

          </div>

          {/* ================= IMAGE ================= */}

          {image && (
            <img
              src={image}
              alt=""
              loading="lazy"
              className="mt-[clamp(40px,4.3vw,66px)] block h-[clamp(240px,37vw,573px)] w-full object-cover"
            />
          )}

          {/* ================= CHILD SECTIONS ================= */}

          {children}

        </div>

        {/* ================= RIGHT SIDEBAR ================= */}

        <MoreServices
          items={moreServices}
          current={current}
        />

      </div>

    </section>
  );
}