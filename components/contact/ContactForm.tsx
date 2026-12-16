"use client";

import { useState, type FormEvent } from "react";
import { cn } from "@/lib/utils";
import CountryCodeSelect from "../shared/CountryCodeSelect";
 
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
/*   • Submit: outline button (black border), hover pe upar se neeche fill    */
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

/* Adeco notch pattern: top-right kone me 2x2 white triangles */
function NotchPattern({ className }: { className?: string }) {
  const cell = "M50 0H100V50Z M0 50V100H50Z";
  return (
    <svg viewBox="0 0 200 200" preserveAspectRatio="none" aria-hidden="true" className={className}>
      {[
        [0, 0],
        [100, 0],
        [0, 100],
        [100, 100],
      ].map(([x, y]) => (
        <path key={`${x}-${y}`} d={cell} transform={`translate(${x} ${y})`} fill="#fff" />
      ))}
    </svg>
  );
}

/* Submit button: Adeco outline (black) — hover pe text side black fill (upar se neeche),
   arrow box brand fill (left se right), arrow right-upar nikal ke naya aata hai */
const ease = "duration-300 ease-[ease] motion-reduce:transition-none";
const fillEase = "before:duration-300 before:ease-[ease] motion-reduce:before:transition-none";

function SubmitButton({ sending }: { sending: boolean }) {
  return (
    <button
      type="submit"
      disabled={sending}
      className={cn(
        formFont,
        "group/btn relative isolate mt-[10px] inline-flex items-stretch overflow-hidden border border-[#000000] bg-transparent",
        "text-[16px] leading-[1.5] font-semibold tracking-[-0.02em] text-[#000000] capitalize transition-all",
        "hover:text-white focus-visible:text-white focus-visible:outline-none disabled:cursor-wait disabled:opacity-70",
        ease,
      )}
    >
      {/* text side: black fill upar se neeche */}
      <span
        className={cn(
          "relative isolate flex items-center overflow-hidden px-[30px] py-[15px]",
          "before:absolute before:inset-0 before:-z-1 before:-translate-y-full before:bg-[#000000] before:transition-transform before:content-['']",
          fillEase,
          "group-hover/btn:before:translate-y-0 group-focus-visible/btn:before:translate-y-0",
        )}
      >
        {sending ? "Sending…" : "Submit"}
      </span>

      {/* arrow box: brand fill left se right */}
      <span
        className={cn(
          "relative grid w-[74px] shrink-0 place-items-center overflow-hidden border-l border-[#000000] transition-all",
          "before:absolute before:inset-0 before:-translate-x-full before:bg-brand before:transition-transform before:content-['']",
          fillEase,
          "group-hover/btn:border-brand group-hover/btn:before:translate-x-0 group-focus-visible/btn:before:translate-x-0",
          ease,
        )}
      >
        <span className="relative z-1 grid size-5 place-items-center overflow-hidden">
          {sending ? (
            <span className="size-4 animate-spin rounded-full border-2 border-current/40 border-t-current" />
          ) : (
            <>
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
                className={cn(
                  "transition-transform group-hover/btn:translate-x-[150%] group-hover/btn:-translate-y-[150%]",
                  ease,
                )}
              >
                <path d="M7 17 17 7M8 7h9v9" />
              </svg>
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
                className={cn(
                  "absolute -translate-x-[150%] translate-y-[150%] transition-transform group-hover/btn:translate-x-0 group-hover/btn:translate-y-0",
                  ease,
                )}
              >
                <path d="M7 17 17 7M8 7h9v9" />
              </svg>
            </>
          )}
        </span>
      </span>
    </button>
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
      {/* top-right white triangle pattern (Adeco jaisa) */}
      <NotchPattern className="pointer-events-none absolute top-0 right-0 size-[clamp(120px,10vw,195px)]" />

      {status.state === "sent" ? (
        <div className="relative flex min-h-[420px] flex-col items-center justify-center text-center" role="status">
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
        <form onSubmit={onSubmit} noValidate={false} className="relative">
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

          <SubmitButton sending={status.state === "sending"} />

          <p className="mt-4 text-[14px] leading-[1.5] text-[#454545]">
            We never share your details. By sending, you agree to be contacted about your enquiry.
          </p>
        </form>
      )}
    </div>
  );
}