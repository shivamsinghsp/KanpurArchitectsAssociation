"use client";

import React from 'react';
import Image from 'next/image';
import { BrandSlider } from '@/components/home/BrandSlider';
import { EventsGrid } from '@/components/events/EventsGrid';

export default function EventsPage() {
  return (
    <>
      {/* Hero Section — Full-screen light layout */}
      <div className="min-h-screen bg-[#F5F0EB] text-charcoal relative overflow-hidden flex flex-col justify-center">

        {/* Background Building Image */}
        <div className="absolute inset-0 w-full h-full z-0">
          <Image
            src="/events-hero.jpeg"
            alt="Modern Architecture Building"
            fill
            sizes="100vw"
            className="object-cover object-center"
            priority
          />
          {/* Dark gradient overlay for text readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A]/90 via-[#1A1A1A]/60 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/90 via-transparent to-[#1A1A1A]/30"></div>
          {/* Mobile dark overlay */}
          <div className="md:hidden absolute inset-0 bg-[#1A1A1A]/50"></div>
        </div>

        {/* Main Content */}
        <div className="container mx-auto px-6 md:px-12 pt-32 pb-20 relative z-10 w-full flex-grow flex flex-col justify-center">
          <div className="max-w-2xl">
            <p className="text-[#B78B5A] text-[10px] md:text-[11px] font-bold tracking-[3px] uppercase mb-5">
              What&apos;s On
            </p>

            <h1 className="font-display text-[40px] md:text-[56px] lg:text-[68px] leading-[1.05] uppercase tracking-wide mb-6 text-white">
              Architecture<br />
              <span className="text-[#EAE5DF] italic">Events</span> in Kanpur
            </h1>

            <p className="text-white/80 text-[14px] md:text-[15px] leading-[1.7] font-light max-w-md">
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
