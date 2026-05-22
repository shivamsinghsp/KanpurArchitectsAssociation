import { getAds, toggleAdStatus, deleteAd } from "@/app/actions/adActions";
import Link from "next/link";
import Image from "next/image";
import { Plus, Edit2, Trash2, Megaphone } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function AdminAdsPage() {
  const ads = await getAds();

  async function handleToggleStatus(formData: FormData) {
    "use server";
    const id = formData.get("id") as string;
    const isActive = formData.get("isActive") === "true";
    await toggleAdStatus(id, !isActive); // toggle
  }

  async function handleDelete(formData: FormData) {
    "use server";
    const id = formData.get("id") as string;
    await deleteAd(id);
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-[28px] font-display text-charcoal tracking-wide mb-2 flex items-center gap-3">
            <Megaphone className="text-[#B78B5A]" size={28} />
            Ad Campaigns
          </h1>
          <p className="text-[13px] text-[#867C7D] font-medium">Manage sponsor advertisements across different pages.</p>
        </div>
        <Link 
          href="/admin/ads/new" 
          className="bg-charcoal hover:bg-[#2A2A2A] text-white px-6 py-3 rounded-full text-[12px] font-bold tracking-widest uppercase transition-colors flex items-center gap-2"
        >
          <Plus size={16} /> New Ad Campaign
        </Link>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-black/5 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-[#F5F3EE] border-b border-black/5 text-left text-[10px] font-bold tracking-[1.5px] uppercase text-[#867C7D]">
                <th className="px-8 py-5">Ad Preview</th>
                <th className="px-8 py-5">Headline & Brand</th>
                <th className="px-8 py-5">Placements</th>
                <th className="px-8 py-5">Status</th>
                <th className="px-8 py-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/5">
              {ads.map((ad: any) => (
                <tr key={ad.id} className="hover:bg-[#F9F8F6] transition-colors">
                  <td className="px-8 py-5">
                    <div className="relative w-32 h-16 rounded-lg overflow-hidden border border-black/10">
                      <Image src={ad.image} alt={ad.title} fill className="object-cover" />
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <p className="text-[14px] font-bold text-charcoal">{ad.title}</p>
                    <p className="text-[11px] font-medium text-[#B78B5A] tracking-wider uppercase mt-1">{ad.brand}</p>
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex flex-wrap gap-2">
                      {ad.placements.map((p: string) => (
                        <span key={p} className="bg-[#EAE5DF] text-[#7A7275] px-2.5 py-1 rounded-md text-[10px] font-bold tracking-wider uppercase">
                          {p}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <form action={handleToggleStatus}>
                      <input type="hidden" name="id" value={ad.id} />
                      <input type="hidden" name="isActive" value={ad.isActive.toString()} />
                      <button 
                        type="submit"
                        className={`px-3 py-1.5 rounded-full text-[10px] font-bold tracking-wider uppercase transition-colors ${
                          ad.isActive 
                            ? "bg-green-100 text-green-700 hover:bg-green-200" 
                            : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                        }`}
                      >
                        {ad.isActive ? "Active" : "Paused"}
                      </button>
                    </form>
                  </td>
                  <td className="px-8 py-5 text-right">
                    <div className="flex justify-end items-center gap-3">
                      <Link 
                        href={`/admin/ads/${ad.id}/edit`}
                        className="p-2 text-[#867C7D] hover:text-[#B78B5A] hover:bg-[#F5F0EB] rounded-lg transition-all"
                        title="Edit Ad"
                      >
                        <Edit2 size={16} />
                      </Link>
                      
                      <form action={handleDelete}>
                        <input type="hidden" name="id" value={ad.id} />
                        <button 
                          type="submit"
                          className="p-2 text-[#867C7D] hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                          title="Delete Ad"
                        >
                          <Trash2 size={16} />
                        </button>
                      </form>
                    </div>
                  </td>
                </tr>
              ))}
              
              {ads.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-8 py-12 text-center text-[#867C7D]">
                    <Megaphone className="mx-auto mb-4 opacity-20" size={48} />
                    <p className="text-[14px]">No ad campaigns found.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
