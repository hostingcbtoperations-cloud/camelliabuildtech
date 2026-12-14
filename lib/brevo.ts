import "server-only";

/* -------------------------------------------------------------------------- */
/*  Brevo (formerly Sendinblue) — transactional emails + contacts              */
/*  Docs: https://developers.brevo.com/reference/send-transac-email            */
/*                                                                            */
/*  .env.local                                                                */
/*    BREVO_API_KEY=xkeysib-...            (Brevo → SMTP & API → API Keys)     */
/*    BREVO_SENDER_EMAIL=info@camelliabuildtech.com   (verified in Brevo)     */
/*    BREVO_SENDER_NAME=Camellia Buildtech                                    */
/*    LEAD_NOTIFY_EMAILS=sales@camelliabuildtech.com,owner@gmail.com          */
/*    BREVO_AUTO_REPLY=true                (thank-you email to the customer)  */
/*    BREVO_LIST_ID=3                      (optional: add leads to a list)    */
/*    BREVO_LOGO_URL=https://…/logo.png    (optional: PNG logo for emails)    */
/*    BREVO_COMPANY_PHONE=+91 98765 43210  (optional: shown in emails)        */
/*    BREVO_COMPANY_WHATSAPP=919876543210  (optional: WhatsApp button)        */
/*    BREVO_COMPANY_ADDRESS=Ahmedabad, India (optional: footer)               */
/* -------------------------------------------------------------------------- */

const API = "https://api.brevo.com/v3";

type Person = { email: string; name?: string };

export const brevoEnabled = () => !!process.env.BREVO_API_KEY && !!process.env.BREVO_SENDER_EMAIL;

function sender(): Person {
  return {
    email: process.env.BREVO_SENDER_EMAIL ?? "",
    name: process.env.BREVO_SENDER_NAME || "Camellia Buildtech",
  };
}

async function brevo(path: string, body: unknown) {
  const res = await fetch(`${API}${path}`, {
    method: "POST",
    headers: {
      accept: "application/json",
      "content-type": "application/json",
      "api-key": process.env.BREVO_API_KEY ?? "",
    },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(8000),
    cache: "no-store",
  });
  if (!res.ok && res.status !== 204) {
    const text = await res.text().catch(() => "");
    throw new Error(`Brevo ${path} failed (${res.status}): ${text.slice(0, 300)}${hint(res.status, text)}`);
  }
  return res.status === 204 ? null : ((await res.json().catch(() => null)) as unknown);
}

/** Plain-language hint for common Brevo errors */
function hint(status: number, text: string) {
  if (/unrecognised IP|unrecognized IP/i.test(text))
    return "\n   → Brevo blocked this computer's IP. Brevo → Security → Authorised IPs → Deactivate blocking (or add your IP).";
  if (status === 401)
    return "\n   → API key is wrong/deleted. Use an API key that starts with xkeysib- (not xsmtpsib-).";
  if (/sender/i.test(text))
    return "\n   → BREVO_SENDER_EMAIL is not a verified sender. Brevo → Senders, Domains & Dedicated IPs → Senders.";
  if (status === 403) return "\n   → Account not activated for transactional emails, or the key lacks permission.";
  return "";
}

/** Send one transactional email */
export function sendEmail(opts: {
  to: Person[];
  subject: string;
  html: string;
  text?: string;
  replyTo?: Person;
  tags?: string[];
}) {
  return brevo("/smtp/email", {
    sender: sender(),
    to: opts.to,
    subject: opts.subject,
    htmlContent: opts.html,
    ...(opts.text ? { textContent: opts.text } : {}),
    ...(opts.replyTo ? { replyTo: opts.replyTo } : {}),
    ...(opts.tags?.length ? { tags: opts.tags } : {}),
  });
}

/** Create / update a contact (and add it to BREVO_LIST_ID if set) */
export function upsertContact(c: { email: string; firstName?: string; lastName?: string }) {
  const listId = Number(process.env.BREVO_LIST_ID);
  return brevo("/contacts", {
    email: c.email,
    updateEnabled: true,
    attributes: {
      ...(c.firstName ? { FIRSTNAME: c.firstName } : {}),
      ...(c.lastName ? { LASTNAME: c.lastName } : {}),
    },
    ...(Number.isFinite(listId) && listId > 0 ? { listIds: [listId] } : {}),
  });
}

/* -------------------------------------------------------------------------- */
/*  Lead emails                                                                */
/* -------------------------------------------------------------------------- */

export type LeadEmailData = {
  name: string;
  email: string;
  phone?: string | null;
  source: "contact" | "project";
  subject?: string | null;
  message?: string | null;
  project_type?: string | null;
  budget?: string | null;
  location?: string | null;
  page?: string | null;
};

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

const SITE = (process.env.NEXT_PUBLIC_SITE_URL || "https://camelliabuildtech.com").replace(/\/+$/, "");
const SITE_LABEL = SITE.replace(/^https?:\/\//, "");
const BRAND = "#008ceb";
const NAVY = "#101e42";
const FONT = "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif";

/* optional company details shown in the emails (.env.local) */
const COMPANY = {
  phone: process.env.BREVO_COMPANY_PHONE || "", // e.g. +91 98765 43210
  whatsapp: (process.env.BREVO_COMPANY_WHATSAPP || "").replace(/[^\d]/g, ""), // e.g. 919876543210
  email: process.env.BREVO_SENDER_EMAIL || "",
  address: process.env.BREVO_COMPANY_ADDRESS || "",
};

/**
 * Logo: PNG/JPG URL from BREVO_LOGO_URL (Gmail/Outlook can't load localhost or .webp reliably).
 * Without it, a clean text logo is used — never a broken image.
 */
function logoHtml(dark = false) {
  const url = process.env.BREVO_LOGO_URL;
  if (url) {
    return `<img src="${esc(url)}" alt="Camellia Buildtech" height="40" style="display:block;height:40px;width:auto;border:0;outline:none;font:700 20px ${FONT};color:${dark ? "#ffffff" : NAVY}">`;
  }
  return `<table role="presentation" cellpadding="0" cellspacing="0"><tr>
<td style="width:36px;height:36px;background:${BRAND};border-radius:9px;text-align:center;vertical-align:middle;font:800 19px/36px ${FONT};color:#ffffff">C</td>
<td style="padding-left:10px;font-family:${FONT};line-height:1.05">
<div style="font-size:11px;font-weight:600;color:${BRAND};letter-spacing:.3px">camellia</div>
<div style="font-size:19px;font-weight:800;color:${dark ? "#ffffff" : NAVY};letter-spacing:-.4px">Buildtech</div>
</td></tr></table>`;
}

/** Bulletproof button (works in Gmail, Outlook, Apple Mail) */
const button = (href: string, label: string, primary = true) =>
  `<a href="${esc(href)}" style="display:inline-block;margin:0 8px 10px 0;padding:13px 22px;border-radius:10px;font:700 14px/1 ${FONT};text-decoration:none;${
    primary
      ? `background:${BRAND};color:#ffffff;border:1px solid ${BRAND}`
      : `background:#ffffff;color:${NAVY};border:1px solid #d7dee8`
  }">${label}</a>`;

const time = () =>
  new Date().toLocaleString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Kolkata",
  });

/** Shared email shell: preheader, header with logo, white card, footer */
function shell(opts: { preheader: string; hero: string; body: string; footerNote: string }) {
  const contactLine = [
    COMPANY.phone &&
      `<a href="tel:${esc(COMPANY.phone.replace(/\s/g, ""))}" style="color:#475569;text-decoration:none">${esc(COMPANY.phone)}</a>`,
    COMPANY.email &&
      `<a href="mailto:${esc(COMPANY.email)}" style="color:#475569;text-decoration:none">${esc(COMPANY.email)}</a>`,
    `<a href="${SITE}" style="color:#475569;text-decoration:none">${SITE_LABEL}</a>`,
  ]
    .filter(Boolean)
    .join(" &nbsp;·&nbsp; ");

  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>Camellia Buildtech</title>
<style>
@media (max-width:620px){
  .wrap{width:100%!important}
  .px{padding-left:22px!important;padding-right:22px!important}
  .h1{font-size:24px!important}
  .col{display:block!important;width:100%!important}
}
</style></head>
<body style="margin:0;padding:0;background:#eef2f7;-webkit-text-size-adjust:100%">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent">${esc(opts.preheader)}&#8203;&nbsp;&#8203;&nbsp;&#8203;&nbsp;&#8203;&nbsp;</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#eef2f7">
<tr><td align="center" style="padding:28px 12px">

<table role="presentation" class="wrap" width="600" cellpadding="0" cellspacing="0" style="width:600px;max-width:600px">
  <!-- logo bar -->
  <tr><td class="px" style="padding:4px 32px 18px">${logoHtml()}</td></tr>

  <!-- card -->
  <tr><td style="background:#ffffff;border-radius:18px;overflow:hidden;box-shadow:0 1px 3px rgba(15,23,42,.06)">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
      <tr><td style="height:5px;background:${BRAND};background-image:linear-gradient(90deg,${NAVY},${BRAND});font-size:0;line-height:0">&nbsp;</td></tr>
      <tr><td class="px" style="padding:34px 40px 8px;font-family:${FONT}">${opts.hero}</td></tr>
      <tr><td class="px" style="padding:8px 40px 36px;font-family:${FONT}">${opts.body}</td></tr>
    </table>
  </td></tr>

  <!-- footer -->
  <tr><td class="px" style="padding:24px 32px 8px;font-family:${FONT};font-size:12px;line-height:1.7;color:#64748b;text-align:center">
    <div style="font-weight:700;color:${NAVY};font-size:13px">Camellia Buildtech</div>
    <div>BIM · CAD Drafting · Scan to BIM · 3D Rendering</div>
    ${COMPANY.address ? `<div>${esc(COMPANY.address)}</div>` : ""}
    <div style="margin-top:6px">${contactLine}</div>
    <div style="margin-top:12px;color:#94a3b8">${opts.footerNote}</div>
  </td></tr>
</table>

</td></tr></table>
</body></html>`;
}

const label = (t: string) =>
  `<div style="font-size:11px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;color:#94a3b8;margin:0 0 10px">${t}</div>`;

const messageBox = (m: string) =>
  `<div style="background:#f6f8fb;border-left:3px solid ${BRAND};border-radius:10px;padding:16px 18px;font-size:14px;line-height:1.7;color:#334155;white-space:pre-line">${esc(m)}</div>`;

/** Email to your team when a new lead arrives */
export function leadNotificationEmail(l: LeadEmailData, leadId?: string) {
  const kind = l.source === "project" ? "Project Inquiry" : "Contact Form";
  const initials = l.name
    .split(/\s+/)
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  const rows: [string, string | null | undefined][] = [
    ["Email", l.email],
    ["Phone", l.phone],
    ["Service", l.subject],
    ["Project type", l.project_type],
    ["Budget", l.budget],
    ["Location", l.location],
    ["Form", kind],
    ["Received", time()],
  ];
  const details = rows
    .filter(([, v]) => v)
    .map(
      ([k, v], i, a) => `<tr>
<td style="padding:12px 0;${i < a.length - 1 ? "border-bottom:1px solid #eef2f7;" : ""}width:130px;font-size:13px;color:#64748b;vertical-align:top">${k}</td>
<td style="padding:12px 0;${i < a.length - 1 ? "border-bottom:1px solid #eef2f7;" : ""}font-size:14px;font-weight:600;color:#0f172a;word-break:break-word">${
        k === "Email"
          ? `<a href="mailto:${esc(String(v))}" style="color:${BRAND};text-decoration:none">${esc(String(v))}</a>`
          : k === "Phone"
            ? `<a href="tel:${esc(String(v).replace(/\s/g, ""))}" style="color:${BRAND};text-decoration:none">${esc(String(v))}</a>`
            : esc(String(v))
      }</td></tr>`,
    )
    .join("");

  const phoneDigits = (l.phone ?? "").replace(/[^\d]/g, "");
  const actions = [
    button(
      `mailto:${l.email}?subject=${encodeURIComponent(`Re: ${l.subject || "Your enquiry"} — Camellia Buildtech`)}`,
      "Reply by email",
    ),
    l.phone ? button(`tel:${l.phone.replace(/\s/g, "")}`, "Call now", false) : "",
    phoneDigits.length >= 10 ? button(`https://wa.me/${phoneDigits}`, "WhatsApp", false) : "",
    button(`${SITE}/admin/leads${leadId ? `?open=${leadId}` : ""}`, "Open in admin", false),
  ].join("");

  const hero = `
<table role="presentation" cellpadding="0" cellspacing="0"><tr><td style="background:#e8f4fd;color:${BRAND};border-radius:999px;padding:6px 12px;font-size:12px;font-weight:700">● New ${kind.toLowerCase()}</td></tr></table>
<h1 class="h1" style="margin:16px 0 6px;font-size:28px;line-height:1.2;font-weight:800;letter-spacing:-.6px;color:${NAVY}">You have a new lead</h1>
<p style="margin:0 0 22px;font-size:15px;line-height:1.6;color:#64748b">Reply within an hour — fast replies win more projects.</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f6f8fb;border-radius:14px"><tr>
<td style="padding:18px 20px;width:52px"><div style="width:48px;height:48px;border-radius:50%;background:${NAVY};color:#ffffff;text-align:center;font:800 17px/48px ${FONT}">${esc(initials)}</div></td>
<td style="padding:18px 20px 18px 4px">
<div style="font-size:18px;font-weight:800;color:${NAVY};letter-spacing:-.2px">${esc(l.name)}</div>
<div style="font-size:13px;color:#64748b;margin-top:2px">${esc(l.subject || kind)}</div>
</td></tr></table>`;

  const body = `
<div style="margin:22px 0 8px">${actions}</div>
<div style="margin-top:18px">${label("Details")}
<table role="presentation" width="100%" cellpadding="0" cellspacing="0">${details}</table></div>
${l.message ? `<div style="margin-top:26px">${label("Message")}${messageBox(l.message)}</div>` : ""}`;

  return {
    subject: `New ${l.source === "project" ? "project inquiry" : "enquiry"}: ${l.name}${l.subject ? ` — ${l.subject}` : ""}`,
    html: shell({
      preheader: `${l.name}${l.subject ? ` · ${l.subject}` : ""} — ${(l.message ?? "").slice(0, 90)}`,
      hero,
      body,
      footerNote: "You receive this because your email is in LEAD_NOTIFY_EMAILS on the website.",
    }),
    text: rows
      .filter(([, v]) => v)
      .map(([k, v]) => `${k}: ${v}`)
      .concat([`Name: ${l.name}`], l.message ? ["", "Message:", l.message] : [])
      .join("\n"),
  };
}

/** Thank-you email to the person who filled the form */
export function leadAutoReplyEmail(l: LeadEmailData) {
  const first = l.name.trim().split(/\s+/)[0] || l.name;
  const what = l.source === "project" ? "project inquiry" : "message";

  const steps = [
    ["1", "We review your requirement", "A specialist reads your brief and checks the scope."],
    ["2", "We get in touch", "Expect a call or email within one business day."],
    ["3", "You get a clear proposal", "Timeline, deliverables and a transparent quote."],
  ]
    .map(
      ([n, t, d]) => `<tr>
<td style="width:44px;padding:0 0 18px;vertical-align:top"><div style="width:32px;height:32px;border-radius:50%;background:#e8f4fd;color:${BRAND};text-align:center;font:800 14px/32px ${FONT}">${n}</div></td>
<td style="padding:4px 0 18px;vertical-align:top">
<div style="font-size:15px;font-weight:700;color:${NAVY}">${t}</div>
<div style="font-size:14px;line-height:1.55;color:#64748b;margin-top:2px">${d}</div>
</td></tr>`,
    )
    .join("");

  const summaryRows = [
    ["Service", l.subject],
    ["Project type", l.project_type],
    ["Budget", l.budget],
    ["Location", l.location],
  ]
    .filter(([, v]) => v)
    .map(
      ([k, v]) =>
        `<tr><td style="padding:6px 0;width:120px;font-size:13px;color:#64748b">${k}</td><td style="padding:6px 0;font-size:14px;font-weight:600;color:#0f172a">${esc(String(v))}</td></tr>`,
    )
    .join("");

  const quick = [
    button(`${SITE}/services`, "Explore our services"),
    COMPANY.whatsapp ? button(`https://wa.me/${COMPANY.whatsapp}`, "Chat on WhatsApp", false) : "",
    COMPANY.phone ? button(`tel:${COMPANY.phone.replace(/\s/g, "")}`, `Call ${COMPANY.phone}`, false) : "",
  ].join("");

  const hero = `
<h1 class="h1" style="margin:0 0 10px;font-size:30px;line-height:1.2;font-weight:800;letter-spacing:-.7px;color:${NAVY}">Thank you, ${esc(first)}! 👋</h1>
<p style="margin:0;font-size:16px;line-height:1.65;color:#475569">We’ve received your ${what}${
    l.subject ? ` about <b style="color:${NAVY}">${esc(l.subject)}</b>` : ""
  }. Our team will get back to you within <b style="color:${NAVY}">one business day</b>.</p>`;

  const body = `
<div style="margin:28px 0 6px">${label("What happens next")}
<table role="presentation" width="100%" cellpadding="0" cellspacing="0">${steps}</table></div>
${
  summaryRows || l.message
    ? `<div style="margin-top:6px">${label("Your enquiry")}
${summaryRows ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:12px">${summaryRows}</table>` : ""}
${l.message ? messageBox(l.message) : ""}</div>`
    : ""
}
<div style="margin-top:28px">${quick}</div>
<p style="margin:18px 0 0;font-size:14px;line-height:1.6;color:#475569">Need anything urgently? Just reply to this email.</p>
<p style="margin:22px 0 0;font-size:14px;line-height:1.6;color:#0f172a">Warm regards,<br><b>Team Camellia Buildtech</b></p>`;

  return {
    subject: `Thanks ${first} — we’ve received your ${what}`,
    html: shell({
      preheader: `Thanks for reaching out, ${first}. We'll get back to you within one business day.`,
      hero,
      body,
      footerNote: "You’re receiving this because you contacted us through our website.",
    }),
    text: `Hi ${first},\n\nThank you for contacting Camellia Buildtech. We've received your ${what} and will get back to you within one business day.\n\nWhat happens next:\n1. We review your requirement\n2. We get in touch (call or email)\n3. You get a clear proposal\n\nNeed anything urgently? Just reply to this email.\n\nTeam Camellia Buildtech\n${SITE}`,
  };
}

/**
 * Send all lead emails. Never throws — the lead is already saved, so email
 * problems are only logged (check the terminal / Vercel logs).
 */
export async function sendLeadEmails(l: LeadEmailData, leadId?: string) {
  if (!brevoEnabled()) {
    console.warn(
      "[brevo] ⚠ BREVO_API_KEY / BREVO_SENDER_EMAIL not set in .env.local — skipping lead emails (restart the server after editing .env.local)",
    );
    return;
  }
  const key = process.env.BREVO_API_KEY ?? "";
  if (!key.startsWith("xkeysib-")) {
    console.warn(
      `[brevo] ⚠ BREVO_API_KEY starts with "${key.slice(0, 9)}" — it must be an API key starting with xkeysib-`,
    );
  }
  const team = (process.env.LEAD_NOTIFY_EMAILS ?? "")
    .split(",")
    .map((e) => e.trim())
    .filter(Boolean)
    .map((email) => ({ email }));
  const jobs: Promise<unknown>[] = [];
  const names: string[] = [];

  if (!team.length) console.warn("[brevo] ⚠ LEAD_NOTIFY_EMAILS is empty — no team notification will be sent");
  if (team.length) {
    names.push(`team email → ${team.map((t) => t.email).join(", ")}`);
    const n = leadNotificationEmail(l, leadId);
    jobs.push(
      sendEmail({
        to: team,
        subject: n.subject,
        html: n.html,
        text: n.text,
        replyTo: { email: l.email, name: l.name },
        tags: ["lead", l.source],
      }),
    );
  }
  if (process.env.BREVO_AUTO_REPLY !== "false") {
    names.push(`thank-you email → ${l.email}`);
    const r = leadAutoReplyEmail(l);
    jobs.push(
      sendEmail({
        to: [{ email: l.email, name: l.name }],
        subject: r.subject,
        html: r.html,
        text: r.text,
        tags: ["lead-auto-reply"],
      }),
    );
  }
  const [firstName, ...rest] = l.name.trim().split(/\s+/);
  names.push(`save contact → ${l.email}`);
  jobs.push(upsertContact({ email: l.email, firstName, lastName: rest.join(" ") || undefined }));

  const results = await Promise.allSettled(jobs);
  results.forEach((r, i) => {
    if (r.status === "fulfilled") console.log(`[brevo] ✅ ${names[i]}`);
    else console.error(`[brevo] ❌ ${names[i]}\n   ${r.reason instanceof Error ? r.reason.message : String(r.reason)}`);
  });
}