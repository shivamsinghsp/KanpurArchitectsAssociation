"use client";

import React, { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { usePrefersReducedMotion } from '@/lib/hooks/usePrefersReducedMotion';

interface Ad {
  id: string;
  image: string;
  title: string;
  subtitle: string;
  brand: string;
}

interface AdBannerProps {
  ads: Ad[];
}

export function AdBanner({ ads }: AdBannerProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const reduceMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (!ads || ads.length <= 1 || isPaused || reduceMotion) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % ads.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [ads, isPaused, reduceMotion]);

  const goToSlide = useCallback((idx: number) => {
    setCurrentIndex(idx);
  }, []);

  if (!ads || ads.length === 0) {
    return null;
  }

  return (
    <div className="w-full bg-ivory py-8 md:py-12">
      <div className="w-full max-w-[1200px] mx-auto px-6 md:px-12 flex flex-col items-center">
        <div className="text-center mb-10 md:mb-14">
          <h2 className="font-display text-[28px] md:text-[36px] leading-[1.1] uppercase text-charcoal tracking-wide">
            Supported <span className="text-bronze italic">By</span>
          </h2>
        </div>

        <div
          className="relative w-full aspect-[4/5] md:aspect-[16/7] rounded-3xl overflow-hidden shadow-[0_15px_50px_rgba(0,0,0,0.15)] mb-8"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
        >
          <div className="absolute top-4 right-4 md:top-6 md:right-6 z-20">
            <span className="bg-black/30 backdrop-blur-md text-white/90 text-[11px] font-bold px-3 py-1.5 rounded-lg tracking-widest border border-white/10">
              AD
            </span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={reduceMotion ? false : { opacity: 0, x: 100 }}
              animate={reduceMotion ? undefined : { opacity: 1, x: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, x: -100 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="absolute inset-0 w-full h-full"
            >
              <Image
                src={ads[currentIndex].image}
                alt={ads[currentIndex].title}
                fill
                sizes="(max-width: 768px) 100vw, 1200px"
                className="object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

              <div className="absolute bottom-0 w-full p-8 md:p-14 flex flex-col items-center text-center">
                <h3 className="font-sans text-[32px] md:text-[46px] lg:text-[60px] text-white font-bold tracking-wide mb-1 drop-shadow-md">
                  {ads[currentIndex].title}
                </h3>
                <p className="text-white/90 text-base md:text-[22px] font-medium tracking-wide mb-8 drop-shadow-sm">
                  {ads[currentIndex].subtitle}
                </p>
                <p className="text-white text-sm md:text-base tracking-[0.4em] font-light uppercase">
                  {ads[currentIndex].brand}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {ads.length > 1 && (
          <div className="flex justify-center gap-2.5 z-20" role="tablist" aria-label="Advertisement slides">
            {ads.map((ad, idx) => (
              <button
                key={ad.id || idx}
                type="button"
                role="tab"
                aria-selected={idx === currentIndex}
                aria-label={`Show advertisement: ${ad.title}`}
                onClick={() => goToSlide(idx)}
                className={`h-2 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze/40 focus-visible:ring-offset-2 ${
                  idx === currentIndex ? "bg-charcoal/80 w-6" : "bg-charcoal/20 w-2 hover:bg-charcoal/40"
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
