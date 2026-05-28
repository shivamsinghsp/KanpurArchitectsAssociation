"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

export function FounderShowcase({ founders }: { founders: any[] }) {
  // Use mock data so the gorgeous design is visible immediately even if the DB is empty
  const displayFounders = founders && founders.length > 0 ? founders : [
    {
      _id: "mock1",
      name: "Ar. Anil Kumar Verma",
      designation: "Founder & Chairman",
      image: "/Anil Kumar Verma.jpg.jpeg",
      linkedin: "#",
      twitter: "#"
    },
    {
      _id: "mock2",
      name: "Ar. Dhirendra K. Mishra",
      designation: "Co-Founder",
      image: "/Dhirendra Kumar Mishra.jpg.jpeg",
      linkedin: "#",
    }
  ];

  return (
    <section className="bg-[#F5F0EB] w-full relative z-20 border-b border-[#1A1A1A]/5 overflow-hidden flex flex-col min-h-screen md:h-[100vh]">
      
      {/* Header Section - Compacted to give images more space */}
      <div className="max-w-[1400px] w-full mx-auto px-6 md:px-12 lg:px-16 pt-10 md:pt-14 pb-6 md:pb-8 relative z-10 flex-none">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-8">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center gap-4 mb-3 md:mb-4">
              <span className="w-10 md:w-12 h-[1px] bg-[#B78B5A]"></span>
              <p className="text-[#B78B5A] text-[9px] md:text-[11px] font-bold tracking-[0.3em] uppercase">
                Core Leadership
              </p>
            </div>
            <h2 className="font-display text-[32px] md:text-[48px] lg:text-[56px] leading-[1.05] uppercase text-[#1A1A1A] tracking-tight">
              Founding <br className="hidden md:block" />
              <span className="text-[#B78B5A] font-light italic md:pr-4"> Visionaries</span>
            </h2>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="md:max-w-lg border-l border-[#1A1A1A]/10 pl-4 md:pl-6 mb-1 md:mb-2"
          >
            <p className="text-[#867C7D] text-[12px] md:text-[14px] leading-[1.6] font-light">
              Masterminds behind the Kanpur Architects Association, bringing decades of unparalleled expertise to shape the skyline and foster a legacy of architectural excellence.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Edge-to-Edge Founders Layout - Expands to fill all remaining height */}
      <div className="w-full grid grid-cols-1 md:grid-cols-2 flex-1 min-h-[60vh] md:min-h-0">
        {displayFounders.map((founder, index) => (
          <motion.div
            key={founder._id.toString()}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: index * 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="group relative w-full h-full overflow-hidden bg-[#1A1A1A]"
          >
            {/* Background Image */}
            <Image
              src={founder.image}
              alt={founder.name}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-top grayscale group-hover:grayscale-0 group-hover:scale-[1.05] transition-all duration-[1.5s] ease-[0.16,1,0.3,1]"
            />
            
            {/* Elegant Gradient Overlay (Light Dark) */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A] via-[#1A1A1A]/40 to-transparent opacity-90 group-hover:opacity-75 transition-opacity duration-1000"></div>
            
            {/* Content perfectly anchored at the bottom */}
            <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12 lg:p-16 flex flex-col justify-end transform translate-y-4 group-hover:translate-y-0 transition-transform duration-700 ease-[0.16,1,0.3,1]">
              
              <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6">
                <div>
                  <p className="text-[#B78B5A] text-[10px] md:text-[12px] font-bold tracking-[0.3em] uppercase mb-3 opacity-80 group-hover:opacity-100 transition-opacity duration-700">
                    {founder.designation}
                  </p>
                  <h3 className="font-display text-[28px] md:text-[40px] lg:text-[48px] uppercase text-white tracking-wide leading-[1.05] mb-4">
                    {founder.name}
                  </h3>
                  {/* Expanding line */}
                  <div className="w-12 h-[2px] bg-white/20 group-hover:w-24 group-hover:bg-[#B78B5A] transition-all duration-1000 ease-[0.16,1,0.3,1]"></div>
                </div>

                {/* Social Links emerging on hover */}
                {(founder.linkedin || founder.twitter) && (
                  <div className="flex gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 delay-100 pb-1">
                    {founder.linkedin && (
                      <Link href={founder.linkedin} target="_blank" className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-[#B78B5A] hover:border-[#B78B5A] hover:scale-110 transition-all duration-300">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                      </Link>
                    )}
                    {founder.twitter && (
                      <Link href={founder.twitter} target="_blank" className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-[#B78B5A] hover:border-[#B78B5A] hover:scale-110 transition-all duration-300">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
                      </Link>
                    )}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

    </section>
  );
}
