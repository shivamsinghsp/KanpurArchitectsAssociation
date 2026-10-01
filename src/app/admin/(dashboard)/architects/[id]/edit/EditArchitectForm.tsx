"use client";

import React, { useState } from "react";
import { UploadCloud, ArrowLeft, Loader2, ChevronDown } from "lucide-react";
import Link from "next/link";
import { updateArchitect } from "@/app/actions/architectActions";
import ImageCropperModal from "@/components/ui/ImageCropperModal";
import type { VerificationDocumentType } from "@/lib/verificationDocuments";
import { ACTIVE_DESIGNATIONS, DEFAULT_DESIGNATION } from "@/lib/designations";

type ArchitectChild = string | { name?: string; birthdate?: string };

type StoredVerificationDoc = {
  fileId: string;
  filename: string;
  mimeType: string;
  size: number;
  uploadedAt: string;
};

type ArchitectFormData = {
  _id: string;
  name?: string;
  email?: string;
  phone?: string;
  dateOfBirth?: string;
  coaNumber?: string;
  marriageAnniversary?: string;
  spouseBirthdate?: string;
  children?: ArchitectChild[];
  officeLocation?: string;
  googleMapsUrl?: string;
  residentialAddress?: string;
  pincode?: string;
  employmentType?: string;
  organizationName?: string;
  studio?: string;
  university?: string;
  graduationYear?: string;
  verificationDocuments?: Partial<Record<VerificationDocumentType, StoredVerificationDoc>>;
  latestProjectName?: string;
  image?: string | null;
  latestProjectImage?: string | null;
  maritalStatus?: string;
  tags?: string[];
  role?: string;
};

export default function EditArchitectForm({ architect }: { architect: ArchitectFormData }) {
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [preview, setPreview] = useState<string | null>(architect.image || null);
  const [projectPreview, setProjectPreview] = useState<string | null>(architect.latestProjectImage || null);
  const [numChildren, setNumChildren] = useState<number>(architect.children?.length || 0);
  const [maritalStatus, setMaritalStatus] = useState<string>(architect.maritalStatus || "Single");
  const [docs] = useState(architect.verificationDocuments || {});

  // Document file names (pending local selection before save)
  const [aadharFileName, setAadharFileName] = useState<string | null>(null);
  const [panCardFileName, setPanCardFileName] = useState<string | null>(null);
  const [academicDegreeFileName, setAcademicDegreeFileName] = useState<string | null>(null);
  const [coaFileName, setCoaFileName] = useState<string | null>(null);

  // Cropper states
  const [uncroppedImageSrc, setUncroppedImageSrc] = useState<string | null>(null);
  const [croppedImageFile, setCroppedImageFile] = useState<File | null>(null);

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

    if (croppedImageFile) {
      formData.set("image", croppedImageFile);
    }

    try {
      await updateArchitect(architect._id, formData);
    } catch (error) {
      if ((error as Error).message === "NEXT_REDIRECT") throw error;
      
      console.error(error);
      setLoading(false);
      const msg = (error as Error).message || "";
      setErrorMsg(
        msg.includes("COA") || msg.includes("upload") || msg.includes("File") || msg.includes("Body exceeded")
          ? msg
          : "Failed to update member. If you attached several PDFs, try smaller files or upload one document at a time."
      );
    }
  };

  const hasTag = (tag: string) => architect.tags?.includes(tag);

  const getPreviewUrl = (fileId: string) =>
    `/document-preview?architectId=${encodeURIComponent(architect._id)}&fileId=${encodeURIComponent(fileId)}`;

  const getDownloadUrl = (fileId: string) =>
    `/api/admin/architects/${architect._id}/documents/${fileId}/download`;

  const renderDocStatus = (type: VerificationDocumentType, pendingName: string | null) => {
    const stored = docs[type];
    if (stored?.fileId) {
      return (
        <div className="flex flex-wrap items-center gap-2 mt-2 text-[10px] font-bold">
          <span className="text-green-600">✓ Document Uploaded</span>
          <span className="text-gray-300">|</span>
          <a href={getPreviewUrl(stored.fileId)} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline uppercase">Preview</a>
          <span className="text-gray-300">|</span>
          <a href={getDownloadUrl(stored.fileId)} className="text-blue-600 hover:underline uppercase">Download</a>
          {pendingName && (
            <span className="text-[#B78B5A] font-medium normal-case tracking-normal">New file selected — save to replace</span>
          )}
        </div>
      );
    }
    if (pendingName) {
      return (
        <p className="text-[10px] text-[#B78B5A] mt-2 font-medium">
          Selected: {pendingName} — click Save Changes to upload
        </p>
      );
    }
    return (
      <p className="text-[10px] text-amber-700 mt-2 font-medium">
        No document on file — upload a PDF/image and save.
      </p>
    );
  };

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

      {errorMsg && (
        <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-xl text-sm font-medium border border-red-100">
          {errorMsg}
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-white rounded-[24px] border border-[#867C7D]/10 shadow-sm p-8 max-w-4xl">
        <div className="flex flex-col gap-8">
          {/* Top Section: Image + Basic Info */}
          <div className="flex flex-col md:flex-row gap-8">
            {/* Image Upload - 1/3 width */}
            <div className="w-full md:w-1/3 flex flex-col shrink-0">
              <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-2">Profile Image</label>
              <div className="aspect-square w-full border-2 border-dashed border-[#867C7D]/20 rounded-2xl bg-[#F5F0EB]/50 flex flex-col items-center justify-center relative overflow-hidden group hover:bg-[#F5F0EB] transition-colors">
                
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
                    <p className="text-xs font-bold text-charcoal tracking-wide">UPLOAD</p>
                    <p className="text-[10px] text-[#867C7D] mt-1">1:1 Square</p>
                  </div>
                )}
                
                <input 
                  type="file" 
                  name="image" 
                  accept="image/*"
                  onChange={handleImageChange}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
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

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-2">Date of Birth</label>
                  <input type="date" name="dateOfBirth" defaultValue={architect.dateOfBirth} className="w-full px-4 py-3 bg-[#F5F0EB] border border-transparent rounded-xl text-charcoal focus:outline-none focus:border-[#867C7D]/30 transition-colors" />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-2">Status</label>
                  <div className="flex gap-4 items-center h-full pt-1">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="radio" name="maritalStatus" value="Single" checked={maritalStatus === "Single"} onChange={() => setMaritalStatus("Single")} className="text-charcoal focus:ring-charcoal" />
                      <span className="text-sm">Single</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="radio" name="maritalStatus" value="Married" checked={maritalStatus === "Married"} onChange={() => setMaritalStatus("Married")} className="text-charcoal focus:ring-charcoal" />
                      <span className="text-sm">Married</span>
                    </label>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-2">COA No. *</label>
                <input type="text" name="coaNumber" required defaultValue={architect.coaNumber} placeholder="e.g. CA/2021/12345" className="w-full px-4 py-3 bg-[#F5F0EB] border border-transparent rounded-xl text-charcoal focus:outline-none focus:border-[#867C7D]/30 transition-colors" />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-2">Designation / Association Role</label>
                <div className="relative">
                  <select
                    name="role"
                    defaultValue={architect.role || DEFAULT_DESIGNATION}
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

          <hr className="border-[#867C7D]/10" />

          {/* Family & Personal Details */}
          {maritalStatus === "Married" && (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-2">Marriage Anniversary</label>
                  <input type="date" name="marriageAnniversary" defaultValue={architect.marriageAnniversary} className="w-full px-4 py-3 bg-[#F5F0EB] border border-transparent rounded-xl text-charcoal focus:outline-none focus:border-[#867C7D]/30 transition-colors" />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-2">Spouse Date of Birth</label>
                  <input type="date" name="spouseBirthdate" defaultValue={architect.spouseBirthdate} className="w-full px-4 py-3 bg-[#F5F0EB] border border-transparent rounded-xl text-charcoal focus:outline-none focus:border-[#867C7D]/30 transition-colors" />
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
                
                {numChildren > 0 && (
                  <div className="md:col-span-2">
                    <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-3">Children Details</label>
                    <div className="space-y-4">
                      {Array.from({ length: numChildren }).map((_, idx) => (
                        <div key={idx} className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-[#F5F0EB]/40 rounded-xl border border-[#867C7D]/10">
                          <div>
                            <label className="block text-[10px] font-medium text-[#867C7D] tracking-[1px] uppercase mb-1">Child {idx + 1} Name</label>
                            <input 
                              type="text" 
                              name="childrenNames" 
                              defaultValue={
                                typeof architect.children?.[idx] === 'string'
                                  ? architect.children[idx]
                                  : architect.children?.[idx]?.name || ""
                              }
                              placeholder={`Child ${idx + 1} Name`} 
                              className="w-full px-4 py-3 bg-white border border-transparent rounded-xl text-charcoal focus:outline-none focus:border-[#867C7D]/30 transition-colors" 
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-medium text-[#867C7D] tracking-[1px] uppercase mb-1">Child {idx + 1} Date of Birth</label>
                            <input 
                              type="date" 
                              name="childrenBirthdates" 
                              defaultValue={
                                typeof architect.children?.[idx] === 'string'
                                  ? ""
                                  : architect.children?.[idx]?.birthdate || ""
                              }
                              className="w-full px-4 py-3 bg-white border border-transparent rounded-xl text-charcoal focus:outline-none focus:border-[#867C7D]/30 transition-colors" 
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              <hr className="border-[#867C7D]/10" />
            </>
          )}

          {/* Employment & Address Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-2">Office Location</label>
              <input type="text" name="officeLocation" defaultValue={architect.officeLocation} placeholder="e.g. Swaroop Nagar, Kanpur" className="w-full px-4 py-3 bg-[#F5F0EB] border border-transparent rounded-xl text-charcoal focus:outline-none focus:border-[#867C7D]/30 transition-colors" />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-2">Google Maps Location (Optional)</label>
              <input type="url" name="googleMapsUrl" defaultValue={architect.googleMapsUrl} placeholder="https://maps.app.goo.gl/..." className="w-full px-4 py-3 bg-[#F5F0EB] border border-transparent rounded-xl text-charcoal focus:outline-none focus:border-[#867C7D]/30 transition-colors" />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-2">Residential Address</label>
              <input type="text" name="residentialAddress" defaultValue={architect.residentialAddress} placeholder="Residential Address" className="w-full px-4 py-3 bg-[#F5F0EB] border border-transparent rounded-xl text-charcoal focus:outline-none focus:border-[#867C7D]/30 transition-colors" />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-2">Pincode</label>
              <input type="text" name="pincode" defaultValue={architect.pincode} placeholder="e.g. 208001" className="w-full px-4 py-3 bg-[#F5F0EB] border border-transparent rounded-xl text-charcoal focus:outline-none focus:border-[#867C7D]/30 transition-colors" />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-2">Employment Type</label>
              <div className="grid grid-cols-2 gap-2 mt-2">
                {["Self", "Private", "Corporation", "Government"].map(type => (
                  <label key={type} className="flex items-center gap-2 cursor-pointer p-2 rounded-lg hover:bg-[#F5F0EB] transition-colors">
                    <input type="radio" name="employmentType" value={type} defaultChecked={architect.employmentType === type} className="text-charcoal focus:ring-charcoal" />
                    <span className="text-sm">{type}</span>
                  </label>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-2">Name of Organization / Studio</label>
              <input type="text" name="organizationName" defaultValue={architect.organizationName || architect.studio} placeholder="e.g. Skyline Architecture" className="w-full px-4 py-3 bg-[#F5F0EB] border border-transparent rounded-xl text-charcoal focus:outline-none focus:border-[#867C7D]/30 transition-colors" />
            </div>
          </div>

          <hr className="border-[#867C7D]/10" />

          {/* Educational Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-2">University / Institute of Graduation</label>
              <input type="text" name="university" defaultValue={architect.university} placeholder="University Name" className="w-full px-4 py-3 bg-[#F5F0EB] border border-transparent rounded-xl text-charcoal focus:outline-none focus:border-[#867C7D]/30 transition-colors" />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-2">Year of Graduation</label>
              <input type="text" name="graduationYear" defaultValue={architect.graduationYear} placeholder="YYYY" className="w-full px-4 py-3 bg-[#F5F0EB] border border-transparent rounded-xl text-charcoal focus:outline-none focus:border-[#867C7D]/30 transition-colors" />
            </div>

          </div>

          <hr className="border-[#867C7D]/10" />

          {/* Secure Identity Documents (Admin Only) */}
          <div>
            <h3 className="text-[14px] font-bold text-red-800 uppercase tracking-[1.5px] mb-2 flex items-center gap-2">
              Identity Verification
              <span className="bg-red-100 text-red-600 text-[9px] px-2 py-1 rounded-full tracking-widest font-bold">ADMIN ONLY</span>
            </h3>
            <p className="text-sm text-[#867C7D] mb-6">These details are highly sensitive. Members cannot edit these from their dashboard.</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6 border border-red-100 bg-red-50/50 rounded-2xl">
              <div>
                <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-2">Aadhar Document</label>
                <div className="relative w-full px-4 py-3 bg-white border border-[#867C7D]/10 rounded-xl text-charcoal focus-within:border-[#867C7D]/30 transition-colors flex items-center justify-between overflow-hidden group">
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
                {renderDocStatus("aadhar", aadharFileName)}
              </div>
              <div>
                <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-2">PAN Card Document</label>
                <div className="relative w-full px-4 py-3 bg-white border border-[#867C7D]/10 rounded-xl text-charcoal focus-within:border-[#867C7D]/30 transition-colors flex items-center justify-between overflow-hidden group">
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
                {renderDocStatus("panCard", panCardFileName)}
              </div>
              <div>
                <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-2">COA Registration Document</label>
                <div className="relative w-full px-4 py-3 bg-white border border-[#867C7D]/10 rounded-xl text-charcoal focus-within:border-[#867C7D]/30 transition-colors flex items-center justify-between overflow-hidden group">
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
                {renderDocStatus("coaRegistration", coaFileName)}
              </div>
              
              <div>
                <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-2">Academic Degree Document</label>
                <div className="relative w-full px-4 py-3 bg-white border border-[#867C7D]/10 rounded-xl text-charcoal focus-within:border-[#867C7D]/30 transition-colors flex items-center justify-between overflow-hidden group">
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
                {renderDocStatus("academicDegree", academicDegreeFileName)}
              </div>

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
                  This project will be prominently featured next to the member&apos;s profile card on the members directory page. Providing a high-quality landscape image is recommended.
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
