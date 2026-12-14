import PostEditor from "@/components/admin/PostEditor";
import { getBlogCategories } from "@/lib/admin/queries";
import { SITE_URL } from "@/lib/env";

export default async function NewPost() {
  const categories = await getBlogCategories().catch(() => []);
  return <PostEditor categories={categories} siteUrl={SITE_URL} />;
}
