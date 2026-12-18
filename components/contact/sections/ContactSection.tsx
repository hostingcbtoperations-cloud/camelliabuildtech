import { contactIntro, contactItems } from "@/lib/content/contact";
import { cn } from "@/lib/utils";
import { pageContainer } from "@/components/ui/container";
import SplitReveal from "@/components/ui/SplitReveal";
import { ContactIcon } from "../ContactIcons";
import ContactForm from "../ContactForm";

const sectionFont =
  "font-['Switzer',HelveticaNeue-Light,'Helvetica_Neue_Light','Helvetica_Neue',Helvetica,Arial,sans-serif]";

const contactOffices = [
  {
    label: "USA Office (HQ)",
    phone: "+1 (689) 999 0047",
    phoneHref: "tel:+16899990047",
    address: "539 W. Commerce St #2580, Dallas, TX 75208",
  },
  {
    label: "Canada Office",
    phone: "+1 (613) 978-0108",
    phoneHref: "tel:+16139780108",
    address: "6 Collanus Court, Etobicoke, ON M9W 6G5",
  },
];

function Label({ children }: { children: string }) {
  return (
    <span
      className="inline-flex items-center bg-[#027DCD] px-[30px] py-3 text-[14px] leading-[1.24] font-bold tracking-[-0.02em] text-white uppercase"
      style={{
        clipPath:
          "polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px))",
      }}
    >
      {children}
    </span>
  );
}

export default function ContactSection() {
  return (
    <section
      className={cn(
        sectionFont,
        "relative z-2 bg-[#FAF9F6] pt-[clamp(80px,11.5vw,220px)] pb-[clamp(80px,14.5vw,280px)]",
      )}
    >
      <div
        className={cn(
          pageContainer,
          "grid grid-cols-[minmax(0,1fr)_clamp(360px,38.3vw,735px)] items-start gap-x-[clamp(40px,7.75vw,150px)]",
          "max-md:grid-cols-1 max-md:gap-y-14",
        )}
      >
        <div className="min-w-0">
          <Label>{contactIntro.tag}</Label>

          <SplitReveal
            text={contactIntro.title}
            className="mt-[clamp(24px,2.35vw,36px)] text-[clamp(40px,6.2vw,80px)] leading-[1] font-bold tracking-[-0.055em] text-[#000000] lg:text-[80px] max-xs:tracking-[-0.04em]"
          />

          <p className="mt-[clamp(24px,3.1vw,40px)] max-w-[640px] text-[clamp(17px,1.6vw,22px)] leading-[1.5] font-normal tracking-[-0.02em] text-[#454545] lg:text-[22px]">
            {contactIntro.text}
          </p>

          <ul className="mt-[clamp(28px,2.5vw,48px)] flex flex-col gap-[clamp(24px,2.2vw,40px)] border-t border-slate-200 pt-[clamp(32px,3.1vw,48px)]">
            {contactItems.map((item) => {
              const normalizedLabel = item.label.trim().toLowerCase();

              const isPhone =
                normalizedLabel === "call us" ||
                item.href?.startsWith("tel:");

              const isAddress =
                normalizedLabel === "head office" ||
                normalizedLabel === "office address" ||
                normalizedLabel === "office addresses" ||
                normalizedLabel === "address";

              return (
                <li
                  key={item.label}
                  className="flex items-start gap-[clamp(16px,2.1vw,40px)]"
                >
                  {/* Existing Contact Icon */}
                  <span className="shrink-0 pt-[0.1em] text-brand [&_svg]:size-[clamp(22px,1.8vw,32px)]">
                    <ContactIcon name={item.icon} />
                  </span>

                  <div className="min-w-0">
                    {/* Section Label */}
                    <p className="text-[16px] leading-[1.25] font-normal tracking-[-0.02em] text-[#8D8D8D]">
                      {isAddress ? "Office Addresses" : item.label}
                    </p>

                    {isPhone ? (
                      /* Phone Numbers Section */
                      <div className="mt-3 flex flex-col gap-3">
                        {contactOffices.map((office) => (
                          <div key={office.label}>
                            <p className="text-[16px] leading-[1.4] font-normal tracking-[-0.02em] text-[#8D8D8D]">
                              {office.label}
                            </p>

                            <a
                              href={office.phoneHref}
                              className="mt-1 inline-block text-[20px] leading-[1.5] font-bold tracking-[-0.04em] text-[#000000] transition-colors hover:text-brand"
                            >
                              {office.phone}
                            </a>
                          </div>
                        ))}
                      </div>
                    ) : isAddress ? (
                      /* Separate Office Addresses Section */
                      <div className="mt-3 flex flex-col gap-3">
                        {contactOffices.map((office) => (
                          <div key={office.label}>
                            <p className="text-[16px] leading-[1.4] font-normal tracking-[-0.02em] text-[#8D8D8D]">
                              {office.label}
                            </p>

                            <p className="mt-1 text-[20px] leading-[1.5] font-bold tracking-[-0.04em] break-words text-[#000000]">
                              {office.address}
                            </p>
                          </div>
                        ))}
                      </div>
                    ) : (
                      /* Other Existing Contact Items */
                      <>
                        <p className="mt-1 text-[20px] leading-[1.5] font-bold tracking-[-0.04em] break-words text-[#000000]">
                          {item.href ? (
                            <a
                              href={item.href}
                              className="transition-colors hover:text-brand"
                            >
                              {item.value}
                            </a>
                          ) : (
                            item.value
                          )}
                        </p>

                        {item.sub && (
                          <p className="mt-1 text-[16px] leading-[1.5] font-normal tracking-[-0.02em] text-[#8D8D8D]">
                            {item.sub.label}{" "}
                            <a
                              href={item.sub.href}
                              className="text-[#000000] transition-colors hover:text-brand"
                            >
                              {item.sub.value}
                            </a>
                          </p>
                        )}
                      </>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Contact Form */}
        <ContactForm />
      </div>
    </section>
  );
}