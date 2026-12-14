import type { DetailService } from "./types";
import { svcHref } from "./helpers";

// Images: live site /images folder. Copy them to public/images and change to "/images".
const LIVE = "https://www.camelliabuildtech.com/images";

// Content matched to the live page: camelliabuildtech.com/services/mep-clash-detection-services
export const mepClashDetectionServices: DetailService = {
  template: "detail",
  slug: "mep-clash-detection-services",
  seo: {
    title: "MEP Clash Detection Services",
    description:
      "MEP clash detection and coordination in a federated 3D BIM environment — hard, soft and workflow clashes resolved before construction using Revit, Navisworks and BIM 360.",
  },
  hero: {
    title: "MEP Clash Detection Services",
    image: `/1791216964224_x2ij2h.webp`,
  },

  /* ── Intro ─────────────────────────────────────────── */
  intro: {
    title: "Transform Complex MEP Designs into Clash-Free, Coordinated Systems.",
    paragraphs: [
      "Mechanical, electrical, and plumbing systems are the most spatially complex elements in any building, often competing for the same limited ceiling voids and riser shafts. Unidentified clashes between these systems, or with the architectural and structural framework, are a primary source of costly overruns, rework, and project delays. Our MEP clash detection and coordination services eliminate this risk by identifying and resolving spatial conflicts within a federated 3D BIM environment before construction begins.",
    ],
    highlight: "40% faster, accurate, and fully coordinated right away",
    after: [
      "Using cutting-edge software such as Revit, Navisworks, and BIM 360, we can coordinate all the models from various parties that are involved in the project, thereby automating clash detection that can identify not only actual clashes but also clearance issues and workflow clashes. In doing so, we are able to provide a coordinated and buildable solution, making the installation process easier and minimizing the number of Requests for Information (RFIs).",
    ],
    features: [
      {
        title: "Cost Estimation",
        text: "Have an accurate understanding of costs at the beginning by addressing any discrepancies that may arise during the design phase.",
      },
      {
        title: "Value Engineering",
        text: "Achieving optimization of material consumption and MEP systems routing through integrated design while maintaining quality and value and minimizing waste.",
      },
      {
        title: "Quality Assurance",
        text: "Our rigorous, ISO-certified process ensures every model and clash report is meticulously checked for accuracy and error-free deliverables.",
      },
      {
        title: "Communication",
        text: "Our clear clash reports and coordination meetings make for smooth communication and cohesiveness between all parties involved.",
      },
    ],
    image: `/1791216971705_bs1yoe.webp`,
  },

  /* ── Workflow ──────────────────────────────────────── */
  approach: {
    title: "Our MEP Clash Resolution Workflow",
    text: "An iterative approach is followed to maintain proper coordination such that different models of.",
    steps: [
      {
        // TODO: verify exact wording on live site (collapsed)
        title: "Design & Model Federation",
        points: [
          "We gather and validate models from every discipline against the project's BIM requirements.",
          "All models are federated into one 3D environment with aligned coordinates and levels.",
        ],
      },
      {
        // TODO: verify exact wording on live site (collapsed)
        title: "Planning & Clash Detection",
        points: [
          "We configure automated tests for hard clashes (geometric overlaps) and soft clashes (clearance and maintenance violations).",
          "Clashes are scanned and categorized using Navisworks and Solibri.",
        ],
      },
      {
        // TODO: verify exact wording on live site (collapsed)
        title: "Material & Resolution Strategies",
        points: [
          "Clashes are ranked by severity, schedule impact, and resolution cost.",
          "We work with stakeholders on buildable solutions that account for installation order and material constraints.",
        ],
      },
      {
        title: "Project Workflow & Delivery",
        points: [
          "We conduct coordination meetings to review issues and track resolution progress, ensuring clear accountability.",
          "After resolutions are applied and models are updated, we re-validate to ensure a clash-free state and deliver a comprehensive coordination package including reports and updated models.",
        ],
      },
    ],
    ctaBox: {
      title: "Have a project in mind?",
      button: { label: "Start Your Project", href: "/contact" },
    },
    image: `/1791216984663_2hqgag.webp`,
    moreServices: [
      { label: "PDF to BIM Conversion", href: svcHref("pdf-to-bim-conversion-services") },
      { label: "Scan to BIM Services", href: svcHref("scan-to-bim-services") },
      { label: "MEP Modeling Services", href: svcHref("mep-bim-modeling") },
      { label: "Architectural BIM Services", href: svcHref("pdf-to-bim-conversion-services") },
      { label: "Structural BIM Services", href: svcHref("3d-structural-bim-modeling") },
      { label: "Shop Drawing Services", href: svcHref("mep-clash-detection-services") },
    ],
  },

  /* ── Why Camellia Buildtech? ───────────────────────── */
  whatSets: {
    title: "Why Camellia Buildtech?",
    text: "",
    items: [
      {
        title: "US-Trained Professionals with a Focus on Accuracy",
        text: "Our team comprises US-trained BIM experts who apply international best practices to deliver highly accurate and reliable clash detection results.",
      },
      {
        title: "Scalable Teams for Large Volume PDF Conversions",
        text: "We can quickly scale our dedicated teams to handle large-scale and complex projects, ensuring consistent quality and timely delivery regardless of volume.",
      },
      {
        title: "Intelligent BIM Models for Practical Applications",
        text: "We create intelligent, data-rich BIM models that go beyond basic geometry, providing valuable information for fabrication, cost estimation, and facility management.",
      },
      {
        title: "Fast Turnaround with Reliable Project Delivery",
        text: "Our efficient, streamlined workflows and commitment to deadlines ensure we deliver high-quality, coordinated models within your project timeline.",
      },
      {
        title: "Dedicated Teams for Seamless Project Continuity",
        text: "We assign dedicated, integrated teams to your project, ensuring continuity, deep understanding of your goals, and seamless communication throughout the engagement.",
      },
      {
        title: "Customized BIM Models to Match Your Standards",
        text: "We adapt our modeling and coordination processes to align perfectly with your specific project requirements, BIM Execution Plans, and LOD specifications.",
      },
      {
        title: "Rigorous Quality Control for Error-Free Deliverables",
        text: "Every deliverable undergoes a stringent multi-step QA/QC process to ensure it is error-free and meets our high standards for accuracy and completeness.",
      },
      {
        title: "Cost-Effective Offshore BIM Conversion Services",
        text: "We provide world-class MEP clash detection and coordination services at a highly competitive cost, delivering exceptional value and a strong return on investment.",
      },
    ],
  },

  /* ── Scope ─────────────────────────────────────────── */
  scope: {
    title: "Detailed Scope of MEP Clash Detection",
    image: `/1791216991861_33umds.webp`,
    items: [
      "Multi-Discipline MEP Coordination",
      "Hard & Soft Clash Detection",
      "MEP vs. Architecture & Structure",
      "Equipment & Maintenance Clearances",
      "Routing, Elevation & Slope Checks",
      "Constructability & Installation Review",
      "Clash Reporting & Resolution Support",
    ],
  },

  /* ── Benefits ──────────────────────────────────────── */
  benefits: {
    title: "Benefits of Our MEP Clash Detection Services",
    items: [
      {
        title: "Reduce Construction Errors",
        text: "Identify and resolve spatial conflicts digitally, eliminating costly on-site rework and construction errors.",
      },
      {
        // TODO: verify exact text on live site (collapsed)
        title: "Improved Coordination",
        text: "A federated model improves collaboration and integration across all building systems.",
      },
      {
        // TODO: verify exact text on live site (collapsed)
        title: "Faster Project Execution",
        text: "Prevent field hold-ups caused by unexpected clashes.",
      },
      {
        // TODO: verify exact text on live site (collapsed)
        title: "Cost Optimization",
        text: "Fixing clashes during design costs far less than fixing them during construction.",
      },
      {
        // TODO: verify exact text on live site (collapsed)
        title: "Scalable Offshore Support",
        text: "A team that scales to any project size, with continuity and round-the-clock productivity.",
      },
      {
        // TODO: verify exact text on live site (collapsed)
        title: "Global Standards Compliance",
        text: "Workflows aligned with ISO 19650 and other BIM standards.",
      },
    ],
  },

  /* ── FAQ ───────────────────────────────────────────── */
  faq: {
    tag: "FAQ",
    title: "Popular questions",
    text: "Have questions about our MEP Clash Detection Services? Find answers to some of the most common inquiries below.",
    items: [
      {
        q: "What is MEP clash detection?",
        a: "MEP Clash Detection refers to the activity where the 3D models from various disciplines (such as Mechanical, Electrical, Plumbing, Structural, and Architectural) are combined into a single federated model, and clashes are detected using specialized software tools. These include hard clashes, soft clashes, and even workflow clashes. This is done during the design phase, rather than on the construction site.",
      },
      {
        // TODO: verify exact answer on live site (collapsed)
        q: "Which software do you use for clash detection?",
        a: "We use Revit, Navisworks Manage, Solibri, and BIM 360/ACC, and adapt to your preferred tools and BIM environment.",
      },
      {
        // TODO: verify exact answer on live site (collapsed)
        q: "How do you prioritize clashes in a report?",
        a: "Clashes are prioritized by severity (hard or soft), critical-path impact, resolution cost, and the owner's risk tolerance. Code-compliance and installation-sequence issues are addressed first.",
      },
      {
        // TODO: verify exact answer on live site (collapsed)
        q: "What deliverables will I get from your service?",
        a: "You receive a prioritized clash report (PDF/CSV), clash-annotated 3D views, coordination meeting minutes, updated discipline models, and a federated handover package.",
      },
    ],
  },

  /* ── Insights ──────────────────────────────────────── */
  insights: {
    tag: "Insights & Guides",
    title: "Related MEP Clash Detection Services\nArticles & Case Studies",
    text: "Explore technical deep-dives, industry workflows, and project insights curated for MEP Clash Detection Services.",
    articleSlugs: [],
  },

  /* ── CTA ───────────────────────────────────────────── */
  cta: {
    title: "Ready to eliminate clashes before\nconstruction starts on site?",
    button: { label: "Request A Quote", href: "/contact" },
  },
};