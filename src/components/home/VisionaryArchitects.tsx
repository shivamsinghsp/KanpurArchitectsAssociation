"use client";

import React from "react";
import Link from "next/link";

export function VisionaryArchitects() {
  return (
    <section className="bg-beige section-padding-sm w-full">
      <div className="section-container">
        <div className="w-full rounded-[28px] relative overflow-hidden flex flex-col md:flex-row items-center justify-between px-8 py-8 md:px-16 md:py-12 lg:px-24 bg-gradient-to-br from-charcoal via-charcoal to-graphite shadow-xl">
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-white/[0.04] rounded-full translate-x-1/3 pointer-events-none" />
          <div className="absolute -left-20 -bottom-20 w-[300px] h-[300px] bg-bronze/10 rounded-full pointer-events-none" />
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-bronze-light/30 to-transparent pointer-events-none" />

          <div className="relative z-10 max-w-[650px] mb-6 md:mb-0">
            <h2 className="text-white font-display text-[30px] md:text-[38px] lg:text-[44px] leading-[1.1] tracking-wide mb-3 italic">
              Our Members
            </h2>
            <p className="text-white/90 text-sm md:text-base leading-relaxed font-light max-w-[520px]">
              Meet the talented architects and professionals driving innovation
              and collaboration in Kanpur&apos;s architectural landscape.
            </p>
          </div>

          <div className="relative z-10 shrink-0 md:ml-8">
            <Link
              href="/members"
              className="bg-white hover:bg-beige transition-all duration-300 hover:scale-[1.02] rounded-full px-10 py-4 text-charcoal text-xs font-bold tracking-[0.2em] uppercase shadow-lg inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze-light/50 focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal"
            >
              View More &rarr;
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
