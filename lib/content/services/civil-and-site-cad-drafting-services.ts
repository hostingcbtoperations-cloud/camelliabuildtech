import type { ProcessService } from "./types";
import { dummy } from "./helpers";

// NOTE: images abhi dummy hain — downloads ka screenshot bhejo to "/filename" paths laga denge.
// Content matched to the live page: camelliabuildtech.com/services/civil-and-site-cad-drafting-services
// Original page sections: Intro (collage) → Banner → 5-step Process → Why Camellia → Benefits
// → FAQ → CTA → Insights
export const civilAndSiteCadDraftingServices: ProcessService = {
  template: "process",
  slug: "civil-and-site-cad-drafting-services",
  seo: {
    title: "Civil & Site CAD Drafting Services",
    description:
      "Civil and site CAD drafting with AutoCAD Civil 3D — site plans, grading and drainage, utility plans and profiles, earthwork quantities and construction details.",
  },
  hero: { title: "Civil & Site CAD Drafting Services", image: dummy("civil-and-site-cad-drafting-hero", 1920, 750) },

  intro: {
    title: "From Concept to Construction-Ready Drawings",
    highlight: "",
    paragraphs: [
      "Convert your ideas for civil engineering designs into well-coordinated and precise CAD drawings to ensure your project is implemented successfully. With our Civil & Site CAD Drafting Services, you will be able to bridge the gap from field data to the actual construction site by providing highly accurate topographical modeling and site documentation.",
    ],
    button: { label: "Request a Quote", href: "/contact" },
    images: [
      dummy("civil-and-site-cad-drafting-collage-1", 600, 420),
      dummy("civil-and-site-cad-drafting-collage-2", 600, 420),
      dummy("civil-and-site-cad-drafting-collage-3", 600, 420),
      dummy("civil-and-site-cad-drafting-collage-4", 600, 420),
    ],
  },

  banner: { image: dummy("civil-and-site-cad-drafting-banner", 1520, 720) },

  process: {
    title: "Our Civil & Site CAD Drafting Process",
    text: "",
    steps: [
      {
        number: "01",
        title: "Project Discovery and Requirement Review",
        text: "We start by understanding what your project is all about, from your project scope to your deliverables. We review all your survey results, drawings, PDF files, and project specifications to set objectives that will help us understand how to meet your needs.",
        image: dummy("civil-and-site-cad-drafting-step-1", 900, 600),
      },
      {
        number: "02",
        title: "Planning and Resource Allocation",
        text: "In line with the intricacy of the project and deadline, the proper drafting expertise will be assigned to your project. Using AutoCAD Civil 3D, our drafting team will handle the following tasks.",
        image: dummy("civil-and-site-cad-drafting-step-2", 900, 600),
      },
      {
        number: "03",
        title: "Drafting and Documentation Development",
        text: "Our drafters translate information gathered in the field, survey data, and design ideas into accurate CAD drawings. Our services include site plans, utility plans, grading and drainage exhibits, cross sections, earthwork quantities, and construction details. We can take paper drawings, PDFs, and point cloud data and turn them into digital information that you can use.",
        image: dummy("civil-and-site-cad-drafting-step-3", 900, 600),
      },
      {
        number: "04",
        title: "Coordination and Quality Assurance",
        text: "Every drawing goes through stringent quality control processes to ensure that it is accurate and meets your requirements. The dimensions, layering, notes, and coordinate systems are checked. Our team ensures coordination among civil, structural, architectural, and MEP disciplines.",
        image: dummy("civil-and-site-cad-drafting-step-4", 900, 600),
      },
      {
        number: "05",
        title: "Final Delivery and Ongoing Support",
        text: "We provide you with drawings in whatever format you want – DWG, PDF, DGN, or any other CAD format – with properly controlled documentation. Revisions required? We will do that efficiently for you. Whatever your requirements for as-built documentation or construction process assistance, we are there for you.",
        image: dummy("civil-and-site-cad-drafting-step-5", 900, 600),
      },
    ],
  },

  why: {
    title: "Why Camellia Buildtech?",
    text: "Technical know-how and attention to precision come together to provide you with accurate and ready-for-construction drawings. Our experts follow your CAD guidelines and have the ability to work on any project, big or small, without compromising quality or speed.",
    items: [
      {
        icon: "drafting", // live icon: "map-pin" — component support kare to badlo
        title: "Civil Drafting Specialists",
        text: "Our draftsmen possess extensive knowledge and experience in land development, site civil engineering, and surveying. Our draftsmen are knowledgeable in grading, drainage, utilities, and earthwork calculations, turning complicated engineering requirements into drawings.",
      },
      {
        icon: "shield",
        title: "Rigorous Quality Assurance",
        text: "Quality control is applied to each set of drawings in order to ensure that their dimensions are correct, layers comply with requirements, and sheets are coordinated properly. Thus, errors can be avoided before they affect your work on-site, saving both your time and money.",
      },
      {
        icon: "scale",
        title: "Scalable Project Capacity",
        text: "Our experts are ready to take on everything from a basic site plan to the whole project portfolio, depending on your demands. Overload of work, tight deadlines, or routine drafting tasks - we can do all this without compromising quality.",
      },
      {
        icon: "layers",
        title: "Standardized CAD Deliverables",
        text: "We adhere to your CAD standards and templates. We can help you establish standards in case you do not have them. Uniformity on your drawings reduces the time your team wastes understanding the drawings and increases the time they spend on construction.",
      },
    ],
  },

  // Live layout: left col → Boost / Ensure / Accelerate, right col → Control / Maintain / Simplify
  benefits: {
    title: "Benefits of Our Civil & Site CAD Drafting Services",
    text: "",
    items: [
      {
        title: "Boost Project Capacity",
        text: "Outsource drafting to scale your team's output without hiring overhead. Take on more projects with the same in-house resources.",
      },
      // TODO: verify exact wording on live site (collapsed)
      { title: "Ensure Document Precision", text: "Checked dimensions, layers and coordinates help reduce errors on site." },
      // TODO: verify exact wording on live site (collapsed)
      { title: "Accelerate Project Timelines", text: "Dedicated civil drafters help shorten drawing turnaround." },
      // TODO: verify exact wording on live site (collapsed)
      { title: "Control Operational Costs", text: "Keep drawing sets within a predictable budget without adding in-house overhead." },
      // TODO: verify exact wording on live site (collapsed)
      { title: "Maintain Design Consistency", text: "Apply the same templates, layers and standards across every drawing." },
      // TODO: verify exact wording on live site (collapsed)
      { title: "Simplify Revision Management", text: "Clear revision notes make every update easy to follow." },
    ],
  },

  faq: {
    tag: "FAQ",
    title: "Frequently Asked Questions",
    text: "",
    items: [
      {
        q: "What types of civil CAD drawings do you provide?",
        a: "We provide site plans, grading and drainage plans, utility plans and profiles, topographic maps, boundary surveys, ALTA surveys, erosion control plans, construction details, earthwork calculations, and as-built drawings.",
      },
      // TODO: neeche ke 5 answers live site se verify karo (collapsed)
      {
        q: "What CAD software and file formats do you support?",
        a: "We use tools such as AutoCAD Civil 3D and deliver DWG, PDF, DGN or other CAD formats.",
      },
      {
        q: "How do you ensure drawing accuracy and quality?",
        a: "Every deliverable is reviewed for dimensions, annotations and alignment with your specifications before delivery.",
      },
      {
        q: "Can you work with our existing CAD standards and templates?",
        a: "Yes. We follow your templates, layer conventions and CAD standards.",
      },
      {
        q: "What is your typical turnaround time for drafting projects?",
        a: "Turnaround depends on project size and complexity. We agree on a schedule before work starts.",
      },
      {
        q: "Do you handle revisions after delivery?",
        a: "Yes. We support revisions after delivery according to the agreed scope of work.",
      },
    ],
  },

  insights: {
    tag: "Insights & Guides",
    title: "Related Civil & Site CAD Drafting\nServices Articles & Case Studies",
    text: "Explore technical deep-dives, industry workflows, and project insights curated for Civil & Site CAD Drafting Services.",
    articleSlugs: [
      "how-to-evaluate-an-architectural-cad-drafting-service-provider",
      "architectural-cad-drafting-services-pricing",
      "what-should-architectural-cad-drafting-services-deliver",
    ],
  },

  cta: {
    title: "Ready to streamline your civil\ndrafting workflow?",
    text: "",
    button: { label: "Contact Us Today", href: "/contact" },
  },
};