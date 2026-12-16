import type { Link } from "@/types/content";
import { cn } from "@/lib/utils";
import { pageContainer } from "@/components/ui/container";
import SplitReveal from "@/components/ui/SplitReveal";
import { Button } from "@/components/ui/Button";
import { bodyText, headGap, sectionY } from "./Typography";
import { sectionTitle } from "./Approach";

export interface ImageTextData {
  title: string;
  paragraphs: string[];
  image: string;
  button?: Link;
}

/** Text (left) + framed image (right), common Button (brand fill) */
export default function ImageTextSection({ data }: { data: ImageTextData }) {
  return (
    <section className={cn("relative z-2 bg-[#FAF9F6] pt-0", sectionY)}>
      <div className={cn(pageContainer, "grid grid-cols-1 items-center gap-y-12 lg:grid-cols-2 lg:gap-x-[clamp(40px,5.5vw,84px)]")}>
        <div>
          <SplitReveal text={data.title} className={sectionTitle} />
          <div className={cn(headGap, "space-y-[clamp(16px,1.5vw,22px)]", bodyText)}>
            {data.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
          {data.button && (
            /* common Button — "brand" = bhara hua (fill) variant, hover pe arrow box white fill + animation */
            <Button href={data.button.href} variant="outline" className="mt-[clamp(24px,2.6vw,40px)]">
              {data.button.label}
            </Button>
          )}
        </div>

        {/* image: peeche navy block + strips, top-right kona kata */}
        <div className="relative pb-[clamp(14px,1.6vw,24px)] pl-[clamp(14px,1.6vw,24px)]">
          <div
            aria-hidden="true"
            className="absolute top-[clamp(14px,1.6vw,24px)] right-[clamp(14px,1.6vw,24px)] bottom-0 left-0 bg-navy"
            style={{
              backgroundImage:
                "repeating-linear-gradient(to right, rgba(255,255,255,0.07) 0px, rgba(255,255,255,0.015) 30px, transparent 60px, rgba(0,0,0,0.1) 79px, rgba(255,255,255,0.1) 80px)",
            }}
          />
          <div aria-hidden="true" className="absolute bottom-0 left-0 size-[clamp(48px,5vw,80px)] bg-brand" />
          <div className="group/img relative overflow-hidden bg-[#FAF9F6] [clip-path:polygon(0_0,calc(100%-40px)_0,100%_40px,100%_100%,0_100%)]">
            <img
              src={data.image}
              alt=""
              loading="lazy"
              className="block h-[clamp(280px,34vw,520px)] w-full object-cover transition-transform duration-[1.2s] ease-out group-hover/img:scale-[1.05]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}