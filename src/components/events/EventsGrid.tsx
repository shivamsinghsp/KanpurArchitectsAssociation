"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { MapPin, Clock, User, ChevronLeft, ChevronRight, Calendar as CalendarIcon } from "lucide-react";
import { ArchivesGallery } from "@/components/events/ArchivesGallery";
import type { ArchiveImageView } from "@/app/actions/archiveActions";

const categoryColors: Record<string, string> = {
  Workshop: "bg-[#867C7D]/10 text-[#867C7D] border-[#867C7D]/20",
  Exhibition: "bg-[#867C7D]/10 text-[#867C7D] border-[#867C7D]/20",
  Competition: "bg-[#867C7D]/10 text-[#867C7D] border-[#867C7D]/20",
  Meetup: "bg-[#867C7D]/10 text-[#867C7D] border-[#867C7D]/20",
  Conference: "bg-[#867C7D]/10 text-[#867C7D] border-[#867C7D]/20",
};

const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const shortMonthNames = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
const dayHeaders = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

const tabs = ["Upcoming Events", "Past Events", "Events Calendar", "Archives"] as const;
type Tab = typeof tabs[number];

type CalendarEvent = {
  _id?: string;
  title?: string;
  date?: string;
  category?: string;
  coverImage?: string;
  gradient?: string;
  location?: string;
  venue?: string;
  time?: string;
  organizer?: string;
  description?: string;
};

export function EventsCalendar({ events = [], standalone = false }: { events?: CalendarEvent[], standalone?: boolean }) {
  const today = new Date();
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear, setCurrentYear] = useState(today.getFullYear());

  const prevMonth = () => {
    if (currentMonth === 0) { setCurrentMonth(11); setCurrentYear(y => y - 1); }
    else setCurrentMonth(m => m - 1);
  };
  const nextMonth = () => {
    if (currentMonth === 11) { setCurrentMonth(0); setCurrentYear(y => y + 1); }
    else setCurrentMonth(m => m + 1);
  };
  const prevYear = () => setCurrentYear(y => y - 1);
  const nextYear = () => setCurrentYear(y => y + 1);
  const goToday = () => { setCurrentMonth(today.getMonth()); setCurrentYear(today.getFullYear()); };

  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay(); // 0=Sun
  const daysInPrevMonth = new Date(currentYear, currentMonth, 0).getDate();

  const calendarDays = useMemo(() => {
    const days: { day: number; isCurrentMonth: boolean; }[] = [];
    for (let i = firstDayOfMonth - 1; i >= 0; i--) {
      days.push({ day: daysInPrevMonth - i, isCurrentMonth: false });
    }
    for (let d = 1; d <= daysInMonth; d++) {
      days.push({ day: d, isCurrentMonth: true });
    }
    const remaining = 42 - days.length;
    for (let d = 1; d <= remaining; d++) {
      days.push({ day: d, isCurrentMonth: false });
    }
    return days;
  }, [currentMonth, currentYear, daysInMonth, firstDayOfMonth, daysInPrevMonth]);

  const monthEvents = events.filter((e) => {
    if (!e.date) return false;
    const d = new Date(e.date);
    return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
  });
  const getEventsForDay = (day: number) =>
    monthEvents.filter((e) => e.date && new Date(e.date).getDate() === day);

  const content = (
    <div className="w-full">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4">
        <div className="flex items-center gap-3">
          <button type="button" aria-label="Previous month" onClick={prevMonth} className="min-w-11 min-h-11 w-11 h-11 rounded-lg border border-graphite/20 flex items-center justify-center text-graphite hover:text-charcoal hover:border-graphite/40 transition-colors bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze/40">
            <ChevronLeft size={16} aria-hidden="true" />
          </button>
          <span className="font-display text-[18px] md:text-[22px] text-charcoal tracking-wide min-w-[140px] text-center uppercase">
            {monthNames[currentMonth]}
          </span>
          <button type="button" aria-label="Next month" onClick={nextMonth} className="min-w-11 min-h-11 w-11 h-11 rounded-lg border border-graphite/20 flex items-center justify-center text-graphite hover:text-charcoal hover:border-graphite/40 transition-colors bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze/40">
            <ChevronRight size={16} aria-hidden="true" />
          </button>

          <div className="flex items-center gap-1 ml-4">
            <button type="button" aria-label="Previous year" onClick={prevYear} className="min-w-11 min-h-11 w-11 h-11 rounded border border-graphite/20 flex items-center justify-center text-charcoal/75 hover:text-charcoal transition-colors bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze/40">
              <ChevronLeft size={12} aria-hidden="true" />
            </button>
            <span className="text-charcoal text-[14px] font-medium mx-1 min-w-[50px] text-center">{currentYear}</span>
            <button type="button" aria-label="Next year" onClick={nextYear} className="min-w-11 min-h-11 w-11 h-11 rounded border border-graphite/20 flex items-center justify-center text-charcoal/75 hover:text-charcoal transition-colors bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze/40">
              <ChevronRight size={12} aria-hidden="true" />
            </button>
          </div>
        </div>

        <button type="button" onClick={goToday} className="min-h-11 px-5 py-2 rounded-lg border border-graphite/20 bg-white text-charcoal text-[11px] font-bold tracking-[1.5px] uppercase hover:bg-beige transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze/40">
          Today
        </button>
      </div>

      <div className="grid grid-cols-7 border-t border-[#867C7D]/10">
        {dayHeaders.map(d => (
          <div key={d} className="py-3 text-center text-[9px] md:text-[10px] font-bold tracking-[2px] text-charcoal/75 uppercase border-b border-graphite/10">
            {d}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 bg-white rounded-b-xl border-x border-[#867C7D]/10">
        {calendarDays.map((cell, idx) => {
          const dayEvents = cell.isCurrentMonth ? getEventsForDay(cell.day) : [];
          const isToday = cell.isCurrentMonth && cell.day === today.getDate() && currentMonth === today.getMonth() && currentYear === today.getFullYear();

          return (
            <div
              key={idx}
              className={`min-h-[72px] md:min-h-[100px] border-b border-r border-graphite/10 p-1.5 md:p-2 relative ${
                idx % 7 === 0 ? "" : ""
              }`}
            >
              <span className={`text-[12px] md:text-[14px] font-medium ${
                !cell.isCurrentMonth
                  ? "text-[#A89292]"
                  : isToday
                    ? "text-white font-bold bg-[#B78B5A] w-6 h-6 rounded-full flex items-center justify-center -ml-1 -mt-1 shadow-sm"
                    : "text-charcoal"
              }`}>
                {cell.day}
              </span>

              <div className="mt-2 space-y-1">
                {dayEvents.map((ev, i) => (
                  <Link href={`/events/${ev._id}`} key={i}>
                    <div className="bg-[#F5F0EB] border border-[#867C7D]/20 rounded px-1.5 py-[3px] cursor-pointer hover:bg-[#867C7D] hover:text-white transition-colors group">
                      <span className="text-charcoal group-hover:text-white text-[8px] md:text-[9px] font-medium leading-tight line-clamp-1 block transition-colors">
                        {ev.title}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
  
  if (standalone) {
    return (
      <section className="bg-beige section-padding w-full">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12 lg:px-16">
          <div className="mb-12">
            <h2 className="text-charcoal font-display text-3xl md:text-4xl uppercase tracking-wide">
              Events Calendar
            </h2>
            <p className="body-muted-accessible mt-2">Discover upcoming architectural events and workshops in Kanpur.</p>
          </div>
          {content}
        </div>
      </section>
    );
  }
  
  return content;
}

export function EventsGrid({
  events = [],
  archiveImages = [],
}: {
  events?: CalendarEvent[];
  archiveImages?: ArchiveImageView[];
}) {
  const [activeTab, setActiveTab] = useState<Tab>("Upcoming Events");
  const [visibleCount, setVisibleCount] = useState(6);

  const today = new Date();
  today.setHours(0,0,0,0);

  const upcomingEvents = events
    .filter((e) => e.date && new Date(e.date) >= today)
    .sort((a, b) => new Date(a.date!).getTime() - new Date(b.date!).getTime());
    
  const pastEvents = events
    .filter((e) => e.date && new Date(e.date) < today)
    .sort((a, b) => new Date(b.date!).getTime() - new Date(a.date!).getTime());

  const currentEvents = activeTab === "Upcoming Events" ? upcomingEvents : activeTab === "Past Events" ? pastEvents : [];
  const displayedEvents = currentEvents.slice(0, visibleCount);
  const showEventCards = activeTab === "Upcoming Events" || activeTab === "Past Events";

  const handleTabChange = (tab: Tab) => {
    setActiveTab(tab);
    setVisibleCount(6);
  };

  return (
    <section className="bg-beige section-padding w-full">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 lg:px-16">

        {/* Tabs */}
        <div className="flex gap-6 md:gap-8 mb-12 border-b border-graphite/10 pb-4 overflow-x-auto" role="tablist" aria-label="Events views">
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={activeTab === tab}
              onClick={() => handleTabChange(tab)}
              className={`text-[12px] md:text-[14px] font-bold uppercase tracking-wide pb-2 transition-all relative whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze/40 rounded-sm ${
                activeTab === tab
                  ? "text-charcoal border-b-[3px] border-bronze-accessible"
                  : "text-charcoal/70 hover:text-charcoal"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Events Calendar View */}
        {activeTab === "Events Calendar" && <EventsCalendar events={events} />}

        {/* Archives Gallery */}
        {activeTab === "Archives" && <ArchivesGallery images={archiveImages} />}

        {/* Cards Grid */}
        {showEventCards && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {currentEvents.length === 0 ? (
              <div className="col-span-1 md:col-span-2 lg:col-span-3 flex flex-col items-center justify-center py-24 md:py-32 px-6 text-center border border-[#867C7D]/10 bg-white rounded-[24px] shadow-sm">
                <div className="w-16 h-16 rounded-full bg-[#F5F0EB] border border-[#B78B5A]/20 flex items-center justify-center mb-6 shadow-inner">
                  <CalendarIcon size={24} className="text-[#B78B5A]" />
                </div>
                <h3 className="text-charcoal font-display text-[20px] md:text-[24px] uppercase tracking-wide mb-3">No {activeTab}</h3>
                <p className="text-[#867C7D] text-[13px] md:text-[14px] font-light max-w-md leading-[1.6]">
                  There are currently no {activeTab.toLowerCase()} scheduled. Please check our calendar later for new architectural gatherings.
                </p>
              </div>
            ) : (
              displayedEvents.map((event) => {
                if (!event.date) return null;
                const dateObj = new Date(event.date);
                const day = dateObj.getDate().toString().padStart(2, '0');
                const month = shortMonthNames[dateObj.getMonth()];

                return (
                  <Link href={`/events/${event._id}`} key={event._id} className="block group h-full">
                    <div className="bg-white rounded-[20px] overflow-hidden border border-[#867C7D]/10 hover:shadow-xl transition-all duration-300 flex flex-col h-full hover:-translate-y-1">

                      {/* Cover Area */}
                      <div className={`relative h-[220px] bg-gradient-to-br ${event.gradient || 'from-charcoal to-black'} border-b border-[#867C7D]/5 flex items-end p-5 overflow-hidden`}>
                        {event.coverImage ? (
                          <Image 
                            src={event.coverImage} 
                            alt={event.title || 'Event'} 
                            fill 
                            sizes="(max-width: 768px) 100vw, 33vw"
                            className="object-cover opacity-90 group-hover:scale-105 transition-transform duration-700"
                          />
                        ) : null}
                        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 to-transparent z-0"></div>
                        
                        {/* Category Badge */}
                        <span className={`absolute z-10 top-4 left-4 text-[9px] font-bold tracking-[1.5px] uppercase px-3 py-1.5 rounded-[6px] border shadow-sm ${categoryColors[event.category || ''] || "bg-white text-[#867C7D]"}`}>
                          {event.category}
                        </span>

                        {/* Date Badge */}
                        <div className="absolute z-10 top-4 right-4 w-[52px] h-[52px] bg-white border border-[#867C7D]/10 rounded-[12px] flex flex-col items-center justify-center shadow-sm">
                          <span className="text-charcoal text-[18px] font-extrabold leading-none">{day}</span>
                          <span className="text-[#B78B5A] text-[9px] font-bold uppercase tracking-wide mt-0.5">{month}</span>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-6 pt-7 flex flex-col flex-grow relative">
                        <h3 className="font-display text-[18px] text-charcoal tracking-wide leading-[1.3] mb-5 group-hover:text-[#B78B5A] transition-colors uppercase">
                          {event.title}
                        </h3>

                        <div className="space-y-3 mb-6 mt-auto">
                          <div className="flex items-start gap-3 text-[12px] text-charcoal/75">
                            <MapPin size={14} className="text-bronze-accessible shrink-0 mt-0.5" aria-hidden="true" />
                            <span className="leading-snug">{event.venue}</span>
                          </div>
                          <div className="flex items-center gap-3 text-[12px] text-charcoal/75">
                            <Clock size={14} className="text-bronze-accessible shrink-0" aria-hidden="true" />
                            <span>{event.time}</span>
                          </div>
                          <div className="flex items-center gap-3 text-[12px] text-charcoal/75">
                            <User size={14} className="text-bronze-accessible shrink-0" aria-hidden="true" />
                            <span>{event.organizer}</span>
                          </div>
                        </div>

                        {/* View Details Text Instead of Register Button */}
                        <div className="w-full border-t border-graphite/10 pt-4 text-[10px] font-bold tracking-[1.5px] uppercase text-bronze-accessible flex justify-between items-center group-hover:text-charcoal transition-colors">
                          <span>View Details</span>
                          <ChevronRight size={14} className="transform group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    </div>
                  </Link>
                );
              })
            )}
          </div>
        )}

        {/* Load More Button */}
        {showEventCards && currentEvents.length > visibleCount && (
          <div className="mt-12 flex justify-center">
            <button 
              onClick={() => setVisibleCount(prev => prev + 6)}
              className="px-8 py-3 min-h-11 bg-white border border-bronze-accessible text-bronze-accessible text-[12px] font-bold tracking-[2px] uppercase rounded-[8px] hover:bg-bronze-accessible hover:text-white transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze/40"
            >
              See More Events
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
