/* Image hosts — URL helpers taaki har jagah lamba URL na likhna pade */

const SITE_IMAGES = "https://brtcckwtdrjqgevtofwn.supabase.co/storage/v1/object/public/site-images";
const BLOG_COVERS = "https://wngtlpuhynuiuyrmmjdi.supabase.co/storage/v1/object/public/blogs/blog-covers";

export const siteImg = (path: string) => `${SITE_IMAGES}/${path}`;
export const blogImg = (file: string) => `${BLOG_COVERS}/${file}`;

export const LOGO = "/camellia-logo.webp";
export const EMBLEM = "https://www.camelliabuildtech.com/_next/image?url=%2Fimages%2Fcamellia-emblem-white.png&w=128&q=75";
export const FAVICON = "https://www.camelliabuildtech.com/_next/image?url=%2Fimages%2Fcamellia-emblem-white.png&w=32&q=75";
export const CTA_BRIDGE = "/cta-bridge-bg.webp";
