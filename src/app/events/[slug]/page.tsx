import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, CalendarDays, MapPin, Clock, Users } from 'lucide-react';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const resolvedParams = await params;
  
  // In production, fetch event details from DB using resolvedParams.slug
  const eventName = resolvedParams.slug.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  
  return {
    title: `${eventName} - Kanpur Architects Events`,
    description: `Join us for ${eventName}. Find schedule, venue, and registration details on Kanpur Architects.`,
  };
}

export default async function EventDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  
  const event = {
    title: 'Sustainable Materials Expo',
    slug: resolvedParams.slug,
    date: 'October 15, 2026',
    time: '10:00 AM - 4:00 PM',
    venue: 'Hotel Landmark, Kanpur',
    address: 'The Mall Road, Civil Lines, Kanpur 208001',
    category: 'Conference',
    maxAttendees: 200,
    description: `Join us for a full-day exposition showcasing the latest innovations in eco-friendly building materials. This event brings together manufacturers, architects, and sustainability experts to explore cutting-edge solutions for modern construction.

The expo will feature live demonstrations, keynote speeches from industry leaders, and networking opportunities. Whether you're looking to reduce your carbon footprint or discover new material technologies, this event is a must-attend for forward-thinking architects and builders.`,
    schedule: [
      { time: '10:00 AM', activity: 'Registration & Welcome Coffee' },
      { time: '10:30 AM', activity: 'Keynote: The Future of Sustainable Architecture' },
      { time: '12:00 PM', activity: 'Expo Floor Opens — Live Material Demos' },
      { time: '1:00 PM', activity: 'Networking Lunch' },
      { time: '2:00 PM', activity: 'Panel: Cost-Effective Green Building' },
      { time: '3:30 PM', activity: 'Closing Remarks & Awards' },
    ],
  };

  return (
    <div className="pt-24 pb-24 min-h-screen bg-charcoal">
      <div className="container mx-auto px-6">
        <Link href="/events" className="inline-flex items-center gap-2 text-lime hover:text-white transition-colors mb-8">
          <ArrowLeft size={16} /> Back to Events
        </Link>

        {/* Hero Banner */}
        <div className="glass-panel rounded-2xl overflow-hidden mb-12">
          <div className="h-64 md:h-80 bg-graphite relative">
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 to-transparent"></div>
            <div className="absolute bottom-6 left-6 md:left-8 z-10">
              <span className="px-3 py-1 rounded-full bg-lime text-charcoal text-xs font-bold tracking-widest uppercase mb-3 inline-block">{event.category}</span>
              <h1 className="text-3xl md:text-5xl font-display font-bold text-ivory">{event.title}</h1>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-10">
            <section className="glass-panel p-8 rounded-2xl">
              <h2 className="text-2xl font-bold text-ivory mb-4 border-b border-white/10 pb-4">About This Event</h2>
              <div className="text-gray-400 leading-relaxed whitespace-pre-line">{event.description}</div>
            </section>

            <section className="glass-panel p-8 rounded-2xl">
              <h2 className="text-2xl font-bold text-ivory mb-6 border-b border-white/10 pb-4">Schedule</h2>
              <div className="space-y-4">
                {event.schedule.map((item, i) => (
                  <div key={i} className="flex gap-4 items-start">
                    <span className="text-lime font-mono text-sm font-bold w-24 flex-shrink-0 pt-0.5">{item.time}</span>
                    <div className="border-l border-white/10 pl-4">
                      <span className="text-ivory">{item.activity}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <div className="glass-panel p-6 rounded-2xl space-y-5">
              <h3 className="font-bold text-lg text-ivory border-b border-white/10 pb-3">Event Details</h3>
              <div className="flex items-start gap-3 text-sm">
                <CalendarDays className="text-lime flex-shrink-0 mt-0.5" size={18} />
                <div>
                  <div className="text-ivory font-medium">{event.date}</div>
                  <div className="text-gray-500">{event.time}</div>
                </div>
              </div>
              <div className="flex items-start gap-3 text-sm">
                <MapPin className="text-lime flex-shrink-0 mt-0.5" size={18} />
                <div>
                  <div className="text-ivory font-medium">{event.venue}</div>
                  <div className="text-gray-500">{event.address}</div>
                </div>
              </div>
              <div className="flex items-start gap-3 text-sm">
                <Users className="text-lime flex-shrink-0 mt-0.5" size={18} />
                <div>
                  <div className="text-ivory font-medium">{event.maxAttendees} seats</div>
                  <div className="text-gray-500">Limited availability</div>
                </div>
              </div>

              <button className="w-full mt-4 bg-lime text-charcoal font-bold py-3.5 rounded-xl hover:bg-lime/90 transition-colors text-sm tracking-wide">
                REGISTER NOW
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
