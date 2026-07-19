"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";

type ArchitectRecord = {
  id?: string;
  name: string;
  image?: string;
  coverGradient?: string;
  studio?: string;
  role?: string;
  initials?: string;
  avatarColor?: string;
  tags?: string[];
  university?: string;
  graduationYear?: string;
};

interface ArchitectGridProps {
  architects: ArchitectRecord[];
}

export function ArchitectGrid({ architects }: ArchitectGridProps) {
  const [visibleCount, setVisibleCount] = useState(6);

  const visibleArchitects = architects.slice(0, visibleCount);
  const hasMore = visibleCount < architects.length;

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 6);
  };

  return (
    <section className="bg-[#F5F3EE] py-20 px-6 md:px-12 w-full">
      <div className="max-w-[1200px] mx-auto">
        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {visibleArchitects.map((architect) => (
            <div key={architect.id} className="bg-white rounded-[20px] overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 flex flex-col border border-black/5">
              
              {/* Cover Image */}
              <div className={`h-[220px] w-full relative ${architect.coverGradient || 'bg-charcoal'} flex items-center justify-center overflow-hidden`}>
                 {architect.image ? (
                   <Image src={architect.image} alt={architect.name} fill className="object-cover object-top" sizes="(max-width: 768px) 100vw, 33vw" />
                 ) : (
                   <>
                     <div className="absolute w-[40%] h-[60%] bg-black/20 bottom-0 left-[20%]"></div>
                     <div className="absolute w-[30%] h-[100%] bg-black/10 right-[15%]"></div>
                   </>
                 )}
              </div>

              {/* Content area */}
              <div className="p-8 pt-10 relative flex flex-col flex-grow bg-white">
                {/* Avatar */}
                <div className={`absolute -top-[24px] left-8 w-[48px] h-[48px] rounded-full ${architect.avatarColor || 'bg-charcoal'} border-[3px] border-white flex items-center justify-center text-white font-display text-sm z-10 shadow-sm`}>
                  {architect.initials}
                </div>

                <div className="mb-4">
                  <h3 className="text-[#111111] font-display text-[20px] tracking-wide mb-[2px] uppercase">
                    {architect.name}
                  </h3>
                  <p className="text-[#B78B5A] text-[9px] tracking-[1.5px] uppercase font-bold">
                    {architect.studio}
                  </p>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {architect.tags?.filter((t: string) => t.trim() !== "").map((tag: string) => (
                    <span key={tag} className="border border-[rgba(0,0,0,0.1)] text-[#888888] rounded-[50px] px-[14px] py-[4px] text-[9px] font-medium tracking-[0.5px]">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Education Stats */}
                <div className="flex justify-around items-center mb-8 border-t border-[rgba(0,0,0,0.04)] pt-6 mt-auto">
                  <div className="flex flex-col items-center text-center max-w-[50%]">
                    <span className="text-[#111111] text-[11px] font-bold truncate w-full" title={architect.university || "N/A"}>
                      {architect.university || "N/A"}
                    </span>
                    <span className="text-[#A0A0A0] text-[9px] font-semibold uppercase tracking-[1px] mt-1">University</span>
                  </div>
                  <div className="flex flex-col items-center text-center">
                    <span className="text-[#111111] text-[11px] font-bold">{architect.graduationYear || "N/A"}</span>
                    <span className="text-[#A0A0A0] text-[9px] font-semibold uppercase tracking-[1px] mt-1">Graduation</span>
                  </div>
                </div>

                {/* Action Button */}
                <Link href={`/architects/${architect.id}`} className="w-full mt-auto block bg-[#F5F3EE] hover:bg-[#EBE8E1] transition-colors duration-200 text-[#B78B5A] text-[10px] font-bold tracking-[1.5px] uppercase py-[12px] rounded-[8px] text-center">
                  View Profile &rarr;
                </Link>
              </div>
            </div>
          ))}
          
          {architects.length === 0 && (
            <div className="col-span-1 md:col-span-2 lg:col-span-3 flex flex-col items-center justify-center py-24 md:py-32 px-6 text-center border border-[#867C7D]/10 bg-white rounded-[24px] shadow-sm">
              <div className="w-16 h-16 rounded-full bg-[#F5F0EB] border border-[#B78B5A]/20 flex items-center justify-center mb-6 shadow-inner">
                <span className="text-[#B78B5A] text-2xl font-display italic">?</span>
              </div>
              <h3 className="text-charcoal font-display text-[20px] md:text-[24px] uppercase tracking-wide mb-3">No Architects Found</h3>
              <p className="text-[#867C7D] text-[13px] md:text-[14px] font-light max-w-md leading-[1.6]">
                We couldn&apos;t find any verified architects matching your current filters. Try adjusting your search criteria or checking back later.
              </p>
            </div>
          )}
        </div>
        
        {/* Pagination / Load More */}
        {hasMore && (
          <div className="mt-16 text-center">
              <button 
                onClick={handleLoadMore}
                className="border border-black/10 rounded-[50px] px-10 py-[12px] text-[11px] font-bold tracking-[1.5px] uppercase text-[#111111] hover:bg-white transition-colors duration-200 shadow-sm"
              >
                Load More Architects
              </button>
          </div>
        )}
      </div>
    </section>
  );
}
