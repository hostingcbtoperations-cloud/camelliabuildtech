import type { DetailService } from "./types";

// Images: live site /images folder. Copy them to public/ and change paths to "/filename".
const LIVE = "https://www.camelliabuildtech.com/images";

// Content matched to the live page: camelliabuildtech.com/services/bim-coordination-and-clash-detection
// Original page sections: Intro → Federated Model Coordination → Smart Clash Resolution → Benefits
// → File Formats We Support → Industries → FAQ → CTA → Insights (no Approach / What Sets / Scope)
export const bimCoordinationAndClashDetection: DetailService = {
  template: "detail",
  slug: "bim-coordination-and-clash-detection",

  /* ================= SEO ================= */
  seo: {
    title: "BIM Coordination & Clash Detection",
    description:
      "Federated BIM coordination and rule-based clash detection in Navisworks and Revit — hard, soft and workflow clashes resolved with BCF issue tracking before construction.",
  },

  /* ================= HERO ================= */
  hero: {
    title: "BIM Coordination & Clash Detection",
    image: `${LIVE}/hero-bim-architecture.jpg`,
  },

  /* ================= INTRO ================= */
  intro: {
    title: "Transform Models into Conflict-Free, Construction-Ready Intelligence.",
    paragraphs: [
      "BIM Coordination is not just the process of assembling models; rather, it requires all of the building systems to be coordinated in the real world. Clash detection is a service that analyzes the BIM models to detect clashes and soft clearance violations as well as workflow conflicts in the pre-construction stage.",
    ],
    highlight: "\"Reduce rework costs by up to 70% with 100% clash-free model coordination.\"",
    after: [
      "Rule-based clash detection is performed through Navisworks and Revit according to your BEP & ISO 19650 specifications. Our coordination processes span LOD 100 to LOD 400, ranging from alignment at the concept stage to system integration at the fabrication stage.",
    ],
    features: [
      { title: "Hard Clash Detection", text: "Physical clashes between elements" },
      { title: "Soft Clash Detection", text: "Clearance and Maintenance Access Violations" },
      { title: "Multi-Disciplinary Coordination", text: "Multi-discipline coordination with federated Arch, Struct & MEP models" },
      { title: "BCF Issue Tracking", text: "Managed clash detection with BIM Collaboration Format" },
    ],
    image: `${LIVE}/hero-bim-architecture.jpg`,
  },

  /* ================= FEDERATED MODEL COORDINATION (BeforeAfterSection) ================= */
  conversion: {
    title: "Federated Model Coordination: From Isolated Design to Integrated Reality",
    paragraphs: [
      "BIM coordination starts with aggregating discipline-specific models—architecture, structure, and MEP—into a single federated environment. Using Navisworks, we run rule-based clash tests to identify every geometric conflict and clearance violation within the model space.",
      "Each clash is reviewed, categorized by priority, and assigned to the responsible trade through an issue tracking system. Our coordination cycles continue iteratively until the model is fully coordinated and construction-ready—eliminating surprises during installation.",
    ],
    points: [
      "Multi-Discipline Model Federation (Arch, Struct, MEP)",
      "Automated Clash Detection with Tolerance Rules",
      "BCF Issue Logging & Resolution Tracking",
    ],
    before: { image: `${LIVE}/hero-bim-architecture.jpg`, label: "Federated Coordination Model (Navisworks)" },
    after: { image: `${LIVE}/cd-sets-blueprint.jpg`, label: "Clash Report Viewpoint (Issue Tracking)" },
  },

  /* ================= SMART CLASH RESOLUTION (ImageTextSection) ================= */
  modeling: {
    title: "Smart Clash Resolution for Sophisticated Building Systems",
    paragraphs: [
      "Our clash resolution approach involves automatic clash detection and human intervention. Instead of simply detecting issues, we recommend practical ways of solving them—rerouting MEP systems, altering the positions of structural penetrations, or modifying clearances, among others.",
      "The federated modeling process provides full visibility of all building systems in order not to fix one problem and create another. The coordination log tracks all problems until they are solved; therefore, we can have a fully coordinated model without any clashes.",
    ],
    image: `${LIVE}/arch-rendering-hero.jpg`,
    button: { label: "Start Your Project", href: "/contact" },
  },

  /* ================= BENEFITS ================= */
  benefits: {
    title: "Benefits of BIM Coordination & Clash Detection Services",
    items: [
      { title: "Prevent Costly Rework", text: "Resolve site conflicts before construction begins, saving time and materials." },
      // TODO: verify exact wording on live site (collapsed)
      { title: "Enhance Multi-Trade Coordination", text: "Keep architecture, structure and MEP trades aligned in one federated model." },
      // TODO: verify exact wording on live site (collapsed)
      { title: "Accelerate Project Timelines", text: "Fewer site surprises mean faster, smoother installation." },
      // TODO: verify exact wording on live site (collapsed)
      { title: "Optimize Construction Costs", text: "Cut change orders, material waste and avoidable rework." },
      // TODO: verify exact wording on live site (collapsed)
      { title: "Scalable Offshore Support", text: "Match coordination capacity to your project scope." },
      // TODO: verify exact wording on live site (collapsed)
      { title: "Global Standards Compliance", text: "Coordination aligned with your BEP and ISO 19650 requirements." },
    ],
  },

  /* ================= FILE FORMATS WE SUPPORT (DataFormatsTable) ================= */
  // 4th column yahan Yes/No nahi, text hai — DataFormatsTable me `accepted: boolean | string` chahiye
  dataFormats: {
    title: "File Formats We Support",
    text: "We work with industry-leading coordination platforms to ensure seamless interoperability across your project team.",
    columns: ["Coordination Tool", "Purpose", "Supported Input Formats", "Deliverable Formats"],
    rows: [
      { format: "Navisworks Manage", source: "Advanced clash detection & federated coordination", tools: "NWC, RVT, IFC, DWG", accepted: "NWD, NWF, HTML Reports" },
      { format: "Autodesk Revit", source: "Native model authoring & coordination", tools: "RVT, RCP, IFC", accepted: "RVT, IFC, 2D Drawings" },
      { format: "BIM 360 / ACC", source: "Cloud-based coordination & issue tracking", tools: "RVT, NWC, IFC", accepted: "BCF, Coordination Logs" },
      { format: "Solibri", source: "Rule-based model checking & validation", tools: "IFC, RVT", accepted: "SMC, IFC, Validation Reports" },
      { format: "BCF Managers", source: "Issue tracking & clash resolution workflows", tools: "BCF, IFC", accepted: "BCF, PDF Reports" },
    ],
  },

  /* ================= INDUSTRIES (IndustriesGrid) ================= */
  industries: {
    title: "Industries We Serve",
    text: "We are experienced in coordinating all projects, whether they be for commercial high-rise buildings or critical infrastructure.",
    items: [
      { title: "Commercial & Office", image: "/service-1.jpg" },
      { title: "Industrial & Manufacturing", image: `${LIVE}/service-4.jpg` },
      { title: "Heritage & Historic Restoration", image: "/service-3.jpg" },
      { title: "Healthcare & Hospitals", image: "/service-3.jpg" },
      { title: "Infrastructure & Transportation", image: "/service-5.jpg" },
      { title: "Education & Institutional", image: `${LIVE}/arch-rendering-hero.jpg` },
    ],
  },

  /* ================= FAQ ================= */
  faq: {
    tag: "FAQ",
    title: "Popular Questions",
    items: [
      {
        q: "What is BIM coordination and clash detection?",
        a: "BIM coordination involves the merging of architectural, structural, and MEP models into a single federated model to detect and correct any spatial conflicts. The clash detection technique is used to detect three types of conflicts, namely: hard clashing (which involves physical interference), soft clashing (involves violation of clearance), and workflow clashing (schedule conflicts).",
      },
      {
        q: "What accuracy can I expect from clash detection?",
        // TODO: verify exact wording on live site (collapsed)
        a: "Clash tests run against tolerance rules defined in your BEP, and every reported clash is reviewed manually so you get a 100% clash-free coordinated model.",
      },
      {
        q: "What file formats and software do you support?",
        // TODO: verify exact wording on live site (collapsed)
        a: "We work in Navisworks Manage, Autodesk Revit, BIM 360 / ACC, Solibri and BCF managers, accepting RVT, NWC, IFC, DWG and BCF files.",
      },
      {
        q: "How do you handle coordination for large-scale projects?",
        // TODO: verify exact wording on live site (collapsed)
        a: "We split large projects by zone, level and discipline, run iterative clash cycles and track every issue in BCF until the model is fully coordinated.",
      },
    ],
  },

  /* ================= CTA ================= */
  cta: {
    title: "Ready to Eliminate Clashes and Streamline\nYour Construction Workflow?",
    text: "Get a clash-free, coordinated BIM model that's ready for the field—before you break ground.",
    button: { label: "Start Your Project", href: "/contact" },
  },

  /* ================= INSIGHTS ================= */
  // Live cards (Architectural CAD Drafting Services articles):
  // "How to Evaluate an Architectural CAD Drafting Service Provider: 1..."
  // "Architectural CAD Drafting Services Pricing: A 2026 Market..."
  // "What Should Architectural CAD Drafting Services Deliver? A..."
  insights: {
    tag: "Insights & Guides",
    title: "Related BIM Coordination & Clash\nDetection Articles & Case Studies",
    text: "Explore technical deep-dives, industry workflows, and project insights curated for BIM Coordination & Clash Detection.",
    // TODO: upar ke 3 articles ke actual slugs add karo
    articleSlugs: [],
  },
};