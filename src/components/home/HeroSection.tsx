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
          src="/kanpur-lal-imli.png"
          alt="Kanpur Lal Imli Architecture"
          fill
          sizes="100vw"
          className="object-cover object-center opacity-70 mix-blend-luminosity brightness-75"
          priority
        />
        {/* Soft, balanced overlay to ensure white text is readable */}
        <div className="absolute inset-0 bg-charcoal/60"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/20 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/40 to-transparent opacity-60"></div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute inset-0 z-[1] pointer-events-none">
        {/* Corner accents */}
        <div className="absolute top-12 left-12 md:top-20 md:left-20 w-16 h-16 md:w-24 md:h-24 border-l-[1.5px] border-t-[1.5px] border-[#E5B869]/50 opacity-0 animate-[fadeIn_1.5s_1.5s_forwards]"></div>
        <div className="absolute bottom-12 right-12 md:bottom-20 md:right-20 w-16 h-16 md:w-24 md:h-24 border-r-[1.5px] border-b-[1.5px] border-[#E5B869]/50 opacity-0 animate-[fadeIn_1.5s_1.8s_forwards]"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-[1200px] mx-auto px-6 md:px-12 lg:px-16 flex flex-col items-center justify-center text-center">



        {/* "Welcome to" */}
        <motion.p
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut", delay: 0.3 }}
          className="text-[#E5B869] text-[13px] md:text-[15px] lg:text-[17px] font-bold tracking-[0.4em] uppercase mb-4 drop-shadow-lg"
        >
          Welcome to the
        </motion.p>

        {/* Huge Central Logo */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
          className="relative w-[180px] h-[180px] md:w-[260px] md:h-[260px] lg:w-[300px] lg:h-[300px] mb-6 mx-auto drop-shadow-[0_0_50px_rgba(229,184,105,0.2)]"
        >
          <Image
            src="/Logo.png"
            alt="Kanpur Architect Association Logo"
            fill
            sizes="(max-width: 768px) 180px, (max-width: 1024px) 260px, 300px"
            className="object-contain"
            priority
          />
        </motion.div>

        {/* "Kanpur Architect Association" */}
        <div className="overflow-hidden mb-6 md:mb-8">
          <motion.h1
            initial={{ y: "110%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.7 }}
            className="font-display text-[42px] md:text-[68px] lg:text-[84px] leading-[1.05] uppercase tracking-wide text-white drop-shadow-2xl"
          >
            Kanpur <span className="text-[#E5B869] italic font-light drop-shadow-md">Architect</span> <br className="hidden md:block" /> Association
          </motion.h1>
        </div>



        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="text-white/90 text-[12px] md:text-[14px] lg:text-[16px] tracking-[0.3em] uppercase font-semibold drop-shadow-md max-w-2xl mx-auto leading-relaxed"
        >
          Est. 1995 &bull; Inspiring Design, Shaping <span className="text-[#E5B869]">Kanpur&rsquo;s Legacy</span>
        </motion.p>
      </div>


    </section>
  );
}