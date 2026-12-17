/* Formatting helpers — safe on server and browser (fixed time zone = no hydration mismatch) */

const TZ = "Asia/Kolkata";

export const formatDate = (d: string) =>
  new Date(d).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric", timeZone: TZ });


export const formatDateTime = (d: string) =>
  new Date(d).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: TZ,
  });

/** YYYY-MM-DD in Indian time */
export const dayKey = (d: Date | string) => new Date(d).toLocaleDateString("en-CA", { timeZone: TZ });

export const weekdayShort = (d: Date) => d.toLocaleDateString("en-IN", { weekday: "short", timeZone: TZ });

export const slugify = (s: string) =>
  s
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");

/** visible text of HTML content (tags and entities removed) */
export const htmlToText = (s: string | null | undefined) =>
  (s ?? "")
    .replace(/<(script|style)[\s\S]*?<\/\1>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;|&#160;/g, " ")
    .replace(/&[a-z#0-9]+;/gi, " ");

/** words in plain text or HTML */
export const wordCount = (s: string | null | undefined) => {
  const text = htmlToText(s).trim();
  return text ? text.split(/\s+/).length : 0;
};

/** "4 min read" (200 words per minute) */
export const readTimeFor = (content: string | null | undefined) =>
  `${Math.max(1, Math.round(wordCount(content) / 200))} min read`;
