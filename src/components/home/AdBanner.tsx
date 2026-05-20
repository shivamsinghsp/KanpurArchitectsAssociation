"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';

const ads = [
  {
    id: 1,
    image: "/ad_bathroom.png",
    title: "LUXURY BATH FITTINGS",
    subtitle: "Up To 40% Off",
    brand: "JAQUAR PREMIUM",
  },
  {
    id: 2,
    image: "/ad_furniture.png",
    title: "ELEVATE YOUR LIVING",
    subtitle: "Exclusive Festive Collection",
    brand: "GODREJ INTERIO",
  },
  {
    id: 3,
    image: "/ad_wood.png",
    title: "PREMIUM TEXTURES",
    subtitle: "New Architectural Series",
    brand: "GREENPLY",
  }
];

export function AdBanner() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % ads.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full bg-ivory py-8 md:py-12">
      <div className="w-full max-w-[1200px] mx-auto px-6 md:px-12 flex flex-col items-center">

        {/* Section Header */}
        <div className="text-center mb-10 md:mb-14">
          {/* <p className="text-[#B78B5A] text-[10px] md:text-[11px] font-bold tracking-[3px] uppercase mb-2">
            Corporate Partners
          </p> */}
          <h2 className="font-display text-[28px] md:text-[36px] leading-[1.1] uppercase text-charcoal tracking-wide">
            Supported <span className="text-[#B78B5A] italic">By</span>
          </h2>
        </div>

        {/* Main Image Card */}
        <div className="relative w-full aspect-[4/5] md:aspect-[16/7] rounded-[24px] overflow-hidden shadow-[0_15px_50px_rgba(0,0,0,0.15)] mb-8">

          {/* Ad Badge */}
          <div className="absolute top-4 right-4 md:top-6 md:right-6 z-20">
            <span className="bg-black/30 backdrop-blur-md text-white/90 text-[11px] font-bold px-3 py-1.5 rounded-[8px] tracking-widest border border-white/10">
              AD
            </span>
          </div>

          {/* Carousel */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="absolute inset-0 w-full h-full"
            >
              <Image
                src={ads[currentIndex].image}
                alt={ads[currentIndex].title}
                fill
                className="object-cover"
                priority
              />

              {/* Gradient Overlay for Text Readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>

              {/* Content Content */}
              <div className="absolute bottom-0 w-full p-8 md:p-14 flex flex-col items-center text-center">
                <h2 className="font-sans text-[32px] md:text-[46px] lg:text-[60px] text-white font-bold tracking-wide mb-1 drop-shadow-md">
                  {ads[currentIndex].title}
                </h2>
                <p className="text-white/90 text-[16px] md:text-[22px] font-medium tracking-wide mb-8 drop-shadow-sm">
                  {ads[currentIndex].subtitle}
                </p>

                <p className="text-white text-[13px] md:text-[16px] tracking-[0.4em] font-light uppercase">
                  {ads[currentIndex].brand}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Pagination Dots (Outside) */}
        <div className="flex justify-center gap-2.5 z-20">
          {ads.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`h-[7px] rounded-full transition-all duration-300 ${idx === currentIndex ? "bg-charcoal/80 w-6" : "bg-charcoal/20 w-[7px] hover:bg-charcoal/40"
                }`}
            />
          ))}
        </div>

      </div>
    </div>
  );
}
