import { getArchiveImages } from "@/app/actions/archiveActions";
import { AdminEventsNav } from "@/components/admin/AdminEventsNav";
import { ArchiveManager } from "@/components/admin/ArchiveManager";

export const dynamic = "force-dynamic";

export default async function ArchivesAdminPage() {
  const images = await getArchiveImages();

  return (
    <div>
      <AdminEventsNav />
      <ArchiveManager initialImages={images} />
    </div>
  );
}
