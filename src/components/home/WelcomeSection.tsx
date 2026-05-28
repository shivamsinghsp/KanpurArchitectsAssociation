"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

export function WelcomeSection() {
  return (
    <section id="about-us" className="bg-ivory py-24 w-full">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="w-full max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16"
      >
        <div className="w-full bg-white rounded-[32px] overflow-hidden flex flex-col lg:flex-row border border-charcoal/10 shadow-[0_10px_50px_rgba(0,0,0,0.03)] relative">
          {/* Left Side Content */}
          <div className="flex-1 p-10 md:p-16 lg:p-20 z-10 flex flex-col justify-center">
            <p className="text-[#B78B5A] text-[11px] md:text-[12px] font-bold tracking-[0.25em] uppercase mb-6">
              About The Kanpur Architects Association
            </p>



            <div className="text-[#867C7D] text-[15px] md:text-[16px] leading-[1.8] font-light max-w-[600px] space-y-6">
              <p>
                The Kanpur Architects Association, established in 1984, is a distinguished professional body dedicated to the growth and advancement of architecture and urban development in Kanpur. Founded with the vision of bringing architects and design professionals onto a common platform, the association has consistently worked towards promoting architectural excellence, ethical practices, and sustainable development in the region.
              </p>
              <p>
                Over the years, the association has played an important role in encouraging professional collaboration, organizing seminars and design discussions, and supporting initiatives that preserve Kanpur’s architectural identity while embracing modern development. Through its active community of professionals, the Kanpur Architects Association continues to inspire innovation, knowledge-sharing, and responsible architectural practices for a better urban future.
              </p>
            </div>

            {/* Stats / Mini Cards */}
            {/* <div className="grid grid-cols-2 gap-6 mt-12 pt-10 border-t border-charcoal/10">
              <div>
                <p className="font-display text-[32px] text-charcoal mb-1">150+</p>
                <p className="text-[#867C7D] text-[11px] font-bold tracking-[0.1em] uppercase">Registered Members</p>
              </div>
              <div>
                <p className="font-display text-[32px] text-charcoal mb-1">25+</p>
                <p className="text-[#867C7D] text-[11px] font-bold tracking-[0.1em] uppercase">Years of Excellence</p>
              </div>
            </div> */}
          </div>

          {/* Right Side Image */}
          <div className="flex-1 relative w-full min-h-[400px] lg:min-h-full flex items-center justify-center p-6 md:p-8 bg-[#F5F0EB]">
            <div className="relative w-full h-full min-h-[400px] lg:min-h-[500px] rounded-[24px] overflow-hidden transform hover:scale-[1.02] transition-transform duration-700 ease-in-out shadow-xl border border-charcoal/5">
              <Image
                src="/kanpur-modern-architecture.png"
                alt="Kanpur Architectural Landmark"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
                priority
              />
              {/* Elegant overlay to integrate the image better with the premium feel */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/10 mix-blend-multiply"></div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
