export interface LeadForWhatsApp {
  name?: string | null;
  email?: string | null;
  phone?: string | null;
  source?: string | null;
  subject?: string | null;
  service?: string | null;
  message?: string | null;
  project_type?: string | null;
  budget?: string | null;
  location?: string | null;
}

const DEFAULT_TO = "917984410225";

const digits = (n: string) => n.replace(/\D/g, "");

// Clean WhatsApp template parameter
function param(value: unknown, max = 200): string {
  const text = String(value ?? "")
    .replace(/[\r\n\t]+/g, " ")
    .replace(/ {2,}/g, " ")
    .trim();

  if (!text) return "-";

  return text.length > max
    ? `${text.slice(0, max - 1)}…`
    : text;
}

export async function sendLeadWhatsApp(
  lead: LeadForWhatsApp,
  _leadId?: string
): Promise<number> {
  const token = process.env.WHATSAPP_TOKEN?.trim();

  const phoneId =
    process.env.WHATSAPP_PHONE_NUMBER_ID?.trim();

  if (!token || !phoneId) {
    console.warn(
      "[whatsapp] Missing token or phone number ID"
    );
    return 0;
  }

  const recipients = [
    ...new Set(
      (process.env.WHATSAPP_NOTIFY_TO || DEFAULT_TO)
        .split(",")
        .map(digits)
        .filter(Boolean)
    ),
  ];

  const template =
    process.env.WHATSAPP_TEMPLATE?.trim() ||
    "lead_notification_details";

  const lang =
    process.env.WHATSAPP_TEMPLATE_LANG?.trim() || "en";

  const version =
    process.env.WHATSAPP_API_VERSION?.trim() || "v25.0";

  // Service field
  const service =
    lead.service ||
    lead.subject ||
    lead.project_type ||
    "-";

  // WhatsApp template variables {{1}} to {{5}}
  const parameters = [
    param(lead.name, 80),     // {{1}} Name
    param(lead.email, 100),   // {{2}} Email
    param(lead.phone, 30),    // {{3}} Phone
    param(service, 100),     // {{4}} Service
    param(lead.message, 500) // {{5}} Message
  ].map((text) => ({
    type: "text",
    text,
  }));

  const results = await Promise.allSettled(
    recipients.map(async (to) => {
      const ctrl = new AbortController();

      const timer = setTimeout(
        () => ctrl.abort(),
        8000
      );

      try {
        const payload = {
          messaging_product: "whatsapp",
          recipient_type: "individual",
          to,
          type: "template",

          template: {
            name: template,

            language: {
              code: lang,
            },

            components: [
              {
                type: "body",
                parameters,
              },
            ],
          },
        };

        console.log("[whatsapp] Sending:", {
          to,
          template,
          lang,
          phoneId,
          parameterCount: parameters.length,
        });

        const res = await fetch(
          `https://graph.facebook.com/${version}/${phoneId}/messages`,
          {
            method: "POST",

            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },

            body: JSON.stringify(payload),

            signal: ctrl.signal,
          }
        );

        const data = await res.json();

        if (!res.ok) {
          throw new Error(
            `${res.status} ${JSON.stringify(data)}`
          );
        }

        console.log(
          `[whatsapp] ✅ Lead notification accepted for ${to}`
        );

        return data;
      } finally {
        clearTimeout(timer);
      }
    })
  );

  let sent = 0;

  results.forEach((result, i) => {
    if (result.status === "fulfilled") {
      sent++;
    } else {
      console.error(
        `[whatsapp] ❌ Alert failed for ${recipients[i]}`,
        result.reason
      );
    }
  });

  return sent;
}