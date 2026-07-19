import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';
import { AdBanner } from '@/components/home/AdBanner';
import { getActiveAdsForPage } from '@/app/actions/adActions';
import { createPageMetadata } from '@/lib/metadata';
import type { Metadata } from 'next';

export const metadata: Metadata = createPageMetadata({
  title: 'General Secretary — Ar. Dhirendra K. Mishra',
  description: 'Message from Ar. Dhirendra K. Mishra, General Secretary of the Kanpur Architect Association.',
  path: '/general-secretary',
  image: '/Dhirendra Kumar Mishra.jpeg',
});

export default async function GeneralSecretaryPage() {
  const ads = await getActiveAdsForPage('general-secretary');

  return (
    <main className="min-h-screen bg-ivory pt-36 pb-20">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">

        {/* Back Link */}
        <div className="mb-12">
          <Link href="/members" className="inline-flex items-center gap-2 text-graphite hover:text-bronze transition-colors text-[11px] font-bold tracking-[0.2em] uppercase focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze/40 rounded-sm">
            <ChevronLeft size={16} />
            Back to Members
          </Link>
        </div>

        {/* Hero Section */}
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 mb-24">
          <div className="w-full lg:w-[45%]">
            <div className="relative w-full aspect-[4/5] rounded-[24px] overflow-hidden shadow-2xl border border-charcoal/10">
              <Image
                src="/Dhirendra Kumar Mishra.jpeg"
                alt="Ar. Dhirendra K. Mishra"
                fill
                className="object-cover object-center"
                priority
              />
            </div>
          </div>

          <div className="w-full lg:w-[55%] flex flex-col justify-center">
            <p className="text-[#B78B5A] text-[12px] font-bold tracking-[0.3em] uppercase mb-4">
              General Secretary
            </p>
            <h1 className="font-display text-[48px] md:text-[64px] leading-[1.05] uppercase text-charcoal tracking-wide mb-8">
              Ar. Dhirendra K. Mishra
            </h1>

            <div className="space-y-8 text-charcoal/90 text-[18px] md:text-[20px] leading-[1.9] font-light italic">
              <p>
                Architects play a vital role in shaping up the society through their endeavour in practising architecture, interior and landscape. They are in endless quest of creating habitats which could serve for the better living of people on one hand and on the other they keep trying to upgrade the standards of built environment with means available to them.
              </p>
              <p>
                This gives me immense pleasure while presenting the website of KANPUR ARCHITECT ASSOCIATION in the capacity of general secretary of KAA. This web site is intended to act as tool for communicating the various events and programmes which I have visioned for updation of architect members of KAA.
              </p>
              <p>
                This also bridges the gap between common man and the fraternity of architects of Kanpur and exposes the common man to the latest in government policies and bye laws for development of all kind of built mass.
              </p>
              <p>
                I hope this website will proved to be a milestone in the history of Kanpur Architect Association.
              </p>
            </div>

            {/* Signature */}
            <div className="mt-10 pt-8 border-t border-charcoal/10">
              <p className="text-charcoal font-display text-[16px] tracking-wide uppercase">Ar. Dhirendra K. Mishra</p>
              <p className="text-[#B78B5A] text-[12px] font-bold tracking-[0.2em] uppercase mt-1">General Secretary, KAA</p>
            </div>
          </div>
        </div>

      </div>

      {/* Ad Banner */}
      <div className="mt-12 bg-white pb-12">
        <AdBanner ads={ads} />
      </div>
    </main>
  );
}
