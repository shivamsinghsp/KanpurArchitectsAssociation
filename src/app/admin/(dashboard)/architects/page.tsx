import { connectToDatabase } from "@/lib/db";
import Architect from "@/models/Architect";
import Link from "next/link";
import { Plus, Edit, Trash2 } from "lucide-react";
import { DeleteArchitectButton } from "@/components/admin/DeleteArchitectButton";
import { resolveCoaNumber } from "@/lib/coa";
import { isExecutiveRole } from "@/lib/designations";

export const dynamic = "force-dynamic";

export default async function ArchitectsAdminPage() {
  await connectToDatabase();
  const architects = await Architect.find().sort({ createdAt: -1 }).lean();

  return (
    <div className="animate-in fade-in duration-500">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="font-display text-3xl text-charcoal uppercase tracking-wide">Members Directory</h1>
          <p className="text-[#867C7D] text-sm mt-1">Manage all architect profiles on the platform.</p>
        </div>
        <Link href="/admin/architects/new" className="bg-charcoal text-white px-6 py-3 rounded-xl text-[11px] font-bold tracking-[1.5px] uppercase hover:bg-[#867C7D] transition-colors flex items-center gap-2">
          <Plus size={16} /> Add Member
        </Link>
      </div>

      <div className="bg-white rounded-[24px] border border-[#867C7D]/10 shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#F5F0EB]/50 border-b border-[#867C7D]/10">
              <th className="p-4 pl-6 text-[10px] font-bold tracking-[1.5px] text-[#867C7D] uppercase">Profile</th>
              <th className="p-4 text-[10px] font-bold tracking-[1.5px] text-[#867C7D] uppercase">COA No.</th>
              <th className="p-4 text-[10px] font-bold tracking-[1.5px] text-[#867C7D] uppercase">Phone</th>
              <th className="p-4 text-[10px] font-bold tracking-[1.5px] text-[#867C7D] uppercase">Firm</th>
              <th className="p-4 text-[10px] font-bold tracking-[1.5px] text-[#867C7D] uppercase">Role</th>
              <th className="p-4 pr-6 text-[10px] font-bold tracking-[1.5px] text-[#867C7D] uppercase text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {architects.length === 0 ? (
              <tr>
                <td colSpan={6} className="p-10 text-center text-[#867C7D]">
                  No members found. Click &quot;Add Member&quot; to create one.
                </td>
              </tr>
            ) : (
              architects.map((arch) => (
                <tr key={arch._id.toString()} className="border-b border-[#867C7D]/5 hover:bg-[#F5F0EB]/30 transition-colors group">
                  <td className="p-4 pl-6">
                    <div className="flex items-center gap-3">
                      {arch.image ? (
                        <img src={arch.image} alt={arch.name} className="w-10 h-10 rounded-full object-cover" />
                      ) : (
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white text-xs font-bold ${arch.avatarColor}`}>
                          {arch.initials}
                        </div>
                      )}
                      <div>
                        <p className="text-sm font-bold text-charcoal">{arch.name}</p>
                        <p className="text-xs text-[#867C7D]">{arch.email || 'No email'}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 text-sm text-charcoal font-medium">{resolveCoaNumber(arch) || '—'}</td>
                  <td className="p-4 text-sm text-charcoal font-medium">{arch.phone?.trim() || '—'}</td>
                  <td className="p-4 text-sm text-charcoal font-medium">{arch.studio}</td>
                  <td className="p-4">
                    <span className={`inline-block whitespace-nowrap text-[10px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider border ${
                      isExecutiveRole(arch.role)
                        ? 'bg-[#B78B5A]/10 text-[#B78B5A] border-[#B78B5A]/20'
                        : 'bg-[#F5F0EB] text-[#867C7D] border-[#867C7D]/10'
                    }`}>
                      {arch.role}
                    </span>
                  </td>
                  <td className="p-4 pr-6 text-right">
                    <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Link href={`/admin/architects/${arch._id.toString()}/edit`} className="p-2 text-[#867C7D] hover:text-blue-600 bg-white border border-[#867C7D]/10 rounded-lg shadow-sm flex items-center justify-center">
                        <Edit size={14} />
                      </Link>
                      <DeleteArchitectButton id={arch._id.toString()} />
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
