"use client";

import React from 'react';
import Image from 'next/image';
import { BrandSlider } from '@/components/home/BrandSlider';
import { EventsGrid } from '@/components/events/EventsGrid';

export default function EventsPage() {
  return (
    <>
      {/* Hero Section — Full-screen light layout */}
      <div className="min-h-screen bg-[#F5F0EB] text-[#3D3638] relative overflow-hidden flex flex-col justify-center">

        {/* Background Building Image */}
        <div className="absolute inset-0 w-full h-full z-0">
          <Image
            src="/events-hero.jpeg"
            alt="Modern Architecture Building"
            fill
            sizes="100vw"
            className="object-cover object-center opacity-[0.25]"
            priority
          />
          {/* Light gradient on left just for text readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#F5F0EB]/90 via-[#F5F0EB]/60 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#F5F0EB]/90 via-transparent to-[#F5F0EB]/40"></div>
          {/* Mobile: slightly darker overlay for text readability */}
          <div className="md:hidden absolute inset-0 bg-[#F5F0EB]/50"></div>
        </div>

        {/* Main Content */}
        <div className="container mx-auto px-6 md:px-12 pt-32 pb-20 relative z-10 w-full flex-grow flex flex-col justify-center">
          <div className="max-w-2xl">
            <p className="text-[#867C7D] text-[10px] md:text-[11px] font-bold tracking-[3px] uppercase mb-5">
              What&apos;s On
            </p>

            <h1 className="font-['Bruno_Ace_SC',sans-serif] text-[40px] md:text-[56px] lg:text-[68px] leading-[1.05] uppercase tracking-wide mb-6">
              Architecture<br />
              <span className="text-[#A89292] italic">Events</span> in Kanpur
            </h1>

            <p className="text-[#7A7275] text-[14px] md:text-[15px] leading-[1.7] font-light max-w-md">
              Workshops, exhibitions, competitions, and meetups for Kanpur&apos;s thriving design community.
            </p>
          </div>
        </div>
      </div>

      {/* Brand Slider */}
      <BrandSlider />

      {/* Events Grid Section */}
      <EventsGrid />
    </>
  );
}
