/* -------------------------------------------------------------------------- */
/*  Tiny user-agent parser (no dependency): device, OS, browser, bot           */
/* -------------------------------------------------------------------------- */

export type ParsedUA = {
  bot: boolean;
  device: "mobile" | "tablet" | "desktop";
  os: string;
  browser: string;
};

const BOT =
  /bot|crawl|spider|slurp|bingpreview|facebookexternalhit|embedly|quora link|whatsapp|telegram|skype|headless|lighthouse|pagespeed|gtmetrix|pingdom|uptime|monitor|python-requests|curl|wget|axios|node-fetch|go-http|java\/|preview/i;

export function parseUA(ua: string | null | undefined): ParsedUA {
  const s = ua ?? "";
  if (!s || BOT.test(s)) return { bot: true, device: "desktop", os: "Other", browser: "Other" };

  const device: ParsedUA["device"] = /ipad|tablet|playbook|silk|(android(?!.*mobile))/i.test(s)
    ? "tablet"
    : /mobi|iphone|ipod|android.*mobile|windows phone|blackberry|opera mini/i.test(s)
      ? "mobile"
      : "desktop";

  const os = /iphone|ipad|ipod/i.test(s)
    ? "iOS"
    : /android/i.test(s)
      ? "Android"
      : /windows/i.test(s)
        ? "Windows"
        : /cros/i.test(s)
          ? "ChromeOS"
          : /mac os x|macintosh/i.test(s)
            ? "macOS"
            : /linux/i.test(s)
              ? "Linux"
              : "Other";

  const browser = /edg(e|a|ios)?\//i.test(s)
    ? "Edge"
    : /opr\/|opera/i.test(s)
      ? "Opera"
      : /samsungbrowser/i.test(s)
        ? "Samsung Internet"
        : /ucbrowser/i.test(s)
          ? "UC Browser"
          : /firefox|fxios/i.test(s)
            ? "Firefox"
            : /chrome|crios|chromium/i.test(s)
              ? "Chrome"
              : /safari/i.test(s)
                ? "Safari"
                : "Other";

  return { bot: false, device, os, browser };
}
