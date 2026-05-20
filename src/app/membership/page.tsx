"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';
import { BrandSlider } from '@/components/home/BrandSlider';
import { ArchitectGrid } from '@/components/membership/ArchitectGrid';

export default function MembershipPage() {
  return (
    <>
      <div className="min-h-screen bg-[#F5F3EE] text-[#111111] relative overflow-hidden flex flex-col justify-center">

        {/* Background Architectural Image */}
        <div className="absolute right-0 top-0 w-full md:w-[60%] h-full opacity-20 md:opacity-100 mix-blend-multiply md:mix-blend-normal z-0">
          {/* Note: Using the existing house image. If a specific watercolor sketch is needed, just drop it in the public folder. */}
          <Image
            src="/modern-luxury-house.png"
            alt="Architecture Sketch"
            fill
            sizes="(max-width: 768px) 100vw, 60vw"
            className="object-cover object-left md:object-center"
            priority
          />
          {/* Smooth fade gradient to blend the image into the ivory background on desktop */}
          <div className="hidden md:block absolute inset-0 bg-gradient-to-r from-[#F5F3EE] via-[#F5F3EE]/40 to-transparent w-full"></div>
          <div className="hidden md:block absolute inset-0 bg-gradient-to-b from-[#F5F3EE] via-transparent to-transparent h-40"></div>
          <div className="hidden md:block absolute inset-0 bg-gradient-to-t from-[#F5F3EE] via-transparent to-transparent h-40 bottom-0 top-auto"></div>
        </div>

        {/* Main Content */}
        <div className="container mx-auto px-6 md:px-12 pt-32 pb-20 relative z-10 w-full flex-grow flex flex-col justify-center">
          <div className="max-w-xl">
            <p className="text-[#B78B5A] text-[10px] font-bold tracking-[2.5px] uppercase mb-4">
              231 Professionals Listed
            </p>

            <h1 className="font-['Bruno_Ace_SC',sans-serif] text-[48px] md:text-[64px] lg:text-[72px] leading-[1.05] uppercase tracking-wide mb-6">
              <span>Explore</span> <br className="hidden md:block" />
              <span className="text-[#B78B5A] italic">Architects</span>
            </h1>

            <p className="text-[#7A7A7A] text-[14px] md:text-[15px] leading-[1.7] font-light max-w-md mb-12">
              Discover Kanpur's finest architectural minds — verified, experienced, and ready to bring your vision to life.
            </p>

            {/* Search and Filters Bar */}
            <div className="flex flex-col gap-6 w-full max-w-[600px]">
              
              {/* Top Row: Search & Experience */}
              <div className="flex flex-col sm:flex-row gap-4 w-full">
                <div className="relative flex-grow">
                  <input
                    type="text"
                    placeholder="Search by name, studio, specialty..."
                    className="w-full bg-[#EAE5DF] border-none rounded-full px-6 py-[18px] text-[13px] text-[#111111] placeholder:text-[#A0A0A0] focus:outline-none focus:ring-2 focus:ring-[#B78B5A] shadow-inner transition-shadow"
                  />
                </div>

                <button className="sm:w-auto bg-[#EAE5DF] hover:bg-[#E0DBC5] transition-colors rounded-full px-6 py-[18px] text-[12px] font-medium text-[#111111] flex items-center justify-between gap-3 shadow-sm hover:shadow whitespace-nowrap">
                  Any Experience <ChevronDown size={14} className="text-[#7A7A7A]" />
                </button>
              </div>

              {/* Bottom Row: Register Now */}
              <div>
                <Link href="/membership/register" className="inline-flex w-full sm:w-auto bg-charcoal hover:bg-[#2A2A2A] transition-colors rounded-full px-10 py-[18px] text-[12px] font-bold tracking-widest uppercase text-white items-center justify-center gap-3 shadow-md hover:shadow-lg">
                  Register Now <span className="text-[#B78B5A]">&rarr;</span>
                </Link>
              </div>
            </div>

          </div>
        </div>
      </div>
      <BrandSlider />
      <ArchitectGrid />
    </>
  );
}
