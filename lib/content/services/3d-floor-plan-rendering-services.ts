import type { ArchRenderingService } from "./arch-rendering.types";

const IMG = "/images/services/3d-floor-plan-rendering-services";

export const floorPlanRenderingServices: ArchRenderingService = {
  template: "arch-rendering",

  slug: "3d-floor-plan-rendering-services",

  /* ================= SEO ================= */
  seo: {
    title: "3D Floor Plan Rendering Services",
    description: "3D floor plan rendering that turns 2D layouts into clear, furnished visuals for real estate sales, leasing, builders and property marketing.",
  },

  /* ================= HERO ================= */
  hero: {
    title: "3D Floor Plan Rendering Services",
    image: "/1791220800029_hhcics.webp",
    highlight: "Turn blueprints into visuals that sell, approve, and align — fast.",
    text: "The floor plan must tell a story. However, the typical 2D floor plan usually raises more questions than answers among customers and clients. Let our 3D floor plan visualization services bring your floor plans to life by translating complex technical floor plans into meaningful visuals in mere moments, be it for marketing a property, impressing investors, or unifying your project team.",
    button: { label: "Get Estimate", href: "/contact" },
  },

  /* ================= WHY WORK WITH US ================= */
  // screenshot subtitle (types me field ho to add karo): Precision that builds trust. Clarity that closes deals.
  why: {
    title: "Why Work With Us for 3D Floor Plan Rendering",
    items: [
      {
        title: "Photorealistic Quality",
        text: "Every render reflects accurate scale, materials, lighting, and spatial relationships. Your audience sees exactly what they're getting.",
      },
      {
        title: "Dedicated Project Management",
        text: "A single point of contact from brief to delivery. No handoffs, no miscommunication.",
      },
      {
        title: "Fast, Predictable Turnaround",
        text: "We deliver on schedule, every time. No delays, no surprises.",
      },
    ],
  },

  /* ================= PORTFOLIO ================= */
  // span = width out of 12; each row adds up to 12
  portfolio: {
    title: "3D Floor Plan | Rendering Portfolio",
    text: "Dimensional, textured 3D floor plans that clearly show layout, flow, and furniture placement.",
    label: "Camellia Architectural CGI",
    // TODO: floor plan portfolio images public/ me daal kar paths badlein
       items: [
      {
        title: "Detailed 3D floor plan rendering of modern residential apartment with open-concept living",
        image: "/1791220825677_8ubpcf.webp",
        span: 4,
      },
      {
        title: "Luxury condominium 3D floor plan with private balcony and textured flooring",
        image: "/1791220832012_nl0iou.webp",
        span: 4,
      },
      {
        title: "Commercial executive office floor plan visualization with conference suite",
        image: "/1791220838464_580e9p.webp",
        span: 4,
      },
      {
        title: "Contemporary penthouse 3D floor plan showing architectural flow and finishes",
        image: "/1791220845385_753twp.webp",
        span: 3,
      },
      {
        title: "Two-bedroom townhouse floor plan with hardwood textures and scaled furniture",
        image: "/1791220852482_u0xows.webp",
        span: 5,
      },
      {
        title: "Spacious duplex floor plan rendering with clean minimalist layout",
        image: "/1791220858304_rtfoty.webp",
        span: 4,
      },
      {
        title: "Multi-family residential unit floor plan with customized furniture placement",
        image: "/1791220864302_2tm6ss.webp",
        span: 4,
      },
      {
        title: "Bespoke residential villa 3D floor plan with terrace and outdoor connection",
        image: "/1791220870661_2v6gum.webp",
        span: 4,
      },
      {
        title: "Modern studio apartment 3D floor plan optimized for urban living pre-sales",
        image: "/1791220878146_o9zsio.webp",
        span: 4,
      },
      {
        title: "Hospitality suite 3D floor plan showing luxury guest flow and amenities",
        image: "/1791220886094_ffaq7a.webp",
        span: 5,
      },
      {
        title: "Commercial workspace floor plan with workstation clusters and breakout zones",
        image: "/1791220893311_z24e9o.webp",
        span: 2,
      },
      {
        title: "Detailed architectural 3D cutaway floor plan with dimensional accuracy",
        image: "/1791220902600_lmvqja.webp",
        span: 5,
      },
    ],
  },

  /* ================= TRUSTED BY ================= */
  trusted: {
    title: "Trusted by",
    logos: [
      { name: "SOM", image: "/logos/Vector.svg" },
      { name: "Harvard University", image: "/logos/XMLID_1_.svg" },
      { name: "Crate & Barrel", image: "/logos/Group.svg" },
      { name: "Eigelberger Architecture & Design", image: "/logos/Group-2.svg" },
      { name: "Sea Breeze", image: "/logos/Vector (1).svg" },
      { name: "OBMI", image: "/logos/Group (1).svg" },
      { name: "Studio.BNA", image: "/logos/Group-1321318659.svg" },
      { name: "UNii", image: "/logos/Group-3.svg" },
      { name: "KZAZ", image: "/logos/Group-1.svg" },
      { name: "Penn", image: "/logos/Group-1321319076.svg" },
      { name: "Aretian Urban Analytics and Design", image: "/logos/Group-2 (1).svg" },
      { name: "Vantage", image: "/logos/Group-4.svg" },
      { name: "Pandiscio Green", image: "/logos/x30_Uf7II.tif.svg" },
      { name: "Landscape Forms", image: "/logos/landscape-forms-logo.svg" },
      { name: "Cityscapes", image: "/logos/Layer-1.svg" },
      { name: "Loftwall", image: "/logos/logo-2.svg" },
      { name: "OneHouse", image: "/logos/p62CAy.tif.svg" },
      { name: "Goddard Littlefair", image: "/logos/Pages.svg" },
    ],
  },

  /* ================= PROJECT PIPELINE ================= */
  // screenshot subtitle (types me field ho to add karo): From your drawings to final delivery — a clear, 5-stage process.
  pipeline: {
    title: "Your 3D Rendering Project Pipeline",
    button: { label: "Schedule A Call", href: "/contact" },
    steps: [
      {
        label: "Discovery Stage",
        heading: "Plan Collection",
        text: "We review your project goals, audience, and deliverables. We align on expectations, assign a dedicated team, and establish a clear timeline.",
        image: "/1-ds-1.jpg",
      },
      {
        label: "General Feeling",
        heading: "Style Selection",
        text: "View type (top-down or isometric), color palette and furnishing style are agreed using references.",
        image: "/2-gf-1.jpg",
      },
      {
        label: "AI Reference",
        heading: "Layout Modeling",
        text: "Walls, doors, windows and furniture placement are shared as clay renders for accuracy checks.",
        image: "/3-ai-1.jpg",
      },
      {
        label: "Preview 2K",
        heading: "Materials & Review",
        text: "2K previews with flooring, finishes and lighting are shared for your comments.",
        image: "/4-preview-1.jpg",
      },
      {
        label: "Final Result",
        heading: "Final Delivery",
        text: "Approved plans are rendered at full resolution and delivered in your required formats.",
        image: "/5-final-1.jpg",
      },
    ],
  },

  /* ================= ABOUT ================= */
  // screenshot subtitle (types me field ho to add karo): What they are. Who they're for. Why they work.
  about: {
    title: "Outstanding 3D Floor Plan Renderings",
    columns: [
      [
        "A 3D floor plan rendering is a top-down or perspective visualization of a space that adds depth, materiality, and context to a traditional floor plan. Unlike flat 2D drawings, our 3D floor plans show walls, openings, furniture layouts, material finishes, and lighting cues — making the space feel real and intuitive at a glance.",
      ],
      [
        "They aren't just “nice-to-have” visuals for you. They are tools for conversions for architects, real estate firms, developers, and property marketers. When working with an audience of non-technical stakeholders, a good 3D floor plan will beat a 2D floor plan most of the time.",
      ],
    ],
  },

  /* ================= TESTIMONIALS ================= */
  // screenshot subtitle (types me field ho to add karo): Trusted by architects, developers, and real estate teams worldwide.
  // Same 7 clients as the live site. TODO: add their quotes (optional).
  testimonials: {
    title: "what people think about us",
    people: [
      { name: "Sarah M.", role: "Real Estate Developer, NYC" },
      { name: "Elena K.", role: "Principal Architect, K&D Studio" },
      { name: "Michael T.", role: "Founder, Mixed-Use Development Group" },
      { name: "James R.", role: "Marketing Director, Condo Development Firm" },
      { name: "David L.", role: "Project Manager, Commercial Developer" },
      { name: "Priya S.", role: "Marketing Lead, Luxury Residential Brand" },
      { name: "Tom W.", role: "Interior Designer, TW Interiors" },
    ],
  },

  /* ================= WHY IT MATTERS ================= */
  matters: {
    title: "Why High-Quality 3D Floor Plan Rendering Matters Today",
    text: "Traditional 2D blueprints show dimensions, but 3D floor plans communicate spatial flow and living potential that drive buyer decisions.",
    challenge: {
      title: "The challenge",
      text: "Most homebuyers and prospective tenants cannot intuitively read 2D architectural schematics. Flat lines and technical symbols create confusion about room dimensions, furniture placement, and natural light flow, slowing down decisions.",
    },
    answer: {
      title: "The answer",
      text: "3D floor plan visualization transforms flat blueprints into intuitive, fully furnished isometric layouts. Buyers instantly grasp the flow of space, room adjacencies, and lifestyle potential, accelerating off-plan leasing and sales.",
    },
  },

  /* ================= FAQ ================= */
  faq: {
    tag: "FAQ",
    title: "Frequently Asked Questions",
    text: "Questions concerning our 3D floor plan rendering process, deliverables, and turnaround times.",
    items: [
      {
        q: "What's the typical timeline for a 3D floor plan rendering?",
        a: "Most projects are delivered within 5–10 business days, depending on complexity and volume. Rush options are available upon request.",
      },
      {
        q: "What file formats do you accept as source material?",
        // TODO: verify exact wording on live site (collapsed)
        a: "We accept CAD (DWG) files, PDFs, sketches, hand-drawn layouts, and even photos of existing floor plans.",
      },
      {
        q: "Who typically uses 3D floor plan rendering services?",
        // TODO: verify exact wording on live site (collapsed)
        a: "Architects, developers, property marketers, interior designers, hospitality brands, and residential home builders.",
      },
      {
        q: "Do you offer bulk pricing for multi-unit projects?",
        // TODO: verify exact wording on live site (collapsed)
        a: "Yes. We offer discounted pricing based on the number of unit types and floor plans per building.",
      },
      {
        q: "Can you show furniture and materials in the floor plan?",
        // TODO: verify exact wording on live site (collapsed)
        a: "Yes. Our 3D floor plans can include furniture, material finishes, and lighting details.",
      },
      {
        q: "What formats do you deliver final files in?",
        // TODO: verify exact wording on live site (collapsed)
        a: "We deliver high-resolution PNG, JPG, and PDF files, plus layered or source files if required.",
      },
      {
        q: "Do you handle revisions?",
        // TODO: verify exact wording on live site (collapsed)
        a: "Yes. Feedback is built into our drafting process, and we make changes until the plans meet your needs.",
      },
      {
        q: "How do I get started?",
        // TODO: verify exact wording on live site (collapsed)
        a: "Send us your brief and source files through our contact form or by email. We respond within 24 hours with a quote and timeline.",
      },
    ],
  },

  /* ================= LATEST BLOGS ================= */
  latest: {
    title: "Latest in Architectural Visualization",
    text: "Industry insights, technical deep-dives, and commercial guidance for architectural practices and developers.",
    button: { label: "Explore all news", href: "/insights" },
    items: [
      {
        tag: "Floor Plan CGI",
        date: "March 24, 2026",
        title: "How Converting Blueprints to 3D Floor Plans Accelerates Off-Plan Real Estate Sales",
        text: "Discover why dimensional 3D layouts, realistic flooring textures, and scaled furniture staging reduce buyer hesitation and drive pre-sales.",
        image: "/service-1.jpg",
        href: "/insights",
      },
      {
        tag: "Development ROI",
        date: "March 12, 2026",
        title: "The Commercial ROI of Standardized 3D Floor Plans in Multi-Family Developments",
        text: "How consistent unit comparisons and crystal-clear space planning simplify buyer decision-making across large residential towers.",
        image: "/service-3.jpg",
        href: "/insights",
      },
      {
        tag: "ArchViz Techniques",
        date: "February 28, 2026",
        title: "Mastering Scale, Circulation, and Furniture Staging in 3D Floor Plan Visualization",
        text: "How millimeter-accurate room layouts and PBR material finishes turn technical architectural drafts into intuitive, emotive marketing assets.",
        image: "/service-5.jpg",
        href: "/insights",
      },
    ],
  },

  /* ================= CTA ================= */
  cta: {
    title: "Ready to turn your floor plans into\nvisuals that sell, get approved, and align?",
    text: "Contact Camellia Buildtech today to discuss your project — and see the difference professional 3D.",
    button: { label: "Request a Quote", href: "/contact" },
  },

  /* ================= RELATED ARTICLES ================= */
  insights: {
    tag: "Insights & Guides",
    title: "Related 3D Floor Plan Rendering Services Articles & Case Studies",
    text: "Explore technical deep-dives, industry workflows, and project insights curated for 3D Floor Plan Rendering Services.",
    articleSlugs: [
      "how-to-evaluate-an-architectural-cad-drafting-service-provider",
      "architectural-cad-drafting-services-pricing",
      "what-should-architectural-cad-drafting-services-deliver",
    ],
  },
};