"use client";

import { Button } from "@/components/ui/Button";
import SectionLabel from "@/components/ui/SectionLabel";
import { LOCATIONS, locationImage } from "@/lib/locations";
import React, { useEffect, useRef, useState } from "react";

const FONT =
  "font-['Switzer',HelveticaNeue-Light,'Helvetica_Neue_Light','Helvetica_Neue',Helvetica,Arial,sans-serif]";

const img = (id: string, w = 800) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;

/* Image from the admin: full URL, a path like /images/x.webp, or an Unsplash photo id */
const src = (v: string | undefined, w = 800) => {
  const x = (v ?? "").trim();
  if (!x) return "";
  if (/^(https?:)?\/\//.test(x) || x.startsWith("/") || x.startsWith("data:"))
    return x;
  return img(x.replace(/^photo-/, ""), w);
};

/* Icons are picked by position (the admin edits text, not icons) */
const pick = (list: string[], i: number): string => list[i % list.length] ?? "";

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

/* Stable, unique React key for admin-edited lists.
   Admin data can have missing fields or repeated text, so the index is always added. */
const keyOf = (v: unknown, i: number) =>
  `${typeof v === "string" || typeof v === "number" ? v : "item"}-${i}`;

/* Server-rendered slots (header / news / footer) can arrive as an array without keys.
   Children.toArray flattens them and gives every child a key. */
const slot = (node: React.ReactNode) => React.Children.toArray(node);

const Icon = ({
  p,
  className = "h-6 w-6",
}: {
  p: string;
  className?: string;
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d={p} />
  </svg>
);

const I = {
  arrowUp: "M7 17L17 7 M8 7h9v9",
  arrowRight: "M5 12h14 M13 6l6 6-6 6",
  left: "M15 18l-6-6 6-6",
  right: "M9 18l6-6-6-6",
  users:
    "M17 21v-2a4 4 0 00-4-4H7a4 4 0 00-4 4v2 M9 11a4 4 0 100-8 4 4 0 000 8z M23 21v-2a4 4 0 00-3-3.87 M16 3.13a4 4 0 010 7.75",
  award: "M12 15a6 6 0 100-12 6 6 0 000 12z M8.2 13.9L7 23l5-3 5 3-1.2-9.1",
  chat: "M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z M8 9h8 M8 13h5",
  clock: "M12 22a10 10 0 100-20 10 10 0 000 20z M12 6v6l4 2",
  check: "M20 6L9 17l-5-5",
  pin: "M12 22s7-6.2 7-12a7 7 0 10-14 0c0 5.8 7 12 7 12z M12 12.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z",
  plus: "M12 5v14 M5 12h14",
  minus: "M5 12h14",
  phone:
    "M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012.1 4.2 2 2 0 014.1 2h3a2 2 0 012 1.7c.1.9.4 1.8.7 2.7a2 2 0 01-.5 2.1L8 9.8a16 16 0 006 6l1.3-1.3a2 2 0 012.1-.4c.9.3 1.8.6 2.7.7a2 2 0 011.7 2z",
  mail: "M4 4h16a2 2 0 012 2v12a2 2 0 01-2 2H4a2 2 0 01-2-2V6a2 2 0 012-2z M22 6l-10 7L2 6",
  shield: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z M9 12l2 2 4-4",
  star: "M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1L12 2z",
  search: "M11 19a8 8 0 100-16 8 8 0 000 16z M21 21l-4.3-4.3",
  calendar:
    "M8 2v4 M16 2v4 M3 10h18 M5 4h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V6a2 2 0 012-2z",
  rocket:
    "M4.5 16.5c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2.1-.1-2.9a2.2 2.2 0 00-2.9-.1z M12 15l-3-3a22 22 0 012-3.9A12.9 12.9 0 0122 2c0 2.7-.8 7.5-6 11a22.4 22.4 0 01-4 2z",
  grad: "M22 10L12 5 2 10l10 5 10-5z M6 12v5c3 2 9 2 12 0v-5",
  quote:
    "M3 21c3 0 7-1 7-8V5H3v8h4c0 4-2 5-4 5z M14 21c3 0 7-1 7-8V5h-7v8h4c0 4-2 5-4 5z",
};

const Stars = ({ className = "h-5 w-5" }: { className?: string }) => (
  <div className="flex text-[#F5A300]" aria-label="5 out of 5 stars">
    {Array.from({ length: 5 }).map((_, i) => (
      <svg
        key={i}
        viewBox="0 0 24 24"
        className={`${className} fill-current`}
        aria-hidden="true"
      >
        <path d={I.star} />
      </svg>
    ))}
  </div>
);

/* Section heading – navy, large, with optional blue highlight */
const H2 = ({
  children,
  light = false,
  className = "",
}: {
  children: React.ReactNode;
  light?: boolean;
  className?: string;
}) => (
  <h2
    className={`text-balance text-[2.5rem] font-bold leading-[1.05] tracking-[-0.055em] sm:text-[3.25rem] md:text-[4rem] xl:text-[5rem] xl:leading-none ${light ? "text-white" : "text-black"} ${className}`}
  >
    {children}
  </h2>
);

const Lead = ({
  children,
  light = false,
  className = "",
}: {
  children: React.ReactNode;
  light?: boolean;
  className?: string;
}) => (
  <p
    className={`text-lg leading-[1.7] md:text-xl ${light ? "text-white/85" : "text-[#4B5878]"} ${className}`}
  >
    {children}
  </p>
);

/* Centered section title block: label → big title → description */
const SectionHeader = ({
  label,
  title,
  desc,
  light = false,
  className = "",
}: {
  label: React.ReactNode;
  title: React.ReactNode;
  desc?: React.ReactNode;
  light?: boolean;
  className?: string;
}) => (
  <div
    data-reveal
    className={`mx-auto flex max-w-5xl flex-col items-center text-center ${className}`}
  >
    <SectionLabel align="center" className="!mb-0">
      {label}
    </SectionLabel>
    <H2 light={light} className="mt-[clamp(14px,1.6vw,24px)]">
      {title}
    </H2>
    {desc && (
      <Lead light={light} className="mt-4 max-w-2xl">
        {desc}
      </Lead>
    )}
  </div>
);

/* Count-up number when visible (shows final value if motion is reduced) */
const Counter = ({
  to,
  prefix = "",
  suffix = "",
}: {
  to: number;
  prefix?: string;
  suffix?: string;
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(to);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    setN(0);
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (t: number) => {
          const p = Math.min((t - start) / 1400, 1);
          setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [to]);
  return (
    <span ref={ref}>
      {prefix}
      {n}
      {suffix}
    </span>
  );
};

const Container = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <div className={`mx-auto w-full max-w-[1320px] px-5 md:px-8 ${className}`}>
    {children}
  </div>
);

const CARD_SHADOW = "shadow-[0_30px_60px_-35px_rgba(39,56,98,.45)]";

/* ========================================================================== */
/*  CONTENT – defaults + whatever the admin saved (old or new field names)    */
/* ========================================================================== */
type Link = { label: string; href: string };

type Content = {
  hero: {
    label: string;
    title: string;
    text: string;
    primaryButton: Link;
    secondaryButton: Link;
    badges: string[];
    featured: {
      name: string;
      role: string;
      years: number;
      photo: string;
      tools: string;
    };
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
    bannerPoints: { value: string; label: string }[];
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
  };
  locations: { label: string; title: string; text: string };
  caseStudies: {
    label: string;
    title: string;
    text: string;
    items: {
      title: string;
      tag: string;
      text: string;
      image: string;
      href: string;
    }[];
    button: Link;
  };
  testimonial: {
    label: string;
    title: string;
    button: string;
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

const DEFAULTS: Content = {
  hero: {
    label: "Virtual Architect Assistants",
    title: "Meet the architects behind your growth.",
    text: "Skilled, industry-savvy virtual architect assistants who join your team, follow your standards and save your firm valuable time and money.",
    primaryButton: { label: "View Candidates", href: "#candidates" },
    secondaryButton: { label: "Book A Free Call", href: "#contact" },
    badges: [
      "5+ years experience",
      "3-stage vetted",
      "No upfront cost",
      "From $499 / week",
    ],
    featured: {
      name: "Mildred",
      role: "Assistant Architect",
      years: 8,
      photo: "1573496359142-b8d87734a5a2",
      tools: "Revit · AutoCAD · SketchUp",
    },
    team: [
      {
        name: "Hilda",
        role: "Estimating Support",
        years: 12,
        photo: "1580489944761-15a19d654956",
      },
      {
        name: "Daniel",
        role: "BIM Modeler",
        years: 7,
        photo: "1500648767791-00dcc994a43e",
      },
      {
        name: "Priya",
        role: "Interior Designer",
        years: 6,
        photo: "1531123897727-8f129e1688ce",
      },
      {
        name: "Marco",
        role: "CAD Drafter",
        years: 9,
        photo: "1472099645785-5658abf4ff4e",
      },
    ],
    reviews: [
      {
        quote: "An essential partner in our architectural endeavors.",
        name: "Inanc K, Sour Studio",
      },
      {
        quote: "Our experience with Remote AE has been very supportive.",
        name: "Inanc K, Sour Studio",
      },
      {
        quote: "3D models and drafting helped us decide better, earlier.",
        name: "Inanc K, Sour Studio",
      },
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
    bannerText:
      "No upfront cost, and free replacement of up to two assistants in your first year.",
    bannerButton: { label: "Book A Free Call", href: "#contact" },
    bannerPoints: [
      { value: "$0", label: "Upfront cost" },
      { value: "2", label: "Free replacements in year one" },
      { value: "100%", label: "Dedicated to your firm" },
    ],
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
        software: [
          "Bluebeam",
          "Rhino 3D",
          "Lumion",
          "Vray",
          "AutoCAD",
          "SketchUp",
        ],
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
    button: "Become Our Next Story",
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
    formPoints: [
      "We reply within 24 hours",
      "No upfront cost or obligation",
      "Interview candidates before you commit",
    ],
    roles: [
      "Assistant Architect",
      "Estimating Support",
      "BIM Modeler",
      "CAD Drafter",
      "Interior Designer",
      "Not sure yet",
    ],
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
    for (const k of Object.keys(def))
      out[k] = merge((def as Record<string, unknown>)[k], saved[k]);
    return out as T;
  }
  if (typeof def === "number") {
    const n = Number(saved);
    return (Number.isFinite(n) ? n : def) as T;
  }
  return (typeof saved === typeof def ? saved : def) as T;
}

/* ---------- map the admin's saved data (site_settings JSON) to the page ----------
   Admin field names → page fields:
   title + highlight → title · lead → text · image → photo · bullets → badges
   primaryButton / secondaryButton / bannerButton / button (text) → button label
   reviewQuote + reviewAuthor → reviews · stats.number → value · cards → items
   caseStudies buttonLink / items.link → href · testimonial quote/brand/name/company
   contact faqs {question, answer} · formBullets · successMessage
   A section the admin has saved but without a "lead" shows no description. */
type Raw = Record<string, unknown>;
const asObj = (v: unknown): Raw => (isObj(v) ? v : {});
const str = (v: unknown): string | undefined =>
  typeof v === "string" ? v : undefined;
const arr = (v: unknown): unknown[] | undefined =>
  Array.isArray(v) ? v : undefined;
const btn = (v: unknown, href: string): Link | undefined =>
  typeof v === "string"
    ? { label: v, href }
    : isObj(v)
      ? { label: String(v.label ?? ""), href: String(v.href ?? href) }
      : undefined;

function head(v: unknown): Raw {
  const s = asObj(v);
  if (!Object.keys(s).length) return {}; // nothing saved → all defaults
  const title = str(s.title) ?? "";
  const hl = str(s.highlight) ?? "";
  return {
    label: s.label,
    title: `${title} ${hl}`.replace(/\s+/g, " ").trim() || undefined,
    text: str(s.text) ?? str(s.lead) ?? "",
  };
}

const withPhoto = (list: unknown) =>
  arr(list)?.map((x) => {
    const o = asObj(x);
    return { ...o, photo: str(o.photo) ?? str(o.image) ?? "" };
  });

/* Hero review slider: the admin's review first, then the other real
   Sour Studio lines from DEFAULTS, so the slider always has slides.
   If the admin ever saves a "reviews" list, that list is used as-is. */
function heroReviews(h: Raw): Content["hero"]["reviews"] | undefined {
  const list = arr(h.reviews);
  if (list) return list as Content["hero"]["reviews"];
  const quote = str(h.reviewQuote)?.trim();
  if (!quote) return undefined;
  const first = { quote, name: str(h.reviewAuthor) ?? "" };
  const norm = (t: string) => t.toLowerCase().replace(/[^a-z0-9]/g, "");
  return [
    first,
    ...DEFAULTS.hero.reviews.filter((r) => norm(r.quote) !== norm(quote)),
  ];
}

function normalize(raw: unknown): Content {
  const r = asObj(raw);
  const h = asObj(r.hero),
    w = asObj(r.whyUs),
    ca = asObj(r.candidates),
    pr = asObj(r.process);
  const lo = asObj(r.locations),
    cs = asObj(r.caseStudies),
    te = asObj(r.testimonial),
    co = asObj(r.contact);

  const out = {
    hero: {
      ...head(h),
      primaryButton: btn(h.primaryButton, "#candidates"),
      secondaryButton: btn(h.secondaryButton, "#contact"),
      badges: arr(h.badges) ?? arr(h.bullets),
      featured: isObj(h.featured)
        ? {
            ...h.featured,
            photo: str(h.featured.photo) ?? str(h.featured.image) ?? "",
          }
        : undefined,
      team: withPhoto(h.team),
      reviews: heroReviews(h),
      stats: arr(h.stats)?.map((x) => {
        const o = asObj(x);
        return { ...o, value: o.value ?? o.number };
      }),
    },
    whyUs: {
      ...head(w),
      items: arr(w.items) ?? arr(w.cards),
      bannerTitle: w.bannerTitle,
      bannerText: w.bannerText,
      bannerButton: btn(w.bannerButton, "#contact"),
      bannerPoints: arr(w.bannerPoints)?.map((x) => {
        const o = asObj(x);
        return { value: String(o.value ?? ""), label: String(o.label ?? "") };
      }),
    },
    candidates: {
      ...head(ca),
      items: withPhoto(ca.items),
      buttonLabel: ca.buttonLabel ?? ca.button,
      buttonNote: ca.buttonNote ?? ca.note,
    },
    process: {
      ...head(pr),
      steps: arr(pr.steps),
    },
    locations: head(lo),
    caseStudies: {
      ...head(cs),
      items: arr(cs.items)?.map((x) => {
        const o = asObj(x);
        return { ...o, href: str(o.href) ?? str(o.link) ?? "#" };
      }),
      button: btn(cs.button, str(cs.buttonLink) ?? "/case-studies"),
    },
    testimonial: {
      label: te.label,
      title: te.title,
      button: te.button,
      items:
        arr(te.items)?.map((x) => {
          const o = asObj(x);
          return {
            quote: o.quote ?? "",
            logo: str(o.logo) ?? str(o.brand) ?? "",
            name: o.name ?? "",
            company: o.company ?? "",
          };
        }) ??
        (str(te.quote)
          ? [
              {
                quote: te.quote,
                logo: str(te.logo) ?? str(te.brand) ?? "",
                name: te.name ?? "",
                company: te.company ?? "",
              },
            ]
          : undefined),
    },
    contact: {
      ...head(co),
      faqTitle: co.faqTitle,
      faqs: arr(co.faqs)?.map((x) => {
        const o = asObj(x);
        return {
          q: String(o.q ?? o.question ?? ""),
          a: String(o.a ?? o.answer ?? ""),
        };
      }),
      phone: co.phone,
      email: co.email,
      formTitle: co.formTitle,
      formPoints: arr(co.formPoints) ?? arr(co.formBullets),
      roles: arr(co.roles),
      submitLabel: co.submitLabel,
      formNote: co.formNote,
      successText: co.successText ?? co.successMessage,
    },
  };
  return merge(DEFAULTS, out);
}

/* ========================================================================== */
/*  1. HERO – white, two-column, everything on one grid                       */
/* ========================================================================== */
/* Hero review slider – auto-plays, pauses on hover/focus.
   All lines below are from the real Sour Studio testimonial.
   Add more REAL client reviews to this list as you get them. */
const STAT_ICONS = [I.award, I.search, I.shield, I.clock];

type HeroC = Content["hero"];

const HeroReviews = ({ reviews }: { reviews: HeroC["reviews"] }) => {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (
      paused ||
      reviews.length < 2 ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const t = window.setInterval(
      () => setI((n) => (n + 1) % reviews.length),
      4500,
    );
    return () => window.clearInterval(t);
  }, [paused, reviews.length]);

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Client reviews"
    >
      <Stars className="h-4 w-4" />

      {/* all slides share one cell, so the card height never jumps */}
      <div className="mt-2.5 grid">
        {reviews.map((r, n) => (
          <figure
            key={n}
            aria-hidden={n !== i}
            className={`[grid-area:1/1] transition-all duration-500 ease-out ${
              n === i
                ? "translate-x-0 opacity-100"
                : "pointer-events-none translate-x-4 opacity-0"
            }`}
          >
            <blockquote className="text-[15px] leading-snug text-[#273862]">
              &ldquo;{r.quote}&rdquo;
            </blockquote>
            <figcaption className="mt-2 text-sm font-bold text-[#0295f4]">
              {r.name}
            </figcaption>
          </figure>
        ))}
      </div>

      {/* dots */}
      {reviews.length > 1 && (
        <div className="mt-3 flex items-center gap-2">
          {reviews.map((_, n) => (
            <button
              key={n}
              type="button"
              onClick={() => setI(n)}
              aria-label={`Show review ${n + 1}`}
              aria-current={n === i}
              className={`h-1.5 transition-all duration-300 ${
                n === i
                  ? "w-6 bg-[#0295f4]"
                  : "w-1.5 bg-[#DDD5C7] hover:bg-[#0295f4]/60"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

const Hero = ({ c }: { c: HeroC }) => (
  <section className="relative isolate overflow-hidden bg-[#FAF9F6]">
    <Container className="grid items-center gap-12 pb-16 pt-32 lg:grid-cols-[0.92fr_1.08fr] lg:gap-10 lg:pb-20 lg:pt-40 xl:gap-16">
      {/* ---------- Left: copy ---------- */}
      <div className="[animation:fadeUp_.9s_.1s_both]">
        <SectionLabel>{c.label}</SectionLabel>

        <h1 className="text-balance text-[2.75rem] font-bold leading-[1.02] tracking-[-0.045em] text-black sm:text-[3.5rem] lg:text-[3rem] xl:text-[3.75rem] 2xl:text-[4.5rem]">
          {c.title}
        </h1>

        <Lead className="mt-6 max-w-xl">{c.text}</Lead>

        <div className="mt-9 flex flex-wrap gap-4">
          <Button href={c.primaryButton.href} variant="solid">
            {c.primaryButton.label}
          </Button>
          <Button href={c.secondaryButton.href} variant="outline">
            {c.secondaryButton.label}
          </Button>
        </div>

        {/* All 4 labels in ONE row on every screen size */}
        <ul className="mt-10 grid grid-cols-2 gap-x-3 gap-y-3 border-t lg:flex lg:flex-nowrap lg:items-center lg:gap-y-0 border-[#ECE7DD] pt-8 lg:justify-between lg:gap-3 2xl:gap-5">
          {c.badges.map((t, i) => (
            <li
              key={keyOf(t, i)}
              className="flex min-w-0 items-center gap-1.5 text-xs font-medium leading-tight text-[#273862] sm:gap-2.5 sm:whitespace-nowrap sm:text-base lg:gap-1.5 lg:whitespace-normal lg:text-xs xl:whitespace-nowrap xl:text-[13px] 2xl:gap-2 2xl:text-[15px]"
            >
              <span className="flex h-5 w-5 shrink-0 items-center justify-center bg-[#E7F4FE] text-[#0295f4] sm:h-7 sm:w-7 lg:h-5 lg:w-5 2xl:h-6 2xl:w-6">
                <Icon
                  p={I.check}
                  className="h-3.5 w-3.5 sm:h-4 sm:w-4 lg:h-3.5 lg:w-3.5"
                />
              </span>
              {t}
            </li>
          ))}
        </ul>
      </div>

      {/* ---------- Right: team grid on the same white bg, with soft decoration ---------- */}
      <div className="relative">
        {/* soft blue glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-10 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(2,149,244,.16),transparent_65%)]"
        />
        {/* fading dot grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-8 -z-10 opacity-40 [background-image:radial-gradient(#0295f4_1.2px,transparent_1.2px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_72%)]"
        />
        {/* blue cut-corner accent behind the photo card */}
        <div
          aria-hidden="true"
          className="clip-label pointer-events-none absolute -left-4 -top-4 -z-10 hidden h-40 w-40 bg-[#0295f4] sm:block"
        />
        {/* navy outline accent bottom-right */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-4 -right-4 -z-10 hidden h-32 w-32 border-2 border-[#273862]/15 sm:block"
        />
        <div className="grid w-full items-stretch gap-5 sm:grid-cols-2 lg:gap-4 xl:gap-5">
          {/* Featured architect */}
          <figure
            className={`flex flex-col border border-[#ECE7DD] bg-[#FEFDFB] transition duration-300 hover:-translate-y-1 ${CARD_SHADOW} [animation:fadeUp_.9s_.3s_both]`}
          >
            <div className="relative aspect-[4/5] overflow-hidden bg-[#E7F4FE] sm:aspect-auto sm:min-h-[300px] sm:flex-1">
              <img
                src={src(c.featured.photo, 700)}
                alt={`${c.featured.name}, ${c.featured.role}`}
                className="absolute inset-0 h-full w-full object-cover object-top"
              />
            </div>
            <figcaption className="flex items-center justify-between gap-4 px-5 py-4">
              <div className="min-w-0">
                <p className="text-xl font-bold text-[#273862]">
                  {c.featured.name}
                </p>
                <p className="text-base font-medium text-[#0295f4]">
                  {c.featured.role}
                </p>
                <p className="mt-1 text-sm text-[#4B5878]">
                  {c.featured.tools}
                </p>
              </div>
              <div className="clip-label shrink-0 self-center bg-[#0295f4]/40 p-px">
                <div className="clip-label bg-[#FAF9F6] px-4 py-2.5 text-center text-[#0295f4]">
                  <p className="text-2xl font-bold leading-none">
                    {c.featured.years}
                  </p>
                  <p className="mt-1 text-[11px] font-semibold uppercase">
                    Years
                  </p>
                </div>
              </div>
            </figcaption>
          </figure>

          {/* Right column: team list + review, same width, same gaps */}
          <div className="flex flex-col gap-5">
            <div
              className={`border border-t-[3px] border-[#ECE7DD] border-t-[#0295f4] bg-[#FEFDFB] transition duration-300 hover:-translate-y-1 ${CARD_SHADOW} [animation:fadeUp_.9s_.45s_both]`}
            >
              <ul className="divide-y divide-[#ECE7DD]">
                {c.team.map((m, i) => (
                  <li
                    key={keyOf(m.name, i)}
                    className="flex items-center gap-4 px-5 py-3.5"
                  >
                    <img
                      src={src(m.photo, 120)}
                      alt=""
                      className="h-12 w-12 shrink-0 object-cover object-top"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-base font-bold leading-tight text-[#273862]">
                        {m.name}
                      </p>
                      <p className="text-sm leading-snug text-[#4B5878]">
                        {m.role}
                      </p>
                    </div>
                    <span className="clip-label shrink-0 bg-[#E7F4FE] px-2.5 py-1 text-sm font-semibold text-[#0295f4]">
                      {m.years} yrs
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div
              className={`border border-[#ECE7DD] border-l-[3px] border-l-[#0295f4] bg-[#FEFDFB] px-5 py-4 transition duration-300 hover:-translate-y-1 ${CARD_SHADOW} [animation:fadeUp_.9s_.6s_both]`}
            >
              <HeroReviews reviews={c.reviews} />
            </div>
          </div>
        </div>
      </div>
    </Container>

    {/* Stats band – navy panel, cut corners, icon + count-up number */}
    <Container className="pb-4 lg:pb-6">
      <div className="relative isolate overflow-hidden bg-[#273862]">
        {/* faint grid + blue glow */}
        <div className="absolute inset-0 -z-10 opacity-[0.07] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:56px_56px]" />
        <div className="absolute -right-24 -top-24 -z-10 h-72 w-72 bg-[#0295f4]/30 blur-[90px]" />

        <ul className="grid grid-cols-2 lg:grid-cols-4">
          {c.stats.map((s, i) => (
            <li
              key={`${s.label}-${i}`}
              className={`group relative flex min-w-0 flex-col items-center gap-3 p-5 text-center sm:gap-4 transition duration-300 hover:bg-[#FAF9F6]/[0.04] sm:p-8 xl:p-10 ${
                i % 2 ? "border-l border-white/10" : ""
              } ${i > 1 ? "border-t border-white/10 lg:border-t-0" : ""} ${
                i === 2 ? "lg:border-l" : ""
              }`}
            >
              {/* blue line grows on hover */}
              <span className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-[#0295f4] transition duration-500 group-hover:scale-x-100" />

              <span className="clip-label flex h-12 w-12 shrink-0 items-center justify-center bg-[#FAF9F6] text-[#0295f4] transition duration-300 group-hover:bg-[#0295f4] group-hover:text-white xl:h-14 xl:w-14">
                <Icon
                  p={pick(STAT_ICONS, i)}
                  className="h-6 w-6 xl:h-7 xl:w-7"
                />
              </span>

              <div className="flex min-w-0 flex-col items-center">
                <p className="whitespace-nowrap text-[1.75rem] font-bold leading-none tracking-[-0.04em] text-white sm:text-[2.5rem] xl:text-[2.75rem]">
                  <Counter
                    to={Number(s.value) || 0}
                    prefix={s.prefix}
                    suffix={s.suffix}
                  />
                </p>
                <p className="mt-2 text-[11px] font-semibold uppercase leading-snug tracking-[0.1em] text-white/65 sm:text-sm sm:tracking-[0.12em]">
                  {s.label}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Container>
  </section>
);

/* ========================================================================== */
/*  2. OUR GUARANTEE – Why Work With Us (4 cards in a row)                    */
/* ========================================================================== */
const GUARANTEE_ICONS = [I.users, I.award, I.chat, I.clock];
const BANNER_ICONS = [I.shield, I.users, I.clock];

const WhyUs = ({ c }: { c: Content["whyUs"] }) => (
  <section className="bg-[#FAF9F6] pt-16 pb-24 lg:pt-20 lg:pb-28">
    <Container>
      <SectionHeader label={c.label} title={c.title} desc={c.text} />

      <div className="mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {c.items.map((g, i) => (
          <article
            key={`${g.title}-${i}`}
            data-reveal
            style={delay(i * 100)}
            className="group relative flex h-full flex-col border border-[#ECE7DD] bg-[#FEFDFB] p-6 transition duration-300 hover:-translate-y-1.5 sm:p-8 hover:border-[#0295f4]/40 hover:bg-[#FAF9F6] hover:shadow-[0_24px_48px_-28px_rgba(39,56,98,.18)]"
          >
            <span className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-[#0295f4]/70 transition duration-500 group-hover:scale-x-100" />
            <div className="flex items-center justify-between">
              <span className="clip-label flex h-16 w-16 items-center justify-center bg-[#E7F4FE] text-[#0295f4] transition duration-300 group-hover:bg-[#0295f4] group-hover:text-white">
                <Icon p={pick(GUARANTEE_ICONS, i)} className="h-8 w-8" />
              </span>
              <span className="text-5xl font-bold text-[#F1EDE5] transition group-hover:text-[#0295f4]/20">
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>
            <h3 className="mt-8 text-[1.375rem] font-bold leading-snug text-[#273862] sm:min-h-[2.75em]">
              {g.title}
            </h3>
            <p className="mt-3 text-[17px] leading-[1.7] text-[#4B5878]">
              {g.text}
            </p>
          </article>
        ))}
      </div>

      {/* Risk-free guarantee banner – copy left, proof points right */}
      <div
        data-reveal
        className="relative isolate mt-8 overflow-hidden bg-[#273862] shadow-[0_40px_80px_-40px_rgba(39,56,98,.7)]"
      >
        {/* background: fading grid, two blue glows, big shield watermark, top accent line */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 opacity-[0.09] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_at_30%_50%,black_15%,transparent_75%)]"
        />
        <div
          aria-hidden="true"
          className="absolute -left-32 -top-32 -z-10 h-96 w-96 rounded-full bg-[#0295f4]/40 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-40 right-0 -z-10 h-96 w-[520px] rounded-full bg-[#0295f4]/25 blur-[130px]"
        />
        <Icon
          p={I.shield}
          className="pointer-events-none absolute -right-20 -top-16 -z-10 h-[440px] w-[440px] text-white/[0.04]"
        />
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-transparent via-[#0295f4] to-transparent"
        />

        <div
          className={`grid items-center gap-10 px-5 py-10 sm:px-10 sm:py-12 md:py-16 lg:gap-14 lg:px-14 xl:px-16 ${
            c.bannerPoints.length ? "lg:grid-cols-[1.15fr_1fr]" : ""
          }`}
        >
          {/* Copy */}
          <div className="text-center lg:text-left">
            <span className="clip-label inline-flex items-center gap-2 bg-[#FAF9F6]/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-white">
              <Icon p={I.shield} className="h-4 w-4 text-[#4DB8FF]" />
              Risk-free guarantee
            </span>
            <p className="mt-6 text-balance text-[2.25rem] font-bold leading-[1.05] tracking-[-0.045em] text-white sm:text-[2.75rem] xl:text-[3.25rem]">
              {c.bannerTitle}
            </p>
            <p className="mx-auto mt-4 max-w-xl text-lg leading-[1.7] text-white/75 lg:mx-0">
              {c.bannerText}
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-7 gap-y-4 lg:justify-start">
              <Button
                href="#contact"
                variant="outline"
                icon={
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d={I.phone} />
                  </svg>
                }
              >
                Book A Free Call
              </Button>
            </div>
          </div>

          {/* Proof points */}
          {c.bannerPoints.length > 0 && (
            <ul className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
              {c.bannerPoints.map((p, i) => (
                <li
                  key={keyOf(p.label, i)}
                  data-reveal
                  style={delay(150 + i * 120)}
                  className="group/pt relative flex min-w-0 items-center gap-4 overflow-hidden border border-white/10 bg-[#FAF9F6]/[0.06] p-4 sm:gap-5 sm:p-5 backdrop-blur-sm transition duration-300 hover:-translate-y-0.5 hover:border-[#0295f4]/60 hover:bg-[#FAF9F6]/[0.1] sm:flex-col sm:text-center lg:flex-row lg:text-left"
                >
                  {/* blue edge grows on hover */}
                  <span className="absolute inset-y-0 left-0 w-[3px] origin-top scale-y-0 bg-[#0295f4] transition duration-500 group-hover/pt:scale-y-100" />
                  <span className="clip-label flex h-12 w-12 shrink-0 items-center justify-center bg-[#FAF9F6] text-[#0295f4] transition duration-300 sm:h-14 sm:w-14 group-hover/pt:bg-[#0295f4] group-hover/pt:text-white">
                    <Icon p={pick(BANNER_ICONS, i)} className="h-6 w-6 sm:h-7 sm:w-7" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[1.75rem] font-bold leading-none tracking-[-0.04em] text-white sm:text-[2rem]">
                      {p.value}
                    </p>
                    <p className="mt-1.5 break-words text-xs font-semibold uppercase leading-snug tracking-[0.08em] text-white/65 sm:text-sm sm:tracking-[0.1em]">
                      {p.label}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </Container>
  </section>
);

/* ========================================================================== */
/*  3. CANDIDATE PROFILE CARDS – slider                                       */
/*  Hilda & Mildred are your real samples; the others are placeholders.       */
/* ========================================================================== */
const Candidates = ({ c: sec }: { c: Content["candidates"] }) => {
  const candidates = sec.items;
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  const cardStep = () => {
    const card = track.current?.querySelector<HTMLElement>("[data-card]");
    return (card?.offsetWidth ?? 380) + 24;
  };
  const onScroll = () => {
    const t = track.current;
    if (t) setIndex(Math.round(t.scrollLeft / cardStep()));
  };
  const go = (dir: number) =>
    track.current?.scrollBy({ left: dir * cardStep(), behavior: "smooth" });

  const navBtn =
    "flex h-12 w-12 items-center justify-center border-2 transition sm:h-14 sm:w-14 disabled:cursor-not-allowed disabled:opacity-35";

  return (
    <section
      id="candidates"
      className="bg-[#FAF9F6] pt-16 pb-24 lg:pt-20 lg:pb-28"
    >
      <Container>
        <SectionHeader label={sec.label} title={sec.title} desc={sec.text} />

        {/* Slider controls */}
        <div className="mt-12 flex justify-center sm:justify-end">
          <div data-reveal className="flex shrink-0 items-center gap-4">
            <span
              className="text-lg font-semibold text-[#273862]"
              aria-live="polite"
            >
              {String(index + 1).padStart(2, "0")}{" "}
              <span className="text-[#4B5878]">
                / {String(candidates.length).padStart(2, "0")}
              </span>
            </span>
            <button
              onClick={() => go(-1)}
              disabled={index === 0}
              aria-label="Previous candidate"
              className={`${navBtn} border-[#273862] bg-[#FAF9F6] text-[#273862] hover:bg-[#273862] hover:text-white disabled:hover:bg-[#FAF9F6] disabled:hover:text-[#273862]`}
            >
              <Icon p={I.left} className="h-7 w-7" />
            </button>
            <button
              onClick={() => go(1)}
              disabled={index >= candidates.length - 1}
              aria-label="Next candidate"
              className={`${navBtn} border-[#0295f4] bg-[#0295f4] text-white hover:border-[#273862] hover:bg-[#273862] disabled:hover:border-[#0295f4] disabled:hover:bg-[#0295f4]`}
            >
              <Icon p={I.right} className="h-7 w-7" />
            </button>
          </div>
        </div>

        <div
          ref={track}
          onScroll={onScroll}
          className="relative mt-8 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {candidates.map((c, ci) => (
            <article
              key={`${c.name}-${ci}`}
              data-card
              className="group relative flex w-full shrink-0 snap-start flex-col overflow-hidden border border-[#ECE7DD] bg-[#FEFDFB] transition duration-300 hover:-translate-y-1 hover:border-[#0295f4] hover:shadow-[0_24px_48px_-24px_rgba(39,56,98,.35)] sm:w-[calc(50%-12px)] xl:w-[calc(33.333%-16px)]"
            >
              {/* blue top line grows on hover */}
              <span className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-[#0295f4] transition duration-500 group-hover:scale-x-100" />

              {/* Header: square photo (whole face visible) + name + years */}
              <div className="flex items-center gap-3 bg-[#FAF9F6] p-4 sm:gap-4 sm:p-5">
                <div className="relative h-20 w-20 shrink-0 overflow-hidden border-2 sm:h-24 sm:w-24 border-white bg-[#E7F4FE] shadow-[0_8px_20px_-10px_rgba(39,56,98,.45)]">
                  <img
                    src={src(c.photo, 240)}
                    alt={`${c.name}, ${c.role}`}
                    className="h-full w-full object-cover object-[center_20%] transition duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="text-xl font-bold leading-tight text-[#273862]">
                    {c.name}
                  </h3>
                  <p className="text-[15px] font-semibold leading-snug text-[#0295f4]">
                    {c.role}
                  </p>
                </div>
                <div className="clip-label shrink-0 self-start bg-[#0295f4]/40 p-px">
                  <div className="clip-label bg-[#FAF9F6] px-3 py-2 text-center text-[#0295f4]">
                    <p className="text-2xl font-bold leading-none">{c.years}</p>
                    <p className="mt-0.5 text-[10px] font-semibold uppercase">
                      Yrs exp.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-4 sm:p-5">
                <dl className="mb-5 space-y-4 text-[15px]">
                  <div className="space-y-2">
                    <dt className="sr-only">Degree and licence</dt>
                    <dd className="flex items-center gap-2.5 text-[#273862]">
                      <Icon
                        p={I.grad}
                        className="h-[18px] w-[18px] shrink-0 text-[#0295f4]"
                      />
                      {c.degree}
                    </dd>
                    <dd className="flex items-center gap-2.5 text-[#273862]">
                      <Icon
                        p={I.award}
                        className="h-[18px] w-[18px] shrink-0 text-[#0295f4]"
                      />
                      {c.license}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-[0.1em] text-[#4B5878]">
                      Project types
                    </dt>
                    <dd className="mt-2 flex flex-wrap gap-1.5">
                      {(c.projects ?? []).map((t, ti) => (
                        <span
                          key={keyOf(t, ti)}
                          className="bg-[#273862] px-2.5 py-1 text-[13px] font-semibold text-white"
                        >
                          {t}
                        </span>
                      ))}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-[0.1em] text-[#4B5878]">
                      Software
                    </dt>
                    <dd className="mt-2 flex flex-wrap gap-1.5">
                      {(c.software ?? []).map((t, ti) => (
                        <span
                          key={keyOf(t, ti)}
                          className="border border-[#273862] px-2.5 py-[3px] text-[13px] font-medium text-[#273862]"
                        >
                          {t}
                        </span>
                      ))}
                    </dd>
                  </div>
                </dl>

                <a
                  href="#contact"
                  aria-label={`Book an interview with ${c.name}`}
                  className="group/book mt-auto flex items-center justify-between gap-3 border-t border-[#ECE7DD] pt-4"
                >
                  <span className="flex items-center gap-3 text-base font-bold text-[#273862] transition group-hover/book:text-[#0295f4]">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#E7F4FE] text-[#0295f4] transition duration-300 group-hover/book:bg-[#0295f4] group-hover/book:text-white">
                      <Icon p={I.phone} className="h-5 w-5" />
                    </span>
                    Book Interview
                  </span>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#0295f4] text-white transition duration-300 group-hover/book:bg-[#273862]">
                    <Icon
                      p={I.arrowRight}
                      className="h-5 w-5 transition duration-300 group-hover/book:translate-x-0.5"
                    />
                  </span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
};

/* ========================================================================== */
/*  4. OUR PROCESS                                                            */
/* ========================================================================== */
const STEP_ICONS = [I.chat, I.search, I.calendar, I.rocket];

const Process = ({ c }: { c: Content["process"] }) => (
  <section id="process" className="bg-[#FAF9F6] pt-16 pb-24 lg:pt-20 lg:pb-28">
    <Container>
      <SectionHeader label={c.label} title={c.title} desc={c.text} />

      <div className="relative mt-16">
        <div
          aria-hidden="true"
          className="absolute left-[12.5%] right-[12.5%] top-10 hidden h-[2px] bg-[#ECE7DD] lg:block"
        />
        <div
          aria-hidden="true"
          data-reveal="line"
          className="absolute left-[12.5%] right-[12.5%] top-10 hidden h-[2px] origin-left bg-[#0295f4] lg:block"
        />
        <ol className="relative grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {c.steps.map((s, i) => (
            <li
              key={`${s.title}-${i}`}
              data-reveal
              style={delay(200 + i * 150)}
              className="group relative text-center"
            >
              <div className="clip-label relative z-10 mx-auto h-20 w-20 bg-[#0295f4] p-[2px] transition duration-300 group-hover:bg-[#273862]">
                <div className="clip-label h-full w-full bg-[#FAF9F6] p-1">
                  <div className="clip-label flex h-full w-full items-center justify-center bg-[#FAF9F6] text-[#0295f4] transition duration-300 group-hover:bg-[#0295f4] group-hover:text-white">
                    <Icon p={pick(STEP_ICONS, i)} className="h-8 w-8" />
                  </div>
                </div>
              </div>
              <p className="mt-6 text-sm font-bold uppercase tracking-[0.15em] text-[#0295f4]">
                Step {i + 1}
              </p>
              <h3 className="mt-2 text-[1.375rem] font-bold text-[#273862]">
                {s.title}
              </h3>
              <p className="mx-auto mt-3 max-w-xs text-[17px] leading-[1.7] text-[#4B5878]">
                {s.text}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </Container>
  </section>
);

/* ========================================================================== */
/*  5. LOCATIONS WE CATER – data in lib/locations.ts                          */
/*  Each card opens its city page at /locations/[slug]                        */
/* ========================================================================== */
const Locations = ({ c }: { c: Content["locations"] }) => (
  <section className="bg-[#FAF9F6] pt-16 pb-24 lg:pt-20 lg:pb-28">
    <Container>
      <SectionHeader label={c.label} title={c.title} desc={c.text} />

      <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {LOCATIONS.map((l, i) => (
          <a
            key={l.slug}
            href={`/locations/${l.slug}`}
            data-reveal
            style={delay((i % 4) * 90)}
            className="group block border border-[#ECE7DD] bg-[#FEFDFB] transition duration-300 hover:-translate-y-1 hover:border-[#0295f4] hover:shadow-[0_24px_48px_-24px_rgba(39,56,98,.35)]"
          >
            <div className="relative h-48 overflow-hidden">
              <img
                src={locationImage(l.image, 600)}
                alt={l.city}
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
            </div>
            <div className="flex items-center gap-4 p-5">
              <span className="clip-label flex h-12 w-12 shrink-0 items-center justify-center bg-[#E7F4FE] text-[#0295f4] transition group-hover:bg-[#0295f4] group-hover:text-white">
                <Icon p={I.pin} className="h-6 w-6" />
              </span>
              <div className="min-w-0">
                <h3 className="text-xl font-bold text-[#273862]">{l.city}</h3>
                <p className="text-base text-[#4B5878]">{l.region}</p>
              </div>
            </div>
          </a>
        ))}
      </div>
    </Container>
  </section>
);

/* ========================================================================== */
/*  6. CASE STUDIES                                                           */
/* ========================================================================== */
const CaseStudies = ({ c: sec }: { c: Content["caseStudies"] }) => (
  <section className="bg-[#FAF9F6] pt-16 pb-24 lg:pt-20 lg:pb-28">
    <Container>
      <SectionHeader label={sec.label} title={sec.title} desc={sec.text} />

      <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {sec.items.map((c, i) => (
          <article
            key={`${c.title}-${i}`}
            data-reveal
            style={delay(i * 120)}
            className="group flex flex-col"
          >
            <div className="relative h-56 overflow-hidden bg-[#273862] sm:h-72">
              <img
                src={src(c.image, 800)}
                alt={c.title}
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <span className="clip-label absolute left-4 top-4 bg-[#0295f4] px-3 py-1 text-sm font-bold uppercase tracking-wide text-white">
                {c.tag}
              </span>
            </div>
            <div className="flex flex-1 flex-col border border-t-0 border-[#ECE7DD] p-5 transition sm:p-7 group-hover:border-[#0295f4]">
              <h3 className="text-2xl font-bold text-[#273862]">{c.title}</h3>
              <p className="mt-3 text-[17px] leading-[1.7] text-[#4B5878]">
                {c.text}
              </p>
              <a
                href={c.href || "#"}
                className="mt-auto inline-flex items-center gap-2 pt-6 text-base font-bold text-[#0295f4] transition group-hover:text-[#273862]"
              >
                Read case study{" "}
                <Icon
                  p={I.arrowRight}
                  className="h-5 w-5 transition group-hover:translate-x-1"
                />
              </a>
            </div>
          </article>
        ))}
      </div>
      <div data-reveal className="mt-14 flex justify-center">
        <Button href={sec.button.href} variant="outline">
          {sec.button.label}
        </Button>
      </div>
    </Container>
  </section>
);

/* ========================================================================== */
/*  7. CLIENT TESTIMONIAL                                                     */
/* ========================================================================== */
const AUTOPLAY_MS = 6000;

const Testimonial = ({ c }: { c: Content["testimonial"] }) => {
  const testimonials = c.items;
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const total = testimonials.length;
  const go = (d: number) => setI((n) => (n + d + total) % total);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  // keep the index valid if reviews are removed in the admin
  useEffect(() => {
    if (i >= total) setI(0);
  }, [i, total]);

  useEffect(() => {
    if (paused || reduced || total < 2) return;
    const t = window.setTimeout(
      () => setI((n) => (n + 1) % total),
      AUTOPLAY_MS,
    );
    return () => window.clearTimeout(t);
  }, [i, paused, reduced, total]);

  const arrow =
    "flex h-12 w-12 items-center justify-center border border-white/25 text-white transition hover:border-[#0295f4] hover:bg-[#0295f4]";

  return (
    <section className="relative isolate overflow-hidden bg-[#273862] pt-16 pb-20 lg:pt-20 lg:pb-24">
      <div className="absolute inset-0 -z-10 opacity-[0.07] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:56px_56px]" />
      <div className="absolute -right-32 top-0 -z-10 h-full w-[480px] bg-[#0295f4]/35 blur-[120px]" />
      <div className="absolute -left-40 bottom-0 -z-10 h-64 w-[420px] bg-[#0295f4]/20 blur-[120px]" />

      <Container>
        <SectionHeader light label={c.label} title={c.title} />

        <div
          data-reveal
          style={delay(120)}
          className="mx-auto mt-12 max-w-5xl lg:mt-14"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          aria-roledescription="carousel"
          aria-label="Client testimonials"
        >
          <div className="relative border border-white/10 bg-[#FAF9F6]/[0.06] shadow-[0_40px_80px_-40px_rgba(0,0,0,.6)] backdrop-blur-sm">
            {/* top line = autoplay progress */}
            <span className="absolute inset-x-0 top-0 z-10 h-[3px] bg-[#FAF9F6]/15" />
            <span
              key={i}
              className="absolute left-0 top-0 z-10 h-[3px] w-full origin-left bg-[#0295f4]"
              style={{
                animation:
                  total > 1 && !reduced
                    ? `progress ${AUTOPLAY_MS}ms linear both`
                    : undefined,
                animationPlayState: paused ? "paused" : "running",
              }}
            />

            {/* big faint quote mark */}
            <Icon
              p={I.quote}
              className="pointer-events-none absolute -bottom-6 left-1/2 h-44 w-44 -translate-x-1/2 text-white/[0.04] md:left-[38%]"
            />

            {/* all slides share one cell → height never jumps */}
            <div className="grid">
              {testimonials.map((t, n) => (
                <figure
                  key={n}
                  aria-hidden={n !== i}
                  aria-label={`${n + 1} of ${total}`}
                  className={`grid [grid-area:1/1] transition-all duration-700 ease-out md:grid-cols-[1fr_280px] ${
                    n === i
                      ? "visible translate-y-0 opacity-100"
                      : "invisible translate-y-3 opacity-0"
                  }`}
                >
                  {/* Quote */}
                  <div className="relative flex flex-col p-5 sm:p-7 md:p-10">
                    <span className="clip-label flex h-12 w-12 items-center justify-center bg-[#0295f4] text-white">
                      <Icon p={I.quote} className="h-6 w-6" />
                    </span>
                    <blockquote className="mt-6 text-lg leading-[1.65] text-white/90 md:text-xl">
                      {t.quote}
                    </blockquote>
                  </div>

                  {/* Client */}
                  <figcaption className="flex flex-col justify-between gap-6 border-t border-white/10 bg-[#FEFDFB] p-5 sm:p-7 md:border-l md:border-t-0 md:p-8">
                    <div>
                      <Stars className="h-4 w-4" />
                      {t.logo &&
                        (/^(https?:)?\/\//.test(t.logo) ||
                        t.logo.startsWith("/") ? (
                          <img
                            src={t.logo}
                            alt={t.company}
                            className="mt-5 h-8 w-auto object-contain"
                          />
                        ) : (
                          <p className="mt-5 text-2xl font-black tracking-[0.25em] text-[#273862]">
                            {t.logo}
                          </p>
                        ))}
                      <div className="mt-5 border-t border-[#ECE7DD] pt-5">
                        <p className="text-xl font-bold text-[#273862]">
                          {t.name}
                        </p>
                        <p className="text-base text-[#4B5878]">{t.company}</p>
                      </div>
                    </div>
                    <a
                      href="#contact"
                      tabIndex={n === i ? 0 : -1}
                      className="group/cta flex items-center justify-between gap-3 border-t border-[#ECE7DD] pt-5 text-[15px] font-bold text-[#0295f4] transition hover:text-[#273862]"
                    >
                      {c.button}
                      <Icon
                        p={I.arrowRight}
                        className="h-5 w-5 shrink-0 transition group-hover/cta:translate-x-1"
                      />
                    </a>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>

          {/* Controls */}
          {total > 1 && (
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 sm:gap-6">
              <div className="flex items-center gap-2">
                {testimonials.map((_, n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setI(n)}
                    aria-label={`Show testimonial ${n + 1}`}
                    aria-current={n === i}
                    className={`h-1.5 transition-all duration-300 ${
                      n === i
                        ? "w-10 bg-[#0295f4]"
                        : "w-4 bg-[#FAF9F6]/25 hover:bg-[#FAF9F6]/50"
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-4">
                <span
                  className="text-base font-semibold text-white"
                  aria-live="polite"
                >
                  {String(i + 1).padStart(2, "0")}
                  <span className="text-white/50">
                    {" "}
                    / {String(total).padStart(2, "0")}
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label="Previous testimonial"
                  className={arrow}
                >
                  <Icon p={I.left} className="h-6 w-6" />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label="Next testimonial"
                  className={`${arrow} border-[#0295f4] bg-[#0295f4] hover:border-white hover:bg-[#FAF9F6] hover:text-[#273862]`}
                >
                  <Icon p={I.right} className="h-6 w-6" />
                </button>
              </div>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
};

/* ========================================================================== */
/*  8. FAQ (left) + FORM (right) with CTA                                     */
/* ========================================================================== */
const FaqContact = ({ c }: { c: Content["contact"] }) => {
  const [open, setOpen] = useState<number | null>(0);
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // TODO: connect to your API / form service
    setSent(true);
    e.currentTarget.reset();
  };

  const field =
    "mt-2 h-14 w-full border border-[#DDD5C7] bg-[#FEFDFB] px-4 text-lg text-[#273862] outline-none transition placeholder:text-[#A29C90] focus:border-[#0295f4] focus:ring-4 focus:ring-[#0295f4]/15";
  const label = "block text-base font-semibold text-[#273862]";

  return (
    <section
      id="contact"
      className="bg-[#FAF9F6] pt-16 pb-24 lg:pt-20 lg:pb-28"
    >
      <Container>
        <SectionHeader label={c.label} title={c.title} desc={c.text} />

        <div className="mt-16 grid items-stretch gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-12">
          {/* FAQ – same top and bottom as the form */}
          <div data-reveal className="flex flex-col">
            <h3 className="text-2xl font-bold text-[#273862] sm:text-[1.75rem]">
              {c.faqTitle}
            </h3>
            <div className="mt-6 space-y-4">
              {c.faqs.map((f, n) => {
                const isOpen = open === n;
                return (
                  <div
                    key={`${f.q}-${n}`}
                    className={`border bg-[#FEFDFB] transition ${isOpen ? "border-[#0295f4] shadow-[0_16px_32px_-20px_rgba(39,56,98,.35)]" : "border-[#ECE7DD]"}`}
                  >
                    <h4>
                      <button
                        onClick={() => setOpen(isOpen ? null : n)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center gap-4 px-4 py-5 text-left sm:px-6 sm:py-6"
                      >
                        <span className="min-w-0 flex-1 text-base font-semibold text-[#273862] sm:text-lg">
                          {f.q}
                        </span>
                        <span
                          className={`clip-label flex h-10 w-10 shrink-0 items-center justify-center transition ${
                            isOpen
                              ? "bg-[#0295f4] text-white"
                              : "bg-[#E7F4FE] text-[#0295f4]"
                          }`}
                        >
                          <Icon
                            p={isOpen ? I.minus : I.plus}
                            className="h-5 w-5"
                          />
                        </span>
                      </button>
                    </h4>
                    <div
                      className={`grid transition-all duration-300 ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                    >
                      <div className="overflow-hidden">
                        <p className="px-4 pb-5 text-base sm:px-6 sm:pb-6 sm:text-[17px] leading-[1.7] text-[#4B5878]">
                          {f.a}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Contact options */}
            <div className="grid gap-4 pt-8 sm:grid-cols-2 lg:mt-auto lg:grid-cols-1 xl:grid-cols-2">
              <a
                href={`tel:${c.phone.replace(/[^+\d]/g, "")}`}
                className="group flex items-center gap-4 border border-[#ECE7DD] bg-[#FEFDFB] p-5 transition hover:border-[#0295f4]"
              >
                <span className="clip-label flex h-12 w-12 shrink-0 items-center justify-center bg-[#0295f4] text-white">
                  <Icon p={I.phone} />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm text-[#4B5878]">
                    Prefer to talk?
                  </span>
                  <span className="block whitespace-nowrap text-base font-bold text-[#273862] sm:text-lg">
                    {c.phone}
                  </span>
                </span>
              </a>
              <a
                href={`mailto:${c.email}`}
                className="group flex items-center gap-4 border border-[#ECE7DD] bg-[#FEFDFB] p-5 transition hover:border-[#0295f4]"
              >
                <span className="clip-label flex h-12 w-12 shrink-0 items-center justify-center bg-[#273862] text-white">
                  <Icon p={I.mail} />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm text-[#4B5878]">Email us</span>
                  <span className="block break-all text-base font-bold text-[#273862] sm:text-lg">
                    {c.email}
                  </span>
                </span>
              </a>
            </div>
          </div>

          {/* Form */}
          <div
            data-reveal
            style={delay(120)}
            className="flex flex-col border-t-4 border-[#0295f4] bg-[#FEFDFB] p-5 shadow-[0_30px_60px_-30px_rgba(39,56,98,.35)] sm:p-7 md:p-10"
          >
            <h3 className="text-2xl font-bold text-[#273862] sm:text-[1.75rem]">
              {c.formTitle}
            </h3>
            <ul className="mt-4 space-y-2 text-base text-[#4B5878]">
              {c.formPoints.map((t, i) => (
                <li key={keyOf(t, i)} className="flex items-center gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center bg-[#E7F4FE] text-[#0295f4]">
                    <Icon p={I.check} className="h-4 w-4" />
                  </span>
                  {t}
                </li>
              ))}
            </ul>

            <form
              onSubmit={handleSubmit}
              className="mt-8 grid gap-5 sm:grid-cols-2"
            >
              <div>
                <label htmlFor="firstName" className={label}>
                  First name *
                </label>
                <input
                  id="firstName"
                  required
                  name="firstName"
                  autoComplete="given-name"
                  className={field}
                />
              </div>
              <div>
                <label htmlFor="lastName" className={label}>
                  Last name *
                </label>
                <input
                  id="lastName"
                  required
                  name="lastName"
                  autoComplete="family-name"
                  className={field}
                />
              </div>
              <div>
                <label htmlFor="email" className={label}>
                  Work email *
                </label>
                <input
                  id="email"
                  required
                  type="email"
                  name="email"
                  autoComplete="email"
                  placeholder="you@yourfirm.com"
                  className={field}
                />
              </div>
              <div>
                <label htmlFor="phone" className={label}>
                  Phone
                </label>
                <input
                  id="phone"
                  type="tel"
                  name="phone"
                  autoComplete="tel"
                  className={field}
                />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="company" className={label}>
                  Company name
                </label>
                <input
                  id="company"
                  name="company"
                  autoComplete="organization"
                  className={field}
                />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="role" className={label}>
                  Role you need
                </label>
                <select id="role" name="role" defaultValue="" className={field}>
                  <option value="" disabled>
                    Please choose a role
                  </option>
                  {c.roles.map((role, i) => (
                    <option key={keyOf(role, i)}>{role}</option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="message" className={label}>
                  How can we help?
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={3}
                  className={`${field} h-auto py-3`}
                />
              </div>
              <div className="mt-2 flex flex-col items-start gap-4 sm:col-span-2">
                <Button type="submit" variant="brand">
                  {c.submitLabel}
                </Button>
                <p className="text-sm text-[#4B5878]">{c.formNote}</p>
              </div>
              {sent && (
                <p
                  role="status"
                  className="clip-label flex items-center gap-3 border-l-4 border-emerald-500 bg-emerald-50 px-5 py-4 text-base font-medium text-emerald-800 sm:col-span-2"
                >
                  <Icon p={I.check} className="h-5 w-5" /> {c.successText}
                </p>
              )}
            </form>
          </div>
        </div>
      </Container>
    </section>
  );
};

/* ========================================================================== */
/*  Animations – calm and gentle                                              */
/* ========================================================================== */
const PAGE_CSS = `
  @keyframes fadeUp{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:none}}
  @keyframes grow{from{transform:scaleX(0)}to{transform:scaleX(1)}}
  @keyframes progress{from{transform:scaleX(0)}to{transform:scaleX(1)}}

  /* Cut-corner label (same as SectionLabel) */
  .clip-label{clip-path:polygon(0px 0px,calc(100% - 10px) 0px,100% 10px,100% 100%,10px 100%,0px calc(100% - 10px));-webkit-clip-path:polygon(0px 0px,calc(100% - 10px) 0px,100% 10px,100% 100%,10px 100%,0px calc(100% - 10px))}

  /* Scroll reveal
     – content is hidden ONLY after the script is running (main[data-reveal-ready]),
       so the page can never get stuck blank.
     – revealed elements get a data-in attribute (React never removes it on re-render). */
  [data-reveal-ready] [data-reveal]:not([data-in]){opacity:0}
  [data-reveal-ready] [data-reveal="line"]:not([data-in]){opacity:1;transform:scaleX(0)}
  [data-reveal][data-in]{animation:fadeUp .8s cubic-bezier(.215,.61,.355,1) var(--d,0ms) both}
  [data-reveal="line"][data-in]{animation:grow 1.4s cubic-bezier(.65,0,.35,1) .2s both}

  @media (prefers-reduced-motion: reduce){
    *,*::before,*::after{animation:none!important;transition:none!important}
    [data-reveal]{opacity:1!important;transform:none!important}
  }
`;

/**
 * Scroll reveal that survives re-renders, Fast Refresh and route changes:
 *  • marks shown elements with `data-in` (an attribute React does not manage)
 *  • a MutationObserver picks up any [data-reveal] element added later
 *  • `data-reveal-ready` on <main> turns the hiding on only once this runs
 */
const useScrollReveal = (rootRef: React.RefObject<HTMLElement | null>) => {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    // Reduced motion / very old browsers → just show everything
    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      root
        .querySelectorAll<HTMLElement>("[data-reveal]")
        .forEach((el) => el.setAttribute("data-in", ""));
      return;
    }

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.setAttribute("data-in", "");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0, rootMargin: "0px 0px -40px 0px" },
    );

    // Safety net: anything already scrolled into or past the viewport
    // (fast scroll, anchor jump, tall slider, Fast Refresh) is shown at once,
    // so a section can never stay invisible.
    const showPassed = () => {
      const limit = window.innerHeight;
      root
        .querySelectorAll<HTMLElement>("[data-reveal]:not([data-in])")
        .forEach((el) => {
          if (el.getBoundingClientRect().top < limit) {
            el.setAttribute("data-in", "");
            io.unobserve(el);
          }
        });
    };
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(showPassed);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    const watch = (scope: ParentNode) =>
      scope
        .querySelectorAll<HTMLElement>("[data-reveal]:not([data-in])")
        .forEach((el) => io.observe(el));

    watch(root);

    // New / re-mounted elements (Fast Refresh, conditional rendering, etc.)
    const mo = new MutationObserver((mutations) => {
      for (const m of mutations) {
        m.addedNodes.forEach((node) => {
          if (!(node instanceof HTMLElement)) return;
          if (node.matches("[data-reveal]:not([data-in])")) io.observe(node);
          watch(node);
        });
      }
    });
    mo.observe(root, { childList: true, subtree: true });

    // Turn hiding on only now that observers are running
    root.setAttribute("data-reveal-ready", "");
    showPassed();

    return () => {
      io.disconnect();
      mo.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      root.removeAttribute("data-reveal-ready");
    };
  }, [rootRef]);
};

/* ========================================================================== */
/*  PAGE                                                                      */
/* ========================================================================== */
type VirtualArchitectAssistantsProps = {
  /** content from the admin (any version of lib/vaa-content); missing fields use the defaults */
  content?: unknown;
  header: React.ReactNode;
  footer: React.ReactNode;
  news: React.ReactNode;
};

const VirtualArchitectAssistantsClient = ({
  content,
  header,
  footer,
  news,
}: VirtualArchitectAssistantsProps) => {
  const mainRef = useRef<HTMLElement>(null);
  useScrollReveal(mainRef);
  const data = React.useMemo(() => normalize(content), [content]);
  return (
    <>
      <style>{PAGE_CSS}</style>
      {slot(header)}
      <main
        ref={mainRef}
        className={`overflow-x-clip bg-[#FAF9F6] text-[#273862] ${FONT}`}
      >
        <Hero c={data.hero} />
        <WhyUs c={data.whyUs} />
        <Candidates c={data.candidates} />
        <Process c={data.process} />
        <Locations c={data.locations} />
        <CaseStudies c={data.caseStudies} />
        <Testimonial c={data.testimonial} />
        <FaqContact c={data.contact} />
        {slot(news)}
      </main>
      {slot(footer)}
    </>
  );
};

export default VirtualArchitectAssistantsClient;