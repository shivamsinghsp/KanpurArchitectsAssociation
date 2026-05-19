"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

export function WelcomeSection() {
  return (
    <section className="bg-[#EDE8E3] py-16 px-6 md:px-12 flex justify-center w-full">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="w-full max-w-[1400px] bg-white rounded-[24px] overflow-hidden flex flex-col md:flex-row items-center border border-[#867C7D]/10 shadow-2xl relative"
      >
        {/* Left Side Content */}
        <div className="flex-1 p-10 md:p-20 z-10">
          <p className="text-[#867C7D] text-[11px] md:text-[13px] font-semibold tracking-[2px] uppercase mb-6">
            About Kanpur Architects Association
          </p>
          
          <h2 className="text-[#3D3638] font-['Bruno_Ace_SC',sans-serif] text-4xl md:text-5xl lg:text-6xl uppercase leading-[1.1] mb-2 tracking-wide">
            Discover Your Dream
          </h2>
          <h2 className="text-[#A89292] font-['Bruno_Ace_SC',sans-serif] text-4xl md:text-5xl lg:text-6xl uppercase leading-[1.1] mb-8 italic tracking-wide">
            Architecture
          </h2>
          
          <p className="text-[#7A7275] text-[15px] md:text-[17px] leading-[1.8] max-w-[500px] font-light">
            We connect you with Kanpur's finest architects, studios, and design experts. Whether you're planning a luxury home, commercial space, or sustainable project — find the perfect architect to bring your vision to life.
          </p>
        </div>

        {/* Right Side Image */}
        <div className="flex-1 relative w-full min-h-[400px] md:min-h-[600px] flex items-center justify-center p-8 md:p-0">
          <div className="relative w-full max-w-[600px] aspect-square transform hover:scale-105 transition-transform duration-700 ease-in-out">
            <Image
              src="/modern-luxury-house.png"
              alt="Modern Luxury 3D House Model"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-contain filter drop-shadow-2xl"
              priority
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
