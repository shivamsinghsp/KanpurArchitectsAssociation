"use client";

import React from "react";
import Link from "next/link";

export function OurExecutivesCTA() {
  return (
    <section className="bg-beige pt-16 w-full pb-8">
      <div className="section-container">
        <div className="w-full rounded-[28px] relative overflow-hidden flex flex-col md:flex-row items-center justify-between px-8 py-8 md:px-16 md:py-12 lg:px-24 bg-gradient-to-br from-graphite to-charcoal shadow-xl">
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-white/[0.05] rounded-full -translate-x-1/3 pointer-events-none" />
          <div className="absolute -right-20 -top-20 w-[300px] h-[300px] bg-bronze/10 rounded-full pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-full h-px bg-gradient-to-l from-transparent via-white/20 to-transparent pointer-events-none" />

          <div className="relative z-10 max-w-[650px] mb-6 md:mb-0">
            <h2 className="text-white font-display text-[30px] md:text-[38px] lg:text-[44px] leading-[1.1] tracking-wide mb-3 italic">
              Our Executives
            </h2>
            <p className="text-white/90 text-sm md:text-base leading-relaxed font-light max-w-[520px]">
              Discover the dedicated leadership team guiding the Kanpur Architects Association towards excellence and unity.
            </p>
          </div>

          <div className="relative z-10 shrink-0 md:ml-8">
            <Link
              href="/our-executives"
              className="bg-white hover:bg-beige transition-all duration-300 hover:scale-[1.02] rounded-full px-10 py-4 text-charcoal text-xs font-bold tracking-[0.2em] uppercase shadow-lg inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal"
            >
              View Leaders &rarr;
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
