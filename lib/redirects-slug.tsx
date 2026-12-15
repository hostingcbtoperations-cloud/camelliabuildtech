/* eslint-disable @next/next/no-img-element */
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { Button } from "@/components/ui/Button"; // ← adjust path if needed
import SectionLabel from "@/components/ui/SectionLabel"; // ← adjust path if needed
import { LOCATIONS, getLocation, locationImage } from "@/lib/locations";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

/* ========================================================================== */
/*  /locations/[slug] – one page per city (New York, London, Dubai …)         */
/*  Same design language as the Virtual Architect Assistants page.            */
/* ========================================================================== */

/** Where "Book A Free Call" should go – change to your contact page or form */
const CONTACT_HREF = "/contact";
/** The Virtual Architect Assistants page (where the Locations section lives) */
const SERVICE_HREF = "/virtual-architect-assistants";

const FONT = "font-['Switzer',HelveticaNeue-Light,'Helvetica_Neue_Light','Helvetica_Neue',Helvetica,Arial,sans-serif]";
const SH = "shadow-[0_24px_60px_-24px_rgba(39,56,98,0.22)]";
const GRAD = "bg-[linear-gradient(135deg,#027DCD_0%,#1F5FA8_55%,#273862_100%)]";
const CUT = "[clip-path:polygon(0_0,calc(100%_-_10px)_0,100%_10px,100%_100%,10px_100%,0_calc(100%_-_10px))]";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return LOCATIONS.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const loc = getLocation(slug);
  if (!loc) return {};
  return {
    title: `Virtual Architect Assistants in ${loc.city} | Remote AE`,
    description: loc.blurb,
  };
}

const Check = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} className="h-4 w-4" aria-hidden="true">
    <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const services = [
  "Drafting & modeling",
  "Construction documents",
  "Space planning & programming",
  "Specification review & compliance",
  "Finish, material & FF&E schedules",
  "3D models & renderings",
  "Code compliance checks",
  "Construction administration support",
];

export default async function LocationPage({ params }: Props) {
  const { slug } = await params;
  const loc = getLocation(slug);
  if (!loc) notFound();

  const facts = [
    { label: "Time zone", value: loc.timezone },
    { label: "Experience", value: "5+ years minimum" },
    { label: "Vetting", value: "3-stage process" },
    { label: "Pricing", value: "From $499 / week" },
  ];

  const others = LOCATIONS.filter((l) => l.slug !== loc.slug);

  return (
    <>
      <Header />
      <main className={`overflow-x-hidden bg-[#FAF9F6] text-[#273862] ${FONT}`}>
        {/* ---------------- Hero ---------------- */}
        <section className="relative isolate overflow-hidden bg-[#FAF9F6] pb-24 pt-36 md:pt-44">
          <div aria-hidden="true" className="absolute inset-0 -z-10 opacity-[0.06] [background-image:linear-gradient(#027DCD_1px,transparent_1px),linear-gradient(90deg,#027DCD_1px,transparent_1px)] [background-size:44px_44px] [mask-image:radial-gradient(ellipse_70%_60%_at_30%_40%,black,transparent)]" />
          <div className="mx-auto grid w-full max-w-[1240px] items-center gap-14 px-5 md:px-8 lg:grid-cols-2">
            <div>
              {/* breadcrumb */}
              <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-base text-[#4B5878]">
                <Link href="/" className="hover:text-[#027DCD]">Home</Link>
                <span aria-hidden="true">/</span>
                <Link href={SERVICE_HREF} className="hover:text-[#027DCD]">Virtual Architect Assistants</Link>
                <span aria-hidden="true">/</span>
                <span className="font-semibold text-[#273862]">{loc.city}</span>
              </nav>

              <SectionLabel>{`${loc.city} · ${loc.region}`}</SectionLabel>
              <h1 className="text-balance text-[2.75rem] font-bold leading-[1.04] tracking-[-0.05em] text-black md:text-[60px]">
                Virtual architect assistants in {loc.city}
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-[1.7] text-[#4B5878] md:text-xl">{loc.blurb}</p>

              <div className="mt-9 flex flex-wrap gap-4">
                <Button href={CONTACT_HREF} variant="brand">Book A Free Call</Button>
                <Button href={`${SERVICE_HREF}#candidates`} variant="outline">View Candidates</Button>
              </div>
            </div>

            {/* photo with blue layer */}
            <div className="relative">
              <div aria-hidden="true" className="absolute inset-0 translate-x-4 translate-y-4 bg-[#027DCD]" />
              <div className="relative aspect-[4/3] overflow-hidden bg-[#E6F2FB]">
                <img src={locationImage(loc.image, 1200)} alt={loc.city} className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#273862]/70 to-transparent" />
                <span className={`absolute bottom-5 left-5 flex items-center gap-2 bg-[#FAF9F6] px-3 py-1.5 text-sm font-bold text-emerald-700 ${CUT}`}>
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative h-2.5 w-2.5 rounded-full bg-emerald-500" />
                  </span>
                  Assistants available in {loc.timezone}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ---------------- Facts ---------------- */}
        <section className="bg-[#F4F8FC] py-20">
          <div className="mx-auto grid w-full max-w-[1240px] gap-6 px-5 sm:grid-cols-2 md:px-8 lg:grid-cols-4">
            {facts.map((f) => (
              <div key={f.label} className={`bg-[#FAF9F6] p-7 text-center ${SH}`}>
                <p className="text-base text-[#4B5878]">{f.label}</p>
                <p className="mt-2 text-xl font-bold text-[#273862]">{f.value}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ---------------- Services ---------------- */}
        <section className="bg-[#FAF9F6] py-24 md:py-28">
          <div className="mx-auto w-full max-w-[1240px] px-5 md:px-8">
            <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
              <SectionLabel align="center">What They Do</SectionLabel>
              <h2 className="text-balance text-[2.6rem] font-bold leading-[1.05] tracking-[-0.05em] text-black md:text-[60px]">
                How your {loc.city} assistant can help
              </h2>
            </div>
            <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {services.map((t) => (
                <li key={t} className={`flex items-center gap-3 bg-[#F4F8FC] px-5 py-4 text-lg font-medium text-[#273862] ${CUT}`}>
                  <span className={`flex h-7 w-7 shrink-0 items-center justify-center bg-[#027DCD] text-white ${CUT}`}><Check /></span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------------- CTA ---------------- */}
        <section className="bg-[#FAF9F6] pb-24">
          <div className="mx-auto w-full max-w-[1240px] px-5 md:px-8">
            <div className={`relative overflow-hidden px-7 py-14 text-center md:px-16 ${GRAD}`}>
              <div aria-hidden="true" className="absolute inset-0 opacity-[0.08] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:56px_56px]" />
              <div className="relative mx-auto max-w-2xl">
                <h2 className="text-balance text-[2.25rem] font-bold leading-[1.08] tracking-[-0.04em] text-white md:text-[3rem]">
                  Ready to meet your {loc.city} assistant?
                </h2>
                <p className="mt-4 text-lg text-white/85">No upfront cost. Interview candidates before you commit. Free replacement in year one.</p>
                <div className="mt-8 flex justify-center">
                  <Button href={CONTACT_HREF} variant="outline-light">Book A Free Call</Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ---------------- Other locations ---------------- */}
        <section className="bg-[#F4F8FC] py-24">
          <div className="mx-auto w-full max-w-[1240px] px-5 md:px-8">
            <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
              <SectionLabel align="center">Other Locations</SectionLabel>
              <h2 className="text-balance text-[2.6rem] font-bold leading-[1.05] tracking-[-0.05em] text-black md:text-[60px]">
                We also support firms in
              </h2>
            </div>
            <div className="mt-14 flex flex-wrap justify-center gap-6">
              {others.map((l) => (
                <Link key={l.slug} href={`/locations/${l.slug}`}
                  className={`group relative block aspect-[4/3] w-full overflow-hidden bg-[#273862] sm:w-[calc(50%-12px)] lg:w-[calc(25%-18px)] transition duration-500 hover:-translate-y-2 ${SH}`}>
                  <img src={locationImage(l.image, 600)} alt={l.city} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#273862] via-[#273862]/25 to-transparent transition duration-500 group-hover:from-[#027DCD]" />
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <p className="text-xl font-bold text-white">{l.city}</p>
                    <p className="text-base text-white/85">{l.region}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}