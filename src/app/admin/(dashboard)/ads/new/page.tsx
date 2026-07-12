"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createAd } from '@/app/actions/adActions';
import Image from 'next/image';
import Link from 'next/link';
import { Image as ImageIcon, Loader2 } from 'lucide-react';

export default function NewAdPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [imagePreview, setImagePreview] = useState("");
  const [placements, setPlacements] = useState<string[]>(['homepage']);
  const [error, setError] = useState("");

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const togglePlacement = (value: string) => {
    if (placements.includes(value)) {
      setPlacements(placements.filter(p => p !== value));
    } else {
      setPlacements([...placements, value]);
    }
  };

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!imagePreview) {
      setError("Please upload an ad image.");
      return;
    }
    if (placements.length === 0) {
      setError("Please select at least one placement.");
      return;
    }

    setLoading(true);
    setError("");

    const formData = new FormData(e.currentTarget);
    formData.append("placements", JSON.stringify(placements));
    
    // Note: The file input is naturally appended to FormData by the browser 
    // because it has `name="image"`.

    const res = await createAd(formData);
    
    if (res.success) {
      router.push('/admin/ads');
    } else {
      setError(res.error || "Something went wrong.");
      setLoading(false);
    }
  }

  return (
    <div className="max-w-3xl">
      <div className="mb-8">
        <Link href="/admin/ads" className="text-[#867C7D] text-[12px] font-bold tracking-widest uppercase hover:text-charcoal transition-colors mb-4 inline-block">
          &larr; Back to Campaigns
        </Link>
        <h1 className="text-[28px] font-display text-charcoal tracking-wide">Create New Ad Campaign</h1>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-8 md:p-10 shadow-sm border border-black/5 space-y-8">
        {error && (
          <div className="bg-red-50 text-red-600 p-4 rounded-xl text-[14px] font-medium border border-red-100">
            {error}
          </div>
        )}

        {/* Image Upload */}
        <div>
          <label className="block text-[10px] font-bold tracking-[1.5px] text-[#867C7D] uppercase mb-3">Ad Banner Image (16:7 aspect ratio recommended)</label>
          <div className="h-[200px] w-full border-2 border-dashed border-[#867C7D]/20 rounded-2xl bg-[#F5F0EB]/50 flex flex-col items-center justify-center relative overflow-hidden group hover:bg-[#F5F0EB] transition-colors">
            {imagePreview ? (
              <div className="absolute inset-0 w-full h-full">
                <img src={imagePreview} alt="Preview" className="w-full h-full object-cover object-center" />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <p className="text-white font-bold tracking-widest text-sm uppercase">Change Banner</p>
                </div>
              </div>
            ) : (
              <div className="text-center p-6">
                <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center text-[#867C7D] mx-auto mb-4 shadow-sm group-hover:scale-110 transition-transform">
                  <ImageIcon size={24} />
                </div>
                <p className="font-medium text-[13px] text-charcoal mb-1">Upload Ad Banner</p>
                <p className="text-[10px] text-[#867C7D]">Click to browse</p>
              </div>
            )}
            <input 
              type="file" 
              name="image" 
              accept="image/*"
              onChange={handleImageChange}
              required
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
          </div>
        </div>

        {/* Text Fields */}
        <div className="space-y-5">
          <div>
            <label className="block text-[10px] font-bold tracking-[1.5px] text-[#867C7D] uppercase mb-2">Headline</label>
            <input 
              name="title" 
              required 
              placeholder="e.g. PREMIUM TEXTURES" 
              className="w-full bg-[#F5F3EE] border-none rounded-xl px-5 py-4 text-[14px] text-charcoal focus:ring-2 focus:ring-[#B78B5A] placeholder:text-[#A89292]" 
            />
          </div>
          <div>
            <label className="block text-[10px] font-bold tracking-[1.5px] text-[#867C7D] uppercase mb-2">Subtitle</label>
            <input 
              name="subtitle" 
              required 
              placeholder="e.g. New Architectural Series" 
              className="w-full bg-[#F5F3EE] border-none rounded-xl px-5 py-4 text-[14px] text-charcoal focus:ring-2 focus:ring-[#B78B5A] placeholder:text-[#A89292]" 
            />
          </div>
          <div>
            <label className="block text-[10px] font-bold tracking-[1.5px] text-[#867C7D] uppercase mb-2">Brand / Sponsor Name</label>
            <input 
              name="brand" 
              required 
              placeholder="e.g. GREENPLY" 
              className="w-full bg-[#F5F3EE] border-none rounded-xl px-5 py-4 text-[14px] text-charcoal focus:ring-2 focus:ring-[#B78B5A] placeholder:text-[#A89292]" 
            />
          </div>
        </div>

        {/* Placements */}
        <div className="pt-4 border-t border-black/5">
          <label className="block text-[10px] font-bold tracking-[1.5px] text-[#867C7D] uppercase mb-4">Target Placements</label>
          <p className="text-[12px] text-[#A89292] mb-4">Select where this ad should appear. Selecting 'Homepage' will also make it act as the fallback for other minor pages.</p>
          
          <div className="flex flex-wrap gap-4">
            {['homepage', 'membership', 'events', 'members'].map((placement) => (
              <label 
                key={placement} 
                className={`flex items-center gap-3 px-5 py-3 rounded-xl border cursor-pointer transition-colors ${
                  placements.includes(placement) 
                    ? "border-[#B78B5A] bg-[#B78B5A]/5 text-charcoal" 
                    : "border-black/10 hover:border-black/20 text-[#867C7D]"
                }`}
              >
                <input 
                  type="checkbox" 
                  checked={placements.includes(placement)}
                  onChange={() => togglePlacement(placement)}
                  className="w-4 h-4 text-[#B78B5A] focus:ring-[#B78B5A] rounded border-black/20"
                />
                <span className="text-[12px] font-bold tracking-widest uppercase">{placement}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Submit */}
        <div className="pt-4 flex justify-end">
          <button 
            type="submit" 
            disabled={loading}
            className="bg-charcoal hover:bg-[#2A2A2A] text-white px-8 py-4 rounded-full text-[12px] font-bold tracking-widest uppercase transition-colors disabled:opacity-50 flex items-center gap-2"
          >
            {loading && <Loader2 size={16} className="animate-spin" />}
            {loading ? "Creating..." : "Create Campaign"}
          </button>
        </div>
      </form>
    </div>
  );
}
