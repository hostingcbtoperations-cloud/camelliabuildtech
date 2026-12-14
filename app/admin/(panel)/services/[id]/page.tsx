import { notFound } from "next/navigation";
import ServiceEditor, { type ServiceRowClient } from "@/components/admin/services/ServiceEditor";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { getServicePage } from "@/lib/content/services";

export default async function EditService({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();

  const { data, error } = await supabaseAdmin().from("services").select("*").eq("id", id).maybeSingle();
  if (error) throw new Error(error.message);
  if (!data) notFound();

  const row = data as ServiceRowClient;
  return <ServiceEditor key={row.id} initial={row} hasCodeFile={!!getServicePage(row.slug)} />;
}
