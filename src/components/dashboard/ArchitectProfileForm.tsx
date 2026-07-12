"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, UploadCloud, Loader2 } from 'lucide-react';
import { updateArchitectProfile } from '@/app/actions/architectActions';
import ImageCropperModal from '@/components/ui/ImageCropperModal';

export function ArchitectProfileForm({ architect }: { architect: any }) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [preview, setPreview] = useState<string | null>(architect.image || null);
  const [projectPreview, setProjectPreview] = useState<string | null>(architect.latestProjectImage || null);
  
  const [numChildren, setNumChildren] = useState<number>(architect.children?.length || 0);
  const [maritalStatus, setMaritalStatus] = useState<string>(architect.maritalStatus || "Single");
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
    setIsSubmitting(true);
    setErrorMsg("");
    setIsSuccess(false);

    const formData = new FormData(e.currentTarget);

    if (croppedImageFile) {
      formData.set("image", croppedImageFile);
    }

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

  const getDownloadUrl = (url: string) => {
    if (!url) return '';
    return `/api/download?url=${encodeURIComponent(url)}`;
  };

  const getPreviewUrl = (url: string) => {
    if (!url) return '';
    return `/document-preview?url=${encodeURIComponent(url)}`;
  };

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
              <div className="aspect-square w-full border-2 border-dashed border-[#867C7D]/20 rounded-2xl bg-[#F5F0EB]/50 flex flex-col items-center justify-center relative overflow-hidden group hover:bg-[#F5F0EB] transition-colors">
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
                <input type="file" name="image" accept="image/*" onChange={handleImageChange} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" />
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
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-2">Date of Birth *</label>
                  <input type="date" name="dateOfBirth" defaultValue={architect.dateOfBirth} required className="w-full px-4 py-3 bg-[#F5F0EB] border border-transparent rounded-xl text-charcoal focus:outline-none focus:border-[#867C7D]/30 transition-colors" />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-2">Status *</label>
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
                              defaultValue={architect.children?.[idx]?.name || architect.children?.[idx] || ""}
                              placeholder={`Child ${idx + 1} Name`} 
                              required
                              className="w-full px-4 py-3 bg-white border border-transparent rounded-xl text-charcoal focus:outline-none focus:border-[#867C7D]/30 transition-colors" 
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-medium text-[#867C7D] tracking-[1px] uppercase mb-1">Child {idx + 1} Date of Birth</label>
                            <input 
                              type="date" 
                              name="childrenBirthdates" 
                              defaultValue={architect.children?.[idx]?.birthdate || ""}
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
              <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-2">Office Location *</label>
              <input type="text" name="officeLocation" required defaultValue={architect.officeLocation} className="w-full px-4 py-3 bg-[#F5F0EB] border border-transparent rounded-xl text-charcoal focus:outline-none focus:border-[#867C7D]/30 transition-colors" />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-2">Residential Address</label>
              <input type="text" name="residentialAddress" defaultValue={architect.residentialAddress} className="w-full px-4 py-3 bg-[#F5F0EB] border border-transparent rounded-xl text-charcoal focus:outline-none focus:border-[#867C7D]/30 transition-colors" />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-2">Pincode *</label>
              <input type="text" name="pincode" required defaultValue={architect.pincode} placeholder="e.g. 208001" className="w-full px-4 py-3 bg-[#F5F0EB] border border-transparent rounded-xl text-charcoal focus:outline-none focus:border-[#867C7D]/30 transition-colors" />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-2">Employment Type *</label>
              <div className="grid grid-cols-2 gap-2 mt-2">
                {["Self", "Private", "Corporation", "Government"].map(type => (
                  <label key={type} className="flex items-center gap-2 cursor-pointer p-2 rounded-lg hover:bg-[#F5F0EB] transition-colors">
                    <input type="radio" name="employmentType" value={type} defaultChecked={architect.employmentType === type} required className="text-charcoal focus:ring-charcoal" />
                    <span className="text-sm">{type}</span>
                  </label>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-2">Name of Organization / Studio *</label>
              <input type="text" name="organizationName" required defaultValue={architect.organizationName || architect.studio} placeholder="e.g. Skyline Architecture" className="w-full px-4 py-3 bg-[#F5F0EB] border border-transparent rounded-xl text-charcoal focus:outline-none focus:border-[#867C7D]/30 transition-colors" />
            </div>
          </div>

          <hr className="border-[#867C7D]/10" />

          {/* Educational Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-2">University / Institute of Graduation *</label>
              <input type="text" name="university" required defaultValue={architect.university} placeholder="University Name" className="w-full px-4 py-3 bg-[#F5F0EB] border border-transparent rounded-xl text-charcoal focus:outline-none focus:border-[#867C7D]/30 transition-colors" />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-2">Year of Graduation *</label>
              <input type="text" name="graduationYear" required defaultValue={architect.graduationYear} placeholder="YYYY" className="w-full px-4 py-3 bg-[#F5F0EB] border border-transparent rounded-xl text-charcoal focus:outline-none focus:border-[#867C7D]/30 transition-colors" />
            </div>


          </div>

          <hr className="border-[#867C7D]/10" />

          {/* Secure Identity Documents */}
          <div>
            <h3 className="text-[14px] font-bold text-charcoal uppercase tracking-[1.5px] mb-6 flex items-center gap-2">
              Identity Verification
              <span className="bg-red-100 text-red-600 text-[9px] px-2 py-1 rounded-full tracking-widest font-bold">SECURE & PRIVATE</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 p-6 border border-red-100 bg-red-50/50 rounded-2xl">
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
                {architect.aadhar && architect.aadhar.startsWith('http') && (
                  <div className="flex items-center gap-2 mt-2 text-[10px] font-bold">
                    <span className="text-green-600">✓ Document Uploaded</span>
                    <span className="text-gray-300">|</span>
                    <a href={getPreviewUrl(architect.aadhar)} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline uppercase">Preview</a>
                    <span className="text-gray-300">|</span>
                    <a href={getDownloadUrl(architect.aadhar)} className="text-blue-600 hover:underline uppercase">Download</a>
                  </div>
                )}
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
                {architect.panCard && architect.panCard.startsWith('http') && (
                  <div className="flex items-center gap-2 mt-2 text-[10px] font-bold">
                    <span className="text-green-600">✓ Document Uploaded</span>
                    <span className="text-gray-300">|</span>
                    <a href={getPreviewUrl(architect.panCard)} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline uppercase">Preview</a>
                    <span className="text-gray-300">|</span>
                    <a href={getDownloadUrl(architect.panCard)} className="text-blue-600 hover:underline uppercase">Download</a>
                  </div>
                )}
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
                {architect.coaRegistration && architect.coaRegistration.startsWith('http') && (
                  <div className="flex items-center gap-2 mt-2 text-[10px] font-bold">
                    <span className="text-green-600">✓ Document Uploaded</span>
                    <span className="text-gray-300">|</span>
                    <a href={getPreviewUrl(architect.coaRegistration)} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline uppercase">Preview</a>
                    <span className="text-gray-300">|</span>
                    <a href={getDownloadUrl(architect.coaRegistration)} className="text-blue-600 hover:underline uppercase">Download</a>
                  </div>
                )}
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
                {architect.academicDegree && architect.academicDegree.startsWith('http') && (
                  <div className="flex items-center gap-2 mt-2 text-[10px] font-bold">
                    <span className="text-green-600">✓ Document Uploaded</span>
                    <span className="text-gray-300">|</span>
                    <a href={getPreviewUrl(architect.academicDegree)} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline uppercase">Preview</a>
                    <span className="text-gray-300">|</span>
                    <a href={getDownloadUrl(architect.academicDegree)} className="text-blue-600 hover:underline uppercase">Download</a>
                  </div>
                )}
              </div>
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
