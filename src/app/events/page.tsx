import React from 'react';
import Image from 'next/image';
import { AdBanner } from '@/components/home/AdBanner';
import { EventsGrid } from '@/components/events/EventsGrid';
import { connectToDatabase } from '@/lib/db';
import Event from '@/models/Event';
import { getActiveAdsForPage } from '@/app/actions/adActions';
import { getArchiveImages } from '@/app/actions/archiveActions';
import { createPageMetadata } from '@/lib/metadata';
import type { Metadata } from 'next';

export const metadata: Metadata = createPageMetadata({
  title: 'Architecture Events',
  description: 'Discover upcoming architectural events, workshops, and gatherings in Kanpur.',
  path: '/events',
});

export const revalidate = 300;

export default async function EventsPage() {
  await connectToDatabase();
  const [dbEvents, archiveImages] = await Promise.all([
    Event.find().sort({ date: 1 }).lean(),
    getArchiveImages(),
  ]);

  // Serialize Mongoose docs for Client Component manually for performance
  const serializedEvents = dbEvents.map(e => ({ ...e, _id: e._id.toString(), date: e.date?.toISOString(), createdAt: e.createdAt?.toISOString(), updatedAt: e.updatedAt?.toISOString() }));

  const ads = await getActiveAdsForPage('events');

  return (
    <>
      {/* Hero Section — Full-screen light layout */}
      <div className="min-h-[85vh] bg-beige text-charcoal relative overflow-hidden flex flex-col justify-center">

        {/* Background Building Image */}
        <div className="absolute inset-0 w-full h-full z-0">
          <Image
            src="/kanpur-ganga-barrage.png"
            alt="Kanpur Ganga Barrage"
            fill
            sizes="100vw"
            className="object-cover object-center"
            priority
          />
          {/* Dark gradient overlay for text readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal/90 via-charcoal/60 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-transparent to-charcoal/30"></div>
          <div className="md:hidden absolute inset-0 bg-charcoal/50"></div>
        </div>

        {/* Main Content */}
        <div className="container mx-auto px-6 md:px-12 pt-32 pb-20 relative z-10 w-full flex-grow flex flex-col justify-center">
          <div className="max-w-2xl">
            <p className="text-[#B78B5A] text-[10px] md:text-[11px] font-bold tracking-[3px] uppercase mb-5">
              What&apos;s On
            </p>

            <h1 className="font-display text-[40px] md:text-[56px] lg:text-[68px] leading-[1.05] uppercase tracking-wide mb-6 text-white">
              Architect<br />
              <span className="text-[#EAE5DF] italic">Events</span> in Kanpur
            </h1>

            <p className="text-white/80 text-[14px] md:text-[15px] leading-[1.7] font-light max-w-md">
              Workshops, exhibitions, competitions, and meetups for Kanpur&apos;s thriving design community.
            </p>
          </div>
        </div>
      </div>

      {/* Ad Banner */}
      <AdBanner ads={ads} />

      {/* Events Grid Section */}
      <EventsGrid events={serializedEvents} archiveImages={archiveImages} />
    </>
  );
}
