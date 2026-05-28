import { createFounder } from "@/app/actions/founderActions";
import Link from "next/link";
import { ArrowLeft, Save } from "lucide-react";
import ImageCropper from "@/components/admin/ImageCropper";

export default function NewFounderPage() {
  return (
    <div className="max-w-3xl mx-auto animate-in fade-in duration-500">
      <div className="flex items-center gap-4 mb-8">
        <Link href="/admin/founders" className="w-10 h-10 rounded-full bg-white border border-[#867C7D]/10 flex items-center justify-center text-[#867C7D] hover:bg-[#F5F0EB] transition-colors shadow-sm">
          <ArrowLeft size={18} />
        </Link>
        <div>
          <h1 className="font-display text-3xl text-charcoal uppercase tracking-wide">Add Founder</h1>
          <p className="text-[#867C7D] text-sm mt-1">Create a new founder or co-founder profile.</p>
        </div>
      </div>

      <div className="bg-white rounded-[24px] border border-[#867C7D]/10 shadow-sm p-8">
        <form action={createFounder} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-bold tracking-[1.5px] text-[#867C7D] uppercase">Full Name *</label>
              <input 
                name="name"
                required
                className="w-full bg-[#F5F0EB]/50 border border-[#867C7D]/10 rounded-xl px-4 py-3 text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-[#B78B5A]/50 transition-all"
                placeholder="e.g. John Doe"
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-[10px] font-bold tracking-[1.5px] text-[#867C7D] uppercase">Designation *</label>
              <input 
                name="designation"
                required
                className="w-full bg-[#F5F0EB]/50 border border-[#867C7D]/10 rounded-xl px-4 py-3 text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-[#B78B5A]/50 transition-all"
                placeholder="e.g. Founder, Co-Founder"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold tracking-[1.5px] text-[#867C7D] uppercase">Order Index</label>
              <input 
                name="order"
                type="number"
                defaultValue={0}
                className="w-full bg-[#F5F0EB]/50 border border-[#867C7D]/10 rounded-xl px-4 py-3 text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-[#B78B5A]/50 transition-all"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold tracking-[1.5px] text-[#867C7D] uppercase">Status</label>
              <div className="flex items-center gap-3 h-[46px]">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="radio" name="isActive" value="true" defaultChecked className="accent-[#B78B5A]" />
                  <span className="text-sm text-charcoal font-medium">Active</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer ml-4">
                  <input type="radio" name="isActive" value="false" className="accent-[#B78B5A]" />
                  <span className="text-sm text-[#867C7D]">Inactive</span>
                </label>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-bold tracking-[1.5px] text-[#867C7D] uppercase">LinkedIn URL</label>
              <input 
                name="linkedin"
                type="url"
                className="w-full bg-[#F5F0EB]/50 border border-[#867C7D]/10 rounded-xl px-4 py-3 text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-[#B78B5A]/50 transition-all"
                placeholder="https://linkedin.com/in/..."
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-[10px] font-bold tracking-[1.5px] text-[#867C7D] uppercase">Twitter URL</label>
              <input 
                name="twitter"
                type="url"
                className="w-full bg-[#F5F0EB]/50 border border-[#867C7D]/10 rounded-xl px-4 py-3 text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-[#B78B5A]/50 transition-all"
                placeholder="https://twitter.com/..."
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-bold tracking-[1.5px] text-[#867C7D] uppercase">Profile Image *</label>
            <ImageCropper aspectRatio={4/5} />
            <p className="text-[10px] text-[#867C7D] mt-1 italic">Image will be cropped to perfectly match the edge-to-edge layout on the homepage.</p>
          </div>

          <div className="pt-6 border-t border-[#867C7D]/10 flex justify-end">
            <button 
              type="submit"
              className="bg-charcoal text-white px-8 py-3 rounded-xl text-[11px] font-bold tracking-[1.5px] uppercase hover:bg-[#B78B5A] transition-colors flex items-center gap-2 shadow-lg shadow-black/5"
            >
              <Save size={16} /> Save Founder
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
