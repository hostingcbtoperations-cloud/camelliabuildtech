/* ==========================================================================
   Virtual Architect Assistants page – editable content
   • VaaContent          = everything the admin can edit (same shape as saved in Supabase)
   • DEFAULT_VAA_CONTENT = text used until something is saved
   • mergeVaaContent     = saved data on top of the defaults (cleans unknown keys / wrong types)
   Stored in Supabase `site_settings` (key = VAA_CONTENT_KEY) by lib/page-content.ts.
   Safe to import on client and server.
   ========================================================================== */

export const VAA_PATH = "/virtual-architect-assistants";

/* ⚠ must stay the SAME key as before, or your saved content is not found */
export const VAA_CONTENT_KEY = "page_content:virtual-architect-assistants";

export const VAA_CACHE_TAG = "page-content-vaa";

/* ---------- types ---------- */
type Heading = { label: string; title: string; highlight: string };

export type VaaTestimonial = { quote: string; brand: string; name: string; company: string };

export type VaaContent = {
  hero: Heading & {
    lead: string;
    primaryButton: string;
    secondaryButton: string;
    bullets: string[];
    featured: { name: string; role: string; years: number; image: string; tools: string };
    team: { name: string; role: string; years: number; image: string }[];
    reviewQuote: string;
    reviewAuthor: string;
    stats: { number: number; prefix: string; suffix: string; label: string }[];
  };
  whyUs: Heading & {
    lead: string;
    cards: { title: string; text: string }[];
    bannerTitle: string;
    bannerText: string;
    bannerButton: string;
  };
  candidates: Heading & {
    lead: string;
    items: {
      name: string;
      image: string;
      role: string;
      degree: string;
      years: number;
      license: string;
      projects: string[];
      software: string[];
    }[];
    button: string;
    note: string;
  };
  process: Heading & {
    steps: { title: string; text: string }[];
    button: string;
  };
  locations: Heading & { lead: string };
  caseStudies: Heading & {
    button: string;
    buttonLink: string;
    items: { title: string; tag: string; text: string; image: string; link: string }[];
  };
  testimonial: {
    label: string;
    /** one card per client – use "+ Add" in the admin; the slider appears with 2 or more */
    items: VaaTestimonial[];
    button: string;
  };
  contact: Heading & {
    faqTitle: string;
    faqs: { question: string; answer: string }[];
    phone: string;
    email: string;
    formTitle: string;
    formBullets: string[];
    roles: string[];
    successMessage: string;
  };
};

/* ---------- defaults (= current live text) ---------- */
export const DEFAULT_VAA_CONTENT: VaaContent = {
  hero: {
    label: "Virtual Architect Assistants",
    title: "Meet the architects behind",
    highlight: "your growth.",
    lead: "Skilled, industry-savvy virtual architect assistants who join your team, follow your standards and save your firm valuable time and money.",
    primaryButton: "View Candidates",
    secondaryButton: "Book A Free Call",
    bullets: ["5+ years experience", "3-stage vetted", "No upfront cost", "From $499 / week"],
    featured: {
      name: "Mildred",
      role: "Assistant Architect",
      years: 8,
      image: "1573496359142-b8d87734a5a2",
      tools: "Revit · AutoCAD · SketchUp",
    },
    team: [
      { name: "Hilda", role: "Estimating Support", years: 12, image: "1580489944761-15a19d654956" },
      { name: "Daniel", role: "BIM Modeler", years: 7, image: "1500648767791-00dcc994a43e" },
      { name: "Priya", role: "Interior Designer", years: 6, image: "1531123897727-8f129e1688ce" },
      { name: "Marco", role: "CAD Drafter", years: 9, image: "1472099645785-5658abf4ff4e" },
    ],
    reviewQuote: "An essential partner in our architectural endeavors.",
    reviewAuthor: "Inanc K, Sour Studio",
    stats: [
      { number: 5, prefix: "", suffix: "+", label: "Years minimum experience" },
      { number: 3, prefix: "", suffix: "-stage", label: "Candidate vetting" },
      { number: 0, prefix: "$", suffix: "", label: "Upfront cost" },
      { number: 499, prefix: "$", suffix: "", label: "Per week, full-time" },
    ],
  },

  whyUs: {
    label: "Our Guarantee",
    title: "Why architecture firms",
    highlight: "work with us",
    lead: "We provide experienced architect assistants you can trust from day one, backed by a simple, risk-free guarantee.",
    cards: [
      {
        title: "Fully Qualified Professionals",
        text: "Our virtual assistants bring a wealth of expertise across residential, commercial and hospitality projects.",
      },
      {
        title: "Minimum 5 Years' Experience",
        text: "We guarantee seasoned professionals who understand how architecture firms really work.",
      },
      {
        title: "Communication Integration",
        text: "Your assistant joins your tools, meetings and workflow, like an extension of your own team.",
      },
      {
        title: "Full-Time Service",
        text: "Your remote assistant works exclusively for you, with no shared time and no split focus.",
      },
    ],
    bannerTitle: "100% risk-free start",
    bannerText: "No upfront cost, and free replacement of up to two assistants in your first year.",
    bannerButton: "See How It Works",
  },

  candidates: {
    label: "Our Talent Pool",
    title: "Talk to us about your",
    highlight: "staffing needs",
    lead: "We'll organise interviews with our 3-stage vetted assistants. Here are a few of the professionals ready to join your team.",
    items: [
      {
        name: "Mildred",
        image: "1573496359142-b8d87734a5a2",
        role: "Assistant Architect",
        degree: "B.Sc. Architecture",
        years: 8,
        license: "Licensed Architect",
        projects: ["Retail", "Hospitality", "Food & Beverage", "Residential"],
        software: ["Bluebeam", "Rhino 3D", "Lumion", "Vray", "AutoCAD", "SketchUp"],
      },
      {
        name: "Hilda",
        image: "1580489944761-15a19d654956",
        role: "Estimating Support",
        degree: "B.Sc. Civil Engineering",
        years: 12,
        license: "Licensed Civil Engineer",
        projects: ["Residential", "Commercial", "Office", "Fitout"],
        software: ["MS Office", "AutoCAD", "Planswift", "Bluebeam Revu"],
      },
      {
        name: "Daniel",
        image: "1500648767791-00dcc994a43e",
        role: "BIM Modeler",
        degree: "B.Sc. Architecture",
        years: 7,
        license: "Licensed Architect",
        projects: ["Commercial", "Healthcare", "Education"],
        software: ["Revit", "Navisworks", "AutoCAD", "Enscape"],
      },
      {
        name: "Priya",
        image: "1531123897727-8f129e1688ce",
        role: "Interior Designer",
        degree: "B.A. Interior Design",
        years: 6,
        license: "Certified Interior Designer",
        projects: ["Hospitality", "Residential", "Retail"],
        software: ["SketchUp", "Vray", "AutoCAD", "Photoshop"],
      },
      {
        name: "Marco",
        image: "1472099645785-5658abf4ff4e",
        role: "CAD Drafter",
        degree: "B.Sc. Architecture",
        years: 9,
        license: "Licensed Architect",
        projects: ["Residential", "Multi-family", "Office"],
        software: ["AutoCAD", "Revit", "Bluebeam"],
      },
      {
        name: "Grace",
        image: "1438761681033-6461ffad8d80",
        role: "Specification Writer",
        degree: "B.Sc. Architecture",
        years: 10,
        license: "Licensed Architect",
        projects: ["Commercial", "Institutional", "Healthcare"],
        software: ["MS Office", "Bluebeam", "Revit"],
      },
    ],
    button: "Book Interviews",
    note: "No upfront cost or obligation until after interviews.",
  },

  process: {
    label: "Our Process",
    title: "Four simple steps to",
    highlight: "your new team member",
    steps: [
      {
        title: "Share Your Needs",
        text: "Tell us about your projects, your software and the role you need. The first call is free.",
      },
      {
        title: "We Shortlist",
        text: "We match you with candidates who have passed our 3-stage vetting and have 5+ years of experience.",
      },
      {
        title: "You Interview",
        text: "Meet your shortlisted assistants and choose the right fit. No obligation until you decide.",
      },
      {
        title: "Onboard & Start",
        text: "We handle onboarding and admin. Your assistant joins full-time, with risk-free replacement in year one.",
      },
    ],
    button: "Start With Step One",
  },

  locations: {
    label: "Locations We Cater",
    title: "Supporting firms across",
    highlight: "8 locations",
    lead: "Wherever your firm is based, your assistant works in your time zone and joins your team's daily rhythm.",
  },

  caseStudies: {
    label: "Case Studies",
    title: "Our architecture background means we",
    highlight: "understand your work",
    button: "View All Case Studies",
    buttonLink: "/case-studies",
    items: [
      {
        title: "Floor Plans",
        tag: "Drafting",
        text: "Detailed, coordinated floor plans delivered ready for your review and markup.",
        image: "1574359411659-15573a27fd0c",
        link: "#",
      },
      {
        title: "Programming",
        tag: "Early Design",
        text: "Space programming and mood boards that set a clear direction for early design.",
        image: "1600607687939-ce8a6c25118c",
        link: "#",
      },
      {
        title: "Specifications",
        tag: "Documentation",
        text: "Specification review and compliance documentation, checked against code.",
        image: "1586281380349-632531db7ed4",
        link: "#",
      },
    ],
  },

  testimonial: {
    label: "Client Testimonial",
    items: [
      {
        quote:
          "Our experience with Remote AE has been very supportive. The virtual architect assistants' ability to create immersive 3D models & drafting allowed us to make better decisions early in the design phase. We consider Remote AE an essential partner in our architectural endeavors.",
        brand: "SOUR",
        name: "Inanc K",
        company: "Sour Studio",
      },
    ],
    button: "Become Our Next Story",
  },

  contact: {
    label: "It Starts With a Conversation",
    title: "Focus on what you do best.",
    highlight: "We'll handle the rest.",
    faqTitle: "Frequently asked questions",
    faqs: [
      {
        question: "How much does a virtual architect assistant cost?",
        answer: "Our virtual architect assistants start from $499 per week, full-time and dedicated only to your firm.",
      },
      {
        question: "Are there any upfront costs?",
        answer:
          "No. You can talk to us and interview candidates with no upfront cost or obligation. Billing only starts once the contract begins.",
      },
      {
        question: "How are your assistants vetted?",
        answer: "Every assistant passes our 3-stage vetting process and has at least 5 years of industry experience.",
      },
      {
        question: "What if an assistant isn't the right fit?",
        answer: "In the first year, we replace up to two virtual assistants free of charge.",
      },
      {
        question: "What software do your assistants use?",
        answer:
          "AutoCAD, Revit, SketchUp, Rhino 3D, Lumion, Vray, Bluebeam, Planswift and MS Office, depending on the candidate.",
      },
      {
        question: "Will the assistant work only for my firm?",
        answer: "Yes. It's a full-time service. Your remote assistant works only for you, as an extension of your team.",
      },
    ],
    phone: "+1 (000) 000-0000",
    email: "hello@example.com",
    formTitle: "Tell us about your staffing needs",
    formBullets: ["We reply within 24 hours", "No upfront cost or obligation", "Interview candidates before you commit"],
    roles: ["Assistant Architect", "Estimating Support", "BIM Modeler", "CAD Drafter", "Interior Designer", "Not sure yet"],
    successMessage: "Thank you! We'll be in touch within 24 hours.",
  },
};

/* ---------- merge saved data over defaults ----------
   • objects: key by key (unknown keys dropped, missing keys → default)
   • arrays of objects: each saved item is cleaned against the first default item
     (so a newly added item always has every field)
   • arrays of strings / numbers: saved array wins
   • wrong type → default value */
const isObj = (v: unknown): v is Record<string, unknown> =>
  typeof v === "object" && v !== null && !Array.isArray(v);

function merge<T>(def: T, saved: unknown): T {
  if (saved === undefined || saved === null) return def;

  if (Array.isArray(def)) {
    if (!Array.isArray(saved)) return def;
    const template = def[0];
    if (isObj(template)) {
      return saved.filter(isObj).map((item) => merge(blank(template), item)) as T;
    }
    return saved.filter((x) => typeof x === typeof (template ?? "")) as T;
  }

  if (isObj(def)) {
    if (!isObj(saved)) return def;
    const out: Record<string, unknown> = {};
    for (const k of Object.keys(def)) out[k] = merge((def as Record<string, unknown>)[k], saved[k]);
    return out as T;
  }

  if (typeof def === "number") {
    const n = Number(saved);
    return (Number.isFinite(n) ? n : def) as T;
  }
  return (typeof saved === typeof def ? saved : def) as T;
}

/* empty copy of a default item: "" for text, 0 for numbers, [] for lists */
function blank<T>(v: T): T {
  if (Array.isArray(v)) return [] as T;
  if (isObj(v)) {
    const out: Record<string, unknown> = {};
    for (const k of Object.keys(v)) out[k] = blank(v[k]);
    return out as T;
  }
  if (typeof v === "number") return 0 as T;
  if (typeof v === "boolean") return false as T;
  return "" as T;
}

/* Older saves had ONE testimonial as flat fields (quote / brand / name / company).
   Turn that into the first item of the new list so nothing is lost. */
function migrate(saved: unknown): unknown {
  if (!isObj(saved) || !isObj(saved.testimonial)) return saved;
  const t = saved.testimonial;
  if (Array.isArray(t.items) || typeof t.quote !== "string") return saved;
  return {
    ...saved,
    testimonial: {
      ...t,
      items: [{ quote: t.quote, brand: t.brand ?? "", name: t.name ?? "", company: t.company ?? "" }],
    },
  };
}

export const mergeVaaContent = (saved: unknown): VaaContent => merge(DEFAULT_VAA_CONTENT, migrate(saved));