import type { ServicePage } from "@/lib/content/services/types";
import { pageContainer } from "@/components/ui/container";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import FaqList from "../shared/FaqList";

/* Adeco jaisa same font: Switzer */
const sectionFont = "font-['Switzer',HelveticaNeue-Light,'Helvetica_Neue_Light','Helvetica_Neue',Helvetica,Arial,sans-serif]";

/* Label ka kata kona (upar-right + neeche-left) */
const TAG_CLIP = "polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px))";

/** FAQ (detail pages) — ADECO jaisa layout:
 *  LEFT: bada title + accordion  |  RIGHT: sticky "Do you have any question?" card */
export default function DetailFaq({ faq }: { faq: ServicePage["faq"] }) {
  return (
    <section id="faq" className={cn(sectionFont, "relative z-2 bg-[#FAF9F6] py-[clamp(72px,8vw,130px)]")}>
      <div
        className={cn(
          pageContainer,
          "grid grid-cols-1 items-start gap-y-12 lg:grid-cols-[minmax(0,1fr)_minmax(320px,30%)] lg:gap-x-[clamp(40px,5vw,96px)]",
        )}
      >
        {/* ================= LEFT: title + accordion ================= */}
        <div className="min-w-0">
          {/* Title — Adeco: 41.6px / 700 / line-height 41.6px / -1.664px (-0.04em), left */}
          <h2 className="m-0 text-[clamp(30px,3.6vw,56px)] leading-[1.05] font-bold tracking-[-0.04em] text-[#000000]">
            {faq.title}
          </h2>
          {faq.text && (
            <p className="m-0 mt-[clamp(14px,1.4vw,22px)] max-w-[760px] text-[clamp(16px,1.25vw,20px)] leading-[1.5] tracking-[-0.18px] text-[#454545]">
              {faq.text}
            </p>
          )}

          <div className="mt-[clamp(32px,3.6vw,60px)]">
            <FaqList items={faq.items} size="adeco" />
          </div>
        </div>

        {/* ================= RIGHT: sticky question card ================= */}
        <aside className="lg:sticky lg:top-[calc(var(--header-h,80px)+24px)]">
          <div className="relative overflow-hidden bg-[#D1DEE4] px-[clamp(24px,2.6vw,44px)] pt-[clamp(120px,11vw,180px)] pb-[clamp(32px,3vw,48px)]">
            {/* upar-right: Adeco jaise white geometric shapes */}
            <div aria-hidden="true" className="pointer-events-none absolute top-3 right-0  size-[clamp(150px,9vw,150px)]  ">
           <img src="/Favicon-White.png" alt="" />
            </div>

            {/* label */}
            <span
              style={{ clipPath: TAG_CLIP }}
              className="relative inline-flex h-[34px] items-center bg-brand px-4 text-[13px] leading-none font-bold tracking-[-0.01em] text-white uppercase"
            >
              Submit a question
            </span>

            <h3 className="relative m-0 mt-[clamp(18px,1.8vw,26px)] text-[clamp(30px,2.8vw,44px)] leading-[1] font-bold tracking-[-0.04em] text-[#000000]">
              Do you have
              <br />
              any question?
            </h3>

            <p className="relative m-0 mt-[clamp(14px,1.4vw,20px)] max-w-[300px] text-[clamp(16px,1.2vw,18px)] leading-[1.5] tracking-[-0.18px] text-[#1f2124]">
              Contact us at the office nearest to you or submit a business inquiry online.
            </p>

            <div className="relative mt-[clamp(24px,2.4vw,36px)]">
              <Button href="/contact" variant="outline">
                Contact Us
              </Button>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}