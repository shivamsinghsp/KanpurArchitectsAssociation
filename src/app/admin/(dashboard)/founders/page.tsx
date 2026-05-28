import { connectToDatabase } from "@/lib/db";
import Founder from "@/models/Founder";
import Link from "next/link";
import { Plus, Edit, Star } from "lucide-react";
import { DeleteFounderButton } from "@/components/admin/DeleteFounderButton";

export const dynamic = "force-dynamic";

export default async function FoundersAdminPage() {
  await connectToDatabase();
  const founders = await Founder.find().sort({ order: 1 }).lean();

  return (
    <div className="animate-in fade-in duration-500">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="font-display text-3xl text-charcoal uppercase tracking-wide">Founders Management</h1>
          <p className="text-[#867C7D] text-sm mt-1">Manage the Founder and Co-founder section.</p>
        </div>
        <Link href="/admin/founders/new" className="bg-charcoal text-white px-6 py-3 rounded-xl text-[11px] font-bold tracking-[1.5px] uppercase hover:bg-[#867C7D] transition-colors flex items-center gap-2">
          <Plus size={16} /> Add Founder
        </Link>
      </div>

      <div className="bg-white rounded-[24px] border border-[#867C7D]/10 shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#F5F0EB]/50 border-b border-[#867C7D]/10">
              <th className="p-4 pl-6 text-[10px] font-bold tracking-[1.5px] text-[#867C7D] uppercase">Profile</th>
              <th className="p-4 text-[10px] font-bold tracking-[1.5px] text-[#867C7D] uppercase">Designation</th>
              <th className="p-4 text-[10px] font-bold tracking-[1.5px] text-[#867C7D] uppercase">Order</th>
              <th className="p-4 text-[10px] font-bold tracking-[1.5px] text-[#867C7D] uppercase">Status</th>
              <th className="p-4 pr-6 text-[10px] font-bold tracking-[1.5px] text-[#867C7D] uppercase text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {founders.length === 0 ? (
              <tr>
                <td colSpan={5} className="p-10 text-center text-[#867C7D]">
                  No founders found. Click "Add Founder" to create one.
                </td>
              </tr>
            ) : (
              founders.map((founder: any) => (
                <tr key={founder._id.toString()} className="border-b border-[#867C7D]/5 hover:bg-[#F5F0EB]/30 transition-colors group">
                  <td className="p-4 pl-6">
                    <div className="flex items-center gap-3">
                      {founder.image ? (
                        <img src={founder.image} alt={founder.name} className="w-12 h-12 rounded-full object-cover border border-black/5" />
                      ) : (
                        <div className="w-12 h-12 rounded-full bg-[#F5F0EB] flex items-center justify-center text-[#867C7D]">
                          <Star size={16} />
                        </div>
                      )}
                      <div>
                        <p className="text-sm font-bold text-charcoal">{founder.name}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="bg-[#F5F0EB] text-[#867C7D] text-[10px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider border border-[#867C7D]/10">
                      {founder.designation}
                    </span>
                  </td>
                  <td className="p-4">
                    <p className="text-sm text-charcoal font-medium">{founder.order}</p>
                  </td>
                  <td className="p-4">
                    {founder.isActive ? (
                      <span className="text-green-600 bg-green-50 px-2 py-1 rounded text-xs font-bold uppercase">Active</span>
                    ) : (
                      <span className="text-red-600 bg-red-50 px-2 py-1 rounded text-xs font-bold uppercase">Inactive</span>
                    )}
                  </td>
                  <td className="p-4 pr-6 text-right">
                    <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Link href={`/admin/founders/${founder._id.toString()}/edit`} className="p-2 text-[#867C7D] hover:text-blue-600 bg-white border border-[#867C7D]/10 rounded-lg shadow-sm flex items-center justify-center">
                        <Edit size={14} />
                      </Link>
                      <DeleteFounderButton id={founder._id.toString()} />
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
