"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { MapPin, Clock, User, ChevronLeft, ChevronRight } from "lucide-react";

interface EventCard {
  slug: string;
  title: string;
  day: string;
  month: string;
  monthIndex: number;
  year: number;
  venue: string;
  time: string;
  organizer: string;
  category: "Workshop" | "Exhibition" | "Competition" | "Meetup" | "Conference";
  gradient: string;
}

const allEvents: EventCard[] = [
  // Past Events
  {
    slug: "winter-design-symposium",
    title: "Winter Design Symposium",
    day: "10", month: "JAN", monthIndex: 0, year: 2026,
    venue: "Kanpur Convention Centre", time: "9:00 AM — 5:00 PM",
    organizer: "Kanpur Architects", category: "Conference",
    gradient: "from-[#F5F0EB] to-[#FFFFFF]",
  },
  {
    slug: "green-buildings-expo",
    title: "Green Buildings Expo",
    day: "22", month: "FEB", monthIndex: 1, year: 2026,
    venue: "Phool Bagh, Kanpur", time: "11:00 AM — 7:00 PM",
    organizer: "EcoDesign India", category: "Exhibition",
    gradient: "from-[#F5F0EB] to-[#FFFFFF]",
  },
  {
    slug: "sketch-to-structure",
    title: "Sketch to Structure",
    day: "15", month: "MAR", monthIndex: 2, year: 2026,
    venue: "Design Studio, Civil Lines", time: "10:00 AM — 2:00 PM",
    organizer: "Ar. Rajiv Varma", category: "Workshop",
    gradient: "from-[#F5F0EB] to-[#FFFFFF]",
  },
  // Upcoming Events
  {
    slug: "sustainable-architecture-masterclass",
    title: "Sustainable Architecture Masterclass",
    day: "12", month: "JUN", monthIndex: 5, year: 2026,
    venue: "HBTU Kanpur Campus", time: "10:00 AM — 4:00 PM",
    organizer: "By Priya Khandelwal", category: "Workshop",
    gradient: "from-[#F5F0EB] to-[#FFFFFF]",
  },
  {
    slug: "kanpur-design-week-2026",
    title: "Kanpur Design Week 2026",
    day: "24", month: "JUN", monthIndex: 5, year: 2026,
    venue: "Z Square Mall, Civil Lines", time: "11:00 AM — 8:00 PM",
    organizer: "Kanpur Design Forum", category: "Exhibition",
    gradient: "from-[#F5F0EB] to-[#FFFFFF]",
  },
  {
    slug: "residential-design-summit",
    title: "Residential Design Summit",
    day: "24", month: "JUN", monthIndex: 5, year: 2026,
    venue: "Hotel Landmark", time: "2:00 PM — 6:00 PM",
    organizer: "Kanpur Architects", category: "Conference",
    gradient: "from-[#F5F0EB] to-[#FFFFFF]",
  },
  {
    slug: "young-architect-award-2026",
    title: "Young Architect Award 2026",
    day: "08", month: "JUL", monthIndex: 6, year: 2026,
    venue: "Kanpur Club", time: "6:00 PM onwards",
    organizer: "Kanpur Architects", category: "Competition",
    gradient: "from-[#F5F0EB] to-[#FFFFFF]",
  },
  {
    slug: "urban-planning-meetup",
    title: "Urban Planning Meetup",
    day: "19", month: "JUL", monthIndex: 6, year: 2026,
    venue: "Nana Rao Park", time: "5:00 PM — 7:30 PM",
    organizer: "Kanpur Planners Guild", category: "Meetup",
    gradient: "from-[#F5F0EB] to-[#FFFFFF]",
  },
  {
    slug: "heritage-restoration-workshop",
    title: "Heritage Restoration Workshop",
    day: "02", month: "AUG", monthIndex: 7, year: 2026,
    venue: "Kanpur Memorial Hall", time: "9:00 AM — 3:00 PM",
    organizer: "Heritage India Trust", category: "Workshop",
    gradient: "from-[#F5F0EB] to-[#FFFFFF]",
  },
  {
    slug: "future-cities-exhibition",
    title: "Future Cities Exhibition",
    day: "15", month: "AUG", monthIndex: 7, year: 2026,
    venue: "IIT Kanpur Gallery", time: "10:00 AM — 6:00 PM",
    organizer: "IIT Architecture Dept", category: "Exhibition",
    gradient: "from-[#F5F0EB] to-[#FFFFFF]",
  },
];

const now = new Date(2026, 4, 19); // May 19, 2026
const upcomingEvents = allEvents.filter(e => {
  const eventDate = new Date(e.year, e.monthIndex, parseInt(e.day));
  return eventDate >= now;
});
const pastEvents = allEvents.filter(e => {
  const eventDate = new Date(e.year, e.monthIndex, parseInt(e.day));
  return eventDate < now;
});

const categoryColors: Record<string, string> = {
  Workshop: "bg-[#867C7D]/10 text-[#867C7D] border-[#867C7D]/20",
  Exhibition: "bg-[#867C7D]/10 text-[#867C7D] border-[#867C7D]/20",
  Competition: "bg-[#867C7D]/10 text-[#867C7D] border-[#867C7D]/20",
  Meetup: "bg-[#867C7D]/10 text-[#867C7D] border-[#867C7D]/20",
  Conference: "bg-[#867C7D]/10 text-[#867C7D] border-[#867C7D]/20",
};

const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const dayHeaders = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

const tabs = ["Upcoming Events", "Past Events", "Events Calendar"] as const;
type Tab = typeof tabs[number];

/* ──────────────── Calendar Component ──────────────── */
export function EventsCalendar({ standalone = false }: { standalone?: boolean }) {
  const [currentMonth, setCurrentMonth] = useState(5); // June (0-indexed)
  const [currentYear, setCurrentYear] = useState(2026);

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
  const goToday = () => { setCurrentMonth(4); setCurrentYear(2026); }; // May 2026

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

  const monthEvents = allEvents.filter(e => e.monthIndex === currentMonth && e.year === currentYear);
  const getEventsForDay = (day: number) => monthEvents.filter(e => parseInt(e.day) === day);

  const content = (
    <div className="w-full">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4">
        <div className="flex items-center gap-3">
          <button onClick={prevMonth} className="w-8 h-8 rounded-lg border border-[#867C7D]/20 flex items-center justify-center text-[#7A7275] hover:text-charcoal hover:border-[#867C7D]/40 transition-colors bg-white">
            <ChevronLeft size={16} />
          </button>
          <span className="font-display text-[18px] md:text-[22px] text-charcoal tracking-wide min-w-[140px] text-center uppercase">
            {monthNames[currentMonth]}
          </span>
          <button onClick={nextMonth} className="w-8 h-8 rounded-lg border border-[#867C7D]/20 flex items-center justify-center text-[#7A7275] hover:text-charcoal hover:border-[#867C7D]/40 transition-colors bg-white">
            <ChevronRight size={16} />
          </button>

          <div className="flex items-center gap-1 ml-4">
            <button onClick={prevYear} className="w-6 h-6 rounded border border-[#867C7D]/20 flex items-center justify-center text-[#7A7275] hover:text-charcoal transition-colors bg-white">
              <ChevronLeft size={12} />
            </button>
            <span className="text-charcoal text-[14px] font-medium mx-1 min-w-[50px] text-center">{currentYear}</span>
            <button onClick={nextYear} className="w-6 h-6 rounded border border-[#867C7D]/20 flex items-center justify-center text-[#7A7275] hover:text-charcoal transition-colors bg-white">
              <ChevronRight size={12} />
            </button>
          </div>
        </div>

        <button onClick={goToday} className="px-5 py-2 rounded-lg border border-[#867C7D]/20 bg-white text-charcoal text-[11px] font-bold tracking-[1.5px] uppercase hover:bg-[#F5F0EB] transition-colors">
          Today
        </button>
      </div>

      <div className="grid grid-cols-7 border-t border-[#867C7D]/10">
        {dayHeaders.map(d => (
          <div key={d} className="py-3 text-center text-[9px] md:text-[10px] font-bold tracking-[2px] text-[#7A7275] uppercase border-b border-[#867C7D]/10">
            {d}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 bg-white rounded-b-xl border-x border-[#867C7D]/10">
        {calendarDays.map((cell, idx) => {
          const dayEvents = cell.isCurrentMonth ? getEventsForDay(cell.day) : [];
          const isToday = cell.isCurrentMonth && cell.day === 19 && currentMonth === 4 && currentYear === 2026;

          return (
            <div
              key={idx}
              className={`min-h-[80px] md:min-h-[100px] border-b border-r border-[#867C7D]/10 p-1.5 md:p-2 relative ${
                idx % 7 === 0 ? "" : ""
              }`}
            >
              <span className={`text-[12px] md:text-[14px] font-medium ${
                !cell.isCurrentMonth
                  ? "text-[#A89292]"
                  : isToday
                    ? "text-[#867C7D] font-bold bg-[#F5F0EB] w-6 h-6 rounded-full flex items-center justify-center -ml-1 -mt-1"
                    : "text-charcoal"
              }`}>
                {cell.day}
              </span>

              <div className="mt-2 space-y-1">
                {dayEvents.map((ev, i) => (
                  <Link href={`/events/${ev.slug}`} key={i}>
                    <div className="bg-[#867C7D]/10 border border-[#867C7D]/20 rounded px-1.5 py-[2px] cursor-pointer hover:bg-[#867C7D]/20 transition-colors">
                      <span className="text-charcoal text-[8px] md:text-[9px] font-medium leading-tight line-clamp-1 block">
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
      <section className="bg-[#F5F0EB] py-16 md:py-20 w-full">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12 lg:px-16">
          <div className="mb-12">
            <h2 className="text-charcoal font-display text-3xl md:text-4xl uppercase tracking-wide">
              Events Calendar
            </h2>
            <p className="text-[#7A7275] text-sm mt-2">Discover upcoming architectural events and workshops in Kanpur.</p>
          </div>
          {content}
        </div>
      </section>
    );
  }
  
  return content;
}

/* ──────────────── Main EventsGrid Component ──────────────── */
export function EventsGrid() {
  const [activeTab, setActiveTab] = useState<Tab>("Upcoming Events");

  const currentEvents = activeTab === "Upcoming Events" ? upcomingEvents : activeTab === "Past Events" ? pastEvents : [];

  return (
    <section className="bg-[#F5F0EB] py-16 md:py-20 w-full">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 lg:px-16">

        {/* Tabs */}
        <div className="flex gap-6 md:gap-8 mb-12 border-b border-[#867C7D]/10 pb-4 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`text-[12px] md:text-[14px] font-medium tracking-wide pb-2 transition-all relative whitespace-nowrap ${
                activeTab === tab
                  ? "text-charcoal border-b-2 border-[#867C7D]"
                  : "text-[#7A7275] hover:text-charcoal"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Events Calendar View */}
        {activeTab === "Events Calendar" && <EventsCalendar />}

        {/* Cards Grid */}
        {activeTab !== "Events Calendar" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {currentEvents.map((event) => (
              <Link href={`/events/${event.slug}`} key={event.slug} className="block group">
                <div className="bg-white rounded-[20px] overflow-hidden border border-[#867C7D]/10 hover:shadow-[0_12px_40px_rgba(0,0,0,0.06)] transition-all duration-300 flex flex-col h-full">

                  {/* Cover Area */}
                  <div className={`relative h-[180px] bg-gradient-to-br ${event.gradient} border-b border-[#867C7D]/5 flex items-end p-5 overflow-hidden`}>
                    <Image 
                      src="/modern-luxury-house.png" 
                      alt="Event Placeholder" 
                      fill 
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover opacity-90 group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent z-0"></div>
                    {/* Category Badge */}
                    <span className={`absolute z-10 top-4 left-4 text-[8px] font-bold tracking-[1.5px] uppercase px-3 py-[5px] rounded-[4px] border bg-white shadow-sm ${categoryColors[event.category]}`}>
                      {event.category}
                    </span>

                    {/* Date Badge */}
                    <div className="absolute z-10 top-4 right-4 w-[48px] h-[48px] bg-white border border-[#867C7D]/10 rounded-[10px] flex flex-col items-center justify-center shadow-sm">
                      <span className="text-charcoal text-[16px] font-extrabold leading-none">{event.day}</span>
                      <span className="text-[#867C7D] text-[8px] font-bold uppercase tracking-wide">{event.month}</span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-5 flex flex-col flex-grow">
                    <h3 className="font-display text-[16px] md:text-[17px] text-charcoal uppercase tracking-wide leading-[1.3] mb-4 group-hover:text-[#867C7D] transition-colors">
                      {event.title}
                    </h3>

                    <div className="space-y-2 mb-5 mt-auto">
                      <div className="flex items-center gap-2 text-[11px] text-[#7A7275]">
                        <MapPin size={12} className="text-[#867C7D] shrink-0" />
                        <span>{event.venue}</span>
                      </div>
                      <div className="flex items-center gap-2 text-[11px] text-[#7A7275]">
                        <Clock size={12} className="text-[#867C7D] shrink-0" />
                        <span>{event.time}</span>
                      </div>
                      <div className="flex items-center gap-2 text-[11px] text-[#7A7275]">
                        <User size={12} className="text-[#867C7D] shrink-0" />
                        <span>{event.organizer}</span>
                      </div>
                    </div>

                    {/* Register Button */}
                    <div className="w-full bg-[#F5F0EB] rounded-[8px] py-[10px] text-[10px] font-bold tracking-[1.5px] uppercase text-charcoal text-center group-hover:bg-[#867C7D] group-hover:text-white transition-all duration-300 mt-auto">
                      Register Now &rarr;
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}
