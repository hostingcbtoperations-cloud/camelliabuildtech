"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

/* ============================================================
   Cookie Consent — bottom-left popup (LIGHT BLUE theme, square corners)
   - Pehli visit pe 1.2s baad left-bottom se slide-in
   - Choice localStorage me save (dobara nahi dikhega)
   - <CookieSettingsButton /> se kabhi bhi dobara khulta hai
   ============================================================ */

const STORAGE_KEY = "cb_cookie_consent_v1";
const OPEN_EVENT = "cb:open-cookie-settings";

/* Light blue palette */
const BLUE_GRAD = "linear-gradient(135deg,#38bdf8 0%,var(--color-brand,#1270ff) 55%,#0b4fd6 100%)";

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
const CookieIco = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-full">
    <path d="M21 12.5A9 9 0 1 1 11.5 3a3 3 0 0 0 3.5 3.5 3 3 0 0 0 3.5 3.5 3 3 0 0 0 2.5 2.5z" />
    <circle cx="8.5" cy="9.5" r="1.1" fill="currentColor" />
    <circle cx="14" cy="15" r="1.1" fill="currentColor" />
    <circle cx="8.5" cy="15.5" r="1.1" fill="currentColor" />
    <circle cx="12.2" cy="11.6" r=".7" fill="currentColor" />
  </svg>
);
const CloseIco = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" className="size-full">
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);
const ShieldIco = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-full">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);
const ChartIco = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-full">
    <path d="M3 3v18h18" />
    <path d="m7 15 4-4 3 3 5-6" />
  </svg>
);
const MegaIco = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-full">
    <path d="M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1z" />
    <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" />
  </svg>
);
const ArrowIco = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-full">
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

/* ---------- Square blue toggle ---------- */
function Toggle({ checked, onChange, disabled, label }: { checked: boolean; onChange?: (v: boolean) => void; disabled?: boolean; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange?.(!checked)}
      style={checked ? { background: BLUE_GRAD } : undefined}
      className={`relative h-[24px] w-[44px] shrink-0 rounded-none border transition-all duration-300 ${
        checked ? "border-transparent" : "border-[#1270ff]/25 bg-white"
      } ${disabled ? "cursor-not-allowed opacity-70" : "cursor-pointer"}`}
    >
      <span
        className={`absolute top-[3px] size-[16px] rounded-none transition-all duration-300 ${
          checked ? "left-[24px] bg-white" : "left-[3px] bg-[#9fb6d4]"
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
    { key: "necessary", title: "Necessary", desc: "Required for the site to work.", icon: <ShieldIco />, checked: true, disabled: true, set: undefined, badge: "Always on" },
    { key: "analytics", title: "Analytics", desc: "Helps us improve our website.", icon: <ChartIco />, checked: analytics, disabled: false, set: setAnalytics, badge: "" },
    { key: "marketing", title: "Marketing", desc: "Relevant ads & campaign stats.", icon: <MegaIco />, checked: marketing, disabled: false, set: setMarketing, badge: "" },
  ];

  return createPortal(
    <>
      <div
        role="dialog"
        aria-modal="false"
        aria-labelledby="cookie-title"
        className={`font-['Switzer',HelveticaNeue-Light,'Helvetica_Neue',Helvetica,Arial,sans-serif] fixed bottom-6 left-6 z-[9999] w-[min(420px,calc(100vw-32px))] max-xs:bottom-4 max-xs:left-4
          transition-all duration-[650ms] ease-[cubic-bezier(.22,1,.36,1)]
          ${show ? "translate-x-0 translate-y-0 scale-100 opacity-100" : "-translate-x-8 translate-y-8 scale-95 opacity-0"}`}
      >
        {/* Square light-blue card */}
        <div className="relative rounded-none border border-[#38bdf8]/50">
          <div className="relative overflow-hidden rounded-none bg-[linear-gradient(160deg,#f3f9ff_0%,#e6f2ff_55%,#d9ecff_100%)] text-[#0b1b33]">
            {/* Soft blue glows */}
            <span aria-hidden="true" className="pointer-events-none absolute -top-24 -right-20 size-56 rounded-full bg-[#7dd3fc]/40 blur-3xl" />
            <span aria-hidden="true" className="pointer-events-none absolute -bottom-24 -left-16 size-48 rounded-full bg-[#1270ff]/10 blur-3xl" />
            {/* Blueprint grid (BIM feel) */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.08] [mask-image:linear-gradient(180deg,black,transparent_75%)]"
              style={{
                backgroundImage: "linear-gradient(#1270ff 1px,transparent 1px),linear-gradient(90deg,#1270ff 1px,transparent 1px)",
                backgroundSize: "22px 22px",
              }}
            />

            <div className="relative p-6 max-xs:p-5">
              {/* Header */}
              <div className="flex items-start gap-4">
                <span
                  className="relative grid size-12 shrink-0 place-items-center rounded-none p-[11px] text-white"
                  style={{ background: BLUE_GRAD }}
                >
                  <span className="block size-full">
                    <CookieIco />
                  </span>
                </span>

                <div className="min-w-0 flex-1">
                  <span className="mb-1.5 inline-flex items-center gap-1.5 rounded-none border border-[#1270ff]/25 bg-[#38bdf8]/15 px-2 py-[3px] text-[10px] font-bold tracking-[0.12em] text-[#0b4fd6] uppercase">
                    <span className="size-1.5 rounded-none bg-[#1270ff]" />
                    Cookies
                  </span>
                  <h2 id="cookie-title" className="text-[20px] leading-[1.15] font-bold tracking-[-0.03em]">
                    We value{" "}
                    <span className="bg-[linear-gradient(90deg,#0ea5e9,var(--color-brand,#1270ff),#0b4fd6)] bg-clip-text text-transparent">
                      your privacy
                    </span>
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={rejectAll}
                  aria-label="Close and reject optional cookies"
                  className="-mt-1 -mr-1 grid size-8 shrink-0 place-items-center rounded-none border border-[#1270ff]/20 bg-white/70 p-2 text-[#46607f] transition-all hover:rotate-90 hover:border-[#1270ff]/50 hover:text-[#1270ff]"
                >
                  <CloseIco />
                </button>
              </div>

              <p className="mt-3.5 text-[14px] leading-[1.55] tracking-[-0.01em] text-[#46607f]">
                We use cookies to enhance your browsing experience, analyse site traffic and deliver relevant content. See our{" "}
                <a href="/privacy-policy" className="font-semibold text-[#1270ff] underline decoration-[#1270ff]/40 underline-offset-4 transition-colors hover:text-[#0b4fd6] hover:decoration-[#0b4fd6]">
                  Privacy Policy
                </a>
                .
              </p>

              {/* Customize panel */}
              <div className={`grid transition-[grid-template-rows,opacity,margin] duration-500 ${custom ? "mt-4 grid-rows-[1fr] opacity-100" : "mt-0 grid-rows-[0fr] opacity-0"}`}>
                <div className="overflow-hidden">
                  <ul className="flex flex-col gap-2">
                    {rows.map((c) => (
                      <li
                        key={c.key}
                        className={`flex items-center gap-3 rounded-none border px-3 py-2.5 transition-colors duration-300 ${
                          c.checked ? "border-[#38bdf8]/50 bg-white/80" : "border-[#1270ff]/12 bg-white/45"
                        }`}
                      >
                        <span className={`grid size-8 shrink-0 place-items-center rounded-none p-[7px] transition-colors ${c.checked ? "bg-[#1270ff]/12 text-[#1270ff]" : "bg-[#1270ff]/5 text-[#8ea3c2]"}`}>
                          {c.icon}
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="flex items-center gap-2 text-[14px] leading-[1.2] font-bold tracking-[-0.02em] text-[#0b1b33]">
                            {c.title}
                            {c.badge && <span className="rounded-none bg-[#38bdf8]/20 px-1.5 py-[2px] text-[9px] font-bold tracking-[0.06em] text-[#0b4fd6] uppercase">{c.badge}</span>}
                          </p>
                          <p className="mt-0.5 text-[12px] leading-[1.35] text-[#5b7391]">{c.desc}</p>
                        </div>
                        <Toggle label={c.title} checked={c.checked} disabled={c.disabled} onChange={c.set} />
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Buttons */}
              <div className="mt-5 flex gap-2.5">
                <button
                  type="button"
                  onClick={custom ? saveChoice : acceptAll}
                  style={{ background: BLUE_GRAD }}
                  className="group relative flex flex-[1.4] items-center justify-center gap-2 overflow-hidden rounded-none px-5 py-3 text-[14px] font-bold tracking-[-0.01em] text-white transition-all duration-300 hover:-translate-y-0.5"
                >
                  <span className="relative">{custom ? "Save preferences" : "Accept all"}</span>
                  <span className="relative grid size-5 place-items-center rounded-none bg-white p-[4px] text-[#1270ff] transition-transform duration-300 group-hover:rotate-45">
                    <ArrowIco />
                  </span>
                </button>
                <button
                  type="button"
                  onClick={rejectAll}
                  className="flex-1 rounded-none border border-[#1270ff]/25 bg-white px-4 py-3 text-[14px] font-bold tracking-[-0.01em] text-[#0b2a5c] transition-all duration-300 hover:border-[#1270ff]/60 hover:bg-[#e0efff]"
                >
                  Reject
                </button>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-[#1270ff]/12 pt-3.5">
                <button
                  type="button"
                  onClick={() => setCustom((v) => !v)}
                  aria-expanded={custom}
                  className="group inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#1270ff] transition-colors hover:text-[#0b4fd6]"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-[15px] transition-transform duration-500 group-hover:rotate-90">
                    <circle cx="12" cy="12" r="3" />
                    <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" />
                  </svg>
                  {custom ? "Hide settings" : "Customize settings"}
                </button>
                <span className="text-[11px] font-medium tracking-[0.02em] text-[#0b1b33]/40">Camellia Buildtech</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>,
    document.body
  );
}

/* Footer ke legal links me — popup dobara kholta hai */
export function CookieSettingsButton({ className = "" }: { className?: string }) {
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))} className={className}>
      Cookie Settings
    </button>
  );
}