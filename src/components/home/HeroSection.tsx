"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

export function HeroSection() {
  return (
    <section className="relative min-h-screen overflow-hidden flex items-center bg-black">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/vecteezy_luxurious-modern-duplex-architecture-displayed-in-exquisite_53286044.jpg"
          alt="Modern architectural building"
          fill
          sizes="100vw"
          className="object-cover"
          priority
        />
        {/* Subtle dark gradient only for white text readability, no muddy colors */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/20 to-transparent" />
      </div>

      {/* Hero Content */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="relative z-10 px-6 md:px-12 lg:px-16 max-w-[1400px] w-full mx-auto flex flex-col md:flex-row items-start md:items-center gap-12 md:gap-16 pt-32 md:pt-0"
      >
        {/* Left Side */}
        <div className="flex-1 max-w-[700px]">
          <div className="inline-flex items-center gap-2 border-[0.5px] border-white/30 rounded-full px-4 py-1.5 mb-8">
            <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
            <span className="text-[11px] tracking-[1.2px] uppercase text-white/90">
              Kanpur&apos;s Premier Architecture Platform
            </span>
          </div>

          <h1 className="mb-5 font-['Bruno_Ace_SC',sans-serif] text-[clamp(32px,5vw,70px)] font-light leading-[1.05] tracking-[-1px] text-white">
            Discover Kanpur&apos;s <em className="italic text-[#EDE8E3]">Finest</em> Architects
          </h1>

          <div className="bg-white/10 backdrop-blur-[16px] border-[0.5px] border-white/20 rounded-2xl py-4 px-5 flex gap-3 items-center max-w-[520px]">
            <input
              type="text"
              placeholder="Search architects, studios, specialties..."
              aria-label="Search architects"
              className="bg-transparent border-none outline-none text-white text-[13px] flex-1 font-['Poppins',sans-serif] placeholder:text-white/40"
            />
            <button className="bg-white text-[#867C7D] border-none rounded-[10px] px-[18px] py-2 text-[11px] font-semibold uppercase tracking-[0.6px] cursor-pointer hover:bg-white/90 transition-colors">
              Search
            </button>
          </div>
        </div>

        {/* Right Side */}
        <div className="flex-1 max-w-[480px] flex flex-col justify-center">
          <p className="text-[15px] font-light text-white/60 leading-[1.75] max-w-[440px] mb-7">
            Explore visionary architects, studios, and modern design experts shaping Kanpur&apos;s skyline.
          </p>

          <div className="flex flex-wrap gap-3.5 items-center">
            <Link
              href="/membership"
              className="bg-white text-[#867C7D] border-none rounded-full px-8 py-3.5 text-[12px] font-semibold tracking-[0.8px] uppercase transition-all duration-200 hover:bg-white/90 hover:scale-105 text-center"
            >
              Explore Architects
            </Link>
            <Link
              href="/events"
              className="bg-transparent text-white border-[0.5px] border-white/40 rounded-full px-8 py-3.5 text-[12px] font-normal tracking-[0.8px] uppercase transition-colors duration-200 hover:border-white hover:bg-white/10 text-center"
            >
              View Events
            </Link>
          </div>
        </div>
      </motion.div>
    </section>
  );
}