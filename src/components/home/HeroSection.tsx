"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";

export function HeroSection() {
  return (
    <section className="relative min-h-screen bg-charcoal flex items-center justify-center overflow-hidden w-full pt-28">
      {/* Full-bleed Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/JK Temple.jpeg"
          alt="JK Temple Kanpur"
          fill
          sizes="100vw"
          className="object-cover object-top opacity-90"
          priority
        />
        {/* Soft, balanced overlay to ensure white text is readable against the white marble temple */}
        <div className="absolute inset-0 bg-charcoal/40"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent"></div>
        <div className="absolute inset-0 bg-radial-gradient from-charcoal/60 to-transparent opacity-60"></div>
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
          className="text-[#E5B869] text-[13px] md:text-[15px] lg:text-[17px] font-bold tracking-[0.4em] uppercase mb-2 drop-shadow-lg"
        >
          Welcome to
        </motion.p>

        {/* Huge Central Logo */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
          className="relative w-[200px] h-[200px] md:w-[280px] md:h-[280px] lg:w-[320px] lg:h-[320px] mb-2 mx-auto drop-shadow-[0_0_40px_rgba(255,255,255,0.4)]"
        >
          <Image
            src="/Logo.png"
            alt="Kanpur Architect Association Logo"
            fill
            sizes="(max-width: 768px) 200px, (max-width: 1024px) 280px, 320px"
            className="object-contain"
            priority
          />
        </motion.div>

        {/* "Kanpur Architect Association" */}
        <div className="overflow-hidden mb-4 md:mb-6">
          <motion.h1
            initial={{ y: "110%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.7 }}
            className="font-display text-[40px] md:text-[60px] lg:text-[80px] leading-[1.1] uppercase tracking-[0.04em] text-white drop-shadow-xl"
          >
            Kanpur <span className="text-[#E5B869] italic drop-shadow-md">Architect</span> <br className="hidden md:block" /> Association
          </motion.h1>
        </div>



        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.4 }}
          className="text-white/80 text-[11px] md:text-[13px] tracking-[0.3em] uppercase font-semibold drop-shadow-md"
        >
          Est. 1995 &bull; Shaping Kanpur&rsquo;s Architectural Legacy
        </motion.p>
      </div>


    </section>
  );
}