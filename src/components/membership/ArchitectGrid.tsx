"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";

interface Architect {
  id: string;
  name: string;
  studio: string;
  tags: string[];
  rating: number;
  experience: number;
  projects: number;
  initials: string;
  avatarColor: string;
  coverGradient: string;
}

const architects: Architect[] = [
  {
    id: "rajiv-varma",
    name: "Rajiv Varma",
    studio: "VARMA DESIGN STUDIO",
    tags: ["Residential", "Luxury"],
    rating: 4.9,
    experience: 18,
    projects: 62,
    initials: "RV",
    avatarColor: "bg-[#8C6D46]",
    coverGradient: "bg-[#25201A]",
  },
  {
    id: "priya-khandelwal",
    name: "Priya Khandelwal",
    studio: "GREEN ARC STUDIO",
    tags: ["Sustainable", "Urban"],
    rating: 4.8,
    experience: 12,
    projects: 41,
    initials: "PK",
    avatarColor: "bg-[#2C4A3B]",
    coverGradient: "bg-[#1E2521]",
  },
  {
    id: "ankit-sharma",
    name: "Ankit Sharma",
    studio: "AS ARCHITECTURE",
    tags: ["Commercial", "Interior"],
    rating: 4.7,
    experience: 9,
    projects: 28,
    initials: "AS",
    avatarColor: "bg-[#433152]",
    coverGradient: "bg-[#1F1B24]",
  },
  {
    id: "meera-singh",
    name: "Meera Singh",
    studio: "URBAN CANVAS",
    tags: ["Minimalist", "Public Spaces"],
    rating: 4.9,
    experience: 15,
    projects: 55,
    initials: "MS",
    avatarColor: "bg-[#5D4037]",
    coverGradient: "bg-[#1D1614]",
  },
  {
    id: "vikram-ahuja",
    name: "Vikram Ahuja",
    studio: "AHUJA & ASSOCIATES",
    tags: ["Industrial", "Corporate"],
    rating: 4.6,
    experience: 22,
    projects: 110,
    initials: "VA",
    avatarColor: "bg-[#37474F]",
    coverGradient: "bg-[#161C1F]",
  },
  {
    id: "zara-khan",
    name: "Zara Khan",
    studio: "ZK DESIGNS",
    tags: ["Landscape", "Residential"],
    rating: 4.8,
    experience: 8,
    projects: 34,
    initials: "ZK",
    avatarColor: "bg-[#827717]",
    coverGradient: "bg-[#211E06]",
  }
];

export function ArchitectGrid() {
  return (
    <section className="bg-[#F5F3EE] py-20 px-6 md:px-12 w-full">
      <div className="max-w-[1200px] mx-auto">
        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {architects.map((architect) => (
            <div key={architect.id} className="bg-white rounded-[20px] overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 flex flex-col border border-black/5">
              
              {/* Cover Image Placeholder */}
              <div className={`h-[220px] w-full relative bg-gray-100 flex items-center justify-center overflow-hidden`}>
                <Image 
                  src="/modern-luxury-house.png" 
                  alt="Architect Cover" 
                  fill 
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover opacity-90 transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent z-0"></div>
              </div>

              {/* Content area */}
              <div className="p-8 pt-10 relative flex flex-col flex-grow bg-white">
                {/* Avatar */}
                <div className={`absolute -top-[24px] left-8 w-[48px] h-[48px] rounded-full ${architect.avatarColor} border-[3px] border-white flex items-center justify-center text-white font-display text-sm z-10 shadow-sm`}>
                  {architect.initials}
                </div>

                <div className="mb-4">
                  <h3 className="text-charcoal font-display text-[20px] tracking-wide mb-[2px] uppercase">
                    {architect.name}
                  </h3>
                  <p className="text-[#B78B5A] text-[9px] tracking-[1.5px] uppercase font-bold">
                    {architect.studio}
                  </p>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {architect.tags.map(tag => (
                    <span key={tag} className="border border-[rgba(0,0,0,0.1)] text-[#888888] rounded-[50px] px-[14px] py-[4px] text-[9px] font-medium tracking-[0.5px]">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Stats */}
                <div className="flex justify-between items-center mb-8 border-t border-[rgba(0,0,0,0.04)] pt-6 mt-auto">
                  <div className="flex flex-col">
                    <span className="text-charcoal text-[13px] font-bold flex items-center gap-[2px]">
                      {architect.rating} <span className="text-[10px]">★</span>
                    </span>
                    <span className="text-[#A0A0A0] text-[9px] font-semibold uppercase tracking-[1px] mt-1">Rating</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="text-charcoal text-[13px] font-bold">{architect.experience} Yrs</span>
                    <span className="text-[#A0A0A0] text-[9px] font-semibold uppercase tracking-[1px] mt-1">Experience</span>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="text-charcoal text-[13px] font-bold">{architect.projects}</span>
                    <span className="text-[#A0A0A0] text-[9px] font-semibold uppercase tracking-[1px] mt-1">Projects</span>
                  </div>
                </div>

                {/* Action Button */}
                <Link href={`/architects/${architect.id}`} className="w-full mt-auto block bg-[#F5F3EE] hover:bg-[#EBE8E1] transition-colors duration-200 text-[#B78B5A] text-[10px] font-bold tracking-[1.5px] uppercase py-[12px] rounded-[8px] text-center">
                  View Profile &rarr;
                </Link>
              </div>
            </div>
          ))}
        </div>
        
        {/* Pagination / Load More */}
        <div className="mt-16 text-center">
            <button className="border border-black/10 rounded-[50px] px-10 py-[12px] text-[11px] font-bold tracking-[1.5px] uppercase text-charcoal hover:bg-white transition-colors duration-200 shadow-sm">
              Load More Architects
            </button>
        </div>
      </div>
    </section>
  );
}
