import LeadsTable from "@/components/admin/LeadsTable";
import { PageHeader } from "@/components/admin/ui";

export default function AdminLeads() {
  return (
    <>
      <PageHeader title="Leads" desc="Every submission from the Contact and Project Inquiry forms." />
      <LeadsTable />
    </>
  );
}
