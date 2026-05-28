"use client";

import React, { useState } from "react";
import { UploadCloud, ArrowLeft, Loader2 } from "lucide-react";
import Link from "next/link";
import { updateArchitect } from "@/app/actions/architectActions";

export default function EditArchitectForm({ architect }: { architect: any }) {
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState<string | null>(architect.image || null);
  const [projectPreview, setProjectPreview] = useState<string | null>(architect.latestProjectImage || null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setPreview(url);
    }
  };

  const handleProjectImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setProjectPreview(url);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    try {
      await updateArchitect(architect._id, formData);
    } catch (error) {
      // Redirects internally throw errors that we should ignore
      if ((error as Error).message === "NEXT_REDIRECT") throw error;
      
      console.error(error);
      setLoading(false);
      alert("Failed to update member");
    }
  };

  const hasTag = (tag: string) => architect.tags?.includes(tag);

  return (
    <div className="animate-in fade-in duration-500 pb-20">
      <div className="mb-8 flex items-center gap-4">
        <Link href="/admin/architects" className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-[#867C7D] hover:text-charcoal hover:shadow-md transition-all border border-[#867C7D]/10">
          <ArrowLeft size={18} />
        </Link>
        <div>
          <h1 className="font-display text-3xl text-charcoal uppercase tracking-wide">Edit Member</h1>
          <p className="text-[#867C7D] text-sm">Update the architect profile details.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-[24px] border border-[#867C7D]/10 shadow-sm p-8 max-w-4xl">
        <div className="flex flex-col gap-8">
          {/* Top Section: Image + Basic Info */}
          <div className="flex flex-col md:flex-row gap-8">
            {/* Image Upload - 1/3 width */}
            <div className="w-full md:w-1/3 flex flex-col shrink-0">
              <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-2">Profile Image</label>
              <div className="aspect-[4/5] w-full border-2 border-dashed border-[#867C7D]/20 rounded-2xl bg-[#F5F0EB]/50 flex flex-col items-center justify-center relative overflow-hidden group hover:bg-[#F5F0EB] transition-colors">
                
                {preview ? (
                  <div className="absolute inset-0 w-full h-full">
                    <img src={preview} alt="Preview" className="w-full h-full object-cover object-top" />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <p className="text-white font-bold tracking-widest text-sm uppercase">Change</p>
                    </div>
                  </div>
                ) : (
                  <div className="text-center p-6">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-[#867C7D] mx-auto mb-3 shadow-sm group-hover:scale-110 transition-transform">
                      <UploadCloud size={20} />
                    </div>
                    <p className="font-medium text-[13px] text-charcoal mb-1">Upload Photo</p>
                    <p className="text-[10px] text-[#867C7D]">PNG, JPG up to 5MB</p>
                  </div>
                )}
                
                <input 
                  type="file" 
                  name="image" 
                  accept="image/*"
                  onChange={handleImageChange}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
              </div>
            </div>

            {/* Basic Info - 2/3 width */}
            <div className="w-full md:w-2/3 space-y-6">
              <div>
                <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-2">Full Name *</label>
                <input type="text" name="name" defaultValue={architect.name} required placeholder="Ar. First Last" className="w-full px-4 py-3 bg-[#F5F0EB] border border-transparent rounded-xl text-charcoal focus:outline-none focus:border-[#867C7D]/30 transition-colors" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-2">Email Address</label>
                  <input type="email" name="email" defaultValue={architect.email} placeholder="hello@example.com" className="w-full px-4 py-3 bg-[#F5F0EB] border border-transparent rounded-xl text-charcoal focus:outline-none focus:border-[#867C7D]/30 transition-colors" />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-2">Phone Number</label>
                  <input type="text" name="phone" defaultValue={architect.phone} placeholder="+91 98765 43210" className="w-full px-4 py-3 bg-[#F5F0EB] border border-transparent rounded-xl text-charcoal focus:outline-none focus:border-[#867C7D]/30 transition-colors" />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-2">Firm / Studio Name *</label>
                <input type="text" name="studio" defaultValue={architect.studio} required placeholder="Your Studio Name" className="w-full px-4 py-3 bg-[#F5F0EB] border border-transparent rounded-xl text-charcoal focus:outline-none focus:border-[#867C7D]/30 transition-colors" />
              </div>
            </div>
          </div>

          <hr className="border-[#867C7D]/10" />

          {/* Bottom Section: Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-2">COA Registration No.</label>
              <input type="text" name="coaRegistration" defaultValue={architect.coaRegistration} placeholder="CA/YYYY/XXXXX" className="w-full px-4 py-3 bg-[#F5F0EB] border border-transparent rounded-xl text-charcoal focus:outline-none focus:border-[#867C7D]/30 transition-colors" />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-2">Office Location</label>
              <input type="text" name="officeLocation" defaultValue={architect.officeLocation} placeholder="e.g. Swaroop Nagar, Kanpur" className="w-full px-4 py-3 bg-[#F5F0EB] border border-transparent rounded-xl text-charcoal focus:outline-none focus:border-[#867C7D]/30 transition-colors" />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-2">Experience (Years)</label>
              <input type="number" name="experience" defaultValue={architect.experience || 0} className="w-full px-4 py-3 bg-[#F5F0EB] border border-transparent rounded-xl text-charcoal focus:outline-none focus:border-[#867C7D]/30 transition-colors" />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-2">Projects Completed</label>
              <input type="number" name="projects" defaultValue={architect.projects || 0} className="w-full px-4 py-3 bg-[#F5F0EB] border border-transparent rounded-xl text-charcoal focus:outline-none focus:border-[#867C7D]/30 transition-colors" />
            </div>
            
            <div className="md:col-span-2">
              <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-3">Areas of Expertise</label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
                {[
                  "Residential", "Commercial", "Interior Design", "Landscape",
                  "Urban Planning", "Restoration", "Industrial", "Institutional"
                ].map(tag => (
                  <label key={tag} className="flex items-center gap-3 p-3 rounded-xl border border-[#867C7D]/20 hover:border-charcoal cursor-pointer bg-[#F5F0EB]/50 hover:bg-[#F5F0EB] transition-colors group">
                    <input type="checkbox" name="tags" value={tag} defaultChecked={hasTag(tag)} className="w-4 h-4 text-charcoal bg-white border-gray-300 rounded focus:ring-charcoal" />
                    <span className="text-sm font-medium text-charcoal group-hover:text-black">{tag}</span>
                  </label>
                ))}
              </div>
              <input type="text" name="tags" defaultValue={architect.tags?.filter((t: string) => ![
                  "Residential", "Commercial", "Interior Design", "Landscape",
                  "Urban Planning", "Restoration", "Industrial", "Institutional"
                ].includes(t)).join(", ")} placeholder="Other specializations (e.g. Sustainable Design, Vastu)" className="w-full px-4 py-3 bg-[#F5F0EB] border border-transparent rounded-xl text-charcoal focus:outline-none focus:border-[#867C7D]/30 transition-colors" />
            </div>

            <div className="md:col-span-2">
              <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-2">Brief Professional Summary</label>
              <textarea name="quote" rows={4} defaultValue={architect.quote} placeholder="Tell us a bit about your expertise..." className="w-full px-4 py-3 bg-[#F5F0EB] border border-transparent rounded-xl text-charcoal focus:outline-none focus:border-[#867C7D]/30 transition-colors resize-none"></textarea>
            </div>
          </div>

          <hr className="border-[#867C7D]/10" />

          {/* Latest Project Section */}
          <div>
            <h3 className="text-[14px] font-bold text-charcoal uppercase tracking-[1.5px] mb-6">Latest Featured Project</h3>
            <div className="flex flex-col md:flex-row gap-8">
              {/* Project Image Upload - 1/3 width */}
              <div className="w-full md:w-1/3 flex flex-col shrink-0">
                <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-2">Project Image</label>
                <div className="aspect-[4/3] w-full border-2 border-dashed border-[#867C7D]/20 rounded-2xl bg-[#F5F0EB]/50 flex flex-col items-center justify-center relative overflow-hidden group hover:bg-[#F5F0EB] transition-colors">
                  
                  {projectPreview ? (
                    <div className="absolute inset-0 w-full h-full">
                      <img src={projectPreview} alt="Project Preview" className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <p className="text-white font-bold tracking-widest text-sm uppercase">Change</p>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center p-6">
                      <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-[#867C7D] mx-auto mb-3 shadow-sm group-hover:scale-110 transition-transform">
                        <UploadCloud size={20} />
                      </div>
                      <p className="font-medium text-[13px] text-charcoal mb-1">Upload Project Photo</p>
                      <p className="text-[10px] text-[#867C7D]">PNG, JPG up to 5MB</p>
                    </div>
                  )}
                  
                  <input 
                    type="file" 
                    name="latestProjectImage" 
                    accept="image/*"
                    onChange={handleProjectImageChange}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                </div>
              </div>

              {/* Project Info - 2/3 width */}
              <div className="w-full md:w-2/3 space-y-6 flex flex-col justify-center">
                <div>
                  <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-2">Latest Project Name</label>
                  <input type="text" name="latestProjectName" defaultValue={architect.latestProjectName} placeholder="e.g. Skyline Residency" className="w-full px-4 py-3 bg-[#F5F0EB] border border-transparent rounded-xl text-charcoal focus:outline-none focus:border-[#867C7D]/30 transition-colors" />
                </div>
                <p className="text-sm text-[#867C7D] leading-relaxed">
                  This project will be prominently featured next to the member's profile card on the members directory page. Providing a high-quality landscape image is recommended.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#867C7D]/10 flex justify-end">
          <button 
            type="submit" 
            disabled={loading}
            className="bg-charcoal text-white px-10 py-4 rounded-xl text-[12px] font-bold tracking-[1.5px] uppercase hover:bg-[#867C7D] transition-all disabled:opacity-50 flex items-center gap-3 shadow-md hover:shadow-lg"
          >
            {loading ? <><Loader2 size={16} className="animate-spin" /> Saving Updates...</> : "Save Member Profile"}
          </button>
        </div>
      </form>
    </div>
  );
}
