"use client";

import React from "react";
import Image from "next/image";
import { Info, Mountain, Triangle, Circle } from "lucide-react";

const brands = [
  {
    name: "Godrej Interio",
    tag: "Furniture Partner",
    logo: "https://upload.wikimedia.org/wikipedia/commons/2/29/Godrej_Group_Logo.svg",
    bgGradient: "from-blue-50 to-white",
    color: "#21408F",
    icon: Circle
  },
  {
    name: "Jaquar",
    tag: "Bath Fittings Partner",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ae/Jaquar_Logo.png/800px-Jaquar_Logo.png",
    bgGradient: "from-gray-50 to-white",
    color: "#4A4A4A",
    icon: Triangle
  },
  {
    name: "Kohler",
    tag: "Sanitary Partner",
    logo: "https://upload.wikimedia.org/wikipedia/commons/7/7b/Kohler_logo.svg",
    bgGradient: "from-slate-50 to-white",
    color: "#000000",
    icon: Circle
  },
  {
    name: "Greenply",
    tag: "Industrial Partner",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/67/Greenply_Logo.png/600px-Greenply_Logo.png",
    bgGradient: "from-green-50 to-white",
    color: "#007A3B",
    icon: Mountain
  },
  {
    name: "Havells",
    tag: "Electrical Partner",
    logo: "https://upload.wikimedia.org/wikipedia/commons/9/94/Havells_Logo.svg",
    bgGradient: "from-red-50 to-white",
    color: "#E31837",
    icon: Info
  },
];

export function BrandSlider() {
  // Duplicate array multiple times to ensure smooth infinite marquee scroll
  const sliderItems = [...brands, ...brands, ...brands, ...brands, ...brands];

  return (
    <div className="w-full py-16 md:py-24 overflow-hidden flex flex-col relative z-30 bg-ivory border-y border-[#867C7D]/10">

      <div className="text-center mb-10">
        {/* <p className="text-[#B78B5A] text-[10px] md:text-[11px] font-bold tracking-[3px] uppercase mb-2">
          Corporate Partners
        </p> */}
        <h2 className="font-display text-[28px] md:text-[36px] leading-[1.1] uppercase text-charcoal tracking-wide">
          Supported <span className="display-accent">By</span>
        </h2>
      </div>

      <div className="flex whitespace-nowrap animate-marquee items-center py-6">
        {sliderItems.map((brand, index) => (
          <div key={index} className="w-[100px] md:w-[140px] mx-3 md:mx-4 shrink-0 group cursor-pointer flex flex-col items-center gap-3 md:gap-4">

            {/* Box Container */}
            <div className={`w-[80px] h-[80px] md:w-[110px] md:h-[110px] rounded-[20px] md:rounded-[28px] overflow-hidden border border-charcoal/5 shadow-[0_4px_15px_rgba(0,0,0,0.04)] group-hover:shadow-[0_10px_25px_rgba(0,0,0,0.1)] group-hover:-translate-y-1 transition-all duration-300 flex items-center justify-center p-4 bg-gradient-to-br ${brand.bgGradient} bg-white relative`}>
              <Image
                src={brand.logo}
                alt={`${brand.name} logo`}
                fill
                sizes="110px"
                className="object-contain p-2 group-hover:scale-110 transition-transform duration-500 ease-out drop-shadow-sm"
              />
            </div>

            {/* Label */}
            <h4 className="font-sans text-[13px] md:text-[15px] text-charcoal font-semibold tracking-wide text-center">
              {brand.name}
            </h4>

          </div>
        ))}
      </div>
    </div>
  );
}
