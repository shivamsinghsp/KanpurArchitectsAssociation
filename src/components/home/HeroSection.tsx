"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";

export function HeroSection() {
  return (
    <section className="relative min-h-screen bg-[#F5F0EB] pt-32 pb-20 flex items-center justify-center overflow-hidden">
      <div className="max-w-[1400px] w-full mx-auto px-6 md:px-12 lg:px-16">

        {/* Intro text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-20"
        >
          <p className="text-[#B78B5A] text-[10px] md:text-[12px] font-bold tracking-[3px] uppercase mb-4">
            Welcome to Kanpur Architects Association
          </p>
          {/* <h1 className="font-display text-[36px] md:text-[56px] lg:text-[70px] leading-[1.1] uppercase text-[#958B8C] tracking-wide">
            Meet Our <span className="text-[#B78B5A] italic">Leadership</span>
          </h1> */}
        </motion.div>

        {/* 2-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 lg:gap-16">

          {/* President */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="group flex flex-col items-center bg-white rounded-[24px] p-6 md:p-10 border border-[#867C7D]/10 shadow-[0_8px_40px_rgba(0,0,0,0.04)] hover:shadow-[0_16px_60px_rgba(0,0,0,0.08)] transition-all duration-500"
          >
            <div className="relative w-full aspect-[4/5] max-w-[400px] mb-8 overflow-hidden rounded-[16px] bg-[#F5F0EB]">
              <Image
                src="/OIP.jpg"
                alt="Ar. Anil Verma, President of Kanpur Architects Association"
                fill
                className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                priority
              />
            </div>
            <div className="text-center">
              <h2 className="font-display text-[24px] md:text-[32px] text-charcoal uppercase tracking-wide mb-2 group-hover:text-[#B78B5A] transition-colors duration-300">
                Ar. Anil Verma
              </h2>
              <p className="text-[#867C7D] text-[11px] md:text-[13px] font-bold tracking-[2px] uppercase">
                President, Kanpur Architects Association
              </p>
            </div>
          </motion.div>

          {/* Secretary */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
            className="group flex flex-col items-center bg-white rounded-[24px] p-6 md:p-10 border border-[#867C7D]/10 shadow-[0_8px_40px_rgba(0,0,0,0.04)] hover:shadow-[0_16px_60px_rgba(0,0,0,0.08)] transition-all duration-500"
          >
            <div className="relative w-full aspect-[4/5] max-w-[400px] mb-8 overflow-hidden rounded-[16px] bg-[#F5F0EB]">
              <Image
                src="/Ar.-Dhirendra-Mishra-Secretary.png"
                alt="Ar. Dhirendra Mishra, General Secretary"
                fill
                className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                priority
              />
            </div>
            <div className="text-center">
              <h2 className="font-display text-[24px] md:text-[32px] text-charcoal uppercase tracking-wide mb-2 group-hover:text-[#B78B5A] transition-colors duration-300">
                Ar. Dhirendra Mishra
              </h2>
              <p className="text-[#867C7D] text-[11px] md:text-[13px] font-bold tracking-[2px] uppercase">
                General Secretary
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}