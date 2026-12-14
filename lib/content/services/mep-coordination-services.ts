import type { DetailService } from "./types";
import { svcHref } from "./helpers";

// Images: live site /images folder. Copy them to public/images and change to "/images".
const LIVE = "https://www.camelliabuildtech.com/images";

// Content matched to the live page: camelliabuildtech.com/services/mep-coordination-services
export const mepCoordinationServices: DetailService = {
  template: "detail",
  slug: "mep-coordination-services",
  seo: {
    title: "MEP Coordination Services",
    description:
      "MEP coordination services that resolve mechanical, electrical, plumbing and fire protection conflicts in a federated BIM model — before they hit the field.",
  },
  hero: {
    title: "MEP Coordination Services",
    image: `/1791217270856_e8omg.webp`,
  },

  /* ── Intro ─────────────────────────────────────────── */
  intro: {
    title: "Eliminate On-Site Surprises by Resolving MEP Conflicts Before They Hit the Field.",
    paragraphs: [
      "Effective coordination of Mechanical, Electrical, and Plumbing (MEP) systems is the backbone of a successful construction project. Without a unified plan, spatial conflicts between these critical systems and the building's structure can lead to costly rework, project delays, and budget overruns. Our MEP Coordination Services address this challenge head-on by providing a centralized, collaborative environment where all building systems are visualized, analyzed, and coordinated before construction begins.",
    ],
    highlight: "60% faster coordination cycles, reducing costly on-site rework and delays.",
    after: [
      "Our process minimizes on-site surprises, improves safety by resolving clearance issues, and enhances overall project efficiency. From design development through to prefabrication, we ensure that every system is integrated seamlessly, saving you time and protecting your budget.",
    ],
    features: [
      {
        title: "Proactive Clash Resolution",
        text: "Identify and resolve spatial conflicts between MEP and structural systems in the virtual model, not on-site.",
      },
      {
        title: "Constructability-Focused Design",
        text: "Create a realistic plan for routing and installation to improve manufacturing and installation in the field.",
      },
      {
        title: "Reduced RFIs & Change Orders",
        text: "Minimize project disruptions and budget overruns by solving problems during the design phase.",
      },
      {
        title: "Trade Coordination Expertise",
        text: "Facilitate clear communication and alignment among all stakeholders, from designers to installers.",
      },
    ],
    image: `/1791217278722_uupqfl.webp`,
  },

  /* ── Approach ──────────────────────────────────────── */
  approach: {
    title: "Our Approach",
    text: "Our structured approach allows us to coordinate all parts of your MEP systems with accuracy. The.",
    // TODO: step points follow the live page; verify exact wording (collapsed on live site)
    steps: [
      {
        title: "Design & Planning",
        points: [
          "Collect project requirements and the architectural, structural, and MEP models at the initial meeting.",
          "Check all standards, including the BIM Execution Plan and Level of Development (LOD).",
        ],
      },
      {
        title: "Model Coordination & Clash Detection",
        points: [
          "Combine all discipline models into one federated environment.",
          "Run systematic hard and clearance clash tests in Navisworks and Revit.",
          "Produce prioritized clash reports with annotations and snapshots.",
        ],
      },
      {
        title: "Resolution & Coordination Meetings",
        points: [
          "Hold weekly meetings with all trades to review clashes and agree on fixes.",
          "Document and track every issue to closure, updating the federated model to match.",
          "Confirm that resolved models can actually be built and installed.",
        ],
      },
      {
        title: "Quality Assurance & Project Handover",
        points: [
          "Complete a thorough QA/QC review of all deliverables.",
          "Hand over the coordinated BIM model, clash-free shop drawings, spool sheets, and final sign-off records.",
        ],
      },
    ],
    ctaBox: {
      title: "Have a project in mind?",
      button: { label: "Start Your Project", href: "/contact" },
    },
    image: `/1791217286054_kta24.webp`,
    moreServices: [
      { label: "Architectural BIM Services", href: svcHref("pdf-to-bim-conversion-services") },
      { label: "Structural BIM Services", href: svcHref("3d-structural-bim-modeling") },
      { label: "MEP Shop Drawings", href: svcHref("architectural-shop-drawings-services") },
      { label: "Scan to BIM", href: svcHref("scan-to-bim-services") },
      { label: "Clash Detection Services", href: svcHref("mep-clash-detection-services") },
      { label: "PDF to BIM Conversion", href: svcHref("pdf-to-bim-conversion-services") },
    ],
  },

  /* ── Why Camellia Buildtech? ───────────────────────── */
  whatSets: {
    title: "Why Camellia Buildtech?",
    text: "",
    items: [
      {
        title: "US-Trained Professionals with a Focus on Accuracy",
        text: "We are led by US-trained personnel, with extensive knowledge of international standards and a strong focus on precision. Every single model that we provide you with is guaranteed to meet all quality and precision standards.",
      },
      {
        title: "Scalable Teams for Large Volume Projects",
        text: "Whether you have a single building or a massive, multi-building development, our scalable teams of over 50 BIM professionals are equipped to handle projects of any size and complexity. We provide the resources you need to meet tight deadlines without compromising quality.",
      },
      {
        title: "Intelligent BIM Models for Practical Applications",
        text: "Our approach transcends simplistic modeling to develop smart and data-filled BIM models that have a purpose. Starting from automated clash detection to accurate quantity takeoffs, our models are crafted to promote efficiency and better decision-making.",
      },
      {
        title: "Fast Turnaround with Reliable Project Delivery",
        text: "We know the value of time in the construction industry. With our process-based approach, we work to ensure that projects are completed on time, delivering quality services. We have a reputation for being on time in all the projects we undertake.",
      },
      {
        title: "Dedicated Teams for Seamless Project Continuity",
        text: "Your project will be assigned dedicated teams that will work as extensions of your team. This helps to ensure that communication is maintained throughout, and there is clear knowledge of what you are trying to accomplish.",
      },
      {
        title: "Customized BIM Models to Match Your Standards",
        text: "One size does not fit all, and we don't apply it as such. Our BIM models are tailor-made to suit your project specifications, LOD requirements, and choice of software platforms.",
      },
      {
        title: "Rigorous Quality Control for Error-Free Deliverables",
        text: "Quality is the crux of our services. The highly detailed quality control system ensures that each and every model is thoroughly checked for correctness, compliance, and consistency, resulting in impeccable deliverables for you to bank upon.",
      },
      {
        title: "Cost-Effective Offshore BIM Conversion Services",
        text: "Being a global service provider, we bring to you the advantages of an effective system without compromising on the quality aspect of it. You get the advantage of a professional team of experts at competitive rates.",
      },
    ],
  },

  /* ── Scope ─────────────────────────────────────────── */
  scope: {
    title: "Detailed Scope of MEP Coordination Services",
    image: `/1791217292430_druk59.webp`,
    items: [
      "Mechanical (HVAC) Systems Coordination (Ducts, Piping, Equipment)",
      "Electrical Systems Coordination (Cable Trays, Panels, Lighting)",
      "Plumbing & Fire Protection Coordination (Water Supply, Drainage, Firefighting)",
      "Structural & Architectural Integration (Beams, Columns, Ceilings)",
      "Clash Detection & Resolution using Navisworks/Revit",
      "Coordinated Shop & Spool Drawings for Fabrication",
      "Quantity Takeoffs and Cost Estimation Support",
    ],
  },

  /* ── Benefits ──────────────────────────────────────── */
  benefits: {
    title: "Benefits of MEP Coordination Services",
    items: [
      {
        title: "Reduce Construction Errors",
        text: "Identify and resolve conflicts virtually, significantly minimizing costly rework on-site.",
      },
      {
        title: "Improve Team Coordination",
        text: "Enhance collaboration and communication between all stakeholders with a single source of truth.",
      },
      {
        title: "Faster Project Execution",
        text: "Optimize workflow and avoid holdups due to unexpected conflicts and revisions.",
      },
      {
        title: "Optimize Project Costs",
        text: "Protect your budget by preventing expensive field modifications and change orders.",
      },
      {
        title: "Scalable Offshore Support",
        text: "Access an exclusive team of specialists that is scalable as per the needs of your project.",
      },
      {
        title: "Ensure Global Compliance",
        text: "Deliver projects that meet rigorous international standards and code requirements with our expert oversight.",
      },
    ],
  },

  /* ── FAQ ───────────────────────────────────────────── */
  faq: {
    tag: "FAQ",
    title: "Popular Questions",
    text: "Have questions about our MEP Coordination Services? Find answers to some of the most common inquiries below.",
    items: [
      {
        q: "What is MEP coordination in construction?",
        a: "MEP Coordination is the alignment of the design of various Mechanical, Electrical, and Plumbing systems of a structure with each other, as well as with the architecture and the structure itself. It is done in order to find out the inconsistencies in the design and avoid any problems during installation.",
      },
      {
        // TODO: verify exact answer on live site (collapsed)
        q: "Why is MEP coordination important?",
        a: "It prevents rework, delays, and budget overruns. With BIM, teams can find and resolve conflicts before construction starts.",
      },
      {
        // TODO: verify exact answer on live site (collapsed)
        q: "Which software do you use for MEP coordination?",
        a: "We use Revit for modeling and Navisworks Manage for federation, clash detection, and reporting. We also collaborate through BIM 360/ACC and can work in your preferred software.",
      },
      {
        // TODO: verify exact answer on live site (collapsed)
        q: "When should I hire MEP coordination services?",
        a: "Ideally during schematic design or design development, when cost savings and design flexibility are greatest. Our services can also be added during pre-construction or shop drawing phases to fix existing problems.",
      },
    ],
  },

  /* ── Insights ──────────────────────────────────────── */
  insights: {
    tag: "Insights & Guides",
    title: "Related MEP Coordination\nServices Articles & Case Studies",
    text: "Explore technical deep-dives, industry workflows, and project insights curated for MEP Coordination Services.",
    articleSlugs: [],
  },

  /* ── CTA ───────────────────────────────────────────── */
  cta: {
    title: "Ready to achieve zero-clash\nmultidisciplinary MEP\ncoordination?",
    button: { label: "Request A Quote", href: "/contact" },
  },
};