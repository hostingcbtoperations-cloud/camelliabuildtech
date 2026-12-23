import { CONTACT, footerColumns, footerStrips, legalLinks, socials } from "@/lib/content/site";
import { EMBLEM } from "@/lib/content/assets";
import { ArrowUpRight, GoogleIcon, SocialIcon } from "@/components/ui/Icons";
import CookieConsent, { CookieSettingsButton } from "./CookieConsent";
import { isPromoLive } from "@/lib/content/promo";
import { FooterDrift, FooterGreeting, FooterSnow } from "./promo/FooterChristmas";

/* Header/Hero jaisa font: Switzer */
const footerFont = "font-['Switzer',HelveticaNeue-Light,'Helvetica_Neue_Light','Helvetica_Neue',Helvetica,Arial,sans-serif]";

/* Footer columns se ye links HATAO (naam me ye shabd ho to link nahi dikhega) */
const HIDE_LINKS = ["how we work",   "html", "our portfolio", "portfolio"];
const showLink = (label: string) => !HIDE_LINKS.some((w) => label.toLowerCase().includes(w));

/* Offices (right side): har desh ka number + address. address khali ho to nahi dikhega */
const OFFICES = [
  { country: "USA", flag: "us", tag: "HQ", phone: CONTACT.phone.label, tel: CONTACT.phone.href, address: CONTACT.address },
  { country: "Canada", flag: "ca", tag: "", phone: "+1 (613) 978-0108", tel: "tel:+16139780108", address: "6 Collanus Court, Etobicoke, ON M9W 6G5" },
  { country: "India", flag: "in", tag: "", phone: "+91 98985 53689", tel: "tel:+919898553689", address: "" },
];

/* Social links (asli Camellia pages). Naam se match hota hai; match na ho to site.ts wala href chalega */
const SOCIAL_LINKS: Record<string, string> = {
  facebook: "https://www.facebook.com/camelliabuildtech/",
  instagram: "https://www.instagram.com/camellia.buildtech/",
  x: "https://x.com/CamelliaBIM",
  twitter: "https://x.com/CamelliaBIM",
  linkedin: "https://www.linkedin.com/company/camellia-buildtech/home/",
  youtube: "https://www.youtube.com/@CamelliaBuildtech",
};
const socialHref = (name: string, fallback: string) => SOCIAL_LINKS[name.toLowerCase()] ?? fallback;

/* Legal pages ke naye links. Label me "privacy" / "terms" ho to yahi href lagega,
   warna site.ts wala href chalega */
const LEGAL_HREFS: { match: string; href: string }[] = [
  { match: "privacy", href: "/privacy-policy" },
  { match: "terms", href: "/terms-of-service" },
];
const legalHref = (label: string, fallback: string) =>
  LEGAL_HREFS.find((l) => label.toLowerCase().includes(l.match))?.href ?? fallback;

/* site.ts me Privacy / Terms link na ho to yahin se add ho jata hai */
const ALL_LEGAL_LINKS = [
  // site.ts ka "Cookie Preferences" (#) link hataya: asli popup neeche wala CookieSettingsButton kholta hai
  ...legalLinks.filter((l) => l.label.trim().toLowerCase() !== "cookie preferences").map((l) => ({ label: l.label, href: legalHref(l.label, l.href) })),
  ...(legalLinks.some((l) => l.label.toLowerCase().includes("privacy"))
    ? []
    : [{ label: "Privacy Policy", href: "/privacy-policy" }]),
  ...(legalLinks.some((l) => l.label.toLowerCase().includes("terms"))
    ? []
    : [{ label: "Terms of Service", href: "/terms-of-service" }]),
];

/* YouTube: site.ts ke socials me na ho to yahin se add ho jata hai (aakhri icon) */
const ALL_SOCIALS: any[] = [
  ...socials.map((s) => ({ name: String(s.name), href: s.href, label: s.label })),
  ...(socials.some((s) => String(s.name).toLowerCase() === "youtube")
    ? []
    : [{ name: "youtube", href: SOCIAL_LINKS.youtube, label: "YouTube" }]),
];

/* YouTube icon (18px, currentColor) */
const YouTubeIco = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
  </svg>
);

/* Globe + location pin icon (line style) */
const GlobePin = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-full">
    <path d="M20.6 10.2A9 9 0 1 0 11.2 21" />
    <path d="M3.4 9h17M3.6 15h7.4" />
    <path d="M12 3c-2.2 2.4-3.4 5.5-3.4 9s1.2 6.6 3.4 9M12 3c1.9 2 3.1 4.6 3.4 7.4" />
    <path d="M18 22s-4.2-3.7-4.2-6.7a4.2 4.2 0 0 1 8.4 0C22.2 18.3 18 22 18 22z" />
    <circle cx="18" cy="15.3" r="1.3" />
  </svg>
);

/* Icon badge: SIRF WHITE — white ring + white icon. Hover pe gol white bhar jata hai, icon dark */
function IconRing({ children }: { children: React.ReactNode }) {
  return (
    <span className="mt-0.5 grid size-11 place-items-center rounded-full border-[1.5px] border-white/70 p-[10px] text-white transition-[transform,background-color,color] duration-300 group-hover:-translate-y-0.5 group-hover:bg-[#FAF9F6] group-hover:text-[#1A1A1A]">
      <span className="block size-full">
        {children}
      </span>
    </span>
  );
}

/* Chhote line icons (number / address / email ke aage) */
const PhoneIco = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-full">
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.8 2z" />
  </svg>
);
const PinIco = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-full">
    <path d="M12 22s-7-6.3-7-12a7 7 0 0 1 14 0c0 5.7-7 12-7 12z" />
    <circle cx="12" cy="10" r="2.5" />
  </svg>
);
const MailIco = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-full">
    <rect x="2.5" y="4.5" width="19" height="15" rx="2" />
    <path d="m3 6 9 7 9-7" />
  </svg>
);

/* chhota line icon (phone / pin / mail) — text ke aage */
const ico = "mt-[3px] block size-[14px] shrink-0";

export default function Footer() {
  // Christmas offer chalu ho to footer me lights, barf aur greeting card
  const xmas = isPromoLive();

  // bg #1A1A1A -> white text ka contrast 17.4 (Adeco jaisa)
  return (
    <footer
      className={`${footerFont} streaks relative z-2 overflow-hidden bg-[#1A1A1A] px-(--pad-x) pt-20 text-white border-t border-white/10 ${xmas ? "pb-[200px] max-md:pb-[165px]" : "pb-10"}`}
    >
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-0 w-full">
        <img src={footerStrips} alt="" className="block h-auto w-full opacity-95" />
      </div>
      {xmas && <FooterSnow />}

      <div className="relative px-(--pad-x) pt-[98px] max-md:pt-16">
        {/* Christmas greeting card (offer khatam hone pe apne aap hat jaata hai) */}
        {xmas && <FooterGreeting />}

        <div className="grid grid-cols-[1fr_443px] max-lg:grid-cols-[1fr_360px] max-md:grid-cols-1">
          {/* ===== Left ===== */}
          <div className="flex flex-col pr-[57px] max-md:pr-0">
            <div className="grid grid-cols-3 gap-x-5 max-xs:grid-cols-2 max-xs:gap-y-7">
              {footerColumns.map((col) => (
                <div key={col.title}>
                  {/* Column heading: 20px / line-height 1 / #FFFFFF80 (contrast 5.24) */}
                  <h4 className="mb-[30px] text-[20px] leading-[1] font-bold tracking-[-0.04em] text-[#FFFFFF80] max-md:mb-6">{col.title}</h4>
                  {/* Adeco: har link 27px line + 9px gap = 36px ek se doosre tak */}
                  <ul className="flex flex-col gap-[9px]">
                    {col.links.filter((l) => showLink(l.label)).map((link) => (
                      <li key={link.label} className="text-[18px] leading-[1.5]">
                        {/* Link: 18px / line-height 1.5 / white (contrast 17.4) */}
                        <a href={link.href} className="block text-[18px] leading-[1.5] font-normal tracking-[-0.02em] text-[#ffffff] transition-colors hover:text-brand">
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-[30px] flex flex-wrap items-center justify-between gap-6 border-t border-white/12 pt-7 pb-[30px]">
              {/* Tagline: 20px / line-height 1.2 / white */}
              {/* Tagline: 2 line, pehli line brand gradient me */}
              <p className="max-w-[420px] text-[clamp(20px,1.6vw,24px)] leading-[1.15] font-bold tracking-[-0.04em] text-[#ffffff]">
                <span className="bg-[linear-gradient(90deg,#38bdf8,var(--color-brand))] bg-clip-text text-transparent">
                 BIM  &amp; CAD Production Support
                </span>
                <br />
                for the Global AEC Industry.
              </p>

              {/* Social icons (Adeco .elementor-social-icon): ek hi line, 50x50 box, 18px icon.
                  Normal: black box + GREY icon (#555). Hover: white box + black icon */}
              <div className="flex flex-nowrap gap-[6px]">
                {ALL_SOCIALS.map((s) => (
                  <a
                    key={s.name}
                    href={socialHref(s.name, s.href)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="inline-flex size-[50px] shrink-0 items-center justify-center border-0 bg-[#000000] text-center text-[18px] leading-[18px] tracking-[-0.18px] text-[#555555] transition-colors duration-300 hover:bg-[#ffffff] hover:text-[#000000] [&_svg]:size-[18px]"
                  >
                    {s.name.toLowerCase() === "youtube" ? (
                      <YouTubeIco />
                    ) : (
                      <SocialIcon name={s.name as Parameters<typeof SocialIcon>[0]["name"]} />
                    )}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* ===== Right ===== */}
          <div className="border-l border-white/12 pb-[30px] pl-16 max-lg:pl-10 max-md:border-t max-md:border-l-0 max-md:pt-8 max-md:pl-0">
            <img src={"/image.png"} alt="Camellia Buildtech" className="h-16   object-cover object-left brightness-0 invert" />

            <div className="mt-14 max-md:mt-7">
              {/* Heading: chhoti brand patti + text */}
              <h4 className="mb-5 flex items-center gap-3 text-[20px] leading-[1] font-bold tracking-[-0.04em] text-white">
                <span aria-hidden="true" className="h-[2px] w-7 bg-[#FAF9F6]" />
                Our Global Offices
              </h4>

              {/* Offices: [gradient ring icon] | flag + desh + badge / 📞 number / 📍 address — beech me patli line */}
              <ul className="mb-6">
                {OFFICES.map((o) => (
                  <li
                    key={o.country}
                    className="group grid grid-cols-[44px_minmax(0,1fr)] gap-x-4 border-b border-white/15 py-4 first:pt-0"
                  >
                    {/* icon: gradient ring me globe-pin */}
                    <IconRing>
                      <GlobePin />
                    </IconRing>

                    <div className="min-w-0">
                      <p className="flex items-center gap-2 text-[17px] leading-[1.2] font-bold tracking-[-0.03em] text-white">
                        {/* chhota flag (naam ke aage) */}
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={`https://flagcdn.com/w40/${o.flag}.png`}
                          alt={`${o.country} flag`}
                          loading="lazy"
                          className="h-[14px] w-[21px] shrink-0 rounded-[2px] object-cover ring-1 ring-white/20"
                        />
                        {o.country} Office
                        {o.tag && (
                          <span className="bg-[#FAF9F6] px-1.5 py-[3px] text-[10px] leading-none font-bold tracking-[0.06em] text-[#1A1A1A]">
                            {o.tag}
                          </span>
                        )}
                      </p>
                      <a
                        href={o.tel}
                        className="mt-1.5 flex items-start gap-2 text-[16px] leading-[1.25] font-semibold tracking-[-0.02em] text-white transition-opacity hover:opacity-75 [&>span]:text-white"
                      >
                        <span className={ico}>
                          <PhoneIco />
                        </span>
                        {o.phone}
                      </a>
                      {o.address && (
                        <p className="mt-1 flex items-start gap-2 text-[14px] leading-[1.45] tracking-[-0.01em] text-white/80 [&>span]:text-white">
                          <span className={ico}>
                            <PinIco />
                          </span>
                          {o.address}
                        </p>
                      )}
                    </div>
                  </li>
                ))}

                {/* Email: same row — same gradient ring icon */}
                <li className="group grid grid-cols-[44px_minmax(0,1fr)] gap-x-4 pt-4">
                  <IconRing>
                    <MailIco />
                  </IconRing>
                  <div className="min-w-0">
                    <p className="text-[17px] leading-[1.2] font-bold tracking-[-0.03em] text-white">Need support?</p>
                    <a
                      href={`mailto:${CONTACT.email}`}
                      className="mt-1.5 block text-[16px] leading-[1.25] font-semibold tracking-[-0.02em] break-all text-white transition-opacity hover:opacity-75"
                    >
                      {CONTACT.email}
                    </a>
                  </div>
                </li>
              </ul>

              <a
                href="https://www.google.com/preferences/source?q=camelliabuildtech.com"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1.5 inline-flex items-center gap-2 border border-white/16 bg-[#14181e] px-3.5 py-[11px] text-xs font-bold text-white transition-colors hover:border-brand hover:bg-[#0d1015]"
              >
                <GoogleIcon />
                <span>Google Preferred Source</span>
                <ArrowUpRight size={9} strokeWidth={2} className="ml-1 opacity-70" />
              </a>
            </div>
          </div>
        </div>

        {/* ===== Bottom bar ===== */}
        <div className="flex flex-wrap items-center justify-between gap-5 border-t border-white/12 pt-[30px] pb-[38px] max-xs:flex-col max-xs:items-start">
          <p className="text-[16px] leading-[1.5] font-normal tracking-[-0.02em] text-[#ffffff]">
            © {new Date().getFullYear()}{" "}
            <a href="/" className="border-b border-white">
              Camellia Buildtech
            </a>
            . All Rights Reserved.
          </p>
          <ul className="flex gap-5 max-xs:flex-wrap max-xs:gap-x-5 max-xs:gap-y-3.5">
            {ALL_LEGAL_LINKS.map((link) => (
              <li key={link.label}>
                <a href={link.href} className="text-[16px] leading-[1.5] font-normal tracking-[-0.02em] text-[#8D8D8D] transition-colors hover:text-white">
                  {link.label}
                </a>
              </li>
            ))}
            {/* Cookie popup dobara kholne ke liye */}
            <li>
              <CookieSettingsButton className="cursor-pointer text-[16px] leading-[1.5] font-normal tracking-[-0.02em] text-[#8D8D8D] transition-colors hover:text-white" />
            </li>
          </ul>
        </div>
      </div>

      {/* Christmas: footer ke neeche barf ka dher, snowman, tree, lantern */}
      {xmas && <FooterDrift />}

      {/* Cookie consent popup (body me portal hota hai, bottom-left) */}
      <CookieConsent />
    </footer>
  );
}