import { marqueeItems } from "@/lib/content/home";

/* Header/Hero jaisa font: Switzer */
const marqueeFont = "font-['Switzer',HelveticaNeue-Light,'Helvetica_Neue_Light','Helvetica_Neue',Helvetica,Arial,sans-serif]";

function Group({ hidden = false }: { hidden?: boolean }) {
  return (
    <div aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {marqueeItems.map((text) => (
        <div key={text} className="flex items-center gap-12 pr-12 whitespace-nowrap min-[640px]:gap-16 min-[640px]:pr-16">
          {/* Adeco jaisa: 120px, default color #0000001A (black 10%), hover pe pura black */}
          <span className="cursor-pointer text-5xl leading-[1.23] font-black tracking-[-0.04em] text-[#0000001A] transition-colors duration-200 select-none hover:text-[#000000] min-[640px]:text-7xl min-[1024px]:text-[100px] min-[1280px]:text-[120px]">
            {text}
          </span>
          {/* <i className="size-3 shrink-0 rotate-45 border border-brand/50 bg-brand/25 min-[640px]:size-4" /> */}
        </div>
      ))}
    </div>
  );
}

export default function Marquee() {
  return (
    <section id="marquee" className={`${marqueeFont} relative z-2 overflow-hidden border-y border-[#f1f5f9] bg-[#FAF9F6] py-8`}>
      <div className="flex w-max animate-marquee">
        <Group />
        {/* same group dobara — seamless loop */}
        <Group hidden />
      </div>
    </section>
  );
}