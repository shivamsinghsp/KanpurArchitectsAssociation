"use client";

import React, { useState } from "react";
import Image from "next/image";
import { MapPin, Clock, User, Calendar as CalendarIcon, ChevronLeft, ChevronRight, X } from "lucide-react";

export function EventDetailsView({ event }: { event: any }) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const today = new Date();
  today.setHours(0,0,0,0);
  const isPast = new Date(event.date) < today;

  const images = event.gallery && event.gallery.length > 0 ? event.gallery : (event.coverImage ? [event.coverImage] : []);
  
  const openLightbox = (index: number) => {
    setCurrentImageIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => setLightboxOpen(false);

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  return (
    <div className="min-h-screen bg-[#F5F0EB] text-charcoal pb-20 pt-28">
      
      {/* Lightbox Modal */}
      {lightboxOpen && images.length > 0 && (
        <div 
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 backdrop-blur-sm"
          onClick={closeLightbox}
        >
          <button 
            onClick={closeLightbox} 
            className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors p-2 bg-white/10 hover:bg-white/20 rounded-full"
          >
            <X size={24} />
          </button>
          
          <button 
            onClick={prevImage} 
            className="absolute left-4 md:left-10 text-white/50 hover:text-white p-3 md:p-4 bg-white/10 hover:bg-white/20 rounded-full transition-colors"
          >
            <ChevronLeft size={32} />
          </button>
          
          <div className="relative w-full max-w-5xl h-[70vh] md:h-[85vh]" onClick={e => e.stopPropagation()}>
            <Image 
              src={images[currentImageIndex]} 
              alt={`Gallery Image ${currentImageIndex + 1}`} 
              fill 
              className="object-contain"
            />
          </div>
          
          <button 
            onClick={nextImage} 
            className="absolute right-4 md:right-10 text-white/50 hover:text-white p-3 md:p-4 bg-white/10 hover:bg-white/20 rounded-full transition-colors"
          >
            <ChevronRight size={32} />
          </button>

          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/50 text-sm tracking-[2px] font-medium">
            {currentImageIndex + 1} / {images.length}
          </div>
        </div>
      )}

      <div className="max-w-[1000px] mx-auto px-6 md:px-12">
        
        {/* Unconditional Event Banner Header */}
        <div className="mb-10 rounded-[24px] overflow-hidden shadow-lg border border-[#867C7D]/10 relative w-full h-[300px] md:h-[400px]">
          {event.coverImage ? (
            <Image src={event.coverImage} alt="Event Banner" fill className="object-cover" />
          ) : (
            <div className={`w-full h-full flex items-center justify-center bg-gradient-to-br ${event.gradient || 'from-charcoal to-black'}`}>
              <CalendarIcon size={64} className="text-white/20" />
            </div>
          )}
          {!isPast && (
            <div className="absolute top-6 right-6 bg-white text-charcoal px-4 py-2 rounded-lg text-[10px] font-bold tracking-[2px] uppercase shadow-md">
              Upcoming Event
            </div>
          )}
        </div>

        {/* Bento Box Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-20">
          
          {/* Main Content Box (Title, Date, About) */}
          <div className="col-span-1 lg:col-span-2 lg:row-span-2 bg-white rounded-[32px] p-8 md:p-12 shadow-sm border border-[#867C7D]/10 flex flex-col h-full">
            <div className="flex flex-wrap items-center gap-3 mb-8">
              <span className="bg-[#F5F0EB] text-[#B78B5A] px-4 py-2 rounded-xl text-[10px] font-bold tracking-[2px] uppercase border border-[#867C7D]/10">
                {event.category}
              </span>
              <span className="text-[13px] font-medium text-[#7A7275] tracking-wide">
                {new Date(event.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
              </span>
            </div>

            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-charcoal uppercase tracking-wide leading-[1.1] mb-10">
              {event.title}
            </h1>

            <div className="mt-auto pt-10 border-t border-[#867C7D]/10">
              <h2 className="text-[16px] font-bold text-charcoal tracking-[2px] uppercase mb-6 flex items-center gap-3">
                <span className="w-8 h-[1px] bg-[#B78B5A]"></span>
                About The Event
              </h2>
              {event.description ? (
                <p className="text-[#7A7275] text-[16px] leading-relaxed whitespace-pre-wrap">
                  {event.description}
                </p>
              ) : (
                <p className="text-[#A89292] italic">Details for this event have not been provided yet.</p>
              )}
            </div>
          </div>

          {/* Quick Details Box (Time, Venue, Organizer) */}
          <div className="col-span-1 lg:row-span-1 bg-white rounded-[32px] p-8 md:p-10 shadow-sm border border-[#867C7D]/10 flex flex-col justify-center gap-6 h-full">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-[#F5F0EB] flex items-center justify-center text-[#B78B5A] shrink-0">
                <Clock size={20} />
              </div>
              <div>
                <p className="text-[10px] font-bold tracking-[1.5px] text-[#867C7D] uppercase mb-1.5">Time</p>
                <p className="text-[15px] font-medium text-charcoal leading-tight">{event.time}</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-[#F5F0EB] flex items-center justify-center text-[#B78B5A] shrink-0">
                <MapPin size={20} />
              </div>
              <div>
                <p className="text-[10px] font-bold tracking-[1.5px] text-[#867C7D] uppercase mb-1.5">Venue</p>
                <p className="text-[15px] font-medium text-charcoal leading-tight">{event.venue}</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-[#F5F0EB] flex items-center justify-center text-[#B78B5A] shrink-0">
                <User size={20} />
              </div>
              <div>
                <p className="text-[10px] font-bold tracking-[1.5px] text-[#867C7D] uppercase mb-1.5">Organizer</p>
                <p className="text-[15px] font-medium text-charcoal leading-tight">{event.organizer}</p>
              </div>
            </div>
          </div>

          {/* Schedule Box */}
          <div className="col-span-1 lg:row-span-1 bg-white rounded-[32px] p-8 md:p-10 shadow-sm border border-[#867C7D]/10 h-full flex flex-col max-h-[500px]">
            <h2 className="text-[16px] font-bold text-charcoal tracking-[2px] uppercase mb-6 shrink-0 flex items-center gap-3">
              <span className="w-8 h-[1px] bg-[#B78B5A]"></span>
              Event Schedule
            </h2>
            
            <div className="overflow-y-auto pr-2 flex-1 scrollbar-thin scrollbar-thumb-[#EBE5DF] scrollbar-track-transparent">
              {!isPast ? (
                <div className="bg-[#F5F0EB]/50 border border-[#867C7D]/10 rounded-2xl p-6 text-center h-full flex flex-col items-center justify-center">
                  <p className="text-charcoal font-display text-2xl mb-2">Stay Tuned!</p>
                  <p className="text-[#7A7275] text-[14px]">The full timeline and schedule will be revealed closer to the event date.</p>
                </div>
              ) : (
                event.schedule && event.schedule.length > 0 ? (
                  <div className="flex flex-col gap-3">
                    {event.schedule.map((item: any, idx: number) => (
                      <div key={idx} className="flex items-center gap-4 bg-[#F5F0EB]/30 border border-[#867C7D]/10 rounded-[16px] p-4 hover:border-[#B78B5A]/30 hover:shadow-sm transition-all group">
                        <div className="shrink-0">
                          <span className="inline-block bg-white text-[#B78B5A] px-3 py-1.5 rounded-lg text-[10px] font-bold tracking-[1px] uppercase shadow-sm border border-[#867C7D]/5">
                            {item.time}
                          </span>
                        </div>
                        <div className="w-full">
                          <p className="text-charcoal font-medium text-[14px] leading-tight">{item.activity}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-[#A89292] italic text-[14px]">No schedule was provided for this event.</p>
                )
              )}
            </div>
          </div>

          {/* Gallery Box (4 squares horizontal) */}
          {isPast && images.length > 0 && (
            <div className="col-span-1 lg:col-span-3 mt-4">
              <h2 className="text-[16px] font-bold text-charcoal tracking-[2px] uppercase mb-6 px-2 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-[1px] bg-[#B78B5A]"></span>
                  Event Gallery
                </div>
              </h2>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                {images.slice(0, 4).map((img: string, index: number) => {
                  if (index === 3 && images.length > 3) {
                    return (
                      <div key={index} className="aspect-square relative rounded-[32px] overflow-hidden cursor-pointer group shadow-sm border border-[#867C7D]/10" onClick={() => openLightbox(3)}>
                        <Image src={img} alt="Gallery" fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
                        <div className="absolute inset-0 bg-[#2C2B2B]/90 flex flex-col items-center justify-center backdrop-blur-sm transition-colors hover:bg-black/95">
                          <span className="text-[#B78B5A] text-4xl md:text-5xl font-display">+{images.length - 3}</span>
                          <span className="text-[#B78B5A]/80 text-[10px] md:text-xs font-bold tracking-[2px] uppercase mt-2">More</span>
                        </div>
                      </div>
                    )
                  }
                  return (
                    <div key={index} className="aspect-square relative rounded-[32px] overflow-hidden cursor-pointer group shadow-sm border border-[#867C7D]/10" onClick={() => openLightbox(index)}>
                      <Image src={img} alt="Gallery" fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
                    </div>
                  )
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
