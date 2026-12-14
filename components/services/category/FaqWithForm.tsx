import type { ServicePage } from "@/lib/content/services/types";
import { pageContainer } from "@/components/ui/container";
import ProjectForm from "@/components/home/ProjectForm";
import { serviceInterests } from "@/lib/content/contact";
import SectionHead from "../shared/SectionHead";
import FaqList from "../shared/FaqList";

/** FAQ accordion (left) + "Let's Discuss Your Project" form (right) */
export default function FaqWithForm({ faq, defaultService }: { faq: ServicePage["faq"]; defaultService?: string }) {
  return (
    <section id="faq" className="relative z-2 scroll-mt-(--header-h) bg-blueprint pt-[68px] pb-[72px] max-md:pt-16">
      <div className={pageContainer}>
        {/* tag + title + description — teeno SectionHead se, center me.
            (pehle description alag <p> me tha isliye left me reh jata tha) */}
        <SectionHead tag={faq.tag} title={faq.title} text={faq.text} align="center" />
        <div className="mt-11 grid grid-cols-2 items-start gap-8 max-md:grid-cols-1">
          <FaqList items={faq.items} size="compact" />
          <ProjectForm services={serviceInterests} defaultService={defaultService} />
        </div>
      </div>
    </section>
  );
}