"use client";

import { useEffect, useState, type MouseEvent, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CONTACT, megaMenu, navLinks } from "@/lib/content/site";
import { LOGO } from "@/lib/content/assets";
import { cn, isDesktop } from "@/lib/utils";
import { ArrowUpRight, ChevronDown } from "@/components/ui/Icons";
import { PROMO, isPromoLive } from "@/lib/content/promo";
import SantaHat from "./promo/SantaHat";
import ChristmasBar from "./promo/ChristmasBar";

/* Adeco wala font: Switzer (Fontshare se load hota hai, globals.css me @import dekho) */
const headerFont =
  "font-['Switzer',HelveticaNeue-Light,'Helvetica_Neue_Light','Helvetica_Neue',Helvetica,Arial,sans-serif]";

/* Submenu text: 16px / 600 / 1.5 / -0.02em / capitalize */
const subText =
  "text-[16px] font-semibold leading-[1.5] tracking-[-0.02em] capitalize";

/* -------------------------------------------------------------------------- */
/*  RollText: hover pe text upar se niche aata hai                            */
/*  Parent element pe `group/roll` class lagani zaroori hai.                  */
/* -------------------------------------------------------------------------- */
const rollEase =
  "duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none";

function RollText({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "relative inline-flex overflow-hidden leading-[1.35]",
        className,
      )}
    >
      <span
        className={cn(
          "block transition-transform group-hover/roll:translate-y-full",
          rollEase,
        )}
      >
        {children}
      </span>
      <span
        aria-hidden="true"
        className={cn(
          "absolute inset-0 block -translate-y-full transition-transform group-hover/roll:translate-y-0",
          rollEase,
        )}
      >
        {children}
      </span>
    </span>
  );
}

/* Need Support icon (headset + chat) — dots brand color me */
function SupportIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="32"
      height="32"
      viewBox="0 0 32 32"
      aria-hidden="true"
    >
      <path
        fill="#c9ced6"
        d="M16.364 4.313c-2.274-0.076-4.572 0.545-6.555 1.869-2.228 1.489-3.785 3.687-4.502 6.145-0.198-0.024-0.435-0.013-0.717 0.066-1.051 0.298-1.842 1.16-2.198 1.919-0.461 0.989-0.656 2.297-0.45 3.647 0.204 1.346 0.772 2.455 1.483 3.144 0.713 0.689 1.519 0.913 2.319 0.745 1.191-0.254 1.782-0.444 1.615-1.554l-0.808-5.379c0.163-2.911 1.67-5.652 4.191-7.337 3.374-2.254 7.798-2.11 11.017 0.361 2.239 1.717 3.539 4.289 3.689 6.989l-0.565 3.763c-1.259 3.446-4.382 5.834-7.994 6.172h-2.406c-0.621 0-1.121 0.5-1.121 1.12v0.591c0 0.62 0.5 1.12 1.121 1.12h3.033c0.62 0 1.118-0.5 1.118-1.12v-0.309c2.724-0.665 5.102-2.339 6.651-4.674l0.972 0.258c0.791 0.205 1.606-0.056 2.319-0.745 0.711-0.689 1.279-1.798 1.483-3.144 0.206-1.35 0.006-2.656-0.45-3.647-0.458-0.991-1.139-1.62-1.926-1.846-0.33-0.095-0.687-0.13-0.994-0.139-0.649-2.222-1.984-4.243-3.908-5.719-1.892-1.452-4.142-2.22-6.416-2.295z"
      />
      <path
        fill="var(--color-brand)"
        fillRule="evenodd"
        d="M19.914 13.991c0.802 0 1.452 0.65 1.454 1.454-0.002 0.802-0.652 1.454-1.454 1.454-0.804 0-1.456-0.652-1.456-1.454 0-0.804 0.652-1.454 1.456-1.454zM16 13.991c0.804 0 1.454 0.65 1.454 1.454 0 0.802-0.65 1.454-1.454 1.454s-1.454-0.652-1.454-1.454c0-0.804 0.65-1.454 1.454-1.454zM12.086 13.991c0.802 0 1.454 0.65 1.454 1.454 0 0.802-0.652 1.454-1.454 1.454-0.804 0-1.454-0.652-1.454-1.454 0-0.804 0.65-1.454 1.454-1.454zM16 7.747c-4.263 0-7.698 3.322-7.698 7.698 0 2.102 0.795 3.959 2.089 5.322l-0.459 2.059c-0.151 0.678 0.319 1.134 0.928 0.794l2.011-1.122c0.956 0.415 2.013 0.644 3.13 0.644 4.265 0 7.698-3.32 7.698-7.698 0-4.376-3.433-7.698-7.698-7.698z"
      />
    </svg>
  );
}

/* Phone number Adeco jaisa: "(612) 123 - 4456" (dash ke dono taraf space)
   "+1 (689) 999 0047" -> "+1 (689) 999 - 0047". Sirf dikhne wala text, tel: link wahi.
   US/Canada format (10 digit, ya 1 + 10 digit) na ho to label jaisa hai waisa. */
const dashPhone = (label: string) => {
  const d = label.replace(/\D/g, "");
  const us =
    d.length === 11 && d.startsWith("1")
      ? d.slice(1)
      : d.length === 10
        ? d
        : null;
  if (!us) return label;
  const cc = d.length === 11 ? "+1 " : "";
  return `${cc}(${us.slice(0, 3)}) ${us.slice(3, 6)} - ${us.slice(6)}`;
};

/* Adeco style: har nav item ke baad brand color ka dot (sirf desktop) */
function NavDot() {
  return (
    <span
      aria-hidden="true"
      className="ml-[3px] font-bold text-brand max-md:hidden"
    >
      .
    </span>
  );
}

/* Mobile pe smooth open/close (grid-rows trick), desktop pe invisible wrapper (contents) */
function Collapse({ open, children }: { open: boolean; children: ReactNode }) {
  return (
    <div
      className={cn(
        "grid transition-[grid-template-rows] duration-300 ease-out md:contents",
        open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
      )}
    >
      <div className="min-h-0 overflow-hidden md:contents">{children}</div>
    </div>
  );
}

/* Desktop mega menu ke right arrow ka size: 20px (badhana/ghatana ho to sirf ye value badlo) */
const menuArrow = "[&_svg]:!size-5 [&_svg]:shrink-0";

/* Mobile accordion ke link styles */
const megaLink = cn(
  "group/roll flex items-center justify-between gap-3 px-2.5 py-3 text-slate-700 transition-colors",
  subText,
);
/* jis item ke andar sub-menu hai uske right me chevron › */
const hasSubChevron =
  "after:size-[7px] after:shrink-0 after:rotate-135 after:border-t-[1.5px] after:border-r-[1.5px] after:border-slate-400 after:transition-transform after:content-['']";
/* top-level nav link style (Adeco: 18px, semibold, tight tracking, dot ke saath) */
/* 16px / 600 / 1.5 / -0.02em / capitalize (sab screen pe 16px) */
const topLink =
  "group/roll flex items-center whitespace-nowrap py-3.5 text-[16px] font-semibold leading-[1.5] tracking-[-0.02em] capitalize transition-colors hover:text-[#273862] md:py-[30px]";

/* Admin se service ka URL badla ho to site.ts ke purane href ko naye slug par map karo.
   slugMap: { "purana-slug": "naya-slug" } — layout (server) se aata hai */
type SlugMap = Record<string, string>;
const mapHref = (href: string, map: SlugMap) => {
  const m = href.match(/^\/services\/([^/?#]+)(.*)$/);
  const oldSlug = m?.[1];
  const newSlug = oldSlug ? map[oldSlug] : undefined;
  return newSlug ? `/services/${newSlug}${m?.[2] ?? ""}` : href;
};

export default function Header({ slugMap = {} }: { slugMap?: SlugMap }) {
  // generic: jo type href ka tha (string / typed Route) wahi wapas — Link ka type error nahi aata
  const fix = <T extends string>(href: T): T => mapHref(href, slugMap) as T;
  const [menuOpen, setMenuOpen] = useState(false); // mobile nav
  const [servicesOpen, setServicesOpen] = useState(false); // mobile "Services"
  const [l1, setL1] = useState<number | null>(null);
  const [l2, setL2] = useState<number | null>(null);
  const [megaClosed, setMegaClosed] = useState(false); // link click ke baad menu band (desktop)
  const pathname = usePathname();
  const [stuck, setStuck] = useState(false); // scroll ke baad header fixed
  const [show, setShow] = useState(false); // fixed header dikh raha hai (upar scroll pe)
  const [ready, setReady] = useState(false); // fixed hone ke baad hi transition on (jump na ho)
  const [festive, setFestive] = useState(false); // Christmas offer chalu -> logo pe Santa topi

  const [barH, setBarH] = useState<number | null>(null); // Christmas bar ki asli height (header iske theek neeche)

  useEffect(() => {
    setFestive(PROMO.santaHat && isPromoLive());
  }, []);

  // Christmas bar ko khud naapo: bar jitni bhi oonchi ho, header bina gap ke chipke.
  // Bar band / height badle / screen resize -> apne aap update.
  useEffect(() => {
    let ro: ResizeObserver | null = null;
    const update = () => {
      const bar = document.getElementById("promo-bar");
      setBarH(bar ? bar.offsetTop + bar.offsetHeight : 0);
      ro?.disconnect();
      if (bar) {
        ro = new ResizeObserver(() =>
          setBarH(bar.offsetTop + bar.offsetHeight),
        );
        ro.observe(bar);
      }
    };
    update();
    const mo = new MutationObserver(update);
    mo.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["id"],
    });
    window.addEventListener("resize", update);
    return () => {
      mo.disconnect();
      ro?.disconnect();
      window.removeEventListener("resize", update);
    };
  }, []);

  // Smart sticky header:
  //  - Niche scroll  -> header upar chhup jata hai
  //  - Upar scroll   -> header upar se smooth slide-down ho kar dikhta hai
  //  - Bilkul top pe -> normal (absolute) header
  useEffect(() => {
    let raf = 0;
    let isStuck = false;
    let lastY = window.scrollY;
    const DELTA = 6; // itne px se kam scroll pe kuch nahi (jitter se bachne ke liye)

    const onScroll = () => {
      const y = window.scrollY;
      const h = document.getElementById("header")?.offsetHeight ?? 100;

      if (!isStuck && y > h + 60) {
        // header screen se bahar -> fixed, pehle chhupa hua (-100%), bina animation
        isStuck = true;
        setStuck(true);
        setShow(false);
        // 2 frame baad transition on -> aage ka hide/show smooth
        raf = requestAnimationFrame(
          () => (raf = requestAnimationFrame(() => setReady(true))),
        );
      } else if (isStuck && y <= 0) {
        // wapas top pe -> normal header
        isStuck = false;
        cancelAnimationFrame(raf);
        setStuck(false);
        setShow(false);
        setReady(false);
      }

      if (isStuck) {
        const diff = y - lastY;
        if (diff > DELTA)
          setShow(false); // niche scroll -> hide
        else if (diff < -DELTA) setShow(true); // upar scroll -> show
      }
      if (Math.abs(y - lastY) > DELTA || y <= 0) lastY = y;
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  // mobile menu khula ho to header hamesha dikhe
  const visible = show || menuOpen;

  // page change hone pe mobile menu band
  useEffect(() => {
    setMenuOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  // mobile menu khula ho to body scroll lock
  useEffect(() => {
    document.body.style.overflow = menuOpen && !isDesktop() ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // desktop pe resize karne par mobile state reset
  useEffect(() => {
    const onResize = () => {
      if (isDesktop()) {
        setMenuOpen(false);
        setServicesOpen(false);
      }
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  /** link click: desktop pe hover menu chhupa do jab tak mouse bahar na jaye */
  const closeMega = () => setMegaClosed(true);

  // desktop pe pehla item default active
  useEffect(() => {
    if (isDesktop()) {
      setL1(0);
      setL2(0);
    }
  }, []);

  /** desktop: hover se khulta hai, mobile: tap se toggle */
  const onTap = (e: MouseEvent, toggle: () => void) => {
    if (isDesktop()) return;
    e.preventDefault();
    toggle();
  };

  return (
    <>
      {/* Christmas offer bar: header ke theek upar (offer khatam hone pe apne aap hat jaati hai) */}
      {isPromoLive() && <ChristmasBar />}

      <header
        id="header"
        style={!stuck && barH !== null ? { top: barH } : undefined}
        className={cn(
          headerFont,
          // Upar koi gap nahi (top-0).
          "inset-x-0 z-100 flex h-(--header-h) items-center justify-between bg-[#FDFCF9] pl-(--pad-x) max-md:pl-2",
          // Page top pe: normal (absolute). Christmas offer bar ho to uske theek niche (barH, upar naapa).
          // Bar band hote waqt (#promo-bar-closing) header smooth upar khisakta hai.
          // Scroll ke baad: fixed top-0 -> niche scroll pe hide, upar scroll pe smooth show.
          !stuck &&
            "absolute top-0 shadow-[0_1px_0_rgba(15,23,42,0.06)] [html:has(#promo-bar)_&]:top-[var(--promo-h,48px)] [html:has(#promo-bar-closing)_&]:transition-[top] [html:has(#promo-bar-closing)_&]:duration-500",
          stuck && "fixed top-0 shadow-[0_8px_24px_rgba(0,10,30,0.08)]",
          stuck && (visible ? "translate-y-0" : "-translate-y-full"),
          stuck &&
            ready &&
            "transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none",
        )}
      >
        {/* ===== Left: hamburger (mobile) + logo ===== */}
        <div className="flex shrink-0 items-center">
          {/* Adeco style hamburger: logo ke left me, alag-alag length ki lines */}
          <button
            type="button"
            aria-label="Menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
            className="mr-1.5 hidden size-11 flex-col items-start justify-center gap-[5px] pl-2.5 max-md:flex"
          >
            <span
              className={cn(
                "h-0.5 w-5 bg-black transition duration-300",
                menuOpen && "translate-y-[7px] rotate-45",
              )}
            />
            <span
              className={cn(
                "h-0.5 w-3.5 bg-black transition duration-300",
                menuOpen && "opacity-0",
              )}
            />
            <span
              className={cn(
                "h-0.5 w-5 bg-black transition duration-300",
                menuOpen && "-translate-y-[7px] -rotate-45",
              )}
            />
          </button>

          <Link prefetch={false} href="/" className="relative flex shrink-0 items-center">
            {/* logo: BADA (pehle 44px, ab 56px; mobile 40px / 34px) */}
            {/* <img src={LOGO} alt="Camellia Buildtech" className="block h-14 w-auto max-w-[270px] max-md:h-10 max-xs:h-[34px]" /> */}
            <img
              src="/Camellia-logo.png"
              alt="Camellia Buildtech"
              className="block h-[72px] w-auto max-w-[350px] mb-2 max-md:h-12 max-xs:h-10"
            />
            {/* Christmas: logo ke left-top kone pe topi (position yahan -top / left se adjust karo) */}
            {/* {festive && (
            <SantaHat className="pointer-events-none absolute -top-2.5 -left-2 w-9 -rotate-[20deg] max-md:-top-2 max-md:w-7" />
          )} */}
          </Link>
        </div>

        {/* ===== Nav ===== */}
        <nav
          id="nav"
          className={cn(
            "md:min-w-0 md:shrink",
            "max-md:absolute max-md:inset-x-0 max-md:top-full max-md:overflow-hidden max-md:bg-[#FAF9F6] max-md:shadow-[0_14px_24px_rgba(0,0,0,0.1)] max-md:transition-[max-height] max-md:duration-400",
            menuOpen
              ? "max-md:max-h-[calc(100dvh-var(--header-h))] max-md:overflow-y-auto max-md:[html:has(#promo-bar)_&]:max-h-[calc(100dvh-var(--header-h)-var(--promo-h,48px))]"
              : "max-md:max-h-0",
          )}
        >
          <ul className="flex flex-nowrap items-center gap-10 max-xl:gap-7 max-lg:gap-5 max-md:flex-col max-md:items-stretch max-md:gap-0 max-md:bg-[#FAF9F6] max-md:px-6 max-md:pt-2 max-md:pb-6">
            {/* Services + mega menu */}
            <li
              className="group/dd max-md:w-full max-md:border-b max-md:border-slate-100"
              onMouseLeave={() => setMegaClosed(false)}
            >
              <Link prefetch={false}
                href="/services"
                aria-expanded={servicesOpen}
                onClick={(e) =>
                  isDesktop()
                    ? closeMega()
                    : onTap(e, () => setServicesOpen((v) => !v))
                }
                className={cn(
                  topLink,
                  "max-md:justify-between",
                  "text-black", // original jaisa: active page pe bhi black (contrast 21), sirf hover pe brand
                  !megaClosed && "md:group-hover/dd:text-[#273862]",
                )}
              >
                <RollText className="leading-[1.5]">Services</RollText>
                {/* <NavDot /> */}
                {/* chevron sirf mobile accordion ke liye */}
                <ChevronDown
                  className={cn(
                    "text-subtle transition-transform md:hidden",
                    servicesOpen && "rotate-180",
                  )}
                />
              </Link>

              {/* ===== Desktop mega menu: 3 columns, page ke beech (center) =====
                 1) left  = categories (BIM, Scan to BIM, CAD ...)
                 2) beech = us category ke groups (Architectural, Structural, MEP)
                 3) right = us group ke links
                 Hover se column badalte hain, click se page khulta hai. */}
              <div
                className={cn(
                  // header ke beech me, max 1180px, side me 24px jagah
                  "absolute top-full left-1/2 w-[min(1180px,calc(100vw-48px))] -translate-x-1/2 max-md:hidden",
                  "invisible translate-y-2.5 opacity-0 transition-[opacity,transform,visibility] duration-250",
                  !megaClosed &&
                    "group-hover/dd:visible group-hover/dd:translate-y-0 group-hover/dd:opacity-100",
                  // hover bridge: link aur menu ke beech mouse na tute
                  "before:absolute before:inset-x-0 before:-top-6 before:h-6 before:content-['']",
                )}
              >
                {(() => {
                  const cat = megaMenu[l1 ?? 0] ?? megaMenu[0];
                  const grp = cat?.groups[l2 ?? 0] ?? cat?.groups[0];
                  if (!cat) return null;
                  return (
                    <div className="grid max-h-[calc(100dvh-var(--header-h)-24px)] min-h-[420px] grid-cols-[minmax(230px,290px)_minmax(0,1fr)_minmax(0,1.2fr)] overflow-hidden border-t-2 border-brand bg-[#FAF9F6] shadow-[0_24px_48px_rgba(0,10,30,0.14)]">
                      {/* ---- 1) categories ---- */}
                      <ul className="flex flex-col overflow-y-auto border-r border-slate-100 bg-slate-50/80 py-5">
                        {megaMenu.map((c, i) => {
                          const on = (l1 ?? 0) === i;
                          return (
                            <li key={c.title}>
                              <Link prefetch={false}
                                href={fix(c.href)}
                                onMouseEnter={() => {
                                  setL1(i);
                                  setL2(0);
                                }}
                                onFocus={() => {
                                  setL1(i);
                                  setL2(0);
                                }}
                                onClick={closeMega}
                                className={cn(
                                  "group/roll flex items-center justify-between gap-3 border-l-[3px] px-6 py-3.5 transition-colors",
                                  subText,
                                  on
                                    ? "border-[#273862] bg-[#FAF9F6] text-[#273862]"
                                    : "border-transparent text-slate-700 hover:text-[#273862]",
                                )}
                              >
                                <RollText className="leading-[1.5]">
                                  {c.title}
                                </RollText>
                                <span
                                  aria-hidden="true"
                                  className={cn(
                                    "size-2.5 shrink-0 rotate-45 border-t-2 border-r-2 transition-transform",
                                    on
                                      ? "translate-x-0.5 border-[#273862]"
                                      : "border-slate-400",
                                  )}
                                />
                              </Link>
                            </li>
                          );
                        })}
                        {/* sab services ka page */}
                        <li className="mx-6 mt-auto border-t border-slate-200 pt-4">
                          <Link prefetch={false}
                            href="/services"
                            onClick={closeMega}
                            className={cn(
                              "group/roll inline-flex items-center gap-2 transition-colors hover:text-[#273862]",
                              subText,
                              menuArrow,
                              pathname === "/services"
                                ? "text-brand"
                                : "text-black",
                            )}
                          >
                            <RollText className="leading-[1.5]">
                              All Services
                            </RollText>
                            <ArrowUpRight size={20} />
                          </Link>
                        </li>
                      </ul>

                      {/* ---- 2) groups ---- */}
                      <div className="overflow-y-auto border-r border-slate-100 px-8 py-7">
                        <Link prefetch={false}
                          href={fix(cat.href)}
                          onClick={closeMega}
                          className={cn(
                            "mb-5 flex items-center gap-2 border-b border-slate-100 pb-5 text-[22px] leading-[1.2] font-semibold tracking-[-0.03em] text-brand transition-opacity hover:opacity-80",
                            menuArrow,
                          )}
                        >
                          {cat.title}
                          <ArrowUpRight size={20} />
                        </Link>
                        <ul className="flex flex-col gap-1">
                          {cat.groups.map((g, j) => {
                            const on = (l2 ?? 0) === j;
                            return (
                              <li key={g.title}>
                                <Link prefetch={false}
                                  href={fix(g.href)}
                                  onMouseEnter={() => setL2(j)}
                                  onFocus={() => setL2(j)}
                                  onClick={closeMega}
                                  className={cn(
                                    "group/roll flex items-center justify-between gap-3 border-l-[3px] px-5 py-3 transition-colors",
                                    subText,
                                    menuArrow,
                                    on
                                      ? "border-[#273862] bg-[#273862]/[0.06] text-[#273862]"
                                      : "border-transparent text-slate-700 hover:text-[#273862]",
                                  )}
                                >
                                  <RollText className="leading-[1.5]">
                                    {g.title}
                                  </RollText>
                                  {on && <ArrowUpRight size={20} />}
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                      </div>

                      {/* ---- 3) links ---- */}
                      <div className="overflow-y-auto px-8 py-7">
                        {grp && (
                          <>
                            <Link prefetch={false}
                              href={fix(grp.href)}
                              onClick={closeMega}
                              className="mb-5 block border-b border-slate-100 pb-5 text-[18px] leading-[1.3] font-semibold tracking-[-0.02em] text-brand transition-opacity hover:opacity-80"
                            >
                              {grp.title}
                            </Link>
                            <ul className="flex flex-col gap-1">
                              {grp.links.map((link) => {
                                const href = fix(link.href);
                                const current = pathname === href;
                                return (
                                  <li key={link.label}>
                                    <Link prefetch={false}
                                      href={href}
                                      onClick={closeMega}
                                      aria-current={
                                        current ? "page" : undefined
                                      }
                                      className={cn(
                                        "group/roll flex items-center justify-between gap-3 border-l-[3px] px-5 py-2.5 transition-colors hover:bg-[#273862]/[0.06] hover:text-[#273862]",
                                        subText,
                                        menuArrow,
                                        current
                                          ? "border-[#273862] bg-[#273862]/[0.06] text-[#273862]"
                                          : "border-transparent text-slate-700",
                                      )}
                                    >
                                      <RollText className="leading-[1.5]">
                                        {link.label}
                                      </RollText>
                                      <ArrowUpRight size={20} />
                                    </Link>
                                  </li>
                                );
                              })}
                            </ul>
                          </>
                        )}
                      </div>
                    </div>
                  );
                })()}
              </div>

              {/* ===== Mobile accordion (pehle jaisa) ===== */}
              <Collapse open={servicesOpen}>
                <ul className="pb-2 pl-3.5 md:hidden">
                  <li>
                    <Link prefetch={false}
                      href="/services"
                      aria-current={
                        pathname === "/services" ? "page" : undefined
                      }
                      className={cn(
                        megaLink,
                        "hover:text-brand after:text-[13px] after:text-slate-400 after:content-['↗']",
                        pathname === "/services" &&
                          "text-brand after:text-brand",
                      )}
                    >
                      <RollText className="leading-[1.5]">
                        All Services
                      </RollText>
                    </Link>
                  </li>
                  {megaMenu.map((cat, i) => {
                    const on1 = l1 === i;
                    return (
                      <li key={cat.title}>
                        <Link prefetch={false}
                          href={fix(cat.href)}
                          aria-expanded={on1}
                          onClick={(e) =>
                            onTap(e, () => (setL1(on1 ? null : i), setL2(null)))
                          }
                          className={cn(
                            megaLink,
                            hasSubChevron,
                            on1 && "text-brand after:-rotate-45",
                          )}
                        >
                          <RollText className="leading-[1.5]">
                            {cat.title}
                          </RollText>
                        </Link>

                        <Collapse open={on1}>
                          <ul className="pl-3.5">
                            {cat.groups.map((g, j) => {
                              const on2 = on1 && l2 === j;
                              return (
                                <li key={g.title}>
                                  <Link prefetch={false}
                                    href={fix(g.href)}
                                    aria-expanded={on2}
                                    onClick={(e) =>
                                      onTap(e, () => setL2(on2 ? null : j))
                                    }
                                    className={cn(
                                      megaLink,
                                      hasSubChevron,
                                      on2 && "text-brand after:-rotate-45",
                                    )}
                                  >
                                    <RollText className="leading-[1.5]">
                                      {g.title}
                                    </RollText>
                                  </Link>

                                  <Collapse open={on2}>
                                    <ul className="pl-3.5">
                                      {g.links.map((link) => (
                                        <li key={link.label}>
                                          <Link prefetch={false}
                                            href={fix(link.href)}
                                            aria-current={
                                              pathname === fix(link.href)
                                                ? "page"
                                                : undefined
                                            }
                                            className={cn(
                                              megaLink,
                                              "hover:text-brand after:text-[13px] after:text-slate-400 after:transition after:content-['↗']",
                                              pathname === fix(link.href) &&
                                                "text-brand after:text-brand",
                                            )}
                                          >
                                            <RollText className="leading-[1.5]">
                                              {link.label}
                                            </RollText>
                                          </Link>
                                        </li>
                                      ))}
                                    </ul>
                                  </Collapse>
                                </li>
                              );
                            })}
                          </ul>
                        </Collapse>
                      </li>
                    );
                  })}
                </ul>
              </Collapse>
            </li>

            {/* Locations: simple link */}
            <li className="relative max-md:w-full max-md:border-b max-md:border-slate-100">
              <Link prefetch={false}
                href="/locations"
                aria-current={pathname === "/locations" ? "page" : undefined}
                className={cn(topLink, "text-black")}
              >
                <RollText className="leading-[1.5]">Locations</RollText>
              </Link>
            </li>

            {navLinks.map((link) => (
              <li
                key={link.label}
                className="relative max-md:w-full max-md:border-b max-md:border-slate-100"
              >
                <Link prefetch={false}
                  href={fix(link.href)}
                  aria-current={
                    pathname === fix(link.href) ? "page" : undefined
                  }
                  className={cn(topLink, "text-black")}
                >
                  <RollText className="leading-[1.5]">{link.label}</RollText>
                  {/* <NavDot /> */}
                </Link>
              </li>
            ))}

            {/* Mobile only: quote + call */}
            <li className="mt-4 flex flex-col gap-3 md:hidden">
              <Link prefetch={false}
                href="/contact"
                className="flex h-12 items-center justify-center gap-2 bg-brand text-[15px] font-bold tracking-[-0.02em] text-white transition-colors active:bg-brand-dark"
              >
                Get A Quote
                <ArrowUpRight size={14} />
              </Link>
              <a
                href={CONTACT.phone.href}
                className="text-center text-[15px] font-medium text-black"
              >
                Call us: {dashPhone(CONTACT.phone.label)}
              </a>
            </li>
          </ul>
        </nav>

        {/* ===== Right side ===== */}
        <div className="flex h-full items-center">
          {/* Need Support block (Adeco style: bada icon, light label, bada number) */}
          <div className="mr-4 flex shrink-0 items-center gap-4 whitespace-nowrap max-xl:hidden">
            {/* Adeco: koi gol background nahi — headset grey, bubble brand, dots khaali (white) */}
            <span className="grid shrink-0 place-items-center [&_svg]:size-[clamp(44px,3.3vw,52px)]">
              <SupportIcon />
            </span>
            <div className="flex flex-col leading-[1.4]">
              <span className="text-[15px] font-normal text-slate-400">
                Need Support
              </span>
              <a
                href={CONTACT.phone.href}
                className="text-lg font-medium tracking-[-0.01em] text-black transition-colors hover:text-brand"
              >
                Call us: {dashPhone(CONTACT.phone.label)}
              </a>
            </div>
          </div>

          {/* GET A QUOTE: arrow box ~60px chauda.
            Default: BLUE box (button jaisa same rang) + white arrow, beech me patli white line.
            Hover: white fill + blue (brand) arrow */}
          <Link prefetch={false}
            href="/contact"
            className="group/roll flex h-full shrink-0 items-stretch bg-brand text-white"
          >
            <span className="flex items-center px-[18px] text-[17px] font-bold tracking-[-0.02em] text-white max-md:px-3.5 max-md:text-[13px]">
              <RollText>Get A Quote</RollText>
            </span>
            <span
              className={cn(
                "relative grid w-[60px] place-items-center overflow-hidden border-l border-white/30 bg-brand text-[16px] text-white transition-colors max-md:w-[46px] [&_svg]:text-current",
                // Arrow icon size: 24px (badhana/ghatana ho to sirf ye value badlo)
                "[&_svg]:!size-6 [&_svg]:shrink-0",
                "before:absolute before:inset-0 before:-translate-x-full before:bg-[#FAF9F6] before:transition-transform before:content-['']",
                "group-hover/roll:text-brand group-hover/roll:before:translate-x-0",
                rollEase,
                "before:duration-300 before:ease-[cubic-bezier(0.16,1,0.3,1)]",
              )}
            >
              <span className="relative z-10 grid place-items-center">
                <ArrowUpRight size={24} />
              </span>
            </span>
          </Link>
        </div>
      </header>
    </>
  );
}
