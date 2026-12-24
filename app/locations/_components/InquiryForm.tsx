"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import Button from "@/components/ui/Button";
import { inquiryServices, support } from "../_data/content";

const FIELD =
  "mt-1.5 block w-full border-0 border-b border-[#0b0b0c]/40 bg-transparent px-0 pb-2 text-[16px] text-[#0b0b0c] outline-none transition-colors placeholder:text-[#6b7280] focus:border-[var(--cb-blue)] focus:shadow-[0_1px_0_var(--cb-blue)]";

/** Project inquiry form in the second section. Messages show in the admin under Locations > Inquiries. */
export default function InquiryForm({ title, note, button = "Send Project Inquiry" }: { title?: string; note?: string; button?: string }) {
  const page = usePathname();
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState<ReactNode>(null);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const values = Object.fromEntries(new FormData(e.currentTarget));
    setState("sending");
    setError(null);
    try {
      const res = await fetch("/api/locations/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, page }),
      });
      if (res.ok) return setState("sent");
      const data = await res.json().catch(() => null);
      if (res.status < 500 && data?.error) setError(data.error);
      else throw new Error();
    } catch {
      setError(
        <>
          Your message could not be sent. Please email{" "}
          <a href={`mailto:${support.email}`} className="font-semibold underline">{support.email}</a> or call{" "}
          <a href={`tel:${support.phone.replace(/[^+\d]/g, "")}`} className="font-semibold underline">{support.phone}</a>.
        </>,
      );
    }
    setState("idle");
  }

  return (
    <div
      id="inquiry"
      className="relative flex flex-1 scroll-mt-28 flex-col border-t-4 border-[var(--cb-blue)] bg-[#ffffff] px-[clamp(20px,2vw,36px)] py-[clamp(22px,2.6vw,52px)] text-black shadow-[0_30px_70px_-20px_rgba(11,94,166,0.35)]"
    >
      {state === "sent" ? (
        <div role="status" className="flex min-h-[380px] flex-1 flex-col items-center justify-center text-center">
          <span className="flex h-20 w-20 items-center justify-center bg-[var(--cb-blue)] text-white" style={{ clipPath: "polygon(0 0,calc(100% - 16px) 0,100% 16px,100% 100%,16px 100%,0 calc(100% - 16px))" }}>
            <svg viewBox="0 0 24 24" className="h-9 w-9" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
          </span>
          <p className="mt-6 mb-0 text-[clamp(26px,2.2vw,38px)] leading-[1.05] font-bold tracking-[-0.05em]">Thank you</p>
          <p className="mt-3 mb-0 max-w-[30ch] text-[17px] leading-[1.5] text-[#454545]">We have your project details and will get back to you within 24 hours.</p>
        </div>
      ) : (
        <form onSubmit={submit} className="flex flex-1 flex-col">
          <h2 className="m-0 text-[clamp(28px,2.6vw,48px)] leading-[1.05] font-bold tracking-[-0.055em] text-[#0b0b0c]">{title}</h2>
          <p className="mt-2 mb-[clamp(18px,1.8vw,32px)] text-[15px] text-[#454545]">{note}</p>
          {/* One field per row. The last field stretches, so the form always fills its full height */}
          <div className="flex flex-1 flex-col gap-[clamp(16px,1.35vw,26px)]">
            <Field label="Full Name *"><input name="name" required maxLength={100} autoComplete="name" placeholder="e.g. David Miller" className={FIELD} /></Field>
            <Field label="Work Email *"><input name="email" type="email" required maxLength={200} autoComplete="email" placeholder="name@company.com" className={FIELD} /></Field>
            <Field label="Phone Number *"><input name="phone" type="tel" required maxLength={40} autoComplete="tel" placeholder="With country code" className={FIELD} /></Field>
            <Field label="Firm / Company"><input name="company" maxLength={150} autoComplete="organization" placeholder="e.g. Foster & Partners" className={FIELD} /></Field>
            <Field label="Service Required *">
              <select name="service" required defaultValue="" className={`${FIELD} cursor-pointer`}>
                <option value="" disabled>Select a service</option>
                {inquiryServices.map((s) => <option key={s}>{s}</option>)}
              </select>
            </Field>
            <Field label="Project Details & Deliverables *" grow>
              <textarea name="details" required maxLength={4000} rows={4} placeholder="Project type, required LOD, timeline and available input" className={`${FIELD} min-h-[110px] flex-1 resize-none`} />
            </Field>
          </div>
          <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 opacity-0" />
          {error && <p role="alert" className="mt-4 mb-0 border-l-4 border-red-600 bg-red-50 px-4 py-3 text-[15px] text-red-900">{error}</p>}
          <Button type="submit" variant="brand" disabled={state === "sending"} className="mt-[clamp(20px,2vw,36px)] self-start">
            {state === "sending" ? "Sending..." : button}
          </Button>
        </form>
      )}
    </div>
  );
}

function Field({ label, grow, children }: { label: string; grow?: boolean; children: ReactNode }) {
  return (
    <label className={`text-[15px] font-semibold tracking-[-0.03em] text-[#0b0b0c] ${grow ? "flex flex-1 flex-col" : "block"}`}>
      {label}
      {children}
    </label>
  );
}