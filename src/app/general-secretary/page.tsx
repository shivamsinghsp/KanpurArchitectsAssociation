import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ChevronLeft } from 'lucide-react';
import { AdBanner } from '@/components/home/AdBanner';
import { getActiveAdsForPage } from '@/app/actions/adActions';

export default async function GeneralSecretaryPage() {
  const ads = await getActiveAdsForPage('general-secretary');

  return (
    <main className="min-h-screen bg-ivory pt-36 pb-20">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">

        {/* Back Link */}
        <div className="mb-12">
          <Link href="/" className="inline-flex items-center gap-2 text-[#867C7D] hover:text-[#B78B5A] transition-colors text-[11px] font-bold tracking-[0.2em] uppercase">
            <ChevronLeft size={16} />
            Back to Home
          </Link>
        </div>

        {/* Hero Section */}
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 mb-24">
          <div className="w-full lg:w-[45%]">
            <div className="relative w-full aspect-[4/5] rounded-[24px] overflow-hidden shadow-2xl border border-charcoal/10">
              <Image
                src="/Dhirendra Kumar Mishra.jpg.jpeg"
                alt="Ar. Dhirendra K. Mishra"
                fill
                className="object-cover object-top"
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

            <div className="space-y-6 text-[#867C7D] text-[15px] md:text-[16px] leading-[1.8] font-light">
              <p>
                Ar. Dhirendra K. Mishra serves as the dynamic General Secretary of the Kanpur Architects Association. Known for his organizational acumen and passion for community building, he has been instrumental in modernizing the association's outreach and member engagement programs.
              </p>
              <p>
                His professional portfolio reflects a strong commitment to integrating modern technologies with traditional architectural sensibilities. Under his active stewardship, the association regularly organizes impactful seminars, workshops, and exhibitions that provide a platform for emerging talent and established professionals to interact and innovate.
              </p>
            </div>
          </div>
        </div>

        {/* Achievements */}
        <div className="bg-white rounded-[32px] p-10 md:p-16 shadow-[0_10px_40px_rgba(0,0,0,0.03)] border border-charcoal/5 mb-24">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-display text-[32px] uppercase text-charcoal tracking-wider mb-10">
              Key Focus Areas
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-[#F5F0EB] flex items-center justify-center mb-4 text-[#B78B5A]">
                  <span className="font-display text-2xl font-bold">01</span>
                </div>
                <h3 className="font-display text-[18px] text-charcoal uppercase tracking-wide mb-2">Member Support</h3>
                <p className="text-[#867C7D] text-[13px] font-light leading-[1.6]">Providing robust resources and advocacy for architectural professionals.</p>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-[#F5F0EB] flex items-center justify-center mb-4 text-[#B78B5A]">
                  <span className="font-display text-2xl font-bold">02</span>
                </div>
                <h3 className="font-display text-[18px] text-charcoal uppercase tracking-wide mb-2">Skill Development</h3>
                <p className="text-[#867C7D] text-[13px] font-light leading-[1.6]">Organizing advanced training and continuous professional education.</p>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-[#F5F0EB] flex items-center justify-center mb-4 text-[#B78B5A]">
                  <span className="font-display text-2xl font-bold">03</span>
                </div>
                <h3 className="font-display text-[18px] text-charcoal uppercase tracking-wide mb-2">Public Relations</h3>
                <p className="text-[#867C7D] text-[13px] font-light leading-[1.6]">Bridging the gap between the architectural community and government bodies.</p>
              </div>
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
