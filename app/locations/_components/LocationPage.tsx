import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import Button from "@/components/ui/Button";
import SectionLabel from "@/components/ui/SectionLabel";
import { SITE_URL } from "../_data/content";
import { parseItems, parseSchema, type Content } from "../_data/page-content";
import type { Office } from "../_data/types";
import CountUp from "./CountUp";
import Hook from "./Hook";
import InquiryForm from "./InquiryForm";
import InView from "./InView";
import LocationGrid, { type GridItem } from "./LocationGrid";
import LocationShowcase, { hasMaps } from "./LocationShowcase";
import Skyline, { placeArt } from "./Skyline";
import { ArrowUpRight, BODY, H2, SECTION, WRAP, cut, twoLines } from "./ui";
import CountryEmblem, { findFlag, FlagIcon } from "./CountryEmblem";

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

const CARD_EASE = "duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none";

type CardIcon = { words: RegExp; path: string };

/** Shows the first icon whose words are in the title. */
function CardIconSvg({ icons, title = "", className }: { icons: CardIcon[]; title?: string; className?: string }) {
  const icon = icons.find((x) => x.words.test(title)) ?? icons[icons.length - 1];
  return (
    <svg viewBox="0 0 24 25" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d={icon?.path} />
    </svg>
  );
}

export type Crumb = { name: string; href: string };

export type LocationPageProps = {
  /** All texts and photos of the page, ready to show. Edited in the admin. */
  content: Content;
  /** Used to draw this page's skyline. */
  seed: string;
  crumbs: Crumb[];
  note?: string;
  office?: Office;
  /** Photo behind the first screen. Without one, the skyline drawing shows. */
  image?: string;
  /** The states or cities under this page. */
  places: GridItem[];
  featuredCount?: number;
};

/** One layout for the country, state and city pages. */
export default function LocationPage({ content: c, seed, crumbs, note, office, image, places, featuredCount }: LocationPageProps) {
  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((x, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: x.name,
      item: SITE_URL + x.href,
    })),
  };

  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: c["seo.title"],
    description: c["seo.description"],
    serviceType: "BIM and CAD production support",
    areaServed: crumbs.slice(1).map((x) => x.name).reverse().join(", "),
    url: SITE_URL + (crumbs.at(-1)?.href ?? ""),
    provider: { "@type": "Organization", name: "Camellia Buildtech", url: SITE_URL },
  };

  const art = placeArt(places.filter((x) => !x.image).map((x) => x.href));
  let next = 0;
  const cards = places.map((x) => (x.image ? x : { ...x, artId: art.ids[next++] }));

  // The country and state of this page, used to pick the right maps
  const within = crumbs.map((x) => x.name);

  return (
    <main>
      <JsonLd data={breadcrumbs} />
      <JsonLd data={service} />
      <ExtraSchema json={c["seo.schema"]} />

      <Hero
        top={
          <nav aria-label="Breadcrumb">
            <ol className="m-0 flex list-none flex-wrap items-center gap-x-2.5 gap-y-1 p-0 text-[15px] font-medium tracking-[-0.02em]">
              {crumbs.map((x, i) => {
                const last = i === crumbs.length - 1;
                return (
                  <li key={x.href} className="flex items-center gap-2.5">
                    {i > 0 && <span className="text-black/35" aria-hidden="true">/</span>}
                    <FlagIcon name={x.name} />
                    {last ? (
                      <span aria-current="page" className="text-[color:var(--cb-blue-text)]">{x.name}</span>
                    ) : (
                      <Link prefetch={false} href={x.href} className="text-black/65 hover:text-black hover:underline">{x.name}</Link>
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>
        }
        title={c["hero.title"]}
        text={c["hero.text"]}
        actions={
          <>
            <Button href="#inquiry" variant="brand">{c["hero.button1"] ?? ""}</Button>
            <Button href="#services" variant="brand">{c["hero.button2"] ?? ""}</Button>
          </>
        }
        photo={image}
        alt={c["seo.alt"]}
        within={within}
        art={
          <>
            <Skyline seed={seed} className="cb-draw h-full w-full md:hidden" />
            <Skyline seed={seed} width={1800} center={1230} className="cb-draw hidden h-full w-full md:block" />
          </>
        }
      />

      <Inquiry content={c} />

      <section className={`relative overflow-hidden bg-[var(--cb-bg-alt)] ${SECTION}`}>
        <Backdrop src={c["partner.bg"]} color="var(--cb-bg-alt)" />
        <SectionHead label={c["partner.label"]} title={c["partner.title"]} text={c["partner.text"]}>
          {note && <p className="mx-auto mt-5 mb-0 max-w-[44em] text-[17px] leading-[1.6] tracking-[-0.01em] text-[#454545]">{note}</p>}
          {office && (
            <address
              className="mx-auto mt-9 w-fit max-w-full bg-[#ffffff] px-[clamp(24px,4vw,64px)] py-7 text-[16px] tracking-[-0.02em] text-[#454545] not-italic"
              style={{ clipPath: cut(20) }}
            >
              <strong className="mb-2 block text-[28px] leading-[1] font-bold tracking-[-0.04em] text-black">{office.label}</strong>
              {office.address}
              <a href={`tel:${office.phone.replace(/[^+\d]/g, "")}`} className="mt-2 block text-lg font-semibold text-[color:var(--cb-blue-text)] hover:underline">
                {office.phone}
              </a>
            </address>
          )}
        </SectionHead>
        <Features content={c} />
      </section>

      <Services content={c} />

      {cards.length > 0 && (
        <section className={`relative overflow-hidden bg-[var(--cb-bg-alt)] ${SECTION}`}>
          <Backdrop src={c["places.bg"]} color="var(--cb-bg-alt)" />
          <SectionHead label={c["places.label"]} title={c["places.title"]} text={c["places.text"]} />
          <InView className={WRAP}>
            {/* Map strip, as on the main locations page. The photo grid shows only when most places have no map. */}
            {hasMaps(places, within) ? (
              <LocationShowcase items={places} within={within} featuredCount={featuredCount} allLabel={c["places.button"]} />
            ) : (
              <>
                {art.symbols}
                <LocationGrid items={cards} featuredCount={featuredCount} allLabel={c["places.button"]} />
              </>
            )}
          </InView>
        </section>
      )}

      <PlacesMarquee names={places.map((x) => x.name)} />

      <CallToAction content={c} seed={seed} />
    </main>
  );
}

function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

/** Schema added in the admin. */
export function ExtraSchema({ json }: { json?: string }) {
  const data = parseSchema(json);
  return data && <JsonLd data={data} />;
}

/** Shows the words between * * in blue. */
export function Rich({ text = "" }: { text?: string }) {
  return text.split("*").map((part, i) =>
    i % 2 ? <span key={i} className="text-[color:var(--cb-blue)]">{part}</span> : part,
  );
}

/** Photo behind a section, softened so the text stays readable. */
export function Backdrop({ src, color }: { src?: string; color: string }) {
  if (!src) return null;
  return (
    <div aria-hidden="true" className="absolute inset-0">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" loading="lazy" className="h-full w-full object-cover" />
      <div className="absolute inset-0 opacity-[0.86]" style={{ background: color }} />
    </div>
  );
}

/** Full-screen first section with the skyline drawing itself, or a photo, behind the heading. */
export function Hero({
  top,
  title = "",
  text,
  actions,
  art,
  photo,
  alt = "",
  veil,
  within = [],
}: {
  top: ReactNode;
  /** One line of text per line on the page. */
  title?: string;
  text?: string;
  actions: ReactNode;
  art: ReactNode;
  photo?: string;
  alt?: string;
  /** Width of the white overlay over the drawing. Slanted when not set. */
  veil?: string;
  /** Names in the breadcrumb. With a country in it, its flag and map show on the right. */
  within?: string[];
}) {
  const flag = findFlag(within);
  return (
    <section
      className="cb-now relative flex min-h-svh flex-col overflow-hidden [html:has(#promo-bar)_&]:min-h-[calc(100svh-var(--promo-h,48px))]"
      style={{ "--hero": "var(--cb-bg-alt, #f4f5f0)", background: "var(--hero)", ...(photo && { "--cb-blue": "var(--cb-blue-text)" }) } as CSSProperties}
    >
      {photo ? (
        <div className="absolute inset-0 overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={photo} alt={alt} fetchPriority="high" className="cb-zoom h-full w-full object-cover" />
          {/* White overlay: light over the whole photo, strong behind the text */}
          <div className="absolute inset-0 bg-[var(--hero)] opacity-85 md:opacity-10" />
          <div className={`cb-sheet absolute inset-0 hidden bg-[var(--hero)] md:block ${flag ? "opacity-[0.97] [clip-path:polygon(0_0,70%_0,54%_100%,0_100%)]" : "opacity-95 [clip-path:polygon(0_0,80%_0,64%_100%,0_100%)]"}`} />
        </div>
      ) : (
        <>
        {/* Slanted light blue panel behind the buildings */}
        <div aria-hidden="true" className={`absolute inset-0 hidden bg-[#dcecf9] md:block ${flag ? "[clip-path:polygon(71%_0,100%_0,100%_100%,55%_100%)]" : "[clip-path:polygon(82%_0,100%_0,100%_100%,60%_100%)]"}`} />
        <div
          aria-hidden="true"
          className="cb-leave pointer-events-none absolute inset-x-0 bottom-0 flex h-[34%] items-end md:h-[82%]"
        >
          {art}
          {/* White overlay behind the text */}
          <div
            className="absolute inset-0 hidden bg-[var(--hero)] opacity-90 md:block"
            style={{ clipPath: veil ? `inset(0 calc(100% - ${veil}) 0 0)` : "polygon(0 0,66% 0,50% 100%,0 100%)" }}
          />
        </div>
        </>
      )}
      {flag && (
        <>
          {/* Three stripes in the colours of the flag, along the slanted edge */}
          <div aria-hidden="true" className="absolute inset-0 hidden md:block">
            {flag.colors.map((color, i) => (
              <span
                key={i}
                className="absolute inset-0"
                style={{ background: color, clipPath: `polygon(${70 + i * 0.7}% 0,${70.7 + i * 0.7}% 0,${54.7 + i * 0.7}% 100%,${54 + i * 0.7}% 100%)` }}
              />
            ))}
          </div>
          {/* Phones: below the buttons. Larger screens: in the sky of the photo. */}
          <div aria-hidden="true" className="cb-up pointer-events-none absolute inset-x-5 bottom-[3svh] h-[27svh] md:inset-x-auto md:top-[calc(var(--cb-header)+7%)] md:right-[3.5%] md:bottom-auto md:h-[46%] md:w-[28%]" style={delay(500)}>
            <CountryEmblem within={within} className="h-full w-full" />
          </div>
        </>
      )}
      <div className={`${WRAP} flex flex-1 flex-col justify-center pt-[calc(var(--cb-header)+clamp(12px,2.6vh,28px))] pb-[34svh] md:pb-[clamp(20px,5vh,72px)]`}>
        <div className="cb-up mb-[clamp(16px,3vh,32px)]">{top}</div>
        <h1 className={`m-0 text-[clamp(40px,10.6vw,60px)] leading-[0.98] font-bold tracking-[-0.055em] text-black md:leading-[0.92] md:tracking-[-0.045em] ${flag ? "md:text-[clamp(44px,min(6.3vw,18.4vh-48px),132px)]" : "md:text-[clamp(48px,min(8.6vw,18.4vh-48px),132px)]"}`}>
          {title.split("\n").filter((l) => l.trim()).map((l, i) => (
            <Line key={i} ms={i * 150}><Rich text={l} /> </Line>
          ))}
        </h1>
        <p className={`${BODY} cb-up mt-[clamp(16px,2.6vh,32px)] mb-0 max-w-[27em] !text-[#2b3440]`} style={delay(550)}>{text}</p>
        <div className="cb-up mt-[clamp(18px,3vh,36px)] flex flex-wrap gap-3" style={delay(650)}>{actions}</div>
      </div>
    </section>
  );
}

/** Background and text colours of the four figure cards, from top to bottom. */
const STAT_TONES = [
  { card: "bg-[color-mix(in_srgb,var(--cb-blue)_76%,black)] text-white", label: "text-white" },
  { card: "bg-[#05080d] text-white", label: "text-white/80" },
  { card: "bg-[#0b3a63] text-white", label: "text-white/85" },
  { card: "bg-[color-mix(in_srgb,var(--cb-blue)_24%,white)] text-black", label: "text-[#1d2733]" },
] as const;

/** Line icons of the figures, picked by the words in the label. The last one fits any label. */
const STAT_ICONS: CardIcon[] = [
  // People
  { words: /team|member|staff|people|expert|engineer/i, path: "M9 11.500a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7zM2.500 20.500a6.500 6.500 0 0 1 13 0M16 4.800a3.500 3.500 0 0 1 0 6.400M18 14.600a6.500 6.500 0 0 1 3.500 5.900" },
  // Building
  { words: /project|deliver|building|complet/i, path: "M4 22V6l9-4v20M13 9l7 3v10M2 22h20M7 9.500h3M7 13.500h3M7 17.500h3M16.500 14.500v0M16.500 18v0" },
  // Globe
  { words: /client|global|countr|world|partner/i, path: "M12 21.500a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12.500h18M12 3.500c2.500 2.600 3.800 5.600 3.800 9s-1.300 6.400-3.800 9c-2.500-2.600-3.800-5.600-3.800-9s1.300-6.400 3.800-9z" },
  // Medal
  { words: /year|experience|award/i, path: "M12 15.500a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM8.500 14.500 7 22l5-2.800 5 2.800-1.500-7.500M12 6.800l.9 1.800 2 .3-1.450 1.400.350 2L12 11.350l-1.800.950.350-2L9.100 8.900l2-.3z" },
  // Rising bars
  { words: /./, path: "M4 21V13M10 21V9M16 21v-7M22 21H2M20 4l-6 5-4-3-6 5M20 4h-4M20 4v4" },
];

/** Second section: heading and company figures on the left, inquiry form on the right. */
export function Inquiry({ content: c }: { content: Content }) {
  return (
    <section aria-label="Project inquiry" className="relative overflow-hidden bg-[var(--cb-bg)] py-[clamp(56px,7vw,130px)]">
      <Backdrop src={c["form.bg"]} color="var(--cb-bg)" />
      {/* Drawing grid and a soft blue light behind the form */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 hidden w-[52%] md:block">
        <div className="absolute inset-0 [mask-image:linear-gradient(to_left,black,transparent)] bg-[linear-gradient(rgba(0,0,0,.05)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,.05)_1px,transparent_1px)] bg-[size:44px_44px]" />
        <div className="absolute top-1/2 right-[-10%] h-[70%] w-[80%] -translate-y-1/2 rounded-full bg-[var(--cb-blue)] opacity-10 blur-[110px]" />
      </div>
      <InView className={`${WRAP} relative`}>
        <div className="grid items-stretch gap-x-[clamp(28px,4vw,90px)] gap-y-12 md:grid-cols-[minmax(0,1.15fr)_minmax(420px,0.85fr)]">
          <div className="flex flex-col">
            <SectionLabel className="w-fit">{c["form.label"]}</SectionLabel>
            <h2 className={`${H2} cb-line max-w-[9em] pb-[0.12em]`}><Rich text={c["form.title"]} /></h2>
            <p className={`${BODY} cb-up mt-[clamp(12px,1.2vw,22px)] mb-[clamp(28px,3vw,52px)] max-w-[30em]`} style={delay(200)}>{c["form.text"]}</p>
            {/* One card per row: number and name on the left, photo and square icon on the right */}
            <dl className="m-0 grid flex-1 auto-rows-fr grid-cols-1 gap-[clamp(8px,0.65vw,12px)]">
              {STAT_TONES.map((tone, i) => {
                const n = i + 1;
                const [, value = "", suffix = ""] = /^(.*\d)(\D*)$/.exec(c[`numbers.${n}.value`] ?? "") ?? [];
                const photo = c[`numbers.${n}.image`] || SERVICE_PHOTOS[i];
                const label = c[`numbers.${n}.label`];
                return (
                  <div
                    key={n}
                    style={delay(250 + i * 110)}
                    className={`cb-up group relative flex min-h-[clamp(96px,7.6vw,150px)] items-stretch overflow-hidden ${tone.card}`}
                  >
                    <div className="flex min-w-0 flex-1 flex-col-reverse justify-center gap-[clamp(6px,0.55vw,10px)] py-3 pl-[clamp(16px,1.6vw,32px)]">
                      <dt className={`text-[clamp(14px,1.15vw,20px)] leading-[1.2] font-semibold tracking-[-0.02em] ${tone.label}`}>{label}</dt>
                      <dd className="m-0 text-[clamp(32px,3.3vw,66px)] leading-none font-semibold tracking-[-0.055em] whitespace-nowrap">
                        {value ? <CountUp value={value} /> : c[`numbers.${n}.value`]}
                        {suffix}
                      </dd>
                    </div>
                    <div aria-hidden="true" className={`relative my-[6px] w-[32%] shrink-0 overflow-hidden bg-black/20 group-hover:w-[39%] ${CARD_EASE} transition-[width]`}>
                      {photo?.startsWith("/") ? (
                        <Image src={photo} alt="" fill quality={70} sizes="(min-width: 768px) 24vw, 40vw" className={SERVICE_PHOTO} />
                      ) : (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={photo} alt="" loading="lazy" className={`absolute inset-0 h-full w-full ${SERVICE_PHOTO}`} />
                      )}
                    </div>
                    <span aria-hidden="true" className="mx-[clamp(10px,0.9vw,18px)] grid h-[clamp(36px,3.1vw,56px)] w-[clamp(36px,3.1vw,56px)] shrink-0 place-items-center self-center bg-[#ffffff] text-black transition-colors duration-500 group-hover:bg-[var(--cb-blue)] group-hover:text-white motion-reduce:transition-none">
                      <CardIconSvg icons={STAT_ICONS} title={label} className="h-[52%] w-[52%]" />
                    </span>
                  </div>
                );
              })}
            </dl>
          </div>
          <div className="cb-side relative flex flex-col" style={delay(150)}>
            <InquiryForm title={c["form.formTitle"]} note={c["form.note"]} button={c["form.button"]} />
            {/* Blue and black line along the top of the form */}
            <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[6px] bg-[linear-gradient(90deg,var(--cb-blue)_72%,#05080d_72%)]" />
          </div>
        </div>
      </InView>
    </section>
  );
}

/** One heading line, revealed left to right. */
export function Line({ children, ms = 0, className = "" }: { children: ReactNode; ms?: number; className?: string }) {
  return (
    <span className={`cb-line -mt-[0.06em] -mb-[0.2em] block w-fit pt-[0.06em] pb-[0.2em] ${className}`} style={delay(ms)}>
      {children}
    </span>
  );
}

/** Centred label, heading and text that open every section. */
export function SectionHead({ label, title, text, children }: { label?: string; title?: string; text?: string; children?: ReactNode }) {
  return (
    <InView className={`${WRAP} mb-[clamp(36px,4.5vw,84px)] text-center`}>
      <SectionLabel align="center" className="w-fit">{label}</SectionLabel>
      <h2 className={`${H2} cb-line mx-auto max-w-[14em] pb-[0.12em]`}><Rich text={title} /></h2>
      {(text || children) && (
        <div className="cb-up" style={delay(200)}>
          {text && <p className={`${BODY} mx-auto mt-[clamp(14px,1.4vw,26px)] mb-0 max-w-[36em] text-balance`}>{text}</p>}
          {children}
        </div>
      )}
    </InView>
  );
}

/** Four photo cards with a light black overlay and a white text band. On hover the photo clears and the band turns black. */
export function Features({ content: c }: { content: Content }) {
  const ease = "duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none";
  return (
    <InView className={WRAP}>
      <ol className="m-0 grid list-none gap-[clamp(12px,1.2vw,22px)] p-0 sm:grid-cols-2 lg:grid-cols-4">
        {[1, 2, 3, 4].map((n, i) => {
          const [first, second] = twoLines(c[`features.${n}.title`]);
          const photo = c[`features.${n}.image`];
          return (
            <li
              key={n}
              style={delay(i * 110)}
              className="cb-up group relative isolate flex min-h-[clamp(400px,34vw,640px)] flex-col justify-end overflow-hidden bg-black"
            >
              {photo && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={photo} alt="" loading="lazy" className={`absolute inset-0 -z-1 h-full w-full object-cover transition-[scale] ${ease} group-hover:scale-110`} />
              )}
              {/* Overlay color */}
              <span aria-hidden="true" className={`absolute inset-0 -z-1 bg-black opacity-35 transition-opacity ${ease} group-hover:opacity-0`} />
              <div className="relative isolate m-3 bg-[#ffffff] p-[clamp(20px,1.6vw,32px)]">
                <span aria-hidden="true" className={`absolute inset-0 -z-1 origin-bottom scale-y-0 bg-black transition-transform ${ease} group-hover:scale-y-100`} />
                <h3 className="m-0 text-[clamp(26px,2.2vw,40px)] leading-[1.05] font-bold tracking-[-0.05em] text-black transition-colors duration-300 group-hover:text-white">
                  {first}
                  <br />
                  {second}
                </h3>
                <span aria-hidden="true" className={`my-[clamp(12px,1.1vw,20px)] block h-0.5 w-12 bg-black transition-[width,background-color] ${ease} group-hover:w-full group-hover:bg-white`} />
                <p className="m-0 line-clamp-2 min-h-[2.8em] text-[17px] leading-[1.4] tracking-[-0.02em] text-[#454545] transition-colors duration-300 group-hover:text-white">{c[`features.${n}.text`]}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </InView>
  );
}

// The photos of these services on the services page. Change them in the admin: Services, "Card 1 photo".
const SERVICE_PHOTOS = [
  "/modern-building-blueprint-with-interior-design_1299106-20367.webp",
  "/515219387040.webp",
  "/299019048192.webp",
  "/scannn.webp",
];

const SERVICE_PHOTO = `object-cover transition-[scale] group-hover:scale-108 ${CARD_EASE}`;
const SERVICE_ARROW =
  "h-5 w-5 shrink-0 text-white/60 transition-[translate,color] duration-300 group-hover/row:translate-x-0.5 group-hover/row:-translate-y-0.5 group-hover/row:text-white motion-reduce:transition-none";

/** Line icons of the service cards. The first one whose words are in the card title is used; the last one fits any title. */
const SERVICE_ICONS: CardIcon[] = [
  // Scan frame around a 3D block
  { words: /scan|point cloud/i, path: "M3 8V3h5M16 3h5v5M21 16v5h-5M8 21H3v-5M12 7l4.5 2.5v5L12 17l-4.5-2.5v-5zM7.5 9.500 12 12l4.500-2.500M12 12v5" },
  // Pipes with a valve
  { words: /mep|mechanical|plumbing|electrical|hvac/i, path: "M2 7h7a3 3 0 0 1 3 3v4a3 3 0 0 0 3 3h7M2 11h5a1 1 0 0 1 1 1v2a7 7 0 0 0 7 7h7M4.500 5v8M19.500 15v8M15 9h6M18 9V5M15.500 5h5" },
  // Steel frame
  { words: /struct|steel|rebar|tekla/i, path: "M4 22V4h16v18M4 10h16M4 16h16M12 4v18M4 10l8-6 8 6M2 22h20" },
  // 3D block with light rays
  { words: /render|3d|visual|walkthrough/i, path: "M12 9l8 4.500v6L12 24l-8-4.500v-6zM4 13.500l8 4.500 8-4.500M12 18v6M12 2v3M5.500 4.500l2 2M18.500 4.500l-2 2" },
  // Pencil and ruler
  { words: /cad|draft|drawing/i, path: "M3 21l1.200-4.800L16 4.400l3.600 3.600L7.800 19.800zM13.500 6.900l3.600 3.600M13 21h8M16 21v-2.500M19 21v-2.500" },
  // Office building
  { words: /./, path: "M4 22V6l9-4v20M13 9l7 3v10M2 22h20M7 9.500h3M7 13.500h3M7 17.500h3M16.500 14.500v0M16.500 18v0" },
];

/** Four modern service cards: the photo fills the card, the text sits on a dark shade that turns blue on hover. */
export function Services({ content: c, tint = false }: { content: Content; tint?: boolean }) {
  return (
    <section id="services" className={`relative scroll-mt-20 overflow-hidden ${tint ? "bg-[var(--cb-bg-alt)]" : "bg-[var(--cb-bg)]"} ${SECTION}`}>
      <Backdrop src={c["services.bg"]} color={tint ? "var(--cb-bg-alt)" : "var(--cb-bg)"} />
      <SectionHead label={c["services.label"]} title={c["services.title"]}>
        {c["services.button"] && (
          <div className="mt-[clamp(20px,2vw,36px)] flex justify-center">
            <Button href="/services" variant="brand">{c["services.button"]}</Button>
          </div>
        )}
      </SectionHead>
      <InView className={WRAP}>
        <div className="grid grid-cols-1 gap-[clamp(12px,1.2vw,22px)] md:grid-cols-2 xl:grid-cols-4">
          {SERVICE_PHOTOS.map((fallback, i) => {
            const get = (key: string) => c[`services.${i + 1}.${key}`] ?? "";
            const photo = get("image") || fallback;
            const [first, second] = twoLines(get("title"));
            return (
              <article
                key={fallback}
                style={delay(i * 100)}
                className="cb-up group relative isolate flex min-w-0 flex-col overflow-hidden bg-black text-white"
              >
                {/* Photo behind the whole card */}
                <div aria-hidden="true" className="absolute inset-0 -z-2">
                  {photo.startsWith("/") ? (
                    <Image src={photo} alt="" fill quality={70} sizes="(min-width: 1280px) 50vw, (min-width: 768px) 60vw, 100vw" className={SERVICE_PHOTO} />
                  ) : (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={photo} alt="" loading="lazy" className={`absolute inset-0 h-full w-full ${SERVICE_PHOTO}`} />
                  )}
                </div>
                {/* Dark shade that keeps the text readable, and a blue one that fades in on hover */}
                <span aria-hidden="true" className="absolute inset-0 -z-1 bg-[linear-gradient(to_top,#05080d_0%,rgba(5,8,13,.93)_48%,rgba(5,8,13,.35)_74%,rgba(5,8,13,.12)_100%)]" />
                <span aria-hidden="true" className={`absolute inset-0 -z-1 bg-[linear-gradient(to_top,#003c69_0%,rgba(0,52,92,.94)_48%,rgba(0,86,150,.4)_76%,transparent_100%)] opacity-0 group-focus-within:opacity-100 group-hover:opacity-100 ${CARD_EASE} transition-opacity`} />

                {/* Open photo area: service icon in the corner, arrow on hover */}
                <div aria-hidden="true" className="flex h-[clamp(210px,18vw,340px)] items-start justify-between">
                  <span className="relative isolate grid h-[clamp(68px,5.6vw,92px)] w-[clamp(68px,5.6vw,92px)] place-items-center overflow-hidden bg-[#ffffff] text-[color:var(--cb-blue)] transition-colors duration-500 group-focus-within:text-white group-hover:text-white motion-reduce:transition-none">
                    {/* Blue fill that rises on hover */}
                    <span className={`absolute inset-0 -z-1 origin-bottom scale-y-0 bg-[var(--cb-blue)] group-focus-within:scale-y-100 group-hover:scale-y-100 ${CARD_EASE} transition-transform`} />
                    <CardIconSvg icons={SERVICE_ICONS} title={get("title")} className={`h-[52%] w-[52%] group-hover:scale-110 ${CARD_EASE} transition-[scale]`} />
                  </span>
                  <span className={`m-[clamp(14px,1.2vw,22px)] grid h-11 w-11 translate-x-3 place-items-center border border-white/60 text-white opacity-0 group-focus-within:translate-x-0 group-focus-within:opacity-100 group-hover:translate-x-0 group-hover:opacity-100 ${CARD_EASE} transition-[translate,opacity]`}>
                    <ArrowUpRight className="h-5 w-5" />
                  </span>
                </div>

                <div className="flex flex-1 flex-col items-start px-[clamp(20px,1.7vw,34px)] pb-[clamp(22px,1.9vw,36px)]">
                  <h3 className="m-0 text-[clamp(30px,2.5vw,46px)] leading-[1.02] font-bold tracking-[-0.05em] text-white">
                    {first}
                    <br />
                    {second}
                  </h3>
                  <span aria-hidden="true" className={`mt-5 block h-[3px] w-12 bg-[var(--cb-blue)] group-focus-within:w-full group-focus-within:bg-white group-hover:w-full group-hover:bg-white ${CARD_EASE} transition-[width,background-color]`} />
                  <ul className="mt-2 mb-7 w-full list-none p-0 text-[17px] leading-[1.35] font-medium tracking-[-0.02em]">
                    {parseItems(get("items")).map((x) => (
                      <li key={x.label} className="border-b border-white/18">
                        {x.href ? (
                          <Link prefetch={false} href={x.href} className="group/row flex items-center justify-between gap-3 py-3.5 text-white/85 transition-[color,padding] duration-300 hover:pl-2 hover:text-white focus-visible:pl-2 focus-visible:text-white motion-reduce:transition-none">
                            <span>{x.label}</span>
                            <ArrowUpRight className={SERVICE_ARROW} />
                          </Link>
                        ) : (
                          <span className="flex items-center justify-between gap-3 py-3.5 text-white/85">{x.label}</span>
                        )}
                      </li>
                    ))}
                  </ul>
                  {/* Always at the bottom, so the buttons of all cards line up */}
                  <div className="mt-auto">
                    <Button href={get("href") || "/services"} variant="brand" aria-label={`${c["services.cardButton"]}: ${get("title")}`}>
                      {c["services.cardButton"] ?? ""}
                    </Button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </InView>
    </section>
  );
}

/** Large line of place names moving across the page, as on the home page. */
export function PlacesMarquee({ names }: { names: string[] }) {
  if (names.length < 2) return null;
  const list = names.slice(0, 12);
  // Short lists repeat so the line always fills the screen.
  const line = Array.from({ length: Math.ceil(12 / list.length) }, () => list).flat();
  return (
    <div aria-hidden="true" className="overflow-hidden bg-[var(--cb-bg)] py-[clamp(20px,2.4vw,44px)]">
      <div className="cb-marquee flex w-max text-[clamp(48px,7.6vw,120px)] leading-[1.2] font-bold tracking-[-0.045em] whitespace-nowrap">
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 items-center">
            {line.map((n, i) => (
              <span key={i} className="mr-[0.7em] text-black transition-colors duration-200 hover:text-[color:var(--cb-blue)]">
                {n}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function CallToAction({ content: c, seed }: { content: Content; seed: string }) {
  return (
    <section
      className="relative overflow-hidden px-[var(--pad-x,20px)] py-[clamp(72px,9vw,180px)]"
      style={{ background: "var(--cb-bg-alt)" }}
    >
      {c["cta.bg"] ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={c["cta.bg"]} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
      ) : (
        <InView className="absolute inset-0"><Skyline seed={`${seed}-cta`} className="cb-draw h-full w-full opacity-70" /></InView>
      )}
      <InView className="relative mx-auto w-full md:w-[min(73.5vw,1410px)]">
        <div className="bg-[#ffffff] px-[clamp(24px,5.47vw,105px)] pt-[clamp(48px,6.5vw,120px)] pb-[clamp(48px,6vw,110px)] text-center">
          <h2 className={`${H2} cb-line relative z-1 mx-auto max-w-[9.5em] pb-[0.12em]`}><Rich text={c["cta.title"]} /></h2>
          <p className={`${BODY} cb-up relative z-1 mx-auto mt-[clamp(14px,1.4vw,26px)] mb-0 max-w-[30em] text-balance`} style={delay(200)}>{c["cta.text"]}</p>
          <div className="cb-up relative z-1 mt-[clamp(24px,2.6vw,44px)] flex justify-center" style={delay(300)}>
            <Button href={c["cta.link"] || "/contact"} variant="brand">{c["cta.button"] ?? ""}</Button>
          </div>
          <div aria-hidden="true" className="pointer-events-none absolute top-0 right-[clamp(40px,5vw,96px)] hidden w-[clamp(48px,6.4vw,124px)] lg:block">
            <div className="cb-swing"><Hook /></div>
          </div>
        </div>
      </InView>
    </section>
  );
}