import type { ProcessService } from "./types";
import { dummy } from "./helpers";

// NOTE: images abhi dummy hain — downloads ka screenshot bhejo to "/filename" paths laga denge.
// Content matched to the live page: camelliabuildtech.com/services/2d-to-3d-cad-conversion-services
// Original page sections: Intro (collage) → Banner → 5-step Process → Why Camellia → Benefits
// → FAQ → CTA → Insights
export const twoDTo3dCadConversionServices: ProcessService = {
  template: "process",
  slug: "2d-to-3d-cad-conversion-services",
  seo: {
    title: "2D to 3D CAD Conversion Services",
    description:
      "2D to 3D CAD conversion services that transform legacy paper drawings, PDFs and 2D DWG files into precise, intelligent 3D models in STEP, IGES, STL or DWG.",
  },
  hero: { title: "2D to 3D CAD Conversion Services", image: dummy("2d-to-3d-cad-conversion-hero", 1920, 750) },

  intro: {
    title: "Transform Legacy Drawings into Intelligent 3D Models.",
    highlight: "Give a breath of fresh air to your 2D designs with highly precise 3D CAD models with detailed data.",
    paragraphs: [
      "Take your design work to the next level by transforming your obsolete paper drawings, PDFs, and 2D CAD drawings into highly precise 3D models. Our 2D to 3D CAD conversion services will help you fully utilize the power of your data.",
    ],
    button: { label: "Request a Quote", href: "/contact" },
    images: [
      dummy("2d-to-3d-cad-conversion-collage-1", 600, 420),
      dummy("2d-to-3d-cad-conversion-collage-2", 600, 420),
      dummy("2d-to-3d-cad-conversion-collage-3", 600, 420),
      dummy("2d-to-3d-cad-conversion-collage-4", 600, 420),
    ],
  },

  banner: { image: dummy("2d-to-3d-cad-conversion-banner", 1520, 720) },

  process: {
    title: "From Flat Drawings to Dimensional Accuracy",
    text: "We take a detailed and thorough approach to guarantee that each and every 3D model we create will be an exact replica of your original concept.",
    steps: [
      {
        number: "01",
        title: "Project Discovery & Requirement Review",
        text: "We begin by thoroughly reviewing your source files—whether paper, PDF, or DWG—and defining the specific 3D format, level of detail, and application requirements for your project.",
        image: dummy("2d-to-3d-cad-conversion-step-1", 900, 600),
      },
      {
        number: "02",
        title: "Drawing Assessment & Preparation",
        text: "Our specialists will check the quality of your 2D drawings and get them ready for 3D conversion. This process involves scanning the 2D drawings that are on paper and cleaning raster files.",
        image: dummy("2d-to-3d-cad-conversion-step-2", 900, 600),
      },
      {
        number: "03",
        title: "3D Model Creation & Detailing",
        text: "Utilizing industry-leading software such as SolidWorks and AutoCAD, we recreate your drawing in 3D form, guaranteeing that all dimensions and aspects in your original drawing are accurately accounted for.",
        image: dummy("2d-to-3d-cad-conversion-step-3", 900, 600),
      },
      {
        number: "04",
        title: "Quality Assurance & Validation",
        text: "A strict quality inspection process is conducted in each phase. Our team inspects the model in terms of geometric accuracy, conformity to your CAD standards, and quality assurance to ensure a perfect delivery of the product.",
        image: dummy("2d-to-3d-cad-conversion-step-4", 900, 600),
      },
      {
        number: "05",
        title: "Final Delivery & Ongoing Support",
        text: "Our 3D CAD models will be delivered to you in your choice of file format, including STEP, IGES, STL, or DWG. We can also offer our services after delivery, should you have any concerns.",
        image: dummy("2d-to-3d-cad-conversion-step-5", 900, 600),
      },
    ],
  },

  why: {
    title: "Why Camellia Buildtech?",
    text: "Partner with a global BIM and CAD leader trusted by AEC firms worldwide for precision-driven digital solutions.",
    items: [
      {
        icon: "drafting", // live icon: "cube" — component support kare to badlo
        title: "Architectural Drafting Specialists",
        text: "Our team is composed of experts with deep domain knowledge in architectural, structural, and MEP disciplines.",
      },
      {
        icon: "shield",
        title: "Rigorous Quality Assurance",
        text: "A 3-layer QA process ensures that our models achieve high levels of accuracy, especially in terms of error-free data.",
      },
      {
        icon: "scale",
        title: "Scalable Project Capacity",
        text: "With a dedicated, high-performance workforce of 50+ BIM professionals, we scale to handle projects of any size.",
      },
      {
        icon: "layers",
        title: "Standardized CAD Deliverables",
        text: "We deliver clean, organized files compatible with your preferred CAD standards and software, including SolidWorks, Revit, and AutoCAD.",
      },
    ],
  },

  // Live layout: left col → Boost / Ensure / Accelerate, right col → Control / Maintain / Simplify
  benefits: {
    title: "Benefits of Our 2D to 3D CAD Conversion Services",
    text: "Unlock the advantages of modern 3D design. Our 2D to 3D conversion services empower your business to work smarter and faster.",
    items: [
      {
        title: "Boost Project Capacity",
        text: "Streamline your workflow by efficiently converting bulk legacy drawings into reusable 3D assets, allowing your team to focus on high-value design tasks.",
      },
      // TODO: verify exact wording on live site (collapsed)
      { title: "Ensure Document Precision", text: "Geometric checks keep models faithful to your source drawings." },
      // TODO: verify exact wording on live site (collapsed)
      { title: "Accelerate Project Timelines", text: "Dedicated modelers help shorten conversion timelines." },
      // TODO: verify exact wording on live site (collapsed)
      { title: "Control Operational Costs", text: "Add 3D modeling capacity without building an in-house team." },
      // TODO: verify exact wording on live site (collapsed)
      { title: "Maintain Design Consistency", text: "Models follow your CAD standards for consistency across projects." },
      // TODO: verify exact wording on live site (collapsed)
      { title: "Simplify Revision Management", text: "Organized model files make later changes easier to manage." },
    ],
  },

  faq: {
    tag: "FAQ",
    title: "Frequently Asked Questions",
    text: "Everything you need to know about converting your 2D drawings to 3D CAD models.",
    items: [
      {
        // NOTE: live par sawaal aisa hi likha hai (copy-paste lagta hai) — jawab conversion ka hai
        q: "What types of architectural CAD drawings do you provide?",
        a: "We convert a wide range of documents, including paper blueprints, scanned images, PDFs, and legacy DWG files, into detailed 3D CAD models for architecture, engineering, and manufacturing.",
      },
      // TODO: neeche ke 5 answers live site se verify karo (collapsed)
      {
        q: "What CAD software and file formats do you support?",
        a: "We use software such as SolidWorks, AutoCAD and Revit, and deliver STEP, IGES, STL or DWG files.",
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
    title: "Related 2D to 3D CAD Conversion\nServices Articles & Case Studies",
    text: "Explore technical deep-dives, industry workflows, and project insights curated for 2D to 3D CAD Conversion Services.",
    articleSlugs: [
      "how-to-evaluate-an-architectural-cad-drafting-service-provider",
      "architectural-cad-drafting-services-pricing",
      "what-should-architectural-cad-drafting-services-deliver",
    ],
  },

  cta: {
    title: "Ready to transform your\n2D designs into 3D models?",
    text: "",
    button: { label: "Request A Quote", href: "/contact" },
  },
};