import { getLeadershipProfiles } from "@/app/actions/leadershipActions";
import { LeadershipCmsManager } from "@/components/admin/LeadershipCmsManager";

export const dynamic = "force-dynamic";

export default async function AdminCMSPage() {
  const profiles = await getLeadershipProfiles();
  return <LeadershipCmsManager initialProfiles={profiles} />;
}
