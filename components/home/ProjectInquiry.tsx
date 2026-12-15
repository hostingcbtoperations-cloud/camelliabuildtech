"use client";

import { useId, useState, type FormEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { pageContainer } from "@/components/ui/container";
import { Button } from "@/components/ui/Button";

/* -------------------------------------------------------------------------- */
/*  "Let's Discuss Your Project" — Adeco style section                        */
/*  Left: dark navy panel (brand fade + glass strips) — heading, 3 promises,  */
/*        contact.  Right: form (Adeco jaise sirf neeche line wale inputs).   */
/*  Rakho: components/shared/ProjectInquiry.tsx — kisi bhi page pe <ProjectInquiry /> */
/*  Submit -> POST /api/leads (source: "project") -> Supabase lead + Brevo   */
/*  emails + WhatsApp alert (contact form wala hi route).                     */
/* -------------------------------------------------------------------------- */

const SERVICES = [
  "Architectural BIM & Revit Modeling",
  "Structural BIM Services",
  "MEP BIM Services",
  "Scan to BIM / Point Cloud Modeling",
  "Scan to CAD Drafting",
  "CAD Drafting Services",
  "PDF / Sketch to CAD Conversion",
  "3D Rendering Services",
  "Other / Not sure yet",
];

const CODES = [
  { flag: "🇺🇸", code: "+1", name: "USA / Canada" },
  { flag: "🇬🇧", code: "+44", name: "United Kingdom" },
  { flag: "🇦🇺", code: "+61", name: "Australia" },
  { flag: "🇦🇪", code: "+971", name: "UAE" },
  { flag: "🇸🇦", code: "+966", name: "Saudi Arabia" },
  { flag: "🇮🇳", code: "+91", name: "India" },
  { flag: "🇩🇪", code: "+49", name: "Germany" },
  { flag: "🇳🇿", code: "+64", name: "New Zealand" },
];

const PROMISES = [
  { icon: "clock", title: "Reply within 24 hours", text: "A BIM / CAD specialist reviews your scope — not a bot." },
  { icon: "quote", title: "Fixed, transparent quote", text: "Clear price and timeline up front. No hidden fees." },
  { icon: "shield", title: "Your data stays private", text: "NDA on request, secure file transfer, zero reuse." },
] as const;

const BRAND = "2,149,244";

/* Adeco input: label upar, sirf neeche line, focus pe brand */
const label = "block text-[clamp(14px,0.95vw,17px)] font-semibold tracking-[-0.03em] text-[#0b0b0c]";
const req = <span className="text-brand"> *</span>;
const field =
  "mt-2 block w-full border-0 border-b border-[#0b0b0c]/25 bg-transparent px-0 pb-3 text-[16px] text-[#0b0b0c] outline-none transition-colors placeholder:text-[#9aa1ab] focus:border-brand";

/* Left list ke icons: har promise ka apna icon (line style, currentColor) */
const Ico = ({ children }: { children: ReactNode }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);
/* 24 ghante: ghadi + tez arrow */
const IconClock = () => (
  <Ico>
    <circle cx="12" cy="13" r="8" />
    <path d="M12 9v4l2.5 2.5" />
    <path d="M9 2h6" />
    <path d="M12 2v3" />
  </Ico>
);
/* Fixed quote: document + check */
const IconQuote = () => (
  <Ico>
    <path d="M14 2H7a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7z" />
    <path d="M14 2v5h5" />
    <path d="m9 14.5 2 2 4-4" />
  </Ico>
);
/* Data private: shield + lock */
const IconShield = () => (
  <Ico>
    <path d="M12 2.5 4.5 5.5v6c0 4.6 3.1 8.6 7.5 10 4.4-1.4 7.5-5.4 7.5-10v-6z" />
    <rect x="9" y="11" width="6" height="5" rx="1" />
    <path d="M10.2 11V9.6a1.8 1.8 0 0 1 3.6 0V11" />
  </Ico>
);
const IconPhone = () => (
  <Ico>
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.8 2z" />
  </Ico>
);
const IconMail = () => (
  <Ico>
    <rect x="2.5" y="4.5" width="19" height="15" rx="2" />
    <path d="m3 6 9 7 9-7" />
  </Ico>
);

/* Icon box: brand fill, kata kona, halka glow — BADA: box ~68px, icon ~34px */
const iconBox =
  "grid size-[clamp(52px,3.8vw,68px)] shrink-0 place-items-center bg-brand text-white shadow-[0_10px_30px_-8px_rgba(2,149,244,0.7)] " +
  "[clip-path:polygon(0_0,calc(100%-10px)_0,100%_10px,100%_100%,0_100%)] [&_svg]:size-[clamp(26px,1.8vw,34px)] " +
  "transition-transform duration-300 group-hover:-translate-y-0.5";

export default function ProjectInquiry({
  title = "Let's discuss\nyour project",
  text = "Share your project requirements and our team will get back to you with the right BIM and CAD solution within 24 hours.",
  phone = { label: "+1 (689) 999 0047", href: "tel:+16899990047" },
  email = { label: "info@camelliabuildtech.com", href: "mailto:info@camelliabuildtech.com" },
  defaultService,
}: {
  title?: string;
  text?: string;
  phone?: { label: string; href: string };
  email?: { label: string; href: string };
  /** service page pe us service ko pehle se select karo */
  defaultService?: string;
}) {
  const uid = useId();
  const [code, setCode] = useState("+1");
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // await ke baad e.currentTarget null ho jata hai — form pehle hi pakad lo
    const form = e.currentTarget;
    const f = new FormData(form);
    const get = (k: string) => String(f.get(k) ?? "").trim();

    const company = get("company");
    const service = get("service");
    // company ke liye alag column nahi hai -> message ke upar jod do (lead me dikh jayega)
    const message = [company && `Company: ${company}`, get("details")].filter(Boolean).join("\n\n");

    setStatus("sending");
    setErrorMsg("");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "project", // schema sirf "contact" | "project" leta hai
          name: get("name"),
          email: get("email"),
          phone: `${get("countryCode")} ${get("phone")}`.trim(),
          subject: service,
          project_type: service,
          message,
          website: get("website"), // honeypot (bots bharte hain)
        }),
      });
      const json = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(json.error || "Something went wrong. Please try again.");
      form.reset();
      setCode("+1");
      setStatus("done");
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      setStatus("error");
    }
  }

  return (
    <section id="inquiry" className="relative z-2 bg-[#f4f4f4] py-[clamp(64px,7.5vw,140px)]">
      {/* Desktop: dono side barabar (50 / 50) */}
      <div className={cn(pageContainer, "grid grid-cols-1 lg:grid-cols-2")}>
        {/* ================= Left: dark panel ================= */}
        <div className="relative isolate overflow-hidden bg-navy px-[clamp(24px,3.1vw,60px)] py-[clamp(36px,4.2vw,80px)] text-white">
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-1"
            style={{ background: `linear-gradient(160deg, transparent 35%, rgba(${BRAND},0.35) 70%, rgba(${BRAND},0.85) 100%)` }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-1"
            style={{
              background:
                "repeating-linear-gradient(to right, rgba(255,255,255,0.06) 0px, rgba(255,255,255,0.015) 50px, transparent 100px, rgba(0,0,0,0.08) 139px, rgba(255,255,255,0.09) 140px)",
              maskImage: "linear-gradient(to top, #000 0%, transparent 70%)",
              WebkitMaskImage: "linear-gradient(to top, #000 0%, transparent 70%)",
            }}
          />

          <span className="inline-flex h-[clamp(30px,2.3vw,40px)] items-center bg-brand px-[clamp(16px,1.4vw,26px)] text-[clamp(13px,1vw,17px)] font-bold tracking-[-0.03em] uppercase clip-corner-10">
            Get A Free Quote
          </span>
          <h2 className="mt-[clamp(18px,2vw,36px)] text-[clamp(36px,4.2vw,80px)] leading-[0.98] font-bold tracking-[-0.065em]">
            {title.split("\n").map((l, i) => (
              <span key={i} className="block">
                {l}
              </span>
            ))}
          </h2>
          <p className="mt-[clamp(14px,1.4vw,26px)] max-w-[520px] text-[clamp(15px,1.2vw,20px)] leading-[1.6] tracking-[-0.015em] text-white/70">{text}</p>

          <ul className="mt-[clamp(28px,3vw,56px)] border-t border-white/15">
            {PROMISES.map((p) => (
              <li key={p.title} className="group flex items-center gap-[clamp(14px,1.2vw,22px)] border-b border-white/15 py-[clamp(16px,1.4vw,26px)]">
                <span className={iconBox}>
                  {p.icon === "clock" ? <IconClock /> : p.icon === "quote" ? <IconQuote /> : <IconShield />}
                </span>
                <span>
                  <span className="block text-[clamp(19px,1.6vw,28px)] leading-[1.2] font-semibold tracking-[-0.04em]">{p.title}</span>
                  <span className="mt-1.5 block text-[clamp(15px,1.1vw,19px)] leading-[1.5] text-white/60">{p.text}</span>
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-[clamp(28px,3vw,56px)] grid gap-5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            <a href={phone.href} className="group flex items-center gap-4">
              <span className={cn(iconBox, "bg-[#FAF9F6]/10 shadow-none group-hover:bg-brand")}>
                <IconPhone />
              </span>
              <span className="min-w-0">
                <span className="block text-[13px] tracking-[0.08em] text-white/50 uppercase">Call us</span>
                <span className="mt-1 block text-[clamp(17px,1.35vw,24px)] font-semibold tracking-[-0.03em] transition-colors group-hover:text-brand">
                  {phone.label}
                </span>
              </span>
            </a>
            <a href={email.href} className="group flex min-w-0 items-center gap-4">
              <span className={cn(iconBox, "bg-[#FAF9F6]/10 shadow-none group-hover:bg-brand")}>
                <IconMail />
              </span>
              <span className="min-w-0">
                <span className="block text-[13px] tracking-[0.08em] text-white/50 uppercase">Email us</span>
                <span className="mt-1 block truncate text-[clamp(17px,1.35vw,24px)] font-semibold tracking-[-0.03em] transition-colors group-hover:text-brand">
                  {email.label}
                </span>
              </span>
            </a>
          </div>
        </div>

        {/* ================= Right: form ================= */}
        <form onSubmit={handleSubmit} className="relative bg-[#FAF9F6] px-[clamp(24px,3.6vw,70px)] py-[clamp(36px,4.2vw,80px)]">
          <h3 className="text-[clamp(24px,2.2vw,42px)] leading-[1.05] font-bold tracking-[-0.055em] text-[#0b0b0c]">Tell us about your project</h3>
          <p className="mt-2 text-[clamp(14px,1.05vw,18px)] text-[#7a7d84]">Fields marked * are required.</p>

          <div className="mt-[clamp(28px,3vw,52px)] grid grid-cols-1 gap-y-[clamp(24px,2.4vw,40px)]">{/* har input apni alag row me, poori width */}
            <label className="block">
              <span className={label}>Full Name{req}</span>
              <input name="name" required autoComplete="name" placeholder="e.g. David Miller" className={field} />
            </label>
            <label className="block">
              <span className={label}>Work Email{req}</span>
              <input name="email" type="email" required autoComplete="email" placeholder="name@company.com" className={field} />
            </label>

            <div>
              <label htmlFor={`${uid}-phone`} className={label}>
                Phone Number{req}
              </label>
              <div className="mt-2 flex items-end border-b border-[#0b0b0c]/25 transition-colors focus-within:border-brand">
                <select
                  name="countryCode"
                  aria-label="Country code"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  className="shrink-0 cursor-pointer border-0 bg-transparent py-0 pr-2 pb-3 pl-0 text-[16px] font-semibold text-[#0b0b0c] outline-none"
                >
                  {CODES.map((c) => (
                    <option key={c.code + c.name} value={c.code}>
                      {c.flag} {c.code}
                    </option>
                  ))}
                </select>
                <span aria-hidden="true" className="mb-3 h-5 w-px shrink-0 bg-[#0b0b0c]/20" />
                <input
                  id={`${uid}-phone`}
                  name="phone"
                  type="tel"
                  required
                  autoComplete="tel-national"
                  placeholder="(555) 000-0000"
                  className="min-w-0 flex-1 border-0 bg-transparent pb-3 pl-3 text-[16px] text-[#0b0b0c] outline-none placeholder:text-[#9aa1ab]"
                />
              </div>
            </div>
            <label className="block">
              <span className={label}>
                Firm / Company <span className="font-normal text-[#9aa1ab]">(Optional)</span>
              </span>
              <input name="company" autoComplete="organization" placeholder="e.g. Foster & Partners" className={field} />
            </label>

            <label className="block">
              <span className={label}>Service Required{req}</span>
              <select name="service" required defaultValue={defaultService ?? ""} className={cn(field, "cursor-pointer")}>
                <option value="" disabled>
                  Select a service
                </option>
                {SERVICES.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className={label}>Project Details & Deliverables{req}</span>
              <textarea
                name="details"
                required
                rows={4}
                placeholder="Project type, required LOD, target timeline, and available input (drawings / point cloud scans)…"
                className={cn(field, "min-h-[clamp(110px,8vw,150px)] resize-y")}
              />
            </label>
          </div>

          {/* honeypot — logon ko nahi dikhta, bots bharte hain */}
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="absolute -left-[9999px] h-0 w-0 opacity-0"
          />

          <div className="mt-[clamp(28px,3vw,52px)] flex flex-wrap items-center gap-x-6 gap-y-4">
            {/* common Button (outline: black border + black text, white form pe) — href nahi diya, isliye asli submit <button> banta hai */}
            <Button type="submit" variant="outline" disabled={status === "sending"}>
              {status === "sending" ? "Sending…" : "Send Project Inquiry"}
            </Button>
            <p aria-live="polite" className="text-[15px]">
              {status === "done" && <span className="font-medium text-brand">Thank you! We&apos;ll get back to you within 24 hours.</span>}
              {status === "error" && <span className="text-red-600">{errorMsg || "Something went wrong. Please try again."}</span>}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}