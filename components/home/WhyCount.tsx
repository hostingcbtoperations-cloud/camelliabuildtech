"use client";

import { CountUp, Reveal } from "@/components/ui/Reveal";

/* ---------------------------------------------------------------------------
   WhyCount — Adeco jaisa count (WhyChooseUs ke right panel me, paragraph ke neeche)

   Number (original CSS):
     display block / font-size 81.28px / weight 700 / line-height 81.28px /
     letter-spacing -3.2512px (-0.04em) / color primary (#d84346 -> hamara brand)
   Sub title: 18px / underline / -0.01em / #FFFFFF / max-width 600px

   Ab ye normal flow me hai (absolute nahi) -> parent ko koi hack nahi chahiye.
--------------------------------------------------------------------------- */
export default function WhyCount({ total }: { total: number }) {
  return (
    <Reveal className="relative m-0 p-0">
      {(inView) => (
        <>
          <div
            className={
              "block m-0 p-0 text-[81.28px] leading-[81.28px] font-[600] tracking-[-3.2512px] text-brand " +
              "max-md:text-[clamp(56px,16vw,81.28px)] max-md:leading-[1]"
            }
          >
            <CountUp target={total} start={inView} />+
          </div>
          {/* Sub title (original): 18px / underline / -0.01em / #FFFFFF / max-width 600px */}
          <p className="m-0 -mt-[1px] max-w-[600px] text-[18px] leading-[27px] font-normal tracking-[-0.01em] text-[#FFFFFF] underline">
            Total <strong className="font-bold">projects delivered</strong> worldwide
          </p>
        </>
      )}
    </Reveal>
  );
}