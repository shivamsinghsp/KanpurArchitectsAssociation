import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';
import { AdBanner } from '@/components/home/AdBanner';
import { getActiveAdsForPage } from '@/app/actions/adActions';
import { createPageMetadata } from '@/lib/metadata';
import type { Metadata } from 'next';

export const metadata: Metadata = createPageMetadata({
  title: 'President — Ar. Anil Kumar Verma',
  description: 'Message from Ar. Anil Kumar Verma, President of the Kanpur Architect Association.',
  path: '/president',
  image: '/Anil Kumar Verma.jpg.jpeg',
});

export default async function PresidentPage() {
  const ads = await getActiveAdsForPage('president');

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
                src="/Anil Kumar Verma.jpg.jpeg"
                alt="Ar. Anil Kumar Verma"
                fill
                className="object-cover object-top"
                priority
              />
            </div>
          </div>

          <div className="w-full lg:w-[55%] flex flex-col justify-center">
            <p className="text-[#B78B5A] text-[12px] font-bold tracking-[0.3em] uppercase mb-4">
              President
            </p>
            <h1 className="font-display text-[48px] md:text-[64px] leading-[1.05] uppercase text-charcoal tracking-wide mb-8">
              Ar. Anil Kumar Verma
            </h1>

            <div className="space-y-8 text-charcoal/90 text-[18px] md:text-[20px] leading-[1.9] font-light italic">
              <p>
                Architecture and Town Planning has always been practiced by human beings in all parts of the world since ancient times. Monuments like Taj Mahal, Leaning Tower of Pisa, Pyramids of Egypt, Colosseum of Rome, Great Wall of China etc and cultures like Sindhu Ghati, Mohan Jodaro &amp; Hadaapa, City of Babylon, etc are the biggest examples of Architectural legacy, high-grade town planning skills and great knowledge of mankind of all ages.
              </p>
              <p>
                We as professionals of this field have the privilege and responsibility of shaping the built environment of our city. It is essential that we prioritize cleanliness, environmental sustainability, and modernisation to upgrade the living conditions. We all as professionals of the same field, have the privilege and responsibility of shaping the architecture of our city, using modern designs and techniques and at the same time preserving the heritage and its flora fauna.
              </p>
              <p>
                By incorporating designs that prioritize clean and sustainable environment, we can help to create a healthier and more liveable city for all. From energy-efficient buildings to green public spaces and intelligent transportation systems, the potential for innovative and sustainable design in Kanpur is limitless.
              </p>
              <p>
                Furthermore, by embracing modernisation and technological innovation, we can help to position Kanpur as a leader in the field of architecture. From the incorporation of smart technologies to the use of cutting-edge materials and techniques, there are endless opportunities for us to push the boundaries of what is possible and create designs that are truly transformative.
              </p>
              <p>
                I encourage you all to embrace these principles in your work and use your skills and expertise to create a built environment that is not only functional and beautiful, but also sustainable and responsive to the needs of our city. Together, we can make Kanpur a model for modern, liveable cities in India and beyond.
              </p>
            </div>

            {/* Signature */}
            <div className="mt-10 pt-8 border-t border-charcoal/10">
              <p className="text-[#867C7D] text-[14px] font-light mb-2">Sincerely,</p>
              <p className="text-charcoal font-display text-[16px] tracking-wide uppercase">Anil Kumar Verma</p>
              <p className="text-[#867C7D] text-[13px] font-light leading-[1.6] mt-1">B.Arch (IIT Roorkee)</p>
              <p className="text-[#867C7D] text-[13px] font-light leading-[1.6]">P.G. Diploma in Town Planning (Univ. of Szczecin, Poland)</p>
              <p className="text-[#B78B5A] text-[12px] font-bold tracking-[0.2em] uppercase mt-2">President, KAA</p>
            </div>
          </div>
        </div>
      </div>

      {/* Ad Banner */}
      <div className="mt-12">
        <AdBanner ads={ads} />
      </div>
    </main>
  );
}
