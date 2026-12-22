import UsersManager from "@/components/admin/UsersManager";
import { requireMasterPage } from "@/lib/admin/access";

export const dynamic = "force-dynamic";

export default async function UsersPage() {
  const me = await requireMasterPage();
  return <UsersManager meId={me.id} />;
}
