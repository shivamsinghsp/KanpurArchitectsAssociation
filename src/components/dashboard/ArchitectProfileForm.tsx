"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, UploadCloud, Loader2 } from 'lucide-react';
import { updateArchitectProfile } from '@/app/actions/architectActions';

export function ArchitectProfileForm({ architect }: { architect: any }) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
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
    setIsSubmitting(true);
    setErrorMsg("");
    setIsSuccess(false);

    const formData = new FormData(e.currentTarget);

    try {
      const result = await updateArchitectProfile(formData);
      if (result.success) {
        setIsSuccess(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        setErrorMsg("Something went wrong updating your profile.");
      }
    } catch (err: any) {
      setErrorMsg(err.message || "Something went wrong.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const allTags = [
    "Residential", "Commercial", "Interior Design", "Landscape",
    "Urban Planning", "Restoration", "Industrial", "Institutional"
  ];
  
  const archTags = Array.isArray(architect.tags) ? architect.tags : [];
  const presetTagsUsed = allTags.filter(t => archTags.includes(t));
  const otherTags = archTags.filter((t: string) => !allTags.includes(t)).join(", ");

  return (
    <div className="bg-white rounded-[24px] shadow-sm border border-charcoal/5 p-8 md:p-12">
      {isSuccess && (
        <div className="mb-6 p-4 bg-green-50 text-green-700 rounded-xl text-sm font-medium border border-green-200">
          Your profile has been updated successfully!
        </div>
      )}
      {errorMsg && (
        <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-xl text-sm font-medium border border-red-100">
          {errorMsg}
        </div>
      )}
      
      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="flex flex-col gap-8">
          <div className="flex flex-col md:flex-row gap-8">
            <div className="w-full md:w-1/3 flex flex-col shrink-0">
              <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-2">Profile Image</label>
              <div className="aspect-[4/5] w-full border-2 border-dashed border-[#867C7D]/20 rounded-2xl bg-[#F5F0EB]/50 flex flex-col items-center justify-center relative overflow-hidden group hover:bg-[#F5F0EB] transition-colors">
                {preview ? (
                  <div className="absolute inset-0 w-full h-full">
                    <img src={preview} alt="Preview" className="w-full h-full object-cover" />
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
                  </div>
                )}
                <input type="file" name="image" accept="image/*" onChange={handleImageChange} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
              </div>
            </div>

            <div className="w-full md:w-2/3 space-y-6">
              <div>
                <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-2">Full Name *</label>
                <input type="text" name="name" required defaultValue={architect.name} className="w-full px-4 py-3 bg-[#F5F0EB] border border-transparent rounded-xl text-charcoal focus:outline-none focus:border-[#867C7D]/30 transition-colors" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-2">Email Address</label>
                  <input type="email" disabled defaultValue={architect.email} className="w-full px-4 py-3 bg-gray-100 border border-transparent rounded-xl text-gray-500 cursor-not-allowed" />
                  <p className="text-[10px] text-gray-400 mt-1">Email cannot be changed.</p>
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-2">Phone Number *</label>
                  <input type="text" name="phone" required defaultValue={architect.phone} className="w-full px-4 py-3 bg-[#F5F0EB] border border-transparent rounded-xl text-charcoal focus:outline-none focus:border-[#867C7D]/30 transition-colors" />
                </div>
              </div>
              <div>
                <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-2">Firm / Studio Name *</label>
                <input type="text" name="studio" required defaultValue={architect.studio} className="w-full px-4 py-3 bg-[#F5F0EB] border border-transparent rounded-xl text-charcoal focus:outline-none focus:border-[#867C7D]/30 transition-colors" />
              </div>
            </div>
          </div>

          <hr className="border-[#867C7D]/10" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-2">COA Registration No. *</label>
              <input type="text" name="coaRegistration" required defaultValue={architect.coaRegistration} className="w-full px-4 py-3 bg-[#F5F0EB] border border-transparent rounded-xl text-charcoal focus:outline-none focus:border-[#867C7D]/30 transition-colors" />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-2">Office Location *</label>
              <input type="text" name="officeLocation" required defaultValue={architect.officeLocation} className="w-full px-4 py-3 bg-[#F5F0EB] border border-transparent rounded-xl text-charcoal focus:outline-none focus:border-[#867C7D]/30 transition-colors" />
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
                {allTags.map(tag => (
                  <label key={tag} className="flex items-center gap-3 p-3 rounded-xl border border-[#867C7D]/20 hover:border-charcoal cursor-pointer bg-[#F5F0EB]/50 hover:bg-[#F5F0EB] transition-colors group">
                    <input type="checkbox" name="tags" value={tag} defaultChecked={presetTagsUsed.includes(tag)} className="w-4 h-4 text-charcoal bg-white border-gray-300 rounded focus:ring-charcoal" />
                    <span className="text-sm font-medium text-charcoal group-hover:text-black">{tag}</span>
                  </label>
                ))}
              </div>
              <input type="text" name="tags" defaultValue={otherTags} placeholder="Other specializations (comma separated)" className="w-full px-4 py-3 bg-[#F5F0EB] border border-transparent rounded-xl text-charcoal focus:outline-none focus:border-[#867C7D]/30 transition-colors" />
            </div>

            <div className="md:col-span-2">
              <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-2">Brief Professional Summary</label>
              <textarea name="quote" rows={4} defaultValue={architect.quote} className="w-full px-4 py-3 bg-[#F5F0EB] border border-transparent rounded-xl text-charcoal focus:outline-none focus:border-[#867C7D]/30 transition-colors resize-none"></textarea>
            </div>
          </div>

          <hr className="border-[#867C7D]/10" />

          <div>
            <h3 className="text-[14px] font-bold text-charcoal uppercase tracking-[1.5px] mb-6">Latest Featured Project</h3>
            <div className="flex flex-col md:flex-row gap-8">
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
                    </div>
                  )}
                  <input type="file" name="latestProjectImage" accept="image/*" onChange={handleProjectImageChange} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
                </div>
              </div>

              <div className="w-full md:w-2/3 space-y-6 flex flex-col justify-center">
                <div>
                  <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-2">Latest Project Name</label>
                  <input type="text" name="latestProjectName" defaultValue={architect.latestProjectName} placeholder="e.g. Skyline Residency" className="w-full px-4 py-3 bg-[#F5F0EB] border border-transparent rounded-xl text-charcoal focus:outline-none focus:border-[#867C7D]/30 transition-colors" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-charcoal/5 flex justify-end">
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full md:w-auto bg-charcoal hover:bg-[#2A2A2A] disabled:bg-[#867C7D] transition-colors rounded-full px-12 py-[18px] text-[12px] font-bold tracking-[0.2em] uppercase text-white flex items-center justify-center gap-3 shadow-md hover:shadow-lg"
          >
            {isSubmitting ? (
              <><Loader2 size={16} className="animate-spin" /> Saving...</>
            ) : (
              <>Save Changes <Send size={16} className="text-[#B78B5A]" /></>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
