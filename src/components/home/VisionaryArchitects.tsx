"use client";

import React from "react";
import Link from "next/link";

export function VisionaryArchitects() {
  return (
    <section className="bg-[#F5F0EB] py-10 w-full">
      <div className="w-full max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16">
        <div
          className="w-full rounded-[28px] relative overflow-hidden flex flex-col md:flex-row items-center justify-between px-8 py-8 md:px-16 md:py-12 lg:px-24 lg:py-12 shadow-xl"
          style={{
            background:
              "linear-gradient(135deg, #1a3a4a 0%, #2a5a6a 30%, #3a7a8a 60%, #4a8a9a 100%)",
          }}
        >
          {/* Decorative Background Elements */}
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-white/[0.04] rounded-full translate-x-1/3 pointer-events-none"></div>
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[380px] h-[380px] bg-white/[0.06] rounded-full translate-x-1/4 pointer-events-none"></div>
          <div className="absolute -left-20 -bottom-20 w-[300px] h-[300px] bg-white/[0.03] rounded-full pointer-events-none"></div>

          {/* Subtle shimmer line */}
          <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none"></div>

          {/* Text Content */}
          <div className="relative z-10 max-w-[650px] mb-6 md:mb-0">
            <h2 className="text-white font-display text-[30px] md:text-[38px] lg:text-[44px] leading-[1.1] tracking-wide mb-3 italic">
              Our Members
            </h2>
            <p className="text-white/80 text-[13px] md:text-[14px] leading-[1.7] font-light max-w-[520px] tracking-wide">
              Meet the talented architects and professionals driving innovation
              and collaboration in Kanpur&apos;s architectural landscape.
            </p>
          </div>

          {/* Action Button */}
          <div className="relative z-10 shrink-0 md:ml-8">
            <Link
              href="/members"
              className="bg-white hover:bg-gray-50 transition-all duration-300 hover:scale-105 rounded-[50px] px-10 py-[16px] text-[#1a3a4a] text-[12px] font-bold tracking-[0.2em] uppercase shadow-lg inline-block"
            >
              View More &rarr;
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
