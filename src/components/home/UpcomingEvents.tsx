"use client";

import React, { useState } from "react";

interface Event {
  id: string;
  date: string;
  icon: string;
  title: string;
  description: string;
  location: string;
}

const events: Event[] = [
  {
    id: "residential-design-summit",
    date: "JUN 8, 2026",
    icon: "🏠",
    title: "RESIDENTIAL DESIGN SUMMIT",
    description: "Exploring innovative approaches to modern residential architecture in Kanpur.",
    location: "IIT KANPUR CAMPUS",
  },
  {
    id: "green-building-workshop",
    date: "JUL 15, 2026",
    icon: "🌿",
    title: "GREEN BUILDING WORKSHOP",
    description: "Hands-on workshop on sustainable materials and eco-friendly construction methods.",
    location: "CSJM UNIVERSITY HALL",
  },
  {
    id: "interior-trends-expo",
    date: "AUG 22, 2026",
    icon: "🎨",
    title: "INTERIOR TRENDS EXPO",
    description: "Exhibition showcasing the latest interior design trends from top Kanpur studios.",
    location: "LANDMARK HOTEL",
  },
  {
    id: "urban-planning-forum",
    date: "SEP 10, 2026",
    icon: "🏗️",
    title: "URBAN PLANNING FORUM",
    description: "Forum on smart city planning and the future of Kanpur's urban development.",
    location: "KDA CONVENTION CENTER",
  },
  {
    id: "architecture-awards-2026",
    date: "OCT 5, 2026",
    icon: "🏆",
    title: "ARCHITECTURE AWARDS 2026",
    description: "Annual awards celebrating the best architectural projects and talent in the city.",
    location: "KANPUR CLUB",
  }
];

export function UpcomingEvents() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="bg-[#F5F0EB] py-24 px-6 md:px-12 w-full overflow-hidden">
      <div className="max-w-[1400px] mx-auto">
        {/* Header Section */}
        <div className="mb-20">
          <p className="text-[#867C7D] text-[10px] md:text-[11px] font-bold tracking-[2px] uppercase mb-4">
            What&apos;s Coming
          </p>
          <h2 className="text-[#958B8C] font-display text-4xl md:text-5xl lg:text-[56px] uppercase leading-[1.1] tracking-wide flex flex-col md:flex-row gap-0 md:gap-4">
            <span>Upcoming</span>
            <span className="text-[#B78B5A] italic">Events</span>
          </h2>
        </div>

        {/* Timeline Section */}
        <div className="relative">
          {/* Main timeline background line */}
          <div className="absolute top-[10px] left-0 w-full h-[1px] bg-[#958B8C]/20 hidden md:block"></div>
          
          {/* Active timeline highlight line */}
          <div 
            className="absolute top-[10px] left-0 h-[1px] bg-[#B78B5A] hidden md:block transition-all duration-700 ease-in-out z-0"
            style={{ width: `${10 + (activeIndex * 20)}%` }}
          ></div>

          {/* Events Grid */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 relative">
            {events.map((event, index) => {
              const isPastOrActive = index <= activeIndex;
              const isActive = index === activeIndex;

              return (
                <div 
                  key={event.id} 
                  className="flex flex-col items-center cursor-pointer group"
                  onClick={() => setActiveIndex(index)}
                >
                  {/* Timeline node */}
                  <div className="mb-8 relative flex justify-center w-full">
                    <div className={`w-[20px] h-[20px] rounded-full z-10 hidden md:block transition-all duration-500 ease-in-out ${isPastOrActive ? 'bg-[#B78B5A] shadow-[0_0_15px_rgba(183,139,90,0.3)]' : 'bg-white border-[2px] border-[#958B8C]/30'}`}></div>
                  </div>

                  {/* Date */}
                  <h3 className={`font-display text-[13px] tracking-[1.5px] uppercase mb-6 transition-colors duration-300 ${isActive ? 'text-[#B78B5A]' : 'text-[#958B8C] group-hover:text-[#B78B5A]/70'}`}>
                    {event.date}
                  </h3>

                  {/* Event Card */}
                  <div className={`bg-white rounded-[20px] p-8 flex flex-col items-center text-center w-full h-full transition-all duration-500 ${isActive ? 'border border-[#B78B5A]/30 shadow-[0_12px_36px_rgba(0,0,0,0.06)] -translate-y-2' : 'border border-[#867C7D]/10 shadow-[0_4px_16px_rgba(0,0,0,0.02)] group-hover:shadow-[0_8px_24px_rgba(0,0,0,0.04)] group-hover:-translate-y-1'}`}>
                    <div className={`w-12 h-12 rounded-[14px] bg-[#F5F0EB] flex items-center justify-center text-xl mb-6 transition-transform duration-300 ${isActive ? 'scale-110 shadow-sm' : ''}`}>
                      {event.icon}
                    </div>
                    <h4 className={`font-display text-[13px] leading-[1.5] uppercase tracking-[1px] mb-4 transition-colors duration-300 ${isActive ? 'text-[#B78B5A]' : 'text-[#958B8C]'}`}>
                      {event.title}
                    </h4>
                    <p className="text-[#867C7D] text-[11px] leading-[1.8] mb-8 flex-grow font-serif">
                      {event.description}
                    </p>
                    <p className="text-[#867C7D]/60 text-[9px] font-bold tracking-[1.5px] uppercase mt-auto">
                      {event.location}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
