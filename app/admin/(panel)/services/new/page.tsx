import NewServiceForm from "@/components/admin/services/NewServiceForm";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { allServiceLinks } from "@/lib/content/site";
import { getServicePage } from "@/lib/content/services";

// /admin/services/new?copy=<slug>
export default async function NewService({ searchParams }: { searchParams: Promise<{ copy?: string }> }) {
  const { copy } = await searchParams;

  // pages you can copy the design from: DB services + .ts pages not imported yet
  const { data } = await supabaseAdmin()
    .from("services")
    .select("slug,label,template")
    .neq("status", "archived")
    .order("label");
  const options = new Map<string, { slug: string; label: string; template: string }>();
  for (const r of (data ?? []) as { slug: string; label: string; template: string }[]) options.set(r.slug, r);
  for (const l of allServiceLinks) {
    const slug = l.href.replace("/services/", "");
    const page = getServicePage(slug);
    if (page && !options.has(slug)) options.set(slug, { slug, label: l.label, template: String(page.template) });
  }

  return <NewServiceForm options={[...options.values()]} copy={copy} />;
}
