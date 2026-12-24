// Every text and picture on the location pages. Used by the website and by the admin screen,
// so nothing secret belongs here. The admin stores only what differs from these defaults.

export type PageKind = "index" | "country" | "state" | "city";
export type Content = Record<string, string>;
export type Field = { key: string; label: string; type?: "text" | "long" | "image" | "link" | "count" | "choice"; hint?: string; max?: number; options?: Record<string, string> };
export type Section = { title: string; fields: Field[] };
export type Tokens = Record<string, string>;

export const PAGE_NAMES: Record<PageKind, string> = {
  index: "Main locations page",
  country: "All country pages",
  state: "All state pages",
  city: "All city pages",
};

const BLUE = "Words between * * show in blue.";
const range = (n: number) => Array.from({ length: n }, (_, i) => i + 1);

/* ------------------------------ What can be edited ------------------------------ */

/** `single` is true when one page is edited, false for all pages of a kind. */
export function sectionsFor(kind: PageKind, single = kind === "index"): Section[] {
  const index = kind === "index";
  const head = (id: string, withText = true): Field[] => [
    { key: `${id}.label`, label: "Small label" },
    { key: `${id}.title`, label: "Heading", hint: BLUE },
    ...(withText ? [{ key: `${id}.text`, label: "Text under the heading", type: "long" } as Field] : []),
  ];
  const bg = (id: string): Field => ({ key: `${id}.bg`, label: "Background photo", type: "image" });

  return [
    {
      title: "First screen",
      fields: [
        ...(index ? [{ key: "hero.label", label: "Small label" }] : []),
        { key: "hero.title", label: "Heading", type: "long", hint: `One line here is one line on the page. ${BLUE}` },
        { key: "hero.text", label: "Text", type: "long" },
        { key: "hero.button1", label: "First button" },
        { key: "hero.button2", label: "Second button" },
        ...(index ? [{ key: "hero.image", label: "Photo", type: "image" } as Field] : []),
      ],
    },
    {
      title: "Form",
      fields: [
        ...head("form"),
        { key: "form.formTitle", label: "Heading of the form" },
        { key: "form.note", label: "Line under the form heading" },
        { key: "form.button", label: "Form button" },
        bg("form"),
      ],
    },
    {
      title: "Numbers",
      fields: range(4).flatMap((n): Field[] => [
        { key: `numbers.${n}.value`, label: `Number ${n}`, hint: "For example 132+" },
        { key: `numbers.${n}.label`, label: `Number ${n} text` },
        { key: `numbers.${n}.image`, label: `Number ${n} photo on hover`, type: "image" },
      ]),
    },
    ...(index ? [{ title: "Country cards", fields: [...head("places"), bg("places")] }] : [{ title: "Your partner", fields: [...head("partner"), bg("partner")] }]),
    {
      title: "Four feature cards",
      fields: [
        ...range(4).flatMap((n): Field[] => [
          { key: `features.${n}.title`, label: `Card ${n} heading` },
          { key: `features.${n}.text`, label: `Card ${n} text` },
          { key: `features.${n}.image`, label: `Card ${n} photo on hover`, type: "image" },
        ]),
        ...(index ? [bg("features")] : []),
      ],
    },
    {
      title: "Services",
      fields: [
        ...head("services", false),
        ...(index ? [{ key: "services.button", label: "Button" }] : []),
        bg("services"),
        { key: "services.cardButton", label: "Button on each card" },
        ...range(4).flatMap((n): Field[] => [
          { key: `services.${n}.title`, label: `Card ${n} heading` },
          { key: `services.${n}.href`, label: `Card ${n} link`, type: "link" },
          { key: `services.${n}.items`, label: `Card ${n} list`, type: "long", hint: "One per line, like: Clash Coordination | /services/mep-clash-detection-services" },
          { key: `services.${n}.image`, label: `Card ${n} photo`, type: "image" },
        ]),
      ],
    },
    ...(index ? [] : [{ title: kind === "country" ? "State cards" : "City cards", fields: [...head("places"), ...(kind === "country" ? [{ key: "places.button", label: "View all button" }] : []), bg("places")] }]),
    {
      title: "Last section",
      fields: [
        { key: "cta.title", label: "Heading", hint: BLUE },
        { key: "cta.text", label: "Text", type: "long" },
        { key: "cta.button", label: "Button" },
        { key: "cta.link", label: "Button link", type: "link" },
        { key: "cta.bg", label: "Background photo", type: "image" },
      ],
    },
    {
      title: "SEO",
      fields: [
        { key: "seo.title", label: "Meta title", type: "count", max: 60, hint: "Shown in Google and on the browser tab. Up to 60 characters works best." },
        { key: "seo.description", label: "Meta description", type: "count", max: 160, hint: "120 to 160 characters works best." },
        { key: "seo.robots", label: "Google", type: "choice", options: { index: "Show in Google and the sitemap", noindex: "Hide from Google and the sitemap" } },
        ...(single ? [{ key: "seo.canonical", label: "Canonical URL", type: "link", hint: "Empty means this page's own URL." } as Field] : []),
        { key: "seo.ogTitle", label: "Sharing title", hint: "For WhatsApp, LinkedIn and Facebook. Empty uses the meta title." },
        { key: "seo.ogDescription", label: "Sharing description", hint: "Empty uses the meta description." },
        { key: "seo.ogImage", label: "Sharing photo", type: "image" },
        { key: "seo.alt", label: "Main photo description (alt text)", hint: "Say what the main photo shows." },
        { key: "seo.schema", label: "Extra schema (JSON-LD)", type: "long", hint: "Optional. Breadcrumb and Service schema are added by themselves." },
      ],
    },
  ];
}

/** Names that are filled in for each page, with what they stand for. */
export const TOKEN_HELP: Record<Exclude<PageKind, "index">, string> = {
  country: "{place} the USA, {name} USA, {adjective} US, {regions} States, {codes} building codes",
  state: "{place} and {name} Texas, {country} USA, {places} Cities, {adjective} US, {codes} building codes",
  city: "{place} Austin, TX, {name} Austin, {state} Texas, {country} USA, {places} Cities, {adjective} US, {codes} building codes",
};

/* ---------------------------------- Default text ---------------------------------- */

const shared: Content = {
  "seo.robots": "index",
  "form.label": "Get a Free Quote",
  "form.text": "Share your project requirements and our team will get back to you with the right BIM and CAD solution within 24 hours.",
  "form.formTitle": "Tell us about your project",
  "form.note": "Fields marked * are required.",
  "form.button": "Send Project Inquiry",
  "numbers.1.value": "132+",
  "numbers.1.label": "Team Members",
  "numbers.2.value": "15,000+",
  "numbers.2.label": "Projects Delivered",
  "numbers.3.value": "500+",
  "numbers.3.label": "Global Clients",
  "numbers.4.value": "22+",
  "numbers.4.label": "Years of Combined Experience",
  // Photos already in /public, shown on hover. Change them in the admin.
  "numbers.1.image": "/118882.webp",
  "numbers.2.image": "/bim-services.webp",
  "numbers.3.image": "/126974.webp",
  "numbers.4.image": "/2151615117.webp",
  "features.1.image": "/126974.webp",
  "features.2.image": "/2151615117.webp",
  "features.3.image": "/bim-services.webp",
  "features.4.image": "/118882.webp",
  "features.1.title": "Offshore Production Team",
  "features.1.text": "Scalable and dedicated resources",
  "features.2.title": "Flexible Engagement",
  "features.2.text": "Hourly, project, FTE or BYOR",
  "features.4.title": "Quality Assurance",
  "services.cardButton": "View Services",
  "services.1.title": "Architectural BIM Services",
  "services.1.href": "/services/architectural-bim-services",
  "services.1.items":
    "Architectural BIM Modeling | /services/revit-modeling-services\nRevit Family Creation | /services/revit-family-creation-services\nConstruction Documentation | /services/construction-drawings-services",
  "services.2.title": "Structural BIM Services",
  "services.2.href": "/services/structural-bim-services",
  "services.2.items":
    "Structural BIM Modeling | /services/3d-structural-bim-modeling-services\nSteel & RC Detailing | /services/structural-shop-drawings-and-details\nConnection Documentation | /services/structural-bim-services",
  "services.3.title": "MEP BIM Services",
  "services.3.href": "/services/mep-bim-services",
  "services.3.items":
    "MEP BIM Modeling | /services/mep-bim-modeling-services\nClash Coordination | /services/mep-clash-detection-services\nShop & As-Built Drawings | /services/mep-shop-drawing-services",
  "services.4.title": "Scan to BIM Services",
  "services.4.href": "/services/scan-to-bim-services",
  "services.4.items":
    "Laser Scan to BIM | /services/laser-scan-point-cloud-to-bim\nPoint Cloud to BIM | /services/point-cloud-to-bim-modeling\nAs-Built BIM Modeling | /services/as-built-bim-modeling",
  "cta.button": "Talk to Our Team",
  "cta.link": "/contact",
};

const place: Content = {
  ...shared,
  "hero.title": "BIM & CAD\nProduction Support\nfor AEC Firms in\n*{place}*",
  "hero.text": "Reliable, scalable and cost-effective BIM, CAD and scan-to-BIM services for architects, engineers, contractors and AEC firms across {place}.",
  "hero.button1": "Discuss Your Project",
  "hero.button2": "Explore {name} Services",
  "form.title": "Let's discuss your project in *{place}*",
  "partner.label": "Your Partner",
  "partner.title": "Your Production Partner in *{place}*",
  "partner.text": "We support {name}-based AEC firms with high-quality, code-compliant and deadline-driven BIM and CAD production services, helping you scale your design and construction delivery.",
  "features.3.title": "{adjective} Code Compliance",
  "features.3.text": "{codes}",
  "features.4.text": "Multi-level QA and deliverables",
  "services.label": "Our Services",
  "services.title": "BIM & CAD Services for {name} Projects",
  "places.label": "Our Coverage",
  "places.text": "We deliver BIM and CAD production support to AEC firms across {place}, with a flexible and scalable offshore delivery model.",
  "cta.title": "Ready to Start Your Next Project in *{place}?*",
  "cta.text": "Let's discuss your requirements and build a reliable production support model for your team.",
};

export const DEFAULTS: Record<PageKind, Content> = {
  index: {
    ...shared,
    "hero.label": "Global Locations",
    "hero.title": "BIM & CAD\nProduction Support\nfor AEC Firms\n*Worldwide.*",
    "hero.text": "High-quality, cost-effective and scalable BIM, CAD and scan-to-BIM services for global AEC firms.",
    "hero.button1": "Explore Locations",
    "hero.button2": "Discuss a Project",
    "form.title": "Let's discuss your project",
    "places.label": "Our Locations",
    "places.title": "Choose Your *Location*",
    "places.text": "We support AEC firms across key international markets with reliable, scalable and high-quality production services.",
    "features.3.title": "Global Standards",
    "features.3.text": "AIA, RIBA and ISO 19650",
    "features.4.text": "Multi-level QA and compliance",
    "services.label": "Services We Deliver Globally",
    "services.title": "Comprehensive Production Support for the AEC Industry",
    "services.button": "View All Services",
    "cta.title": "Ready to Discuss *Your Project?*",
    "cta.text": "Get high-quality BIM & CAD production support from our global team.",
    "seo.title": "Global Locations | Camellia Buildtech",
    "seo.description": "High-quality, cost-effective and scalable BIM, CAD and scan-to-BIM services for AEC firms worldwide. Choose your location.",
  },
  country: {
    ...place,
    "services.title": "BIM & CAD Services for the {adjective} AEC Market",
    "places.title": "Our Coverage Across {place}",
    "places.button": "View All {name} {regions}",
    "seo.title": "BIM & CAD Services in {place} | Camellia Buildtech",
    "seo.description": "Reliable, scalable BIM, CAD and scan-to-BIM services for architects, engineers and contractors across {place}.",
  },
  state: {
    ...place,
    "places.title": "{places} We Serve in {place}",
    "seo.title": "BIM & CAD Services in {name}, {country} | Camellia Buildtech",
    "seo.description": "BIM, CAD and scan-to-BIM production support for architects, engineers and contractors in {name}, {country}.",
  },
  city: {
    ...place,
    "hero.text": "Reliable, scalable and cost-effective BIM, CAD and scan-to-BIM services for architects, engineers, contractors and AEC firms in {name}.",
    "places.title": "More {places} in {state}",
    "places.text": "We also support AEC firms across the rest of {state}.",
    "seo.title": "BIM & CAD Services in {place} | Camellia Buildtech",
    "seo.description": "BIM modeling, CAD drafting and scan-to-BIM support for architects, engineers and contractors in {name}, {state}.",
  },
};

/* ------------------------------------ Helpers ------------------------------------ */

/** Numbers and service cards edited on the main page also apply to every other page. */
const COMMON = /^(numbers\.|services\.(\d|cardButton))/;

/** Text for one page before its own changes. */
export function baseContent(kind: PageKind, saved: Partial<Record<PageKind, Content>>, own = false): Content {
  const base = { ...DEFAULTS[kind] };
  if (kind !== "index") for (const [k, v] of Object.entries(saved.index ?? {})) if (COMMON.test(k)) base[k] = v;
  return own ? { ...base, ...saved[kind] } : base;
}

export const fill = (text: string, tokens: Tokens) => text.replace(/\{(\w+)\}/g, (all, key) => tokens[key] ?? all);

export const fillAll = (content: Content, tokens: Tokens): Content =>
  Object.fromEntries(Object.entries(content).map(([k, v]) => [k, fill(v, tokens)]));

/** "Label | /link" lines from a service list. */
export const parseItems = (text = "") =>
  text
    .split("\n")
    .map((line) => line.split("|").map((s) => s.trim()))
    .filter(([label]) => label)
    .map(([label, href]) => ({ label, href: href || undefined }));

/** Extra schema as data, or null when it is not a JSON object or list. */
export function parseSchema(text = ""): object | null {
  try {
    const data = JSON.parse(text);
    return data && typeof data === "object" ? data : null;
  } catch {
    return null;
  }
}

export const isImage = (v: string) => /^(\/(?!\/)|https:\/\/|http:\/\/(localhost|127\.0\.0\.1)[:/])/.test(v);
export const isLink = (v: string) => /^(\/(?!\/)|#|https:\/\/|mailto:|tel:)/.test(v);

/** Checks what the admin sends. Returns the clean content, or a message about the first problem. */
export function cleanContent(kind: PageKind, input: unknown, single = kind === "index"): Content | string {
  if (!input || typeof input !== "object") return "Invalid content.";
  const out: Content = {};
  for (const section of sectionsFor(kind, single))
    for (const field of section.fields) {
      const raw = (input as Record<string, unknown>)[field.key];
      const value = typeof raw === "string" ? raw.replace(/\r/g, "").trim() : "";
      if (!value) continue;
      const where = `${section.title}, ${field.label}`;
      if (value.length > (field.key === "seo.schema" ? 10000 : field.type === "long" ? 2000 : 500)) return `${where}: this text is too long.`;
      if (field.type === "image" && !isImage(value)) return `${where}: this photo address does not work.`;
      if (field.type === "link" && !isLink(value)) return `${where}: start the link with "/" or "https://".`;
      if (field.type === "choice" && !Object.hasOwn(field.options ?? {}, value)) return `${where}: choose one of the options.`;
      if (field.key === "seo.schema" && !parseSchema(value)) return `${where}: this is not valid JSON.`;
      if (field.key.endsWith(".items") && parseItems(value).some((x) => x.href && !isLink(x.href)))
        return `${where}: start each link with "/" or "https://".`;
      out[field.key] = value;
    }
  return out;
}
