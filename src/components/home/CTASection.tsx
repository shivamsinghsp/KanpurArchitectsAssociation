"use client";

import React from "react";
import Link from "next/link";

export function CTASection() {
  return (
    <section className="bg-[#F5F0EB] pb-16 w-full pt-8">
      <div className="w-full max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16">
        <div className="w-full bg-gradient-to-br from-[#B78B5A] to-[#8a5e2a] rounded-[32px] relative overflow-hidden flex flex-col md:flex-row items-center justify-between px-8 py-6 md:px-16 md:py-10 lg:px-24 lg:py-10 shadow-xl">

          {/* Decorative Background Element */}
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-black/5 rounded-full translate-x-1/3 pointer-events-none"></div>
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-white/10 rounded-full translate-x-1/4 pointer-events-none"></div>

          {/* Text Content */}
          <div className="relative z-10 max-w-[700px] mb-6 md:mb-0">
            <h2 className="text-white font-display text-[28px] md:text-[36px] lg:text-[42px] uppercase leading-[1.1] tracking-wide mb-2">
              Become a Member of

            </h2>
            <p className="text-white/90 text-[13px] md:text-[14px] leading-[1.6] font-light max-w-[500px] tracking-wide">
              Join the Kanpur Architects Association to connect, collaborate, and contribute to the future of architectural excellence.
            </p>
          </div>

          {/* Action Button */}
          <div className="relative z-10 shrink-0 md:ml-8">
            <Link href="/membership/register" className="bg-white hover:bg-gray-50 transition-all duration-300 hover:scale-105 rounded-[50px] px-10 py-[16px] text-charcoal text-[12px] font-bold tracking-[0.2em] uppercase shadow-lg inline-block">
              Register Now &rarr;
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
