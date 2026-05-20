"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";

export function HeroSection() {
  return (
    <section className="relative min-h-screen bg-charcoal flex items-center justify-center overflow-hidden w-full">
      {/* Full-bleed Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/vecteezy_luxurious-modern-duplex-architecture-displayed-in-exquisite_53286044.jpg"
          alt="Architectural Design Background"
          fill
          sizes="100vw"
          className="object-cover opacity-30"
          priority
        />
        {/* Multi-layer overlays for depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/60 via-charcoal/30 to-charcoal/90"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/40 via-transparent to-charcoal/40"></div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute inset-0 z-[1] pointer-events-none">
        {/* Corner accents */}
        <div className="absolute top-12 left-12 md:top-20 md:left-20 w-16 h-16 md:w-24 md:h-24 border-l-[1.5px] border-t-[1.5px] border-[#B78B5A]/40 opacity-0 animate-[fadeIn_1.5s_1.5s_forwards]"></div>
        <div className="absolute bottom-12 right-12 md:bottom-20 md:right-20 w-16 h-16 md:w-24 md:h-24 border-r-[1.5px] border-b-[1.5px] border-[#B78B5A]/40 opacity-0 animate-[fadeIn_1.5s_1.8s_forwards]"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-[1200px] mx-auto px-6 md:px-12 lg:px-16 flex flex-col items-center justify-center text-center">



        {/* "Welcome to" */}
        <motion.p
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut", delay: 0.3 }}
          className="text-[#B78B5A] text-[13px] md:text-[15px] lg:text-[17px] font-light tracking-[0.4em] uppercase mb-6 md:mb-8"
        >
          Welcome to
        </motion.p>

        {/* "Kanpur Architects" */}
        <div className="overflow-hidden mb-2 md:mb-3">
          <motion.h1
            initial={{ y: "110%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
            className="font-display text-[48px] md:text-[80px] lg:text-[110px] xl:text-[130px] leading-[0.95] uppercase text-white tracking-[0.04em]"
          >
            Kanpur
          </motion.h1>
        </div>

        <div className="overflow-hidden mb-2 md:mb-3">
          <motion.h1
            initial={{ y: "110%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.65 }}
            className="font-display text-[48px] md:text-[80px] lg:text-[110px] xl:text-[130px] leading-[0.95] uppercase tracking-[0.04em]"
          >
            <span className="text-[#B78B5A] italic">Architects</span>
          </motion.h1>
        </div>

        <div className="overflow-hidden mb-10 md:mb-14">
          <motion.h1
            initial={{ y: "110%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.8 }}
            className="font-display text-[48px] md:text-[80px] lg:text-[110px] xl:text-[130px] leading-[0.95] uppercase text-white tracking-[0.04em]"
          >
            Association
          </motion.h1>
        </div>



        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.4 }}
          className="text-white/50 text-[11px] md:text-[13px] tracking-[0.3em] uppercase font-light"
        >
          Est. 1995 &bull; Shaping Kanpur&rsquo;s Architectural Legacy
        </motion.p>
      </div>


    </section>
  );
}