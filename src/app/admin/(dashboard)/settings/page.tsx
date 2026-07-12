"use client";

import React, { useState, useEffect } from 'react';
import { getSettings, updateSettings } from '@/app/actions/settingActions';
import { Save, Loader2, Info } from 'lucide-react';

export default function SettingsPage() {
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [msg, setMsg] = useState({ type: "", text: "" });

  const [formData, setFormData] = useState({
    siteEmail: "",
    sitePhone: "",
    siteAddress: "",
    workingHours: "",
    instagram: "",
    facebook: "",
    youtube: "",
    whatsapp: "",
  });

  useEffect(() => {
    async function fetchSettings() {
      const settings = await getSettings();
      setFormData({
        siteEmail: settings.siteEmail,
        sitePhone: settings.sitePhone,
        siteAddress: settings.siteAddress,
        workingHours: settings.workingHours,
        instagram: settings.instagram || "",
        facebook: settings.facebook || "",
        youtube: settings.youtube || "",
        whatsapp: settings.whatsapp || "",
      });
      setFetching(false);
    }
    fetchSettings();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMsg({ type: "", text: "" });

    const res = await updateSettings(formData);
    
    if (res.success) {
      setMsg({ type: "success", text: "Settings successfully updated! These changes will reflect immediately on the live website." });
    } else {
      setMsg({ type: "error", text: res.error || "Failed to update settings." });
    }
    setLoading(false);
  };

  if (fetching) return <div className="text-center py-20 text-[#867C7D] animate-pulse font-display tracking-widest uppercase">Loading Settings...</div>;

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-display text-charcoal">Global Site Settings</h1>
        <p className="text-sm text-gray-500 mt-1">Manage platform-wide configuration and contact details.</p>
      </div>

      <div className="bg-blue-50 text-blue-800 p-4 rounded-xl flex items-start gap-3 border border-blue-100">
        <Info size={20} className="mt-0.5 shrink-0 text-blue-500" />
        <div className="text-[13px] leading-relaxed">
          <strong>How this works:</strong> Updating the details below will instantly change them everywhere on the public site (such as the Footer and Contact page). You never have to touch the code to update your contact info!
        </div>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-[24px] p-8 shadow-sm border border-black/5 space-y-8">
        
        {msg.text && (
          <div className={`p-4 rounded-xl text-[13px] font-medium border ${msg.type === 'success' ? 'bg-green-50 text-green-700 border-green-100' : 'bg-red-50 text-red-600 border-red-100'}`}>
            {msg.text}
          </div>
        )}

        <div className="space-y-6">
          <h2 className="text-[14px] font-bold text-charcoal tracking-[1.5px] uppercase border-b border-black/5 pb-2">Contact Information</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-[11px] font-bold tracking-[1.5px] text-[#867C7D] uppercase mb-2">Public Email Address</label>
              <input 
                name="siteEmail" 
                value={formData.siteEmail}
                onChange={handleChange}
                required 
                className="w-full bg-[#F5F3EE] border-none rounded-xl px-4 py-3 text-[14px] text-charcoal focus:ring-2 focus:ring-[#B78B5A]" 
              />
            </div>
            
            <div>
              <label className="block text-[11px] font-bold tracking-[1.5px] text-[#867C7D] uppercase mb-2">Public Phone Number</label>
              <input 
                name="sitePhone" 
                value={formData.sitePhone}
                onChange={handleChange}
                required 
                className="w-full bg-[#F5F3EE] border-none rounded-xl px-4 py-3 text-[14px] text-charcoal focus:ring-2 focus:ring-[#B78B5A]" 
              />
            </div>
            
            <div>
              <label className="block text-[11px] font-bold tracking-[1.5px] text-[#867C7D] uppercase mb-2">Working Hours</label>
              <input 
                name="workingHours" 
                value={formData.workingHours}
                onChange={handleChange}
                required 
                className="w-full bg-[#F5F3EE] border-none rounded-xl px-4 py-3 text-[14px] text-charcoal focus:ring-2 focus:ring-[#B78B5A]" 
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-[11px] font-bold tracking-[1.5px] text-[#867C7D] uppercase mb-2">Office Address</label>
              <textarea 
                name="siteAddress" 
                value={formData.siteAddress}
                onChange={handleChange}
                required 
                rows={3}
                className="w-full bg-[#F5F3EE] border-none rounded-xl px-4 py-3 text-[14px] text-charcoal focus:ring-2 focus:ring-[#B78B5A] resize-none" 
              />
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <h2 className="text-[14px] font-bold text-charcoal tracking-[1.5px] uppercase border-b border-black/5 pb-2">Social Media & Footer Links</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-[11px] font-bold tracking-[1.5px] text-[#867C7D] uppercase mb-2">Instagram URL</label>
              <input 
                name="instagram" 
                value={formData.instagram}
                onChange={handleChange}
                placeholder="https://instagram.com/yourhandle"
                className="w-full bg-[#F5F3EE] border-none rounded-xl px-4 py-3 text-[14px] text-charcoal focus:ring-2 focus:ring-[#B78B5A]" 
              />
            </div>
            
            <div>
              <label className="block text-[11px] font-bold tracking-[1.5px] text-[#867C7D] uppercase mb-2">Facebook URL</label>
              <input 
                name="facebook" 
                value={formData.facebook}
                onChange={handleChange}
                placeholder="https://facebook.com/yourpage"
                className="w-full bg-[#F5F3EE] border-none rounded-xl px-4 py-3 text-[14px] text-charcoal focus:ring-2 focus:ring-[#B78B5A]" 
              />
            </div>
            
            <div>
              <label className="block text-[11px] font-bold tracking-[1.5px] text-[#867C7D] uppercase mb-2">YouTube URL</label>
              <input 
                name="youtube" 
                value={formData.youtube}
                onChange={handleChange}
                placeholder="https://youtube.com/c/yourchannel"
                className="w-full bg-[#F5F3EE] border-none rounded-xl px-4 py-3 text-[14px] text-charcoal focus:ring-2 focus:ring-[#B78B5A]" 
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold tracking-[1.5px] text-[#867C7D] uppercase mb-2">WhatsApp URL</label>
              <input 
                name="whatsapp" 
                value={formData.whatsapp}
                onChange={handleChange}
                placeholder="https://wa.me/910000000000"
                className="w-full bg-[#F5F3EE] border-none rounded-xl px-4 py-3 text-[14px] text-charcoal focus:ring-2 focus:ring-[#B78B5A]" 
              />
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-black/5 flex justify-end">
          <button 
            type="submit" 
            disabled={loading}
            className="bg-charcoal hover:bg-[#2A2A2A] text-white px-8 py-4 rounded-xl text-[12px] font-bold tracking-widest uppercase transition-colors disabled:opacity-50 flex items-center gap-2 shadow-md hover:shadow-lg"
          >
            {loading ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
            {loading ? "Saving..." : "Save Configuration"}
          </button>
        </div>
      </form>
    </div>
  );
}
