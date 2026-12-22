import ActivityLog from "@/components/admin/ActivityLog";
import { requireMasterPage } from "@/lib/admin/access";

export const dynamic = "force-dynamic";

export default async function ActivityPage() {
  await requireMasterPage();
  return <ActivityLog />;
}
