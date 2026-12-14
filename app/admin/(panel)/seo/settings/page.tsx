import SeoSettings from "@/components/admin/seo/SeoSettings";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { SITE_URL } from "@/lib/env";
import type { SiteSettings } from "@/lib/seo-shared";

export default async function AdminSeoSettings() {
  const { data, error } = await supabaseAdmin().from("site_settings").select("key,value");
  if (error && !/does not exist/.test(error.message)) throw new Error(error.message);

  const initial = Object.fromEntries(
    ((data ?? []) as { key: string; value: string | null }[]).map((r) => [r.key, r.value ?? ""]),
  ) as SiteSettings;

  return <SeoSettings initial={initial} siteUrlEnv={SITE_URL} />;
}
