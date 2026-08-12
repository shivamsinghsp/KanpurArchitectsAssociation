"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Phone, MapPin, Send, MessageSquare, CheckCircle, Clock } from "lucide-react";
import { submitInquiry } from "@/app/actions/inquiryActions";
import { getSettings } from "@/app/actions/settingActions";

import { usePrefersReducedMotion } from "@/lib/hooks/usePrefersReducedMotion";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");

    const res = await submitInquiry(formData);
    
    if (res.success) {
      setStatus("success");
      setFormData({ name: "", email: "", subject: "", message: "" });
    } else {
      setStatus("error");
      setErrorMsg(res.error || "Failed to send message. Please try again.");
    }
  };

  const [typedIndex, setTypedIndex] = useState(0);
  const fullText = "START YOUR PROJECT";
  const reducedMotion = usePrefersReducedMotion();
  const visibleTypedCount = reducedMotion ? fullText.length : typedIndex;

  React.useEffect(() => {
    if (reducedMotion) return;

    let index = 0;
    const interval = setInterval(() => {
      setTypedIndex(index + 1);
      index++;
      if (index >= fullText.length) {
        clearInterval(interval);
      }
    }, 90);
    return () => clearInterval(interval);
  }, [reducedMotion, fullText.length]);

  const [settings, setSettings] = useState<Record<string, string>>({});

  React.useEffect(() => {
    async function loadSettings() {
      const data = await getSettings();
      setSettings(data);
    }
    loadSettings();
  }, []);

  const address = settings.siteAddress?.trim();
  const phone = settings.sitePhone?.trim();
  const email = settings.siteEmail?.trim();

  const contactInfo = [
    {
      icon: MapPin,
      title: "Our Studio",
      details: address || "Loading...",
      link: address
        ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`
        : "https://www.google.com/maps",
    },
    {
      icon: Phone,
      title: "Call Us",
      details: phone || "Loading...",
      subText: settings.workingHours || "Loading...",
      link: phone ? `tel:${phone.replace(/[^0-9+]/g, "")}` : "#",
    },
    {
      icon: Mail,
      title: "Email Support",
      details: email || "Loading...",
      subText: "We typically reply within 24 hours",
      link: email ? `mailto:${email}` : "#",
    },
  ];

  return (
    <div className="min-h-screen bg-beige text-charcoal relative overflow-hidden flex flex-col pt-32 pb-24">
      {/* Background Subtle Grid */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.05] z-0" style={{
        backgroundImage: `
          linear-gradient(to right, rgba(134,124,125,0.4) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(134,124,125,0.4) 1px, transparent 1px)
        `,
        backgroundSize: '40px 40px'
      }}></div>
      
      {/* Decorative Glow Elements */}
      <div className="absolute top-1/4 left-[10%] w-[300px] h-[300px] bg-graphite/5 rounded-full blur-[100px] pointer-events-none z-0"></div>
      <div className="absolute bottom-1/4 right-[10%] w-[350px] h-[350px] bg-rose/5 rounded-full blur-[120px] pointer-events-none z-0"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10 w-full max-w-6xl flex-grow flex flex-col justify-center">
        {/* Header Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-graphite text-[10px] md:text-[11px] font-bold tracking-[3px] uppercase mb-4"
          >
            Connect With Us
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-[36px] md:text-[52px] lg:text-[60px] leading-[1.1] uppercase tracking-wide mb-6"
          >
            {fullText.slice(0, Math.min(visibleTypedCount, 11))}
            {visibleTypedCount > 11 && (
              <span className="text-rose italic">
                {fullText.slice(11, visibleTypedCount)}
              </span>
            )}
            {!reducedMotion && (
              <span className="inline-block w-[3px] h-[32px] md:h-[48px] lg:h-[56px] bg-graphite ml-1.5 align-middle animate-pulse"></span>
            )}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-[#7A7275] text-[14px] md:text-[16px] leading-[1.8] font-light max-w-xl mx-auto"
          >
            Whether you want to build a residential masterpiece, collaborate with top designers, or simply ask a question, we are here to assist.
          </motion.p>
        </div>

        {/* Main Grid Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Contact details & info card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-5 space-y-6"
          >
            <h3 className="font-display text-[18px] md:text-[20px] text-charcoal uppercase tracking-wider mb-6">
              Contact Information
            </h3>

            <div className="space-y-4">
              {contactInfo.map((info, idx) => {
                const hasLink = Boolean(info.link && info.link !== "#");
                const sharedClassName =
                  "flex items-start gap-4 p-5 rounded-[20px] bg-white border border-graphite/10 hover:border-graphite/30 hover:shadow-lg transition-all duration-300 group block shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze/40";
                const content = (
                  <>
                  <div className="w-[44px] h-[44px] rounded-xl bg-beige border border-graphite/5 flex items-center justify-center text-graphite group-hover:bg-graphite group-hover:text-white transition-all duration-300 shrink-0">
                    <info.icon size={18} />
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-[14px] font-semibold text-charcoal">{info.title}</h4>
                    <p className="text-[12px] md:text-[13px] text-[#7A7275] font-light leading-[1.6]">{info.details}</p>
                    {info.subText && (
                      <p className="text-[11px] text-[#A89292] font-light flex items-center gap-1.5 mt-1">
                        <Clock size={11} className="text-[#A89292]" />
                        {info.subText}
                      </p>
                    )}
                  </div>
                  </>
                );

                if (!hasLink) {
                  return (
                    <div key={idx} className={sharedClassName}>
                      {content}
                    </div>
                  );
                }

                return (
                <a
                  href={info.link}
                  key={idx}
                  target={info.link.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className={sharedClassName}
                >
                  {content}
                </a>
                );
              })}
            </div>

            {/* Quick architectural note badge */}
            <div className="p-6 rounded-[20px] bg-white border border-[#867C7D]/10 mt-8 relative overflow-hidden shadow-sm">
              <div className="absolute right-0 bottom-0 opacity-[0.03] text-[120px] font-extrabold font-serif pointer-events-none transform translate-x-8 translate-y-8 select-none text-charcoal">
                KA
              </div>
              <h4 className="text-[#867C7D] text-[11px] font-bold tracking-[2px] uppercase mb-2">Architect Partner Directory</h4>
              <p className="text-[12px] text-[#7A7275] font-light leading-[1.7]">
                Are you an architect practicing in Kanpur? Connect with our administration team to list your profile, events, and projects on our platform directory.
              </p>
            </div>
          </motion.div>

          {/* Right Column: Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-7 bg-white border border-[#867C7D]/10 rounded-[24px] p-6 md:p-8 shadow-xl relative overflow-hidden"
          >
            <div className="relative z-10">
              <h3 className="font-display text-[18px] md:text-[20px] text-charcoal uppercase tracking-wider mb-6 flex items-center gap-2">
                <MessageSquare size={18} className="text-[#867C7D]" />
                Send A Message
              </h3>

              <AnimatePresence mode="wait">
                {status === "success" ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="flex flex-col items-center justify-center py-12 text-center"
                  >
                    <div className="w-[64px] h-[64px] rounded-full bg-[#867C7D]/10 border border-[#867C7D]/30 flex items-center justify-center text-[#867C7D] mb-6">
                      <CheckCircle size={32} />
                    </div>
                    <h4 className="text-[18px] font-bold text-charcoal mb-2">Message Sent Successfully!</h4>
                    <p className="text-[13px] text-[#7A7275] max-w-sm font-light leading-[1.6]">
                      Thank you for contacting Kanpur Architect Association. We have received your inquiry and our team will get back to you shortly.
                    </p>
                    <button
                      onClick={() => setStatus("idle")}
                      className="mt-8 px-6 py-2.5 rounded-lg border border-[#867C7D]/20 text-[11px] font-bold tracking-[1.5px] uppercase text-charcoal hover:bg-[#F5F0EB] transition-all"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-6"
                  >
                    {status === "error" && (
                      <div className="bg-red-50 text-red-600 p-4 rounded-xl text-[14px] font-medium border border-red-100">
                        {errorMsg}
                      </div>
                    )}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label htmlFor="contact-name" className="input-label">Your Name</label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="input-field"
                          placeholder="e.g. Rahul Sharma"
                        />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="contact-email" className="input-label">Email Address</label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="input-field"
                          placeholder="e.g. rahul@example.com"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="contact-subject" className="input-label">Subject</label>
                      <input
                        id="contact-subject"
                        type="text"
                        required
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="input-field"
                        placeholder="e.g. Project Consultation"
                      />
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="contact-message" className="input-label">Message Details</label>
                      <textarea
                        id="contact-message"
                        required
                        rows={5}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="input-field resize-none"
                        placeholder="Please describe your requirements, timeline, or query here..."
                      ></textarea>
                    </div>

                    <button
                      type="submit"
                      disabled={status === "submitting"}
                      className="w-full bg-graphite text-white font-bold tracking-[2px] uppercase text-[12px] py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-rose transition-colors duration-300 disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze/40 focus-visible:ring-offset-2"
                    >
                      {status === "submitting" ? (
                        <>
                          <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          Processing...
                        </>
                      ) : (
                        <>
                          <Send size={14} />
                          Send Message
                        </>
                      )}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
