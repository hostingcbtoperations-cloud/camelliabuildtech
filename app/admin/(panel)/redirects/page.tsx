import RedirectsManager from "@/components/admin/redirects/RedirectsManager";
import { supabaseAdmin } from "@/lib/supabase/admin";
import type { RedirectRow } from "@/lib/redirects";

export const dynamic = "force-dynamic";

export default async function RedirectsPage() {
  const { data, error } = await supabaseAdmin()
    .from("redirects")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw new Error(error.message);

  return <RedirectsManager initial={(data ?? []) as RedirectRow[]} />;
}
