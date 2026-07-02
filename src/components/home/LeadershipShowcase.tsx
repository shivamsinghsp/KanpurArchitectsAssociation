"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const leaders = [
  {
    name: "Ar. Anil Kumar Verma",
    designation: "President",
    image: "/Anil Kumar Verma.jpg.jpeg",
    quote:
      "Architecture and Town Planning has always been practiced by human beings in all parts of the world since ancient times. Monuments like Taj Mahal",
    href: "/president",
  },
  {
    name: "Ar. Dhirendra K. Mishra",
    designation: "General Secretary",
    image: "/Dhirendra Kumar Mishra.jpeg",
    quote:
      "Architects play a vital role in shaping up the society through their endeavour in practising architecture, interior and landscape. They are in endless quest",
    href: "/general-secretary",
  },
];

export function LeadershipShowcase() {
  return (
    <section id="leadership" className="bg-ivory py-12 md:py-16 w-full">
      <div className="max-w-[1400px] w-full mx-auto px-6 md:px-12 lg:px-16">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16 md:mb-20"
        >
          <div className="flex items-center justify-center gap-4 mb-5">
            <span className="w-8 h-[1px] bg-[#B78B5A]"></span>
            <p className="text-[#B78B5A] text-[10px] md:text-[11px] font-bold tracking-[3px] uppercase">
              Association Leadership
            </p>
            <span className="w-8 h-[1px] bg-[#B78B5A]"></span>
          </div>
          <h2 className="font-display text-[32px] md:text-[44px] leading-[1.1] uppercase text-charcoal tracking-wide">
            Our <span className="text-[#B78B5A] italic">Visionaries</span>
          </h2>
        </motion.div>

        {/* 2-Column Leadership Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {leaders.map((leader, index) => (
            <motion.div
              key={leader.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: index * 0.15 }}
              className="h-full"
            >
              <Link href={leader.href} prefetch={false} className="group block h-full">
                <div className="bg-white rounded-[24px] border border-charcoal/[0.06] shadow-[0_8px_40px_rgba(0,0,0,0.04)] group-hover:shadow-[0_16px_60px_rgba(0,0,0,0.08)] transition-all duration-500 flex flex-col h-full p-7 md:p-8 lg:p-10">

                  {/* Header: Image + Name + Designation */}
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 sm:gap-6 mb-8">
                    <div className="relative w-24 h-24 md:w-28 md:h-28 rounded-full overflow-hidden shadow-sm shrink-0 border-4 border-[#F5F0EB] group-hover:border-[#B78B5A]/20 transition-colors duration-500">
                      <Image
                        src={leader.image}
                        alt={leader.name}
                        fill
                        sizes="(max-width: 768px) 120px, 120px"
                        className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                    <div className="flex flex-col">
                      <h3 className="font-display text-[22px] md:text-[26px] uppercase text-charcoal tracking-wide leading-tight mb-2">
                        {leader.name}
                      </h3>
                      <div className="inline-flex">
                        <span className="px-4 py-1.5 bg-[#B78B5A]/10 text-[#B78B5A] text-[9px] md:text-[10px] font-bold tracking-[0.2em] uppercase rounded-full border border-[#B78B5A]/20">
                          {leader.designation}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Quote */}
                  <blockquote className="relative flex-grow text-[#867C7D] text-[15px] md:text-[16px] leading-[1.8] font-light pl-6 border-l-2 border-[#B78B5A]/40">
                    <span className="text-[#B78B5A]/20 font-display text-[40px] absolute -top-3 -left-2 leading-none">&ldquo;</span>
                    {leader.quote}...... <span className="text-[#B78B5A] font-medium group-hover:text-charcoal transition-colors duration-300">See more</span>
                  </blockquote>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
