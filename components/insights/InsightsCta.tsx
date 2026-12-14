import { servicesBg } from "@/lib/content/home";
import { ArrowUpRight } from "@/components/ui/Icons";

// NOTE: screenshot wali building image ka URL mile to yahan daal do
const CTA_IMAGE = servicesBg;

export default function InsightsCta() {
  return (
    <section
      style={{ backgroundImage: `linear-gradient(rgba(8,16,32,0.72),rgba(8,16,32,0.82)),url('${CTA_IMAGE}')` }}
      className="relative bg-midnight bg-cover bg-center px-(--pad-x) py-[110px] text-center text-white max-md:py-20"
    >
      <div className="mx-auto max-w-[620px]">
        <h2 className="text-[clamp(32px,4vw,52px)] leading-[1.08] font-black tracking-[-0.05em]">
          Ready to bring your
          <br />
          vision to life?
        </h2>
        <p className="mt-[22px] text-[15px] leading-[1.7] font-medium text-white/80">
          Contact Camellia Buildtech today to discuss your project — and see the difference professional BIM and engineering services can make.
        </p>
        <a href="/#faq" className="mt-8 inline-flex items-center gap-2.5 bg-brand px-[26px] py-3.5 text-sm font-bold text-white transition-colors hover:bg-brand-dark">
          Request A Quote <ArrowUpRight size={13} strokeWidth={2} />
        </a>
      </div>
    </section>
  );
}
