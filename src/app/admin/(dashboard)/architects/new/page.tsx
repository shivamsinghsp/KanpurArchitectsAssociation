"use client";

import React, { useState } from "react";
import { UploadCloud, ArrowLeft, Loader2, ChevronDown } from "lucide-react";
import Link from "next/link";
import { createArchitect } from "@/app/actions/architectActions";
import ImageCropperModal from "@/components/ui/ImageCropperModal";
import { ACTIVE_DESIGNATIONS, DEFAULT_DESIGNATION } from "@/lib/designations";

export default function AddArchitectPage() {
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [preview, setPreview] = useState<string | null>(null);
  const [projectPreview, setProjectPreview] = useState<string | null>(null);
  const [maritalStatus, setMaritalStatus] = useState<string>("Single");
  const [numChildren, setNumChildren] = useState<number>(0);

  // Document file names
  const [aadharFileName, setAadharFileName] = useState<string | null>(null);
  const [panCardFileName, setPanCardFileName] = useState<string | null>(null);
  const [academicDegreeFileName, setAcademicDegreeFileName] = useState<string | null>(null);
  const [coaFileName, setCoaFileName] = useState<string | null>(null);
  const [uncroppedImageSrc, setUncroppedImageSrc] = useState<string | null>(null);
  const [croppedImageFile, setCroppedImageFile] = useState<File | null>(null);

  const [formValues, setFormValues] = useState({
    name: "",
    organizationName: "",
    university: "",
    graduationYear: "",
    coaNumber: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormValues({
      ...formValues,
      [e.target.name]: e.target.value,
    });
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setUncroppedImageSrc(url);
      e.target.value = "";
    }
  };

  const handleCropComplete = (croppedFile: File, croppedImageUrl: string) => {
    setCroppedImageFile(croppedFile);
    setPreview(croppedImageUrl);
    setUncroppedImageSrc(null);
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
    setErrorMsg("");
    const formData = new FormData(e.currentTarget);

    const coaNumber = String(formData.get("coaNumber") || "").trim();
    if (!coaNumber) {
      setLoading(false);
      setErrorMsg("COA No. is required.");
      return;
    }
    
    if (croppedImageFile) {
      formData.set("image", croppedImageFile);
    }
    
    try {
      await createArchitect(formData);
    } catch (error) {
      if ((error as Error).message === "NEXT_REDIRECT") throw error;
      console.error(error);
      setLoading(false);
      const msg = (error as Error).message || "";
      setErrorMsg(
        msg.includes("COA") || msg.includes("upload") || msg.includes("Body exceeded")
          ? msg
          : "Failed to create member. If you attached several PDFs, try uploading fewer/smaller files, then edit to add the rest."
      );
    }
  };

  // Get initials for the avatar
  const getInitials = (name: string) => {
    if (!name) return "AR";
    const cleaned = name.replace(/^Ar\.\s*/i, "");
    const parts = cleaned.trim().split(/\s+/);
    if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
    return cleaned.substring(0, 2).toUpperCase();
  };

  return (
    <div className="animate-in fade-in duration-500 pb-20">
      <div className="mb-8 flex items-center gap-4">
        <Link href="/admin/architects" className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-[#867C7D] hover:text-charcoal hover:shadow-md transition-all border border-[#867C7D]/10">
          <ArrowLeft size={18} />
        </Link>
        <div>
          <h1 className="font-display text-3xl text-charcoal uppercase tracking-wide">Add New Member</h1>
          <p className="text-[#867C7D] text-sm">Fill in the details — see a live card preview on the right.</p>
        </div>
      </div>

      {errorMsg && (
        <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-xl text-sm font-medium border border-red-100">
          {errorMsg}
        </div>
      )}

      <div className="flex flex-col xl:flex-row gap-8 items-start">
        {/* ======= LEFT: Form ======= */}
        <div className="w-full xl:w-[60%] 2xl:w-2/3">
          <form onSubmit={handleSubmit} className="bg-white rounded-[24px] border border-[#867C7D]/10 shadow-sm p-8">

            {/* Profile Image + Basic Info */}
            <div className="flex flex-col md:flex-row gap-8 mb-10 items-start">
              <div className="w-full md:w-1/3 flex flex-col shrink-0">
                <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-2">Profile Image *</label>
                <div className="aspect-square w-full border-2 border-dashed border-[#867C7D]/20 rounded-2xl bg-[#F5F0EB]/50 flex flex-col items-center justify-center relative overflow-hidden group hover:bg-[#F5F0EB] transition-colors">
                  <input type="file" name="image" accept="image/*" onChange={handleImageChange} required={!croppedImageFile && !preview} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" />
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
                      <p className="text-xs font-bold text-charcoal tracking-wide">UPLOAD</p>
                      <p className="text-[10px] text-[#867C7D] mt-1">1:1 Square</p>
                    </div>
                  )}
                </div>
              </div>

              <div className="w-full md:w-2/3">
                <h2 className="text-lg font-display text-charcoal mb-5 border-b pb-3 uppercase tracking-wide">Basic Details</h2>
                <div className="space-y-5">
                  <div>
                    <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-2">Name *</label>
                    <input type="text" name="name" required placeholder="Full Name" value={formValues.name} onChange={handleInputChange} className="w-full px-4 py-3 bg-[#F5F0EB] border border-transparent rounded-xl text-charcoal focus:outline-none focus:border-[#867C7D]/30 transition-colors" />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-2">Email *</label>
                    <input type="email" name="email" required placeholder="Email Address" className="w-full px-4 py-3 bg-[#F5F0EB] border border-transparent rounded-xl text-charcoal focus:outline-none focus:border-[#867C7D]/30 transition-colors" />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-2">Mob. No. *</label>
                    <input type="text" name="phone" required placeholder="Mobile Number" className="w-full px-4 py-3 bg-[#F5F0EB] border border-transparent rounded-xl text-charcoal focus:outline-none focus:border-[#867C7D]/30 transition-colors" />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-2">COA No. *</label>
                    <input type="text" name="coaNumber" required placeholder="e.g. CA/2021/12345" value={formValues.coaNumber} onChange={handleInputChange} className="w-full px-4 py-3 bg-[#F5F0EB] border border-transparent rounded-xl text-charcoal focus:outline-none focus:border-[#867C7D]/30 transition-colors" />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-2">Designation / Association Role</label>
                    <div className="relative">
                      <select
                        name="role"
                        defaultValue={DEFAULT_DESIGNATION}
                        className="w-full px-4 py-3 bg-[#F5F0EB] border border-transparent rounded-xl text-charcoal focus:outline-none focus:border-[#867C7D]/30 transition-colors appearance-none cursor-pointer pr-10"
                      >
                        {ACTIVE_DESIGNATIONS.map((d) => (
                          <option key={d.value} value={d.value}>
                            {d.label}
                          </option>
                        ))}
                      </select>
                      <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#867C7D] pointer-events-none" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <hr className="border-[#867C7D]/10 mb-8" />

            {/* Additional Details */}
            <h2 className="text-lg font-display text-charcoal mb-5 border-b pb-3 uppercase tracking-wide">Registration Details</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="md:col-span-2">
                <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-2">Address (Off.)</label>
                <input type="text" name="officeLocation" placeholder="Office Address" className="w-full px-4 py-3 bg-[#F5F0EB] border border-transparent rounded-xl text-charcoal focus:outline-none focus:border-[#867C7D]/30 transition-colors" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-2">Google Maps Location (Optional)</label>
                <input type="url" name="googleMapsUrl" placeholder="https://maps.app.goo.gl/..." className="w-full px-4 py-3 bg-[#F5F0EB] border border-transparent rounded-xl text-charcoal focus:outline-none focus:border-[#867C7D]/30 transition-colors" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-2">Address (Resi.)</label>
                <input type="text" name="residentialAddress" placeholder="Residential Address" className="w-full px-4 py-3 bg-[#F5F0EB] border border-transparent rounded-xl text-charcoal focus:outline-none focus:border-[#867C7D]/30 transition-colors" />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-2">University / Institute</label>
                <input type="text" name="university" placeholder="University Name" value={formValues.university} onChange={handleInputChange} className="w-full px-4 py-3 bg-[#F5F0EB] border border-transparent rounded-xl text-charcoal focus:outline-none focus:border-[#867C7D]/30 transition-colors" />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-2">Year of Graduation</label>
                <input type="text" name="graduationYear" placeholder="YYYY" value={formValues.graduationYear} onChange={handleInputChange} className="w-full px-4 py-3 bg-[#F5F0EB] border border-transparent rounded-xl text-charcoal focus:outline-none focus:border-[#867C7D]/30 transition-colors" />
              </div>


              <div className="md:col-span-2">
                <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-3">Employment</label>
                <div className="flex flex-wrap gap-6">
                  {["Self", "Private", "Corporation", "Government"].map((type) => (
                    <label key={type} className="flex items-center gap-2 cursor-pointer">
                      <input type="radio" name="employmentType" value={type} className="w-4 h-4 accent-charcoal" />
                      <span className="text-sm text-charcoal">{type}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="md:col-span-2">
                <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-2">Name of Organization / Studio</label>
                <input type="text" name="organizationName" placeholder="Organization / Studio Name" value={formValues.organizationName} onChange={handleInputChange} className="w-full px-4 py-3 bg-[#F5F0EB] border border-transparent rounded-xl text-charcoal focus:outline-none focus:border-[#867C7D]/30 transition-colors" />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-2">DOB</label>
                <input type="date" name="dateOfBirth" className="w-full px-4 py-3 bg-[#F5F0EB] border border-transparent rounded-xl text-charcoal focus:outline-none focus:border-[#867C7D]/30 transition-colors" />
              </div>

              <div className="md:col-span-2 flex flex-col md:flex-row gap-6">
                <div className="w-full md:w-1/3">
                  <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-3">Status</label>
                  <div className="flex gap-6 h-12 items-center">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="radio" name="maritalStatus" value="Single" checked={maritalStatus === "Single"} onChange={(e) => setMaritalStatus(e.target.value)} className="w-4 h-4 accent-charcoal" />
                      <span className="text-sm text-charcoal">Single</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="radio" name="maritalStatus" value="Married" checked={maritalStatus === "Married"} onChange={(e) => setMaritalStatus(e.target.value)} className="w-4 h-4 accent-charcoal" />
                      <span className="text-sm text-charcoal">Married</span>
                    </label>
                  </div>
                </div>
                {maritalStatus === "Married" && (
                  <div className="w-full md:w-2/3">
                    <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-2">Marriage Anniversary</label>
                    <input type="date" name="marriageAnniversary" className="w-full px-4 py-3 bg-[#F5F0EB] border border-transparent rounded-xl text-charcoal focus:outline-none focus:border-[#867C7D]/30 transition-colors" />
                  </div>
                )}
              </div>

              {maritalStatus === "Married" && (
                <>
                  <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-2">DOB &quot;Spouse&quot;</label>
                      <input type="date" name="spouseBirthdate" className="w-full px-4 py-3 bg-[#F5F0EB] border border-transparent rounded-xl text-charcoal focus:outline-none focus:border-[#867C7D]/30 transition-colors" />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-2">Number of Children</label>
                      <input 
                        type="number" 
                        min="0" 
                        max="10" 
                        value={numChildren} 
                        onChange={(e) => setNumChildren(parseInt(e.target.value) || 0)} 
                        className="w-full px-4 py-3 bg-[#F5F0EB] border border-transparent rounded-xl text-charcoal focus:outline-none focus:border-[#867C7D]/30 transition-colors" 
                      />
                    </div>
                  </div>
                  
                  {numChildren > 0 && (
                    <div className="md:col-span-2 mt-4">
                      <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-3">Child Date of Birth</label>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {Array.from({ length: numChildren }).map((_, idx) => (
                          <div key={idx} className="flex flex-col gap-2 bg-[#F5F0EB]/50 p-3 rounded-xl border border-[#867C7D]/10">
                            <label className="block text-[10px] font-medium text-[#867C7D] tracking-[1px] uppercase">Child {idx + 1} DOB</label>
                            <input type="date" name="childrenBirthdates" className="w-full px-3 py-2 bg-white border border-transparent rounded-lg text-charcoal text-sm focus:outline-none focus:border-[#867C7D]/30 transition-colors" />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>

            <hr className="border-[#867C7D]/10 mb-8" />

            {/* Secure Identity Documents */}
            <h2 className="text-lg font-display text-charcoal mb-5 border-b pb-3 uppercase tracking-wide flex items-center gap-3">
              Identity Verification
              <span className="bg-red-100 text-red-600 text-[9px] px-2 py-1 rounded-full tracking-widest font-bold">SECURE & PRIVATE</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              <div>
                <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-2">Aadhar Document</label>
                <div className="relative w-full px-4 py-3 bg-[#F5F0EB] border border-transparent rounded-xl text-charcoal focus-within:border-[#867C7D]/30 transition-colors flex items-center justify-between overflow-hidden group">
                  <span className="text-sm truncate text-[#867C7D] pr-4">{aadharFileName || "Upload PDF/Image"}</span>
                  <UploadCloud size={18} className="text-[#867C7D] group-hover:scale-110 transition-transform shrink-0" />
                  <input 
                    type="file" 
                    name="aadhar" 
                    accept="image/*,application/pdf"
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" 
                    onChange={(e) => setAadharFileName(e.target.files?.[0]?.name || null)}
                  />
                </div>
              </div>
              <div>
                <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-2">PAN Card Document</label>
                <div className="relative w-full px-4 py-3 bg-[#F5F0EB] border border-transparent rounded-xl text-charcoal focus-within:border-[#867C7D]/30 transition-colors flex items-center justify-between overflow-hidden group">
                  <span className="text-sm truncate text-[#867C7D] pr-4">{panCardFileName || "Upload PDF/Image"}</span>
                  <UploadCloud size={18} className="text-[#867C7D] group-hover:scale-110 transition-transform shrink-0" />
                  <input 
                    type="file" 
                    name="panCard" 
                    accept="image/*,application/pdf"
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" 
                    onChange={(e) => setPanCardFileName(e.target.files?.[0]?.name || null)}
                  />
                </div>
              </div>
              <div>
                <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-2">Academic Degree Document</label>
                <div className="relative w-full px-4 py-3 bg-[#F5F0EB] border border-transparent rounded-xl text-charcoal focus-within:border-[#867C7D]/30 transition-colors flex items-center justify-between overflow-hidden group">
                  <span className="text-sm truncate text-[#867C7D] pr-4">{academicDegreeFileName || "Upload PDF/Image"}</span>
                  <UploadCloud size={18} className="text-[#867C7D] group-hover:scale-110 transition-transform shrink-0" />
                  <input 
                    type="file" 
                    name="academicDegree" 
                    accept="image/*,application/pdf"
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" 
                    onChange={(e) => setAcademicDegreeFileName(e.target.files?.[0]?.name || null)}
                  />
                </div>
              </div>
              <div className="md:col-span-2">
                <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-2">COA Registration Document</label>
                <div className="relative w-full px-4 py-3 bg-[#F5F0EB] border border-transparent rounded-xl text-charcoal focus-within:border-[#867C7D]/30 transition-colors flex items-center justify-between overflow-hidden group">
                  <span className="text-sm truncate text-[#867C7D] pr-4">{coaFileName || "Upload PDF/Image"}</span>
                  <UploadCloud size={18} className="text-[#867C7D] group-hover:scale-110 transition-transform shrink-0" />
                  <input 
                    type="file" 
                    name="coaRegistration" 
                    accept="image/*,application/pdf"
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" 
                    onChange={(e) => setCoaFileName(e.target.files?.[0]?.name || null)}
                  />
                </div>
              </div>
            </div>

            <hr className="border-[#867C7D]/10 mb-8" />

            {/* Latest Project */}
            <h2 className="text-lg font-display text-charcoal mb-5 border-b pb-3 uppercase tracking-wide">Latest Project</h2>
            <div className="mb-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                  <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-2">Latest Project Name</label>
                  <input type="text" name="latestProjectName" placeholder="e.g. Skyline Residency" className="w-full px-4 py-3 bg-[#F5F0EB] border border-transparent rounded-xl text-charcoal focus:outline-none focus:border-[#867C7D]/30 transition-colors" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-2">Latest Project Image</label>
                  <div className="aspect-[16/9] w-full border-2 border-dashed border-[#867C7D]/20 rounded-2xl bg-[#F5F0EB]/50 flex flex-col items-center justify-center relative overflow-hidden group hover:bg-[#F5F0EB] transition-colors">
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
                        <p className="text-[10px] text-[#867C7D]">Landscape PNG/JPG</p>
                      </div>
                    )}
                    <input type="file" name="latestProjectImage" accept="image/*" onChange={handleProjectImageChange} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-[#867C7D]/10 flex justify-end">
              <button
                type="submit"
                disabled={loading}
                className="bg-charcoal text-white px-10 py-4 rounded-xl text-[12px] font-bold tracking-[1.5px] uppercase hover:bg-[#867C7D] transition-all disabled:opacity-50 flex items-center gap-3 shadow-md hover:shadow-lg"
              >
                {loading ? <><Loader2 size={16} className="animate-spin" /> Saving Member...</> : "Save Member Profile"}
              </button>
            </div>
          </form>
        </div>

        {/* ======= RIGHT: Live Membership Card Preview ======= */}
        <div className="w-full xl:w-[40%] 2xl:w-1/3 xl:sticky xl:top-6">
          <div className="bg-[#F5F3EE] rounded-[24px] border border-[#867C7D]/10 shadow-sm p-6 md:p-8">
            <p className="text-[#B78B5A] text-[10px] font-bold tracking-[2px] uppercase mb-3">Live Preview</p>
            <h3 className="font-display text-xl text-charcoal uppercase tracking-wide mb-6">Membership Card</h3>

            {/* ===== Exact same card as ArchitectGrid.tsx / VisionaryArchitects.tsx ===== */}
            <div className="bg-white rounded-[20px] overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 flex flex-col border border-black/5 w-full">

              {/* Cover Image */}
              <div className="h-[220px] w-full relative bg-charcoal flex items-center justify-center overflow-hidden">
                {preview ? (
                  <img src={preview} alt={formValues.name || "Preview"} className="w-full h-full object-cover object-top" />
                ) : (
                  <>
                    <div className="absolute w-[40%] h-[60%] bg-black/20 bottom-0 left-[20%]"></div>
                    <div className="absolute w-[30%] h-[100%] bg-black/10 right-[15%]"></div>
                  </>
                )}
              </div>

              {/* Content area */}
              <div className="p-8 pt-10 relative flex flex-col flex-grow bg-white">
                {/* Avatar overlapping cover */}
                <div className="absolute -top-[24px] left-8 w-[48px] h-[48px] rounded-full bg-charcoal border-[3px] border-white flex items-center justify-center text-white font-display text-sm z-10 shadow-sm">
                  {getInitials(formValues.name)}
                </div>

                <div className="mb-4">
                  <h3 className="text-charcoal font-display text-[20px] tracking-wide mb-[2px] uppercase">
                    {formValues.name || "Architect Name"}
                  </h3>
                  <p className="text-[#B78B5A] text-[9px] tracking-[1.5px] uppercase font-bold">
                    {formValues.organizationName || "Studio / Organization"}
                  </p>
                </div>

                {/* Stats */}
                <div className="flex justify-around items-center mb-8 border-t border-[rgba(0,0,0,0.04)] pt-6 mt-auto">
                  <div className="flex flex-col items-center text-center max-w-[50%]">
                    <span className="text-charcoal text-[11px] font-bold truncate w-full" title={formValues.university || "N/A"}>
                      {formValues.university || "N/A"}
                    </span>
                    <span className="text-[#A0A0A0] text-[9px] font-semibold uppercase tracking-[1px] mt-1">University</span>
                  </div>
                  <div className="flex flex-col items-center text-center max-w-[50%]">
                    <span className="text-charcoal text-[11px] font-bold truncate w-full" title={formValues.coaNumber || "COA No."}>
                      {formValues.coaNumber || "—"}
                    </span>
                    <span className="text-[#A0A0A0] text-[9px] font-semibold uppercase tracking-[1px] mt-1">COA No.</span>
                  </div>
                </div>

                {/* Action Button (disabled preview) */}
                <div className="w-full mt-auto block bg-[#F5F3EE] text-[#B78B5A] text-[10px] font-bold tracking-[1.5px] uppercase py-[12px] rounded-[8px] text-center">
                  View Profile &rarr;
                </div>
              </div>
            </div>

            <p className="text-[10px] text-[#867C7D] text-center mt-6 leading-relaxed">
              This is the exact card that will appear on the <strong>Home Page</strong> (Visionary Architects) and the <strong>Our Members</strong> directory. Fill in the form to see it update live.
            </p>
          </div>
        </div>
      </div>
      
      {uncroppedImageSrc && (
        <ImageCropperModal
          imageSrc={uncroppedImageSrc}
          onClose={() => setUncroppedImageSrc(null)}
          onCropComplete={handleCropComplete}
          aspect={1}
        />
      )}
    </div>
  );
}
