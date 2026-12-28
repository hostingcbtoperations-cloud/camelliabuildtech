import Image from "next/image";
import type { Stat } from "@/lib/content/services/types";
import { pageContainer } from "@/components/ui/container";

// Already in /public. Order matches the stats: projects, clients, countries, team.
const IMAGES = ["/slider11.webp", "/slider15.webp", "/slider12.webp", "/slider14.webp"];

export default function StatsRow({ stats }: { stats: Stat[] }) {
  return (
    <section className="relative z-2 bg-[#FAF9F6] pt-16 pb-[108px] max-md:pt-10 max-md:pb-16">
      <div className={pageContainer}>
        <div className="grid grid-cols-4 gap-6 text-center max-lg:gap-4 max-md:grid-cols-2 max-md:gap-y-10">
          {stats.map((s, i) => (
            <div key={s.label} className="group">
              <div className="relative">
                <div className="relative aspect-[4/5] overflow-hidden [clip-path:polygon(0_0,calc(100%-32px)_0,100%_32px,100%_100%,0_100%)]">
                  <Image
                   src={IMAGES[i % IMAGES.length] ?? "/slider11.webp"}
                    alt=""
                    fill
                    sizes="(max-width: 767px) 50vw, 25vw"
                    className="object-cover duration-700 ease-out motion-safe:transition-transform motion-safe:group-hover:scale-105"
                  />
                </div>
                {/* Page-coloured tab over the picture, like the breadcrumb tab on the hero */}
                <div className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 bg-[#FAF9F6] px-8 pt-6 pb-1.5 [clip-path:polygon(16px_0,calc(100%-16px)_0,100%_16px,100%_100%,0_100%,0_16px)] max-lg:px-5 max-lg:pt-4 max-md:px-4">
                  <p className="text-[64px] leading-none font-black tracking-[-0.05em] whitespace-nowrap text-brand max-lg:text-[48px] max-md:text-[40px]">
                    {s.value}
                    <span className="font-semibold text-slate-900">+</span>
                  </p>
                </div>
              </div>
              <p className="mt-3 text-[18px] leading-snug font-semibold text-slate-700 max-md:text-[16px]">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}