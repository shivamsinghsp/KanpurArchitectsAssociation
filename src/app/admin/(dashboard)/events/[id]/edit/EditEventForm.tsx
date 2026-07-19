"use client";

import React, { useState } from "react";
import { UploadCloud, ArrowLeft, Loader2, Plus, Trash2, Image as ImageIcon, ChevronLeft, ChevronRight, X } from "lucide-react";
import Link from "next/link";
import { updateEvent } from "@/app/actions/eventActions";
import imageCompression from 'browser-image-compression';

type ScheduleItem = { time: string; activity: string };
type EventFormData = {
  _id: string;
  title?: string;
  category?: string;
  organizer?: string;
  date?: string | Date;
  time?: string;
  venue?: string;
  description?: string;
  coverImage?: string;
  gallery?: string[];
  schedule?: ScheduleItem[];
};

export default function EditEventForm({ eventData }: { eventData: EventFormData }) {
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [coverPreview, setCoverPreview] = useState<string | null>(eventData.coverImage || null);
  
  const initialGallery = Array.isArray(eventData.gallery) ? eventData.gallery : [];
  const [existingGallery, setExistingGallery] = useState<string[]>(initialGallery);
  const [newFiles, setNewFiles] = useState<{ file: File; url: string }[]>([]);
  
  const [schedule, setSchedule] = useState<{ id: string; time: string; activity: string }[]>(() =>
    (Array.isArray(eventData.schedule) ? eventData.schedule : []).map((item, index) => ({
      ...item,
      id: `schedule-${index}`,
    }))
  );

  const handleCoverChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setCoverPreview(url);
    }
  };

  const handleGalleryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length > 0) {
      const newItems = files.map(file => ({ file, url: URL.createObjectURL(file) }));
      setNewFiles(prev => [...prev, ...newItems]);
    }
    // reset input
    e.target.value = '';
  };

  const removeExistingImage = (index: number) => {
    setExistingGallery(prev => prev.filter((_, i) => i !== index));
  };

  const removeNewFile = (index: number) => {
    setNewFiles(prev => prev.filter((_, i) => i !== index));
  };

  const moveExisting = (index: number, direction: 'up' | 'down') => {
    if (direction === 'up' && index > 0) {
      setExistingGallery(prev => {
        const copy = [...prev];
        [copy[index - 1], copy[index]] = [copy[index], copy[index - 1]];
        return copy;
      });
    } else if (direction === 'down' && index < existingGallery.length - 1) {
      setExistingGallery(prev => {
        const copy = [...prev];
        [copy[index + 1], copy[index]] = [copy[index], copy[index + 1]];
        return copy;
      });
    }
  };

  const addScheduleItem = () => {
    setSchedule([...schedule, { id: Math.random().toString(36).substring(7), time: "", activity: "" }]);
  };

  const updateScheduleItem = (index: number, field: "time" | "activity", value: string) => {
    const newSchedule = [...schedule];
    newSchedule[index][field] = value;
    setSchedule(newSchedule);
  };

  const removeScheduleItem = (index: number) => {
    setSchedule(schedule.filter((_, i) => i !== index));
  };

  const moveScheduleItem = (index: number, direction: 'up' | 'down') => {
    if (direction === 'up' && index > 0) {
      setSchedule(prev => {
        const copy = [...prev];
        [copy[index - 1], copy[index]] = [copy[index], copy[index - 1]];
        return copy;
      });
    } else if (direction === 'down' && index < schedule.length - 1) {
      setSchedule(prev => {
        const copy = [...prev];
        [copy[index + 1], copy[index]] = [copy[index], copy[index + 1]];
        return copy;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");
    const formData = new FormData(e.currentTarget);
    const scheduleToSave = schedule
      .filter(s => s.time.trim() !== "" && s.activity.trim() !== "")
      .map(({ id, ...rest }) => rest);
    formData.append("schedule", JSON.stringify(scheduleToSave));
    formData.append("existingGallery", JSON.stringify(existingGallery));
    
    // Clear the original gallery file input as we handle it manually
    formData.delete("gallery");
    
    // Compress new gallery files
    for (const item of newFiles) {
      try {
        const compressedFile = await imageCompression(item.file, {
          maxSizeMB: 0.8,
          maxWidthOrHeight: 1920,
          useWebWorker: true
        });
        formData.append("gallery", compressedFile);
      } catch (error) {
        console.error("Gallery compression error:", error);
        formData.append("gallery", item.file); // Fallback
      }
    }

    // Compress cover image if it exists in the form
    const coverImageFile = formData.get("coverImage") as File;
    if (coverImageFile && coverImageFile.size > 0) {
      try {
        const compressedCover = await imageCompression(coverImageFile, {
          maxSizeMB: 0.8,
          maxWidthOrHeight: 1920,
          useWebWorker: true
        });
        formData.set("coverImage", compressedCover);
      } catch (error) {
        console.error("Cover compression error:", error);
      }
    }

    try {
      await updateEvent(eventData._id, formData);
    } catch (error) {
      if ((error as Error).message === "NEXT_REDIRECT") throw error;
      console.error(error);
      setLoading(false);
      setErrorMsg(`Failed to update event: ${(error as Error).message}`);
    }
  };

  return (
    <div className="animate-in fade-in duration-500 pb-20">
      <div className="mb-8 flex items-center gap-4">
        <Link href="/admin/events" className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-[#867C7D] hover:text-charcoal hover:shadow-md transition-all border border-[#867C7D]/10">
          <ArrowLeft size={18} />
        </Link>
        <div>
          <h1 className="font-display text-3xl text-charcoal uppercase tracking-wide">Edit Event</h1>
          <p className="text-[#867C7D] text-sm">Update event details, banner, and schedule.</p>
        </div>
      </div>

      {errorMsg && (
        <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-xl text-sm font-medium border border-red-100">
          {errorMsg}
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-white rounded-[24px] border border-[#867C7D]/10 shadow-sm p-8 max-w-5xl mx-auto">
        <div className="flex flex-col gap-10">
          
          {/* Banner Upload Section */}
          <div>
            <div className="flex justify-between items-end mb-4">
               <div>
                  <h2 className="text-[14px] font-bold text-charcoal tracking-[1.5px] uppercase">Event Banner Image</h2>
                  <p className="text-[11px] text-[#867C7D] mt-1">This will be shown exactly like this wide banner on the public events page.</p>
               </div>
            </div>
            
            <div className="h-[160px] w-full border-2 border-dashed border-[#867C7D]/20 rounded-2xl bg-[#F5F0EB]/50 flex flex-col items-center justify-center relative overflow-hidden group hover:bg-[#F5F0EB] transition-colors">
              {coverPreview ? (
                <div className="absolute inset-0 w-full h-full">
                  <img src={coverPreview} alt="Cover Preview" className="w-full h-full object-cover object-center" />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <p className="text-white font-bold tracking-widest text-sm uppercase">Change Banner</p>
                  </div>
                </div>
              ) : (
                <div className="text-center p-6">
                  <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center text-[#867C7D] mx-auto mb-4 shadow-sm group-hover:scale-110 transition-transform">
                    <ImageIcon size={24} />
                  </div>
                  <p className="font-medium text-[13px] text-charcoal mb-1">Upload Wide Banner</p>
                  <p className="text-[10px] text-[#867C7D]">Recommended aspect ratio: 21:9 (Landscape)</p>
                </div>
              )}
              <input 
                type="file" 
                name="coverImage" 
                accept="image/*"
                onChange={handleCoverChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
            </div>
          </div>

          <hr className="border-[#867C7D]/10" />

          {/* Basic Event Details */}
          <div>
            <h2 className="text-[14px] font-bold text-charcoal tracking-[1.5px] uppercase mb-6">Event Details</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-2">Event Title *</label>
                <input type="text" name="title" defaultValue={eventData.title} required placeholder="e.g. Sustainable Architecture Expo 2026" className="w-full px-4 py-3 bg-[#F5F0EB] border border-transparent rounded-xl text-charcoal focus:outline-none focus:border-[#867C7D]/30 transition-colors" />
              </div>
              
              <div>
                <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-2">Category *</label>
                <select name="category" defaultValue={eventData.category} required className="w-full px-4 py-3 bg-[#F5F0EB] border border-transparent rounded-xl text-charcoal focus:outline-none focus:border-[#867C7D]/30 transition-colors">
                  <option value="Conference">Conference</option>
                  <option value="Workshop">Workshop</option>
                  <option value="Exhibition">Exhibition</option>
                  <option value="Meetup">Meetup</option>
                  <option value="Competition">Competition</option>
                </select>
              </div>
              
              <div>
                <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-2">Organizer *</label>
                <input type="text" name="organizer" defaultValue={eventData.organizer} required className="w-full px-4 py-3 bg-[#F5F0EB] border border-transparent rounded-xl text-charcoal focus:outline-none focus:border-[#867C7D]/30 transition-colors" />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-2">Date *</label>
                <input type="date" name="date" defaultValue={eventData.date ? new Date(eventData.date).toISOString().split('T')[0] : ""} required className="w-full px-4 py-3 bg-[#F5F0EB] border border-transparent rounded-xl text-charcoal focus:outline-none focus:border-[#867C7D]/30 transition-colors" />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-2">Time *</label>
                <input type="text" name="time" defaultValue={eventData.time} required placeholder="e.g. 10:00 AM - 5:00 PM" className="w-full px-4 py-3 bg-[#F5F0EB] border border-transparent rounded-xl text-charcoal focus:outline-none focus:border-[#867C7D]/30 transition-colors" />
              </div>

              <div className="md:col-span-2">
                <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-2">Venue Location *</label>
                <input type="text" name="venue" defaultValue={eventData.venue} required placeholder="e.g. The Grand Hotel, Swaroop Nagar, Kanpur" className="w-full px-4 py-3 bg-[#F5F0EB] border border-transparent rounded-xl text-charcoal focus:outline-none focus:border-[#867C7D]/30 transition-colors" />
              </div>

              <div className="md:col-span-2">
                <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-2">Event Description</label>
                <textarea name="description" defaultValue={eventData.description} rows={5} placeholder="Provide the complete details and description for the event..." className="w-full px-4 py-3 bg-[#F5F0EB] border border-transparent rounded-xl text-charcoal focus:outline-none focus:border-[#867C7D]/30 transition-colors resize-y"></textarea>
              </div>
            </div>
          </div>

          <hr className="border-[#867C7D]/10" />

          {/* Gallery Images */}
          <div>
            <div className="flex justify-between items-end mb-4">
               <div>
                  <h2 className="text-[14px] font-bold text-charcoal tracking-[1.5px] uppercase">Post-Event Gallery</h2>
                  <p className="text-[11px] text-[#867C7D] mt-1">Upload additional photos. New uploads will be added to the existing gallery.</p>
               </div>
               <div className="relative overflow-hidden cursor-pointer">
                  <button type="button" className="bg-[#F5F0EB] text-[#B78B5A] px-4 py-2 rounded-lg text-[10px] font-bold tracking-[1px] uppercase hover:bg-[#EBE5DF] transition-colors flex items-center gap-2">
                    <UploadCloud size={14} /> Add Photos
                  </button>
                  <input 
                    type="file" 
                    multiple 
                    accept="image/*"
                    onChange={handleGalleryChange}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
               </div>
            </div>
            
            {existingGallery.length > 0 || newFiles.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {/* Existing Gallery Images */}
                {existingGallery.map((src, idx) => (
                  <div key={src} className="aspect-square rounded-xl overflow-hidden shadow-sm border border-black/5 relative group">
                    <img src={src} alt="Gallery Preview" className="w-full h-full object-cover" />
                    
                    {/* Controls Overlay */}
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-2">
                      <div className="flex justify-end">
                        <button type="button" onClick={() => removeExistingImage(idx)} className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-white hover:bg-red-600 shadow-md">
                          <X size={12} />
                        </button>
                      </div>
                      <div className="flex justify-between">
                        <button type="button" onClick={() => moveExisting(idx, 'up')} disabled={idx === 0} className="w-6 h-6 bg-white/80 rounded-full flex items-center justify-center text-charcoal hover:bg-white disabled:opacity-30">
                          <ChevronLeft size={14} />
                        </button>
                        <button type="button" onClick={() => moveExisting(idx, 'down')} disabled={idx === existingGallery.length - 1} className="w-6 h-6 bg-white/80 rounded-full flex items-center justify-center text-charcoal hover:bg-white disabled:opacity-30">
                          <ChevronRight size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
                
                {/* New Files Uploaded Locally */}
                {newFiles.map((item, idx) => (
                  <div key={item.url} className="aspect-square rounded-xl overflow-hidden shadow-sm border-2 border-dashed border-[#B78B5A] relative group">
                    <img src={item.url} alt="New Upload" className="w-full h-full object-cover opacity-70" />
                    <div className="absolute top-2 right-2 px-2 py-0.5 bg-[#B78B5A] text-white text-[8px] font-bold rounded-sm tracking-widest uppercase">New</div>
                    
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-2">
                      <div className="flex justify-end">
                        <button type="button" onClick={() => removeNewFile(idx)} className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-white hover:bg-red-600 shadow-md">
                          <X size={12} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="w-full py-10 rounded-2xl border-2 border-dashed border-[#867C7D]/20 bg-[#F5F0EB]/30 flex flex-col items-center justify-center text-center">
                <ImageIcon size={32} className="text-[#867C7D]/50 mb-3" />
                <p className="text-[13px] text-charcoal font-medium">No gallery images added yet</p>
                <p className="text-[11px] text-[#867C7D] mt-1">Select multiple photos. Aspect ratio will be 1:1 (Square).</p>
              </div>
            )}
          </div>

          <hr className="border-[#867C7D]/10" />

          {/* Event Schedule Timeline */}
          <div>
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="text-[14px] font-bold text-charcoal tracking-[1.5px] uppercase">Event Timeline & Schedule</h2>
                <p className="text-[11px] text-[#867C7D] mt-1">Add activities sequentially.</p>
              </div>
              <button 
                type="button" 
                onClick={addScheduleItem}
                className="bg-charcoal text-white px-4 py-2 rounded-lg text-[10px] font-bold tracking-[1px] uppercase hover:bg-[#867C7D] transition-colors flex items-center gap-2"
              >
                <Plus size={14} /> Add Row
              </button>
            </div>

            {schedule.length === 0 ? (
              <div className="text-center py-8 text-[12px] text-[#867C7D] bg-[#F5F0EB]/30 rounded-xl border border-[#867C7D]/10">
                No schedule added. Click &quot;Add Row&quot; to create timeline entries.
              </div>
            ) : (
              <div className="space-y-3">
                {schedule.map((item, index) => (
                  <div key={item.id} className="flex items-center gap-3 bg-[#F5F0EB]/50 p-3 rounded-xl border border-[#867C7D]/10 group">
                    <div className="w-1/3">
                      <input 
                        type="text" 
                        placeholder="Time (e.g. 10:00 AM)" 
                        value={item.time}
                        onChange={(e) => updateScheduleItem(index, "time", e.target.value)}
                        className="w-full px-3 py-2 bg-white border border-transparent rounded-lg text-charcoal text-[13px] focus:outline-none focus:border-[#867C7D]/30" 
                      />
                    </div>
                    <div className="w-full">
                      <input 
                        type="text" 
                        placeholder="Activity (e.g. Keynote Address)" 
                        value={item.activity}
                        onChange={(e) => updateScheduleItem(index, "activity", e.target.value)}
                        className="w-full px-3 py-2 bg-white border border-transparent rounded-lg text-charcoal text-[13px] focus:outline-none focus:border-[#867C7D]/30" 
                      />
                    </div>
                    <div className="flex items-center gap-1 opacity-50 group-hover:opacity-100 transition-opacity">
                      <button 
                        type="button" 
                        onClick={() => moveScheduleItem(index, 'up')}
                        disabled={index === 0}
                        className="p-1.5 text-[#867C7D] hover:text-charcoal hover:bg-white rounded-md disabled:opacity-30 disabled:hover:bg-transparent"
                      >
                        <ChevronLeft size={16} className="rotate-90" />
                      </button>
                      <button 
                        type="button" 
                        onClick={() => moveScheduleItem(index, 'down')}
                        disabled={index === schedule.length - 1}
                        className="p-1.5 text-[#867C7D] hover:text-charcoal hover:bg-white rounded-md disabled:opacity-30 disabled:hover:bg-transparent"
                      >
                        <ChevronRight size={16} className="rotate-90" />
                      </button>
                      <button 
                        type="button" 
                        onClick={() => removeScheduleItem(index)}
                        className="p-1.5 text-[#867C7D] hover:text-red-500 hover:bg-white rounded-md ml-1"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#867C7D]/10 flex justify-end">
          <button 
            type="submit" 
            disabled={loading}
            className="bg-charcoal text-white px-10 py-4 rounded-xl text-[12px] font-bold tracking-[1.5px] uppercase hover:bg-[#867C7D] transition-all disabled:opacity-50 flex items-center gap-3 shadow-md hover:shadow-lg"
          >
            {loading ? <><Loader2 size={16} className="animate-spin" /> Saving Event...</> : "Publish Updates"}
          </button>
        </div>
      </form>
    </div>
  );
}
