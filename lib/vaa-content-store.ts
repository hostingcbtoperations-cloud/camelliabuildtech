/* ==========================================================================
   Virtual Architect Assistants page – editable content
   • VaaContent         = shape of everything the admin can edit
   • DEFAULT_VAA_CONTENT = the text used until something is saved
   • mergeVaaContent     = saved content on top of defaults (missing fields → default)
   Safe to import on client and server (no Node APIs here).
   Saved in Supabase `site_settings` by your store file (key = VAA_CONTENT_KEY).
   ========================================================================== */

export const VAA_PATH = "/virtual-architect-assistants";

/* site_settings key. "v2" = new content shape, so old saved data in the
   previous shape is not mixed in (page starts from these defaults). */
export const VAA_CONTENT_KEY = "page_content_vaa_v2";

/* unstable_cache tag – your API route revalidates this after Save / Reset */
export const VAA_CACHE_TAG = "page-content-vaa";

export type Link = { label: string; href: string };

export type VaaContent = {
  hero: {
    label: string;
    title: string;
    text: string;
    primaryButton: Link;
    secondaryButton: Link;
    badges: string[];
    featured: { name: string; role: string; years: number; photo: string; tools: string };
    team: { name: string; role: string; years: number; photo: string }[];
    reviews: { quote: string; name: string }[];
    stats: { value: number; prefix: string; suffix: string; label: string }[];
  };
  whyUs: {
    label: string;
    title: string;
    text: string;
    items: { title: string; text: string }[];
    bannerTitle: string;
    bannerText: string;
    bannerButton: Link;
  };
  candidates: {
    label: string;
    title: string;
    text: string;
    items: {
      name: string;
      photo: string;
      role: string;
      degree: string;
      license: string;
      years: number;
      projects: string[];
      software: string[];
    }[];
    buttonLabel: string;
    buttonNote: string;
  };
  process: {
    label: string;
    title: string;
    text: string;
    steps: { title: string; text: string }[];
    buttonLabel: string;
  };
  locations: { label: string; title: string; text: string };
  caseStudies: {
    label: string;
    title: string;
    text: string;
    items: { title: string; tag: string; text: string; image: string; href: string }[];
    button: Link;
  };
  testimonial: {
    label: string;
    title: string;
    items: { quote: string; logo: string; name: string; company: string }[];
  };
  contact: {
    label: string;
    title: string;
    text: string;
    faqTitle: string;
    faqs: { q: string; a: string }[];
    phone: string;
    email: string;
    formTitle: string;
    formPoints: string[];
    roles: string[];
    submitLabel: string;
    formNote: string;
    successText: string;
  };
};

export const DEFAULT_VAA_CONTENT: VaaContent = {
  hero: {
    label: "Virtual Architect Assistants",
    title: "Meet the architects behind your growth.",
    text: "Skilled, industry-savvy virtual architect assistants who join your team, follow your standards and save your firm valuable time and money.",
    primaryButton: { label: "View Candidates", href: "#candidates" },
    secondaryButton: { label: "Book A Free Call", href: "#contact" },
    badges: ["5+ years experience", "3-stage vetted", "No upfront cost", "From $499 / week"],
    featured: {
      name: "Mildred",
      role: "Assistant Architect",
      years: 8,
      photo: "1573496359142-b8d87734a5a2",
      tools: "Revit · AutoCAD · SketchUp",
    },
    team: [
      { name: "Hilda", role: "Estimating Support", years: 12, photo: "1580489944761-15a19d654956" },
      { name: "Daniel", role: "BIM Modeler", years: 7, photo: "1500648767791-00dcc994a43e" },
      { name: "Priya", role: "Interior Designer", years: 6, photo: "1531123897727-8f129e1688ce" },
      { name: "Marco", role: "CAD Drafter", years: 9, photo: "1472099645785-5658abf4ff4e" },
    ],
    reviews: [
      { quote: "An essential partner in our architectural endeavors.", name: "Inanc K, Sour Studio" },
      { quote: "Our experience with Remote AE has been very supportive.", name: "Inanc K, Sour Studio" },
      { quote: "3D models and drafting helped us decide better, earlier.", name: "Inanc K, Sour Studio" },
    ],
    stats: [
      { value: 5, prefix: "", suffix: "+", label: "Years minimum experience" },
      { value: 3, prefix: "", suffix: "-stage", label: "Candidate vetting" },
      { value: 0, prefix: "$", suffix: "", label: "Upfront cost" },
      { value: 499, prefix: "$", suffix: "", label: "Per week, full-time" },
    ],
  },

  whyUs: {
    label: "Our Guarantee",
    title: "Why architecture firms work with us",
    text: "We provide experienced architect assistants you can trust from day one, backed by a simple, risk-free guarantee.",
    items: [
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
    bannerButton: { label: "See How It Works", href: "#process" },
  },

  candidates: {
    label: "Our Talent Pool",
    title: "Talk to us about your staffing needs",
    text: "We'll organise interviews with our 3-stage vetted assistants. Here are a few of the professionals ready to join your team.",
    items: [
      {
        name: "Mildred",
        photo: "1573496359142-b8d87734a5a2",
        role: "Assistant Architect",
        degree: "B.Sc. Architecture",
        license: "Licensed Architect",
        years: 8,
        projects: ["Retail", "Hospitality", "Food & Beverage", "Residential"],
        software: ["Bluebeam", "Rhino 3D", "Lumion", "Vray", "AutoCAD", "SketchUp"],
      },
      {
        name: "Hilda",
        photo: "1580489944761-15a19d654956",
        role: "Estimating Support",
        degree: "B.Sc. Civil Engineering",
        license: "Licensed Civil Engineer",
        years: 12,
        projects: ["Residential", "Commercial", "Office", "Fitout"],
        software: ["MS Office", "AutoCAD", "Planswift", "Bluebeam Revu"],
      },
      {
        name: "Daniel",
        photo: "1500648767791-00dcc994a43e",
        role: "BIM Modeler",
        degree: "B.Sc. Architecture",
        license: "Licensed Architect",
        years: 7,
        projects: ["Commercial", "Healthcare", "Education"],
        software: ["Revit", "Navisworks", "AutoCAD", "Enscape"],
      },
      {
        name: "Priya",
        photo: "1531123897727-8f129e1688ce",
        role: "Interior Designer",
        degree: "B.A. Interior Design",
        license: "Certified Interior Designer",
        years: 6,
        projects: ["Hospitality", "Residential", "Retail"],
        software: ["SketchUp", "Vray", "AutoCAD", "Photoshop"],
      },
      {
        name: "Marco",
        photo: "1472099645785-5658abf4ff4e",
        role: "CAD Drafter",
        degree: "B.Sc. Architecture",
        license: "Licensed Architect",
        years: 9,
        projects: ["Residential", "Multi-family", "Office"],
        software: ["AutoCAD", "Revit", "Bluebeam"],
      },
      {
        name: "Grace",
        photo: "1438761681033-6461ffad8d80",
        role: "Specification Writer",
        degree: "B.Sc. Architecture",
        license: "Licensed Architect",
        years: 10,
        projects: ["Commercial", "Institutional", "Healthcare"],
        software: ["MS Office", "Bluebeam", "Revit"],
      },
    ],
    buttonLabel: "Book Interviews",
    buttonNote: "No upfront cost or obligation until after interviews.",
  },

  process: {
    label: "Our Process",
    title: "Four simple steps to your new team member",
    text: "From first call to first day, we keep it simple, quick and risk-free.",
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
    buttonLabel: "Start With Step One",
  },

  locations: {
    label: "Locations We Cater",
    title: "Supporting firms across 8 locations",
    text: "Wherever your firm is based, your assistant works in your time zone and joins your team's daily rhythm.",
  },

  caseStudies: {
    label: "Case Studies",
    title: "We understand your work",
    text: "Our architecture background means our assistants speak your language, from early design to construction documents.",
    items: [
      {
        title: "Floor Plans",
        tag: "Drafting",
        text: "Detailed, coordinated floor plans delivered ready for your review and markup.",
        image: "1574359411659-15573a27fd0c",
        href: "#",
      },
      {
        title: "Programming",
        tag: "Early Design",
        text: "Space programming and mood boards that set a clear direction for early design.",
        image: "1600607687939-ce8a6c25118c",
        href: "#",
      },
      {
        title: "Specifications",
        tag: "Documentation",
        text: "Specification review and compliance documentation, checked against code.",
        image: "1586281380349-632531db7ed4",
        href: "#",
      },
    ],
    button: { label: "View All Case Studies", href: "/case-studies" },
  },

  testimonial: {
    label: "Client Testimonial",
    title: "What our clients say",
    // Add more REAL client reviews in the admin; the slider controls appear with 2+.
    items: [
      {
        quote:
          "Our experience with Remote AE has been very supportive. The virtual architect assistants' ability to create immersive 3D models & drafting allowed us to make better decisions early in the design phase. We consider Remote AE an essential partner in our architectural endeavors.",
        logo: "SOUR",
        name: "Inanc K",
        company: "Sour Studio",
      },
    ],
  },

  contact: {
    label: "It Starts With a Conversation",
    title: "Focus on what you do best. We'll handle the rest.",
    text: "Answers to common questions, and a quick way to tell us what you need.",
    faqTitle: "Frequently asked questions",
    faqs: [
      {
        q: "How much does a virtual architect assistant cost?",
        a: "Our virtual architect assistants start from $499 per week, full-time and dedicated only to your firm.",
      },
      {
        q: "Are there any upfront costs?",
        a: "No. You can talk to us and interview candidates with no upfront cost or obligation. Billing only starts once the contract begins.",
      },
      {
        q: "How are your assistants vetted?",
        a: "Every assistant passes our 3-stage vetting process and has at least 5 years of industry experience.",
      },
      {
        q: "What if an assistant isn't the right fit?",
        a: "In the first year, we replace up to two virtual assistants free of charge.",
      },
      {
        q: "What software do your assistants use?",
        a: "AutoCAD, Revit, SketchUp, Rhino 3D, Lumion, Vray, Bluebeam, Planswift and MS Office, depending on the candidate.",
      },
      {
        q: "Will the assistant work only for my firm?",
        a: "Yes. It's a full-time service. Your remote assistant works only for you, as an extension of your team.",
      },
    ],
    phone: "+1 (000) 000-0000",
    email: "hello@example.com",
    formTitle: "Tell us about your staffing needs",
    formPoints: ["We reply within 24 hours", "No upfront cost or obligation", "Interview candidates before you commit"],
    roles: ["Assistant Architect", "Estimating Support", "BIM Modeler", "CAD Drafter", "Interior Designer", "Not sure yet"],
    submitLabel: "Send My Request",
    formNote: "* Required fields. We never share your details.",
    successText: "Thank you! We'll be in touch within 24 hours.",
  },
};

/* ---------- merge saved content over defaults ----------
   objects: merged key by key (new fields added later still get a default)
   arrays : the saved array wins as a whole (so deleted items stay deleted)
   wrong type in saved data → default value */
const isObj = (v: unknown): v is Record<string, unknown> =>
  typeof v === "object" && v !== null && !Array.isArray(v);

function merge<T>(def: T, saved: unknown): T {
  if (saved === undefined || saved === null) return def;
  if (Array.isArray(def)) return (Array.isArray(saved) ? saved : def) as T;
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

export const mergeVaaContent = (saved: unknown): VaaContent => merge(DEFAULT_VAA_CONTENT, saved);