import type { ServicePage } from "@/lib/content/services/types";
import { pageContainer } from "@/components/ui/container";
import ProjectForm from "@/components/home/ProjectForm";
import { serviceInterests } from "@/lib/content/contact";
import FaqList from "@/components/services/shared/FaqList";
import SectionHead from "@/components/services/shared/SectionHead";
 

/** FAQ accordion (left) + "Let's Discuss Your Project" form (right) */
export default function FaqWithForm({ faq, defaultService }: { faq: ServicePage["faq"]; defaultService?: string }) {
  return (
    <section id="faq" className="relative z-2 scroll-mt-(--header-h) bg-blueprint pt-[68px] pb-[72px] max-md:pt-16">
      <div className={pageContainer}>
        <SectionHead tag={faq.tag} title={faq.title} />
        {faq.text && <p className="mt-3 max-w-[650px] text-sm leading-[1.6] text-slate-600">{faq.text}</p>}
        <div className="mt-11 grid grid-cols-2 items-start gap-8 max-md:grid-cols-1">
          <FaqList items={faq.items} size="compact" />
          <ProjectForm services={serviceInterests} defaultService={defaultService} />
        </div>
      </div>
    </section>
  );
}
