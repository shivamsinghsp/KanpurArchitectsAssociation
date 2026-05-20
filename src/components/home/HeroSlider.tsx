"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

const slides = [
  {
    id: 1,
    title: "Annual Design Symposium 2024",
    category: "Event",
    image: "/NewTechArchitecturalDesign-scaled.jpeg",
    description: "Gathering the brightest minds in architecture to discuss sustainable urban futures."
  },
  {
    id: 2,
    title: "Heritage Conservation Project",
    category: "Initiative",
    image: "/modern-luxury-house.png",
    description: "Preserving Kanpur's historical landmarks with cutting-edge restoration techniques."
  },
  {
    id: 3,
    title: "Excellence Awards Gala",
    category: "Awards",
    image: "/OIP.jpg",
    description: "Celebrating outstanding contributions to architectural design and innovation."
  }
];

export function HeroSlider() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [Autoplay({ delay: 5000, stopOnInteraction: false })]);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);
  const scrollTo = useCallback((index: number) => emblaApi && emblaApi.scrollTo(index), [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi, setSelectedIndex]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
  }, [emblaApi, onSelect]);

  return (
    <section className="bg-ivory py-16 w-full">
      <div className="w-full max-w-[1500px] mx-auto px-4 md:px-8 lg:px-16">
        
        <div className="text-center mb-10">
          <p className="text-[#B78B5A] text-[10px] md:text-[11px] font-bold tracking-[3px] uppercase mb-3">
            Association Highlights
          </p>
          <h2 className="font-display text-[32px] md:text-[42px] leading-[1.1] uppercase text-charcoal tracking-wide">
            Featured <span className="text-[#B78B5A] italic">Initiatives</span>
          </h2>
        </div>

        <div className="relative group rounded-[24px] md:rounded-[32px] overflow-hidden shadow-2xl">
          {/* Embla Carousel Viewport */}
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex touch-pan-y">
              {slides.map((slide, index) => (
                <div 
                  className="flex-[0_0_100%] min-w-0 relative h-[500px] md:h-[700px]" 
                  key={slide.id}
                >
                  <Image
                    src={slide.image}
                    alt={slide.title}
                    fill
                    className="object-cover"
                    priority={index === 0}
                  />
                  {/* Subtle dark overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
                  
                  {/* Content Overlay */}
                  <div className="absolute bottom-0 left-0 w-full p-8 md:p-16 flex flex-col md:flex-row justify-between items-end gap-6">
                    <motion.div 
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: selectedIndex === index ? 1 : 0, y: selectedIndex === index ? 0 : 20 }}
                      transition={{ duration: 0.6, delay: 0.2 }}
                      className="max-w-[700px]"
                    >
                      <span className="inline-block px-4 py-1.5 bg-[#B78B5A] text-white text-[10px] font-bold tracking-[0.2em] uppercase rounded-full mb-4">
                        {slide.category}
                      </span>
                      <h3 className="font-display text-[32px] md:text-[56px] text-white uppercase leading-[1.1] tracking-wide mb-4 text-shadow-lg">
                        {slide.title}
                      </h3>
                      <p className="text-white/80 text-[14px] md:text-[16px] font-light leading-[1.6] max-w-[500px]">
                        {slide.description}
                      </p>
                    </motion.div>
                    
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: selectedIndex === index ? 1 : 0, scale: selectedIndex === index ? 1 : 0.9 }}
                      transition={{ duration: 0.6, delay: 0.4 }}
                    >
                      <button className="bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white hover:text-charcoal transition-colors duration-300 px-8 py-3 rounded-full text-white text-[11px] font-bold tracking-[0.15em] uppercase shadow-lg">
                        Learn More
                      </button>
                    </motion.div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Arrows */}
          <button 
            className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-[#B78B5A] hover:border-[#B78B5A] z-10"
            onClick={scrollPrev}
          >
            <ChevronLeft size={24} />
          </button>
          <button 
            className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-[#B78B5A] hover:border-[#B78B5A] z-10"
            onClick={scrollNext}
          >
            <ChevronRight size={24} />
          </button>

          {/* Dots */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3 z-10">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => scrollTo(index)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  index === selectedIndex 
                    ? "bg-[#B78B5A] w-8" 
                    : "bg-white/50 hover:bg-white/80"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
        
      </div>
    </section>
  );
}
