"use client";

import { useState, type FormEvent } from "react";
import { cn } from "@/lib/utils";
import CountryCodeSelect from "../shared/CountryCodeSelect";
import { Button } from "@/components/ui/Button";
 
/* -------------------------------------------------------------------------- */
/*  Contact form → POST /api/leads (source: "contact")                         */
/*  Entries appear in Admin → Leads.                                           */
/*                                                                            */
/*  Adeco jaisa design (DevTools se naap):                                    */
/*   • box bg #D2DEE4 (black text ka contrast ~15.3), padding 60px            */
/*   • top-right kone me white triangle pattern                               */
/*   • title "Send us a message" 35.84px / line-height 1 / #000               */
/*   • fields: label hi placeholder hai — 20px / bold / #000                  */
/*     input: transparent, sirf neeche 1px black line, padding 10px 0,        */
/*     har field ke neeche 30px gap                                           */
/*   • Submit: global <Button variant="outline-clear"> (black outline)       */
/* -------------------------------------------------------------------------- */

type Status = { state: "idle" } | { state: "sending" } | { state: "sent" } | { state: "error"; message: string };

const SUBJECTS = [
  "BIM Services",
  "CAD Drafting",
  "Scan to BIM / Point Cloud",
  "3D Rendering & Walkthrough",
  "MEP Coordination",
  "Other",
];

/* Header/Hero jaisa font: Switzer — inputs/placeholder pe bhi pakka lage */
const formFont = "font-['Switzer',HelveticaNeue-Light,'Helvetica_Neue_Light','Helvetica_Neue',Helvetica,Arial,sans-serif]";

/* Field: label = placeholder (20px / 600 / #000, Adeco jaisa), neeche 1px black line */
const field = cn(
  formFont,
  "block w-full rounded-none border-0 border-b border-[#000000] bg-transparent px-0 py-[10px] mb-[30px]",
  "text-[20px] leading-[1.5] font-semibold tracking-[-0.02em] text-[#000000] outline-none transition-colors",
  "placeholder:font-semibold placeholder:tracking-[-0.02em] placeholder:text-[#000000] placeholder:opacity-100",
  "focus:border-brand",
);

/* Logo watermark: box ke RIGHT-TOP kone me absolute (content ke peeche) */
function NotchPattern({ className }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src="/Favicon-White.png" alt="" aria-hidden="true" className={className} />
  );
}

export default function ContactForm() {
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const [subject, setSubject] = useState("");
  const [country, setCountry] = useState("US"); // ISO code: US aur Canada dono +1 hain

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const get = (k: string) => String(f.get(k) ?? "").trim();

    setStatus({ state: "sending" });
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "contact",
          name: get("name"),
          email: get("email"),
          phone: `${get("countryCode")} ${get("phone")}`.trim(),
          subject: get("subject"),
          message: get("message"),
          website: get("website"), // honeypot (hidden)
        }),
      });
      const json = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(json.error || "Something went wrong. Please try again.");
      form.reset();
      setSubject("");
      setCountry("US");
      setStatus({ state: "sent" });
    } catch (err) {
      setStatus({ state: "error", message: err instanceof Error ? err.message : "Something went wrong." });
    }
  };

  return (
    <div className={cn(formFont, "relative w-full overflow-hidden bg-[#D2DEE4] p-[60px] max-md:p-6")}>
      {/* Logo watermark: right-top kone me, form ke peeche */}
      <NotchPattern className="pointer-events-none absolute top-[10px] right-0 z-0 size-[clamp(140px,14vw,240px)] object-contain opacity-60 select-none" />

      {status.state === "sent" ? (
        <div className="relative z-1 flex min-h-[420px] flex-col items-center justify-center text-center" role="status">
          <span className="grid size-16 place-items-center rounded-full bg-brand text-white">
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M20 6 9 17l-5-5" />
            </svg>
          </span>
          <h3 className="mt-6 text-[35.84px] leading-[1] font-bold tracking-[-0.05em] text-[#000000] max-md:text-[28px]">
            Thank you!
          </h3>
          <p className="mt-3 max-w-sm text-[18px] leading-[1.5] text-[#454545]">
            Your message has been sent. Our team will get back to you within one business day.
          </p>
          <button
            type="button"
            onClick={() => setStatus({ state: "idle" })}
            className="mt-8 border-b border-current text-[16px] font-semibold text-[#000000] transition-colors hover:text-brand"
          >
            Send another message
          </button>
        </div>
      ) : (
        <form onSubmit={onSubmit} noValidate={false} className="relative z-1">
          {/* Title: 35.84px / line-height 1 / #000 (2 line, Adeco jaisa) */}
          <h3 className="max-w-[230px] text-[35.84px] leading-[1] font-bold tracking-[-0.05em] text-[#000000] max-md:text-[28px]">
            Send us a message
          </h3>

          <div className="mt-[60px] max-md:mt-10">
            <input name="name" type="text" required autoComplete="name" placeholder="Name *" aria-label="Name" className={field} />
            <input name="email" type="email" required autoComplete="email" placeholder="Email *" aria-label="Email" className={field} />

            {/* Phone: flag + country code dropdown, same line style */}
            <div className="relative mb-[30px] flex items-center border-b border-[#000000] transition-colors focus-within:border-brand">
              <CountryCodeSelect
                name="countryCode"
                value={country}
                onChange={setCountry}
                buttonClassName="py-[10px] text-[20px] leading-[1.5] font-semibold tracking-[-0.02em]"
              />
              <span aria-hidden="true" className="h-6 w-px shrink-0 bg-[#000000]/30" />
              <input
                name="phone"
                type="tel"
                required
                autoComplete="tel-national"
                placeholder="Phone Number *"
                aria-label="Phone Number"
                className={cn(
                  formFont,
                  "min-w-0 flex-1 rounded-none border-0 bg-transparent py-[10px] pl-3 text-[20px] leading-[1.5] font-semibold tracking-[-0.02em] text-[#000000] outline-none",
                  "placeholder:font-semibold placeholder:tracking-[-0.02em] placeholder:text-[#000000] placeholder:opacity-100",
                )}
              />
            </div>

            {/* Service select: same line style */}
            <label className="relative block">
              <select
                name="subject"
                aria-label="Service you need"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className={cn(field, "appearance-none pr-8")}
              >
                <option value="">Service you need</option>
                {SUBJECTS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
              <svg
                className="pointer-events-none absolute right-0 top-[14px] text-[#000000]"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </label>

            <textarea
              name="message"
              rows={4}
              required
              placeholder="Your Message"
              aria-label="Your Message"
              className={cn(field, "h-[140px] resize-y")}
            />
          </div>

          {/* honeypot — hidden from people, bots fill it */}
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="absolute -left-[9999px] h-0 w-0 opacity-0"
          />

          {status.state === "error" && (
            <p role="alert" className="mb-5 bg-red-50 px-4 py-3 text-sm text-red-700">
              {status.message}
            </p>
          )}

          {/* Global Button: black outline, transparent bg (#D2DEE4 box ke upar) */}
          <Button
            type="submit"
            variant="outline-clear"
            disabled={status.state === "sending"}
            aria-busy={status.state === "sending"}
            className="mt-[10px]"
            icon={
              status.state === "sending" ? (
                <span className="block size-4 animate-spin rounded-full border-2 border-current/40 border-t-current" />
              ) : undefined
            }
          >
            {status.state === "sending" ? "Sending…" : "Submit"}
          </Button>

          <p className="mt-4 text-[14px] leading-[1.5] text-[#454545]">
            We never share your details. By sending, you agree to be contacted about your enquiry.
          </p>
        </form>
      )}
    </div>
  );
}