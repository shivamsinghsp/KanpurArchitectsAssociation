"use client";

import React from "react";
import Link from "next/link";

export function CTASection() {
  return (
    <section className="bg-beige pb-16 w-full pt-8">
      <div className="section-container">
        <div className="w-full bg-gradient-to-br from-bronze to-bronze/80 rounded-[32px] relative overflow-hidden flex flex-col md:flex-row items-center justify-between px-8 py-8 md:px-16 md:py-10 lg:px-24 shadow-xl">
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-black/5 rounded-full translate-x-1/3 pointer-events-none" />
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-white/10 rounded-full translate-x-1/4 pointer-events-none" />

          <div className="relative z-10 max-w-[700px] mb-6 md:mb-0">
            <h2 className="text-white font-display text-[28px] md:text-[36px] lg:text-[42px] uppercase leading-[1.1] tracking-wide mb-2">
              Become a Member of
            </h2>
            <p className="text-white/95 text-sm md:text-base leading-relaxed font-light max-w-[500px]">
              Join the Kanpur Architect Association to connect, collaborate, and contribute to the future of architectural excellence.
            </p>
          </div>

          <div className="relative z-10 shrink-0 md:ml-8">
            <Link
              href="/membership#registration-form"
              className="bg-white hover:bg-beige transition-all duration-300 hover:scale-[1.02] rounded-full px-10 py-4 text-charcoal text-xs font-bold tracking-[0.2em] uppercase shadow-lg inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 focus-visible:ring-offset-2 focus-visible:ring-offset-bronze"
            >
              Register Now &rarr;
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
