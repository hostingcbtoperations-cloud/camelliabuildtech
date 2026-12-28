"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn, isDesktop } from "@/lib/utils";
import { ArrowUpRight, ChevronDown } from "@/components/ui/Icons";

type MenuCountry = {
  name: string;
  href: string;
  total: number;
  regions: string;
  states: { name: string; href: string }[];
};

/* Header.tsx ke Services menu jaise hi styles */
const rollEase =
  "duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none";
const subText =
  "text-[16px] font-semibold leading-[1.5] tracking-[-0.02em] capitalize";
const mobileLink = cn(
  "group/roll flex w-full items-center justify-between gap-3 px-2.5 py-3 text-left text-slate-700 transition-colors",
  subText,
);

function RollText({ children }: { children: ReactNode }) {
  return (
    <span className="relative inline-flex overflow-hidden leading-[1.5]">
      <span className={cn("block transition-transform group-hover/roll:translate-y-full", rollEase)}>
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

function Collapse({ open, children }: { open: boolean; children: ReactNode }) {
  return (
    <div
      className={cn(
        "grid transition-[grid-template-rows,visibility] duration-300 ease-out md:hidden",
        open ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]",
      )}
    >
      <div className="min-h-0 overflow-hidden">{children}</div>
    </div>
  );
}

export default function LocationsMenu() {
  const pathname = usePathname();
  const [countries, setCountries] = useState<MenuCountry[]>([]);
  const [active, setActive] = useState(0); // desktop: hover wali country
  const [closed, setClosed] = useState(false); // desktop: link click ke baad menu band
  const [open, setOpen] = useState(false); // mobile: "Locations" khula
  const [openCountry, setOpenCountry] = useState<string | null>(null); // mobile: khuli country

  // List na aaye to bhi "Locations" ek normal link ki tarah chalta hai
  useEffect(() => {
    let live = true;
    fetch("/api/locations")
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => live && Array.isArray(data) && setCountries(data))
      .catch(() => {});
    return () => {
      live = false;
    };
  }, []);

  useEffect(() => {
    setOpen(false);
    setOpenCountry(null);
  }, [pathname]);

  const close = () => setClosed(true);
  const country = countries[active] ?? countries[0];

  return (
    <li
      className="group/loc max-md:w-full max-md:border-b max-md:border-slate-100"
      onMouseLeave={() => setClosed(false)}
    >
      <Link prefetch={false}
        href="/locations"
        aria-expanded={open}
        aria-current={pathname === "/locations" ? "page" : undefined}
        onClick={(e) => {
          if (isDesktop()) return close();
          if (!countries.length) return;
          e.preventDefault();
          setOpen((v) => !v);
        }}
        className={cn(
          "group/roll flex items-center py-3.5 whitespace-nowrap text-black transition-colors hover:text-[#273862] max-md:justify-between md:py-[30px]",
          subText,
          !closed && "md:group-hover/loc:text-[#273862]",
        )}
      >
        <RollText>Locations</RollText>
        <ChevronDown className={cn("text-subtle transition-transform md:hidden", open && "rotate-180")} />
      </Link>

      {/* ===== Desktop: left = countries, right = states ===== */}
      {country && (
        <div
          className={cn(
            "absolute top-full left-1/2 w-[min(1060px,calc(100vw-48px))] -translate-x-1/2 max-md:hidden",
            "invisible translate-y-2.5 opacity-0 transition-[opacity,transform,visibility] duration-250",
            !closed &&
              "group-has-[:focus-visible]/loc:visible group-has-[:focus-visible]/loc:translate-y-0 group-has-[:focus-visible]/loc:opacity-100 group-hover/loc:visible group-hover/loc:translate-y-0 group-hover/loc:opacity-100",
            "before:absolute before:inset-x-0 before:-top-6 before:h-6 before:content-['']",
          )}
        >
          <div className="grid max-h-[calc(100dvh-var(--header-h)-24px)] min-h-[420px] grid-cols-[minmax(230px,280px)_minmax(0,1fr)] overflow-hidden border-t-2 border-brand bg-[#FAF9F6] shadow-[0_24px_48px_rgba(0,10,30,0.14)]">
            <ul className="flex flex-col overflow-y-auto border-r border-slate-100 bg-slate-50/80 py-5">
              {countries.map((c, i) => {
                const on = c === country;
                return (
                  <li key={c.href}>
                    <Link prefetch={false}
                      href={c.href}
                      onMouseEnter={() => setActive(i)}
                      onFocus={() => setActive(i)}
                      onClick={close}
                      className={cn(
                        "group/roll flex items-center justify-between gap-3 border-l-[3px] px-6 py-2.5 transition-colors",
                        subText,
                        on
                          ? "border-[#273862] bg-[#FAF9F6] text-[#273862]"
                          : "border-transparent text-slate-700 hover:text-[#273862]",
                      )}
                    >
                      <RollText>{c.name}</RollText>
                      <span
                        aria-hidden="true"
                        className={cn(
                          "size-2.5 shrink-0 rotate-45 border-t-2 border-r-2 transition-transform",
                          on ? "translate-x-0.5 border-[#273862]" : "border-slate-400",
                        )}
                      />
                    </Link>
                  </li>
                );
              })}
              <li className="mx-6 mt-auto border-t border-slate-200 pt-4">
                <Link prefetch={false}
                  href="/locations"
                  onClick={close}
                  className={cn(
                    "group/roll inline-flex items-center gap-2 text-black transition-colors hover:text-[#273862] [&_svg]:!size-5 [&_svg]:shrink-0",
                    subText,
                  )}
                >
                  <RollText>All Locations</RollText>
                  <ArrowUpRight size={20} />
                </Link>
              </li>
            </ul>

            <div className="overflow-y-auto px-8 py-7">
              <Link prefetch={false}
                href={country.href}
                onClick={close}
                className="mb-5 flex items-center gap-2 border-b border-slate-100 pb-5 text-[22px] leading-[1.2] font-semibold tracking-[-0.03em] text-brand transition-opacity hover:opacity-80 [&_svg]:!size-5 [&_svg]:shrink-0"
              >
                {country.name}
                <ArrowUpRight size={20} />
              </Link>
              <ul className="grid grid-cols-2 gap-x-3 gap-y-1 lg:grid-cols-3">
                {country.states.map((s) => (
                  <li key={s.href}>
                    <Link prefetch={false}
                      href={s.href}
                      onClick={close}
                      aria-current={pathname === s.href ? "page" : undefined}
                      className={cn(
                        "group/roll flex h-full items-center border-l-[3px] px-4 py-2.5 transition-colors hover:bg-[#273862]/[0.06] hover:text-[#273862]",
                        subText,
                        pathname === s.href
                          ? "border-[#273862] bg-[#273862]/[0.06] text-[#273862]"
                          : "border-transparent text-slate-700",
                      )}
                    >
                      <RollText>{s.name}</RollText>
                    </Link>
                  </li>
                ))}
              </ul>
              {country.total > country.states.length && (
                <Link prefetch={false}
                  href={country.href}
                  onClick={close}
                  className={cn(
                    "group/roll mt-5 ml-[19px] inline-flex items-center gap-2 text-black transition-colors hover:text-[#273862] [&_svg]:!size-5 [&_svg]:shrink-0",
                    subText,
                  )}
                >
                  <RollText>{`View All ${country.total} ${country.regions}`}</RollText>
                  <ArrowUpRight size={20} />
                </Link>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ===== Mobile accordion ===== */}
      <Collapse open={open}>
        <ul className="pb-2 pl-3.5">
          <li>
            <Link prefetch={false} href="/locations" className={mobileLink}>
              All Locations
              <ArrowUpRight size={14} />
            </Link>
          </li>
          {countries.map((c) => {
            const on = openCountry === c.href;
            return (
              <li key={c.href}>
                <button
                  type="button"
                  aria-expanded={on}
                  onClick={() => setOpenCountry(on ? null : c.href)}
                  className={cn(mobileLink, on && "text-brand")}
                >
                  {c.name}
                  <ChevronDown className={cn("text-subtle transition-transform", on && "rotate-180")} />
                </button>
                <Collapse open={on}>
                  <ul className="pl-3.5">
                    <li>
                      <Link prefetch={false} href={c.href} className={mobileLink}>
                        {`All ${c.name}`}
                        <ArrowUpRight size={14} />
                      </Link>
                    </li>
                    {c.states.map((s) => (
                      <li key={s.href}>
                        <Link prefetch={false}
                          href={s.href}
                          aria-current={pathname === s.href ? "page" : undefined}
                          className={cn(mobileLink, pathname === s.href && "text-brand")}
                        >
                          {s.name}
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
}
