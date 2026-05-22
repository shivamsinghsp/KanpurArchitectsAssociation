"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ChevronLeft, Send, Building2, User, Mail, Phone, MapPin, Hash, CheckCircle2 } from 'lucide-react';
import { submitApplication } from '@/app/actions/applicationActions';

export default function RegistrationPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    coaRegistration: '',
    firmName: '',
    officeLocation: '',
    summary: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg("");

    try {
      const result = await submitApplication(formData);
      if (result.success) {
        setIsSuccess(true);
      } else {
        setErrorMsg(result.error || "Something went wrong.");
      }
    } catch (err: any) {
      setErrorMsg(err.message || "Something went wrong.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <main className="min-h-screen bg-[#F5F3EE] pt-40 pb-20 flex flex-col items-center justify-center selection:bg-[#B78B5A] selection:text-white">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-[24px] shadow-lg border border-charcoal/5 p-12 text-center max-w-lg mx-4"
        >
          <div className="w-20 h-20 bg-[#B78B5A]/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 size={40} className="text-[#B78B5A]" />
          </div>
          <h2 className="font-display text-3xl text-charcoal mb-4">Application Submitted!</h2>
          <p className="text-[#7A7A7A] mb-8 leading-relaxed">
            Thank you for applying to the Kanpur Architects Association. We have received your application and our team will review it shortly.
          </p>
          <Link
            href="/"
            className="inline-flex items-center justify-center px-8 py-3 rounded-full bg-charcoal text-white text-[11px] font-bold tracking-[0.15em] uppercase hover:bg-[#B78B5A] transition-colors"
          >
            Return to Home
          </Link>
        </motion.div>
      </main>
    );
  }



  return (
    <main className="min-h-screen bg-[#F5F3EE] pt-40 pb-20 selection:bg-[#B78B5A] selection:text-white">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 lg:px-20">

        {/* Back Link */}
        <div className="mb-12">
          <Link href="/membership" className="inline-flex items-center gap-2 text-[#867C7D] hover:text-[#B78B5A] transition-colors text-[11px] font-bold tracking-[0.2em] uppercase">
            <ChevronLeft size={16} />
            Back to Membership
          </Link>
        </div>

        {/* Header */}
        <div className="mb-12 text-center md:text-left">
          <p className="text-[#B78B5A] text-[10px] font-bold tracking-[2.5px] uppercase mb-4">
            Join The Community
          </p>
          <h1 className="font-display text-[36px] md:text-[48px] leading-[1.1] uppercase tracking-wide text-charcoal mb-4">
            Register to <br />
            <span className="text-[#B78B5A] italic">Kanpur Architects Association</span>
          </h1>
          <p className="text-[#7A7A7A] text-[14px] md:text-[15px] leading-[1.7] font-light max-w-xl mx-auto md:mx-0">
            Apply to become a recognized member of the Kanpur Architects Association. Please fill out your professional details below.
          </p>
        </div>

        {/* Form Container */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-white rounded-[24px] shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-charcoal/5 p-8 md:p-12"
        >
          {errorMsg && (
            <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-xl text-sm font-medium border border-red-100">
              {errorMsg}
            </div>
          )}
          <form onSubmit={handleSubmit} className="space-y-8">

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Name */}
              <div className="space-y-2">
                <label className="text-[10px] font-bold tracking-[1.5px] uppercase text-[#867C7D] flex items-center gap-2">
                  <User size={14} /> Full Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Ar. First Last"
                  className="w-full bg-[#F5F3EE] border border-transparent focus:border-[#B78B5A]/30 rounded-xl px-5 py-4 text-[13px] text-charcoal placeholder:text-[#A0A0A0] focus:outline-none focus:ring-4 focus:ring-[#B78B5A]/10 transition-all"
                />
              </div>

              {/* Email */}
              <div className="space-y-2">
                <label className="text-[10px] font-bold tracking-[1.5px] uppercase text-[#867C7D] flex items-center gap-2">
                  <Mail size={14} /> Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="hello@example.com"
                  className="w-full bg-[#F5F3EE] border border-transparent focus:border-[#B78B5A]/30 rounded-xl px-5 py-4 text-[13px] text-charcoal placeholder:text-[#A0A0A0] focus:outline-none focus:ring-4 focus:ring-[#B78B5A]/10 transition-all"
                />
              </div>

              {/* Phone */}
              <div className="space-y-2">
                <label className="text-[10px] font-bold tracking-[1.5px] uppercase text-[#867C7D] flex items-center gap-2">
                  <Phone size={14} /> Phone Number *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  placeholder="+91 98765 43210"
                  className="w-full bg-[#F5F3EE] border border-transparent focus:border-[#B78B5A]/30 rounded-xl px-5 py-4 text-[13px] text-charcoal placeholder:text-[#A0A0A0] focus:outline-none focus:ring-4 focus:ring-[#B78B5A]/10 transition-all"
                />
              </div>

              {/* COA Number */}
              <div className="space-y-2">
                <label className="text-[10px] font-bold tracking-[1.5px] uppercase text-[#867C7D] flex items-center gap-2">
                  <Hash size={14} /> COA Registration No. *
                </label>
                <input
                  type="text"
                  name="coaRegistration"
                  value={formData.coaRegistration}
                  onChange={handleChange}
                  required
                  placeholder="CA/YYYY/XXXXX"
                  className="w-full bg-[#F5F3EE] border border-transparent focus:border-[#B78B5A]/30 rounded-xl px-5 py-4 text-[13px] text-charcoal placeholder:text-[#A0A0A0] focus:outline-none focus:ring-4 focus:ring-[#B78B5A]/10 transition-all"
                />
              </div>

              {/* Firm Name */}
              <div className="space-y-2">
                <label className="text-[10px] font-bold tracking-[1.5px] uppercase text-[#867C7D] flex items-center gap-2">
                  <Building2 size={14} /> Firm / Studio Name
                </label>
                <input
                  type="text"
                  name="firmName"
                  value={formData.firmName}
                  onChange={handleChange}
                  placeholder="Your Studio Name"
                  className="w-full bg-[#F5F3EE] border border-transparent focus:border-[#B78B5A]/30 rounded-xl px-5 py-4 text-[13px] text-charcoal placeholder:text-[#A0A0A0] focus:outline-none focus:ring-4 focus:ring-[#B78B5A]/10 transition-all"
                />
              </div>

              {/* Office Location */}
              <div className="space-y-2">
                <label className="text-[10px] font-bold tracking-[1.5px] uppercase text-[#867C7D] flex items-center gap-2">
                  <MapPin size={14} /> Office Location *
                </label>
                <input
                  type="text"
                  name="officeLocation"
                  value={formData.officeLocation}
                  onChange={handleChange}
                  required
                  placeholder="e.g. Swaroop Nagar, Kanpur"
                  className="w-full bg-[#F5F3EE] border border-transparent focus:border-[#B78B5A]/30 rounded-xl px-5 py-4 text-[13px] text-charcoal placeholder:text-[#A0A0A0] focus:outline-none focus:ring-4 focus:ring-[#B78B5A]/10 transition-all"
                />
              </div>
            </div>

            {/* Additional Details */}
            <div className="space-y-2">
              <label className="text-[10px] font-bold tracking-[1.5px] uppercase text-[#867C7D]">
                Brief Professional Summary
              </label>
              <textarea
                name="summary"
                value={formData.summary}
                onChange={handleChange}
                rows={4}
                placeholder="Tell us a bit about your expertise and portfolio..."
                className="w-full bg-[#F5F3EE] border border-transparent focus:border-[#B78B5A]/30 rounded-xl px-5 py-4 text-[13px] text-charcoal placeholder:text-[#A0A0A0] focus:outline-none focus:ring-4 focus:ring-[#B78B5A]/10 transition-all resize-none"
              ></textarea>
            </div>

            {/* Submit Button */}
            <div className="pt-6 border-t border-charcoal/5">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full md:w-auto bg-charcoal hover:bg-[#2A2A2A] disabled:bg-[#867C7D] transition-colors rounded-full px-12 py-[18px] text-[12px] font-bold tracking-[0.2em] uppercase text-white flex items-center justify-center gap-3 shadow-md hover:shadow-lg"
              >
                {isSubmitting ? 'Submitting...' : 'Submit Application'}
                {!isSubmitting && <Send size={16} className="text-[#B78B5A]" />}
              </button>
              <p className="text-[10px] text-[#A0A0A0] mt-4 text-center md:text-left">
                By submitting this form, you agree to the Association's terms and conditions.
              </p>
            </div>

          </form>
        </motion.div>
      </div>
    </main>
  );
}
