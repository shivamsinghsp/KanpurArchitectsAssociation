"use client";

import React from "react";
import { Info, Mountain, Triangle, Circle, BarChart3 } from "lucide-react";

const brands = [
  {
    name: "Digitide",
    tag: "Digital Partner",
    // Using a placeholder tech logo for Digitide
    logo: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
    bgGradient: "from-blue-50 to-white",
    color: "#636262",
    icon: Info
  },
  {
    name: "Paytm",
    tag: "Payment Partner",
    logo: "https://upload.wikimedia.org/wikipedia/commons/c/cd/Paytm_logo.svg",
    bgGradient: "from-blue-50 to-white",
    color: "#6d82b4",
    icon: Mountain
  },
  {
    name: "Axis Bank",
    tag: "Banking Partner",
    logo: "https://upload.wikimedia.org/wikipedia/commons/1/1a/Axis_Bank_logo.svg",
    bgGradient: "from-rose-50 to-white",
    color: "#ae3f67",
    icon: Triangle
  },
  {
    name: "Lenskart",
    tag: "Vision Partner",
    logo: "https://upload.wikimedia.org/wikipedia/en/5/5f/Lenskart_logo.svg",
    bgGradient: "from-teal-50 to-white",
    color: "#4b4478",
    icon: Circle
  },
  {
    name: "Justdial",
    tag: "Search Partner",
    logo: "https://upload.wikimedia.org/wikipedia/commons/c/cc/Justdial_logo.png",
    bgGradient: "from-orange-50 to-white",
    color: "#f38f31",
    icon: BarChart3
  },
];

export function BrandSlider() {
  // Duplicate array multiple times to ensure smooth infinite marquee scroll
  const sliderItems = [...brands, ...brands, ...brands, ...brands, ...brands];

  return (
    <div className="w-full py-16 md:py-24 overflow-hidden flex flex-col relative z-30 bg-ivory border-y border-[#867C7D]/10">

      <div className="text-center mb-10">
        <p className="text-[#B78B5A] text-[10px] md:text-[11px] font-bold tracking-[3px] uppercase mb-2">
          Corporate Partners
        </p>
        <h2 className="font-display text-[28px] md:text-[36px] leading-[1.1] uppercase text-charcoal tracking-wide">
          Supported <span className="text-[#B78B5A] italic">By</span>
        </h2>
      </div>

      <div className="flex whitespace-nowrap animate-marquee items-center">
        {sliderItems.map((brand, index) => (
          <div key={index} className="w-[260px] md:w-[320px] mx-4 md:mx-5 shrink-0 group cursor-pointer">
            <div className="bg-white rounded-[24px] overflow-hidden border border-charcoal/5 shadow-[0_8px_30px_rgba(0,0,0,0.03)] group-hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)] group-hover:-translate-y-2 transition-all duration-500 flex flex-col">

              {/* Logo Header Area */}
              <div className={`relative w-full h-[160px] flex items-center justify-center p-4 bg-gradient-to-br ${brand.bgGradient} border-b border-charcoal/5`}>
                <img
                  src={brand.logo}
                  alt={`${brand.name} logo`}
                  className="max-w-[140px] max-h-[60px] object-contain group-hover:scale-110 transition-transform duration-700 ease-out drop-shadow-sm"
                  loading="lazy"
                />

                {/* Partner Tag */}
                <div className="absolute top-4 left-4">
                  <span
                    className="inline-block px-3 py-1.5 bg-white/90 backdrop-blur-md rounded-[8px] text-[9px] font-bold tracking-[0.15em] uppercase shadow-sm border border-black/5"
                    style={{ color: brand.color }}
                  >
                    {brand.tag}
                  </span>
                </div>
              </div>

              {/* Content Footer */}
              <div className="p-5 md:p-6 flex items-center justify-between bg-white">
                <h4 className="font-display text-[22px] md:text-[24px] text-charcoal tracking-wide">
                  {brand.name}
                </h4>
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center bg-gray-50 border border-gray-100 group-hover:scale-110 transition-transform duration-500 shadow-sm"
                  style={{ color: brand.color }}
                >
                  <brand.icon size={18} strokeWidth={2} />
                </div>
              </div>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
