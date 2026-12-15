import type { ArchRenderingService } from "@/lib/content/services/arch-rendering.types";
import { pageContainer } from "@/components/ui/container";

type Data = ArchRenderingService["matters"];

/** "Why High-Quality 3D Exterior Rendering Matters Today" — challenge vs answer cards */
export default function WhyMatters({ data }: { data: Data }) {
  if (!data) return null;

  return (
    <section className="bg-[#FAF9F6] py-[clamp(64px,7.5vw,130px)]">
      <div className={pageContainer}>
        {/* Head */}
        <div className="mx-auto max-w-[1120px] text-center">
          <h2 className="text-[clamp(34px,3.4vw,66px)] leading-[1.12] font-bold tracking-[-0.045em] text-[#0f172a]">
            {data.title}
          </h2>
          {data.text && (
            <p className="mx-auto mt-[clamp(18px,1.6vw,30px)] max-w-[1140px] text-[clamp(16px,1.3vw,26px)] leading-[1.6] tracking-[-0.01em] text-[#475569]">
              {data.text}
            </p>
          )}
        </div>

        {/* Cards */}
        <div className="mx-auto mt-[clamp(40px,4.2vw,80px)] grid max-w-[1392px] gap-[clamp(20px,1.9vw,36px)] md:grid-cols-2">
          <Card
            title={data.challenge.title}
            text={data.challenge.text}
            box="border-[#fde68a] bg-[#fffdf0]"
            dot="bg-[#f59e0b]"
            head="text-[#3b1d06]"
            body="text-[#92400e]"
          />
          <Card
            title={data.answer.title}
            text={data.answer.text}
            box="border-[#bae6fd] bg-[#f4fbff]"
            dot="bg-brand"
            head="text-[#0b1f3a]"
            body="text-[#0369a1]"
          />
        </div>
      </div>
    </section>
  );
}

function Card({
  title,
  text,
  box,
  dot,
  head,
  body,
}: {
  title: string;
  text: string;
  box: string;
  dot: string;
  head: string;
  body: string;
}) {
  return (
    <div className={`border p-[clamp(26px,2.5vw,48px)] ${box}`}>
      <h3
        className={`flex items-center gap-3 text-[clamp(20px,1.45vw,28px)] leading-[1.2] font-bold tracking-[-0.03em] ${head}`}
      >
        <span aria-hidden className={`size-[clamp(12px,0.8vw,15px)] shrink-0 ${dot}`} />
        {title}
      </h3>
      <p
        className={`mt-[clamp(14px,1.3vw,24px)] text-[clamp(16px,1.25vw,24px)] leading-[1.65] tracking-[-0.01em] ${body}`}
      >
        {text}
      </p>
    </div>
  );
}