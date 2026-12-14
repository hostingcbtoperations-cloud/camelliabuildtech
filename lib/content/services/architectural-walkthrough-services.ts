import type { ArchRenderingService } from "./arch-rendering.types";

export const architecturalWalkthroughServices: ArchRenderingService = {
  template: "arch-rendering",

  slug: "architectural-walkthrough-services",

  /* ================= SEO ================= */
  seo: {
    title: "Architectural Walkthrough",
    description: "3D architectural walkthroughs and flythrough animations that let viewers explore a building and its surroundings before it is built.",
  },

  /* ================= HERO ================= */
  hero: {
    title: "Architectural Walkthrough",
    image: "/ManifestBirdView-min.webp",
    highlight: "Outstanding 3D Architectural Walkthroughs",
    text: "The 3D architectural walkthrough goes beyond the simple moving image to become a potent tool of visual communication that enables the viewer to explore the space as though he or she were walking around in it. Unlike still images that provide a frozen-in-time impression, a walkthrough takes the viewer on an immersive cinematic journey inside and outside the building, along with its surroundings.",
    button: { label: "Get Estimate", href: "/contact" },
  },

  /* ================= WHY WORK WITH US ================= */
  why: {
    title: "Why Work With Us for 3D Architectural Walkthrough",
    button: { label: "Schedule A Call", href: "/contact" },
    items: [
      {
        title: "Uncompromising Photorealism",
        text: "Our walkthroughs don't just look good; they feel real. We master lighting, material textures, and atmospheric detail to create experiences that resonate emotionally with viewers.",
      },
      {
        title: "Structured, Transparent Process",
        text: "From briefing to final frame, we follow a milestone-driven workflow. You receive previews at every stage, ensuring complete alignment before we move forward.",
      },
      {
        title: "Fast Turnaround Without Sacrifice",
        text: "Speed matters, but quality matters more. Our optimized production pipeline delivers stunning animations on schedule — often with bonus social-media cut-downs included.",
      },
    ],
  },

  /* ================= PORTFOLIO ================= */
  // span = width out of 12; each row adds up to 12
  portfolio: {
    title: "Architectural Walkthrough Portfolio",
    split: true,
    text: "Photorealistic cinematic walkthroughs, flythrough animations, and immersive virtual tours created for leading architects, developers, and global property agencies.",
    label: "Camellia Architectural Walkthrough",
    // Same images as the original (Exterior set in public/render/ + ManifestBirdView)
      items: [
      {
        title: "Cinematic flythrough of modern architectural complex with terraced gardens",
        image: "/1791221147011_utb7t.webp",
        span: 4,
      },
      {
        title: "Sunset architectural walkthrough showing luxury residential waterfront estate",
        image: "/1791221153374_zozlr.webp",
        span: 4,
      },
      {
        title: "Commercial mixed-use high-rise flyover and urban context visualization",
        image: "/1791221160166_gj6zm7.webp",
        span: 4,
      },
      {
        title: "Smooth camera motion tracking through open luxury penthouse suite",
        image: "/1791221165812_hj4bu6.webp",
        span: 3,
      },
      {
        title: "Resort style hospitality waterfront animation and swimming pool complex",
        image: "/1791221172518_cpi4ik.webp",
        span: 5,
      },
      {
        title: "Atmospheric evening twilight walkthrough with illuminated outdoor terrace",
        image: "/1791221178563_3ss9e8.webp",
        span: 4,
      },
      {
        title: "Modern glass pavilion architectural animation reflecting on tranquil pool",
        image: "/1791221184931_sjj6yg.webp",
        span: 4,
      },
      {
        title: "Modern mountain home with stone and wood exterior",
        image: "/1791221191858_naq69l.webp",
        span: 4,
      },
      {
        title: "Luxury residence with pool and wooden pergola, Lausanne design",
        image: "/1791221199210_4urq6d.webp",
        span: 4,
      },
      {
        title: "Architectural composition with refined materials and modern landscaping",
        image: "/1791221204823_4eoqam.webp",
        span: 5,
      },
      {
        title: "Modern high-rise residential tower from human eye perspective",
        image: "/1791221211259_xyk1om.webp",
        span: 2,
      },
      {
        title: "Modern curved facade apartment buildings against clear blue sky",
        image: "/1791221216475_1ivj0h.webp",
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
  pipeline: {
    title: "Your 3D Walkthrough Project Pipeline",
    button: { label: "Schedule A Call", href: "/contact" },
    steps: [
      {
        label: "Discovery Stage",
        heading: "Briefing & Shot Planning",
        text: "We align on your project goals, target audience, key spaces, and preferred camera routes. Share your CAD files, floor plans, mood boards, or even rough sketches — we'll build the narrative around them.",
        image: "/1-ds-1.jpg",
      },
      {
        label: "General Feeling",
        heading: "Mood & Storyboard",
        text: "We agree on atmosphere, lighting and pacing, and map each camera move in a storyboard.",
        image: "/2-gf-1.jpg",
      },
      {
        label: "AI Reference",
        heading: "Modeling & Camera Paths",
        text: "You review a clay animation to approve geometry, camera paths and timing.",
        image: "/3-ai-1.jpg",
      },
      {
        label: "Preview 2K",
        heading: "Corrections & Review",
        text: "2K previews with materials and lighting are shared for your comments and corrections.",
        image: "/4-preview-1.jpg",
      },
      {
        label: "Final Result",
        heading: "Final Delivery",
        text: "The approved walkthrough is rendered, edited and delivered in your required formats.",
        image: "/5-final-1.jpg",
      },
    ],
  },

  /* ================= ABOUT ================= */
  about: {
    title: "Outstanding 3D Architectural Walkthroughs",
    side: true,
    columns: [
      [
        "The 3D architectural walkthrough goes beyond the simple moving image to become a potent tool of visual communication that enables the viewer to explore the space as though he or she were walking around in it. Unlike still images that provide a frozen-in-time impression, a walkthrough takes the viewer on an immersive cinematic journey inside and outside the building, along with its surroundings.",
        "Our walkthroughs serve the requirements of architects, real estate developers, property marketers, hoteliers, and urban planners who find it necessary to convey difficult concepts to their respective customers or investors. Be it selling off-plan apartments or promoting luxury resorts among prospective investors, the walkthrough can be very effective in such scenarios.",
      ],
      [
        "At Camellia Buildtech, we go beyond simple animation. We craft emotionally engaging narratives — complete with lifelike materials, dynamic lighting, atmospheric effects like shadows and reflections, and even sound design. Every frame is rendered with photorealistic precision to ensure that your audience doesn't just see the project — they feel it.",
        "We provide you with walkthroughs, so you have flexibility in our walkthroughs, as they can be utilized anywhere, such as sales galleries, presentations of the company to investors, social media marketing, and virtual reality, among others. We customize our services according to your requirements.",
      ],
    ],
  },

  /* ================= TESTIMONIALS ================= */
  // Same 7 clients as the live site. TODO: add their quotes (optional).
  testimonials: {
    title: "what people think about us",
    people: [
      { name: "Arjun Mehta", role: "Director, Mehta Realty Group" },
      { name: "Sneha Reddy", role: "Senior Architect, Reddy & Associates" },
      { name: "Vikram Singh", role: "Founder, Tranquil Stays Hospitality" },
      { name: "Priya Nair", role: "Marketing Head, GreenValley Developers" },
      { name: "Rohit Sharma", role: "Managing Partner, UrbanSpace Architects" },
      { name: "Anita Deshmukh", role: "CEO, Samanvay Housing Trust" },
      { name: "Deepak Joshi", role: "Project Lead, Joshi Infradevelopers" },
    ],
    button: { label: "Schedule a call", href: "/contact" },
  },

  /* ================= RELATED SERVICES ================= */
  // Ye section is page ke original par hai — rehne dein. Images aapke public/ ki existing files se.
  related: {
    title: "3D Rendering Services That May Interest You",
    text: "Explore our full spectrum of specialized architectural visualization capabilities, engineered for builders, designers, and marketing leaders.",
    items: [
      {
        title: "3D Walkthrough & Animation Services",
        text: "Marketing video tours with drone video integration, flythrough animations, and interactive virtual tours.",
        image: "/1791221272670_q4bq5x.webp",
        href: "/services/3d-walkthrough-and-animation-services",
      },
      {
        title: "Birds Eye View Services",
        text: "Master plan site context & landscape integration from elevated aerial perspectives for townships and resorts.",
        image: "/1791221412778_td43om.webp",
        href: "/services/birds-eye-view-services",
      },
      {
        title: "3D Exterior Rendering Services",
        text: "Showcase your building in its full context with photorealistic day, dusk, and night views.",
        image: "/Rectangle-7283-1.jpg",
        href: "/services/3d-exterior-rendering-services",
      },
      {
        title: "3D Interior Rendering Services",
        text: "Create an environment where the customer will fall in love before entering. Proper lighting and materials.",
        image: "/1791220630434_vxy61f.webp",
        href: "/services/3d-interior-rendering-services",
      },
      {
        title: "3D Floor Plan Rendering Services",
        text: "Transform flat 2D layouts into vivid, three-dimensional overviews with furniture, finishes, and color schemes.",
        image: "/1791220825677_8ubpcf.webp",
        href: "/services/3d-floor-plan-rendering-services",
      },
      {
        title: "Architectural Rendering Services",
        text: "Studio-quality architectural visualization and photorealistic CGI for pre-sales and approvals.",
        image: "/1791220121218_bryks.webp",
        href: "/services/architectural-rendering-services",
      },
    ],
  },

  /* ================= WHY IT MATTERS ================= */
  matters: {
    title: "Why High-Quality 3D Walkthroughs Matter Today",
    text: "In today's hyper-competitive real estate architectural landscape, attention spans are short, and expectations are higher than ever. Static 2D plans and even high-quality still renderings no longer tell the full story. Buyers, investors, and approval committees want to experience a space — to understand how it flows, how it feels, and how it connects with its surroundings.",
    challenge: {
      title: "The challenge",
      text: "A bad animation may turn out to be more of a hindrance than help. The animation could cause confusion, diminish the worth of the project, and cause damage.",
    },
    answer: {
      title: "The answer",
      text: "However, a well-made one, filled with emotion, will add immediate credibility. The high-quality 3D walkthrough will speak of professionalism and dedication to the work. In short, a high-quality walkthrough isn't a luxury — it's a strategic necessity for anyone serious about winning in today's visual-first market.",
    },
  },

  /* ================= FAQ ================= */
  faq: {
    tag: "FAQ",
    title: "Frequently Asked Questions",
    text: "Everything you need to know about our 3D architectural walkthrough services, deliverables, and production process.",
    items: [
      {
        q: "What is a 3D architectural walkthrough?",
        a: "A 3D architectural walkthrough is a cinematic animation that takes viewers on a guided virtual tour through a building or space — interior and exterior — before being constructed. It showcases spatial flow, material finishes, lighting, and the overall experience of the property.",
      },
      {
        q: "What's the difference between a walkthrough and a still rendering?",
        // TODO: verify exact wording on live site (collapsed)
        a: "A still rendering captures a single frame or viewpoint, while a walkthrough is a continuous motion sequence through multiple locations — far better suited to storytelling.",
      },
      {
        q: "Who uses 3D walkthroughs?",
        // TODO: verify exact wording on live site (collapsed)
        a: "Architects, real estate developers, property marketers, hoteliers, tour operators, city planners, and educational and healthcare organizations, among others.",
      },
      {
        q: "Do I need to provide 3D models to get started?",
        // TODO: verify exact wording on live site (collapsed)
        a: "No. We work best with CAD files or 3D models, but we can build the environment from 2D plans, elevations, sketches, or reference photos.",
      },
      {
        q: "How long does it take to create a walkthrough?",
        // TODO: verify exact wording on live site (collapsed)
        a: "Typically 10 to 20 working days, depending on complexity, project size, and file availability. A firm deadline is given in your proposal.",
      },
      {
        q: "What walkthrough do you deliver?",
        // TODO: verify exact wording on live site (collapsed)
        a: "Full HD (1080p) is our standard. 4K Ultra HD and square or vertical aspect ratios are available on request.",
      },
      {
        q: "Can I make changes during production?",
        // TODO: verify exact wording on live site (collapsed)
        a: "Yes. Our milestone process includes previews at the clay render, look development, and rough cut stages.",
      },
      {
        q: "Do you include music or voiceovers?",
        // TODO: verify exact wording on live site (collapsed)
        a: "Yes. We offer music scoring, sound effects, and voiceover narration. These are priced separately in your proposal.",
      },
    ],
  },

  /* ================= LATEST BLOGS ================= */
  latest: {
    title: "Latest in Architectural Visualization",
    text: "Industry insights, technical deep-dives, and commercial guidance for architectural practices and developers.",
    button: { label: "Explore all blogs", href: "/insights" },
    items: [
      {
        tag: "Real Estate Marketing",
        date: "March 24, 2026",
        title: "How 4K Architectural Walkthroughs Accelerate Off-Plan Pre-Sales",
        text: "Explore how dynamic lighting, cinematic pacing, and realistic interior materials trigger emotional connection and convert prospective buyers.",
        image: "/service-1.jpg",
        href: "/insights",
      },
      {
        tag: "ArchViz Techniques",
        date: "March 12, 2026",
        title: "Cinematic Camera Paths: The Storytelling Secret Behind Award-Winning CGI",
        text: "Why smooth dolly pans, dramatic aerial flyovers, and interior transitions outshine standard architectural presentations.",
        image: "/service-3.jpg",
        href: "/insights",
      },
      {
        tag: "Visual Storytelling",
        date: "February 28, 2026",
        title: "The Emotional Impact of Soundscapes & Lighting in Architectural Storytelling",
        text: "How ambient sound design, time-of-day transitions, and high-fidelity texturing transform CAD files into unforgettable spatial experiences.",
        image: "/service-5.jpg",
        href: "/insights",
      },
    ],
  },

  /* ================= CTA ================= */
  cta: {
    title: "Ready to Bring Your Project to Life with\nStudio-Quality Architectural Walkthrough?",
    text: "Contact us today for a free consultation and a fixed-price quote within 24 hours.",
    button: { label: "Request Architectural Quote", href: "/contact" },
  },

  /* ================= RELATED ARTICLES ================= */
  insights: {
    tag: "Insights & Guides",
    title: "Related Architectural Walkthrough Articles & Case Studies",
    text: "Explore technical deep-dives, industry workflows, and project insights curated for Architectural Walkthrough.",
    articleSlugs: [
      "how-to-evaluate-an-architectural-cad-drafting-service-provider",
      "architectural-cad-drafting-services-pricing",
      "what-should-architectural-cad-drafting-services-deliver",
    ],
  },
};