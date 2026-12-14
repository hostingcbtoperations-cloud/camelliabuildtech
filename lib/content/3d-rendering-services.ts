import type { RenderingService } from "./types";
import { dummy } from "./helpers";

// NOTE: images dummy hain (picsum) — asli image URLs yahan daalo.
// "TODO" wali lines screenshot me dikh nahi rahi thi — live site ka exact text daal dena.
export const renderingServices: RenderingService = {
  template: "rendering",
  slug: "3d-rendering-services",
  seo: {
    title: "3D Rendering Services",
    description: "Photorealistic 3D exterior, interior, aerial and product rendering services that bring your project to life and win client approvals.",
  },
  hero: {
    title: "Bring Your Vision to Life with Expert 3D Rendering Services",
    subtitle:
      "No matter whether you're just dreaming about it or implementing your ideas into reality, our 3D rendering services will give you the realistic visualization of your project that will win over your clients right away.",
    image: dummy("render-hero-forest-house", 1920, 1100),
  },
  stats: [
    { value: "500", label: "Projects" },
    { value: "120", label: "Clients" },
    { value: "30", label: "Countries" },
    { value: "25", label: "CJI Team" },
  ],
  showcase: {
    title: "We create 3D renders that tell powerful stories and help you win more bids.",
    items: [
      { title: "3D Exterior Rendering", image: dummy("render-exterior", 640, 760) },
      { title: "3D Interior Rendering", image: dummy("render-interior", 640, 760) },
      { title: "3D Aerial & Site Rendering", image: dummy("render-aerial", 640, 760) },
      { title: "3D Product Rendering", image: dummy("render-product", 640, 760) },
      { title: "3D Virtual Staging", image: dummy("render-staging", 640, 760) },
    ],
  },
  why: {
    title: "Why work with us?",
    items: [
      {
        title: "Endless creative potential for bold ideas",
        text: "We bring artistry together with engineering expertise to give you total freedom in all aspects of design. Our renderings will bend to suit your vision in whatever style or phase of the process you need.",
        image: dummy("render-why-cabin", 1280, 1120),
        caption: "Camellia Buildtech • 3D Visualization Specialists",
      },
      {
        title: "Fast delivery. Clear process. No surprises",
        text: "A clear schedule from day one, structured review rounds and on-time delivery—so you always know where your project stands.", // TODO: exact text
        image: dummy("render-why-desert", 1280, 1120),
        caption: "Camellia Buildtech • 3D Visualization Specialists",
      },
      {
        title: "Global vision. Local insight",
        text: "We work with clients across 30+ countries and adapt every render to local architecture, materials and market expectations.", // TODO: exact text
        image: dummy("render-why-terrace", 1280, 1120),
        caption: "Camellia Buildtech • 3D Visualization Specialists",
      },
      {
        title: "Architectural expertise at our foundation",
        text: "Our team is built on architectural and engineering knowledge, so every render is technically accurate as well as beautiful.", // TODO: exact text
        image: dummy("render-why-villa", 1280, 1120),
        caption: "Camellia Buildtech • 3D Visualization Specialists",
      },
    ],
  },
  testimonials: {
    items: [
      {
        quote: "The level of detail and realism in their renders helped us secure funding and stakeholder buy-in instantly. It's not just visualization — it's storytelling.",
        authors: [
          { name: "Elena Marchetti", role: "Development Director", company: "Marchetti Group", avatar: dummy("avatar-elena-m", 96, 96) },
          { name: "Elena Rostova", role: "VP Real Estate Marketing", company: "Aura Development Group", avatar: dummy("avatar-elena-r", 96, 96) },
        ],
        image: dummy("render-testi-milan", 1260, 860),
        tag: "Commercial Tower • Milan, IT — Piazza Risorgimento",
        location: "Ultra-Luxury Waterfront • Miami, FL",
        project: "Solstice Bayfront Residences",
      },
      // TODO: slide 2 aur 3 — live site ke asli testimonials yahan add karo (same shape)
    ],
  },
  faq: {
    tag: "FAQ",
    title: "FAQ",
    text: "Quick answers to the most common questions about our 3D rendering services.",
    items: [
      {
        q: "What file formats do you support for 3D rendering projects?",
        a: "We accept most major 3D file formats including .SKP, .RVT, .DWG, .3DS, .OBJ, and .FBX. If you have a different format, just ask — we'll work with you to find a solution.",
      },
      // TODO: neeche ke answers live site se exact text se replace karo
      {
        q: "How long does a typical 3D rendering project take?",
        a: "Exterior renders usually take 5–10 working days, while complex interior and aerial projects take around 10–15 working days. We share a schedule at the start of every project.",
      },
      {
        q: "Can you match my existing architectural style?",
        a: "Yes. We tailor every render to your style—modern, neoclassical, industrial or anything else—using your reference images, mood boards and drawings.",
      },
      {
        q: "Do you offer revisions after the initial render?",
        a: "Yes. Revision rounds are built into our process, covering materials, lighting, camera angles and other changes after the first draft.",
      },
    ],
  },
  insights: {
    tag: "Rendering & Visualization Insights",
    title: "3D Rendering & CGI Insights",
    text: "Stay ahead with modern workflows, photorealistic architectural rendering techniques, and CGI trends.",
    articleSlugs: [
      "how-to-evaluate-an-architectural-cad-drafting-service-provider",
      "architectural-cad-drafting-services-pricing",
      "what-should-architectural-cad-drafting-services-deliver",
    ],
  },
  cta: {
    title: "Ready to Elevate Your Next\nProject with\n3D Rendering?",
    button: { label: "Request a Quote", href: "/contact" },
  },
};
