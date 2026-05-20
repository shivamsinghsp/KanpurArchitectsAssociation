"use client";

import React from "react";
import { Info, Mountain, Triangle, Circle, BarChart3 } from "lucide-react";

const brands = [
  { name: "digitide", icon: Info, color: "#636262" },
  { name: "paytm", icon: Mountain, color: "#6d82b4" },
  { name: "AXIS BANK", icon: Triangle, color: "#ae3f67" },
  { name: "lenskart", icon: Circle, color: "#4b4478" },
  { name: "Justdial", icon: BarChart3, color: "#f38f31" },
];

export function BrandSlider() {
  const sliderItems = [...brands, ...brands, ...brands, ...brands, ...brands, ...brands, ...brands, ...brands];

  return (
    <div className="w-full py-10 md:py-15 overflow-hidden flex relative z-30 bg-[#F5F0EB] border-y border-[#867C7D]/10">
      <div className="flex whitespace-nowrap animate-marquee items-center">
        {sliderItems.map((brand, index) => (
          <div key={index} className="flex items-center gap-2.5 md:gap-3.5 mx-8 md:mx-16 shrink-0 transition-opacity duration-300 hover:opacity-80" style={{ color: brand.color }}>
            <brand.icon className="w-6 h-6 md:w-8 md:h-8" strokeWidth={2} />
            <span className="text-lg md:text-2xl font-extrabold tracking-tight font-sans">
              {brand.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
