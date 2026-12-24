"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Button from "../ui/Button";
 
/* ============================================================
   Cookie Consent — bottom BAR (Getty-style banner)
   - Dark blue → light blue gradient
   - 2 white outline buttons (transparent bg + white border),
     Button component ka "outline-light" variant
   - Pehli visit pe 1.2s baad neeche se slide-up
   - Choice localStorage me save (dobara nahi dikhega)
   - <CookieSettingsButton /> se kabhi bhi dobara khulta hai
   ============================================================ */

const STORAGE_KEY = "cb_cookie_consent_v1";
const OPEN_EVENT = "cb:open-cookie-settings";

/* Dark blue → light blue */
const BAR_GRAD = "linear-gradient(90deg,#06173f 0%,#0b3a9e 35%,var(--color-brand,#1270ff) 70%,#3d9bff 100%)";

const MOBILE_BTN =
  "flex min-h-[48px] items-center justify-center rounded-none border border-white px-2 text-center text-[14px] leading-[1.2] font-semibold text-white transition-colors active:bg-white/15";

export type CookiePrefs = {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
  date: string;
};

/* Kahin bhi use karo: getCookieConsent()?.analytics */
export function getCookieConsent(): CookiePrefs | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as CookiePrefs) : null;
  } catch {
    return null;
  }
}

function saveConsent(analytics: boolean, marketing: boolean) {
  const prefs: CookiePrefs = { necessary: true, analytics, marketing, date: new Date().toISOString() };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
  } catch {}
  window.dispatchEvent(new CustomEvent("cb:cookie-consent", { detail: prefs }));
}

/* ---------- Icons ---------- */
const CloseIco = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" className="size-full">
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);
const GearIco = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-full">
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" />
  </svg>
);

/* ---------- Toggle (white on blue bar) ---------- */
function Toggle({ checked, onChange, disabled, label }: { checked: boolean; onChange?: (v: boolean) => void; disabled?: boolean; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange?.(!checked)}
      className={`relative h-[22px] w-[40px] shrink-0 rounded-none border-2 transition-all duration-300 ${
        checked ? "border-white bg-white" : "border-white/60 bg-transparent"
      } ${disabled ? "cursor-not-allowed opacity-70" : "cursor-pointer"}`}
    >
      <span
        className={`absolute top-[2px] size-[14px] rounded-none transition-all duration-300 ${
          checked ? "left-[20px] bg-[#0b3a9e]" : "left-[2px] bg-white/70"
        }`}
      />
    </button>
  );
}

export default function CookieConsent() {
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);
  const [show, setShow] = useState(false);
  const [custom, setCustom] = useState(false);
  const [analytics, setAnalytics] = useState(true);
  const [marketing, setMarketing] = useState(false);

  useEffect(() => {
    setMounted(true);
    const saved = getCookieConsent();
    let t: ReturnType<typeof setTimeout> | undefined;
    if (!saved) t = setTimeout(() => openPopup(false), 1200);
    else {
      setAnalytics(saved.analytics);
      setMarketing(saved.marketing);
    }
    const onOpen = () => openPopup(true);
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => {
      if (t) clearTimeout(t);
      window.removeEventListener(OPEN_EVENT, onOpen);
    };
  }, []);

  function openPopup(withSettings: boolean) {
    setCustom(withSettings);
    setOpen(true);
    requestAnimationFrame(() => requestAnimationFrame(() => setShow(true)));
  }
  function close() {
    setShow(false);
    setTimeout(() => setOpen(false), 500);
  }

  const acceptAll = () => { setAnalytics(true); setMarketing(true); saveConsent(true, true); close(); };
  const rejectAll = () => { setAnalytics(false); setMarketing(false); saveConsent(false, false); close(); };
  const saveChoice = () => { saveConsent(analytics, marketing); close(); };

  if (!mounted || !open) return null;

  const rows = [
    { key: "necessary", title: "Necessary", desc: "Required for the site to work.", checked: true, disabled: true, set: undefined, badge: "Always on" },
    { key: "analytics", title: "Analytics", desc: "Helps us improve our website.", checked: analytics, disabled: false, set: setAnalytics, badge: "" },
    { key: "marketing", title: "Marketing", desc: "Relevant ads & campaign stats.", checked: marketing, disabled: false, set: setMarketing, badge: "" },
  ];

  return createPortal(
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-title"
      className={`font-['Switzer',HelveticaNeue-Light,'Helvetica_Neue',Helvetica,Arial,sans-serif] fixed inset-x-4 bottom-4 z-[9999] mx-auto max-w-[1280px] sm:inset-x-6 sm:bottom-6
        transition-all duration-[600ms] ease-[cubic-bezier(.22,1,.36,1)]
        ${show ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}
    >
      <div
        className="relative overflow-hidden rounded-none text-white shadow-[0_18px_50px_-12px_rgba(6,23,63,0.55)]"
        style={{ background: BAR_GRAD }}
      >
        {/* Subtle blueprint grid (BIM feel) */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.07] [mask-image:linear-gradient(90deg,transparent,black_40%,black)]"
          style={{
            backgroundImage: "linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)",
            backgroundSize: "22px 22px",
          }}
        />

        <div className="relative px-5 py-4 sm:px-6 lg:py-3.5">
          {/* Customize panel (expands above main row) */}
          <div className={`grid transition-[grid-template-rows,opacity,margin] duration-500 ${custom ? "mb-4 grid-rows-[1fr] opacity-100" : "mb-0 grid-rows-[0fr] opacity-0"}`}>
            <div className="overflow-hidden">
              {/* Mobile: heading X button ke saath same line me */}
              <p className="mb-3 text-[15px] leading-6 font-bold md:hidden">Cookie settings</p>
              <ul className="grid gap-2 md:grid-cols-3 md:pr-10">
                {rows.map((c) => (
                  <li key={c.key} className="flex items-center gap-3 rounded-none border border-white/25 bg-white/[0.06] px-3 py-2.5">
                    <div className="min-w-0 flex-1">
                      <p className="flex items-center gap-2 text-[14px] leading-[1.2] font-bold">
                        {c.title}
                        {c.badge && <span className="rounded-none bg-white/15 px-1.5 py-[2px] text-[9px] font-bold tracking-[0.06em] uppercase">{c.badge}</span>}
                      </p>
                      <p className="mt-0.5 text-[12px] leading-[1.35] text-white/75">{c.desc}</p>
                    </div>
                    <Toggle label={c.title} checked={c.checked} disabled={c.disabled} onChange={c.set} />
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Main row */}
          <div className="flex flex-col gap-4 sm:pr-10 lg:flex-row lg:items-center lg:gap-6">
            {/* Badge + text */}
            <div className="flex min-w-0 flex-1 flex-col items-start gap-3 sm:flex-row lg:items-center">
              <span className="shrink-0 rounded-full bg-[#38bdf8] px-3 py-[3px] text-[12px] font-semibold text-[#06173f] sm:mt-0.5 lg:mt-0">
                Cookies
              </span>
              <p className="text-[14px] leading-[1.5] text-white/95">
                <span id="cookie-title" className="font-semibold text-white">We value your privacy.</span>{" "}
                We use cookies to enhance your browsing experience, analyse site traffic and deliver relevant content. See our{" "}
                <a href="/privacy-policy" className="font-semibold underline decoration-white/50 underline-offset-4 transition-colors hover:decoration-white">
                  Privacy Policy
                </a>
                .
              </p>
            </div>

            {/* Actions */}
            <div className="flex flex-col items-start gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
              <button
                type="button"
                onClick={() => setCustom((v) => !v)}
                aria-expanded={custom}
                className="group inline-flex items-center gap-1.5 text-[13px] font-semibold text-white/90 underline-offset-4 transition-colors hover:text-white hover:underline"
              >
                <span className="block size-[15px] transition-transform duration-500 group-hover:rotate-90">
                  <GearIco />
                </span>
                {custom ? "Hide settings" : "Customize"}
              </button>

              {/* Mobile: 2 equal-width buttons, ek hi row me (no arrow) */}
              <div className="grid w-full grid-cols-2 gap-3 sm:hidden">
                <button type="button" onClick={rejectAll} className={MOBILE_BTN}>
                  Reject
                </button>
                <button type="button" onClick={custom ? saveChoice : acceptAll} className={MOBILE_BTN}>
                  {custom ? "Save preferences" : "Accept all"}
                </button>
              </div>

              {/* sm+ : original Button component */}
              <div className="hidden items-center gap-3 sm:flex">
                <Button variant="outline-light" onClick={rejectAll} className="shrink-0">
                  Reject
                </Button>
                <Button variant="outline-light" onClick={custom ? saveChoice : acceptAll} className="shrink-0">
                  {custom ? "Save preferences" : "Accept all"}
                </Button>
              </div>
            </div>
          </div>

          {/* Close (X) — top-right like Getty */}
          <button
            type="button"
            onClick={rejectAll}
            aria-label="Close and reject optional cookies"
            className="absolute top-3 right-3 grid size-8 place-items-center rounded-none p-2 text-white/80 transition-all hover:rotate-90 hover:text-white lg:top-1/2 lg:-translate-y-1/2 lg:hover:-translate-y-1/2"
          >
            <CloseIco />
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}

/* Footer ke legal links me — popup dobara kholta hai */
export function CookieSettingsButton({ className = "" }: { className?: string }) {
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))} className={className}>
   Cookie Preferences
    </button>
  );
}