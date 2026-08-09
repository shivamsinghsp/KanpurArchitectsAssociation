import { getFoundingTeamSlots } from "@/app/actions/founderActions";
import { FoundingTeamManager } from "@/components/admin/FoundingTeamManager";

export const dynamic = "force-dynamic";

export default async function FoundersAdminPage() {
  const slots = await getFoundingTeamSlots();

  return <FoundingTeamManager initialSlots={slots} />;
}
