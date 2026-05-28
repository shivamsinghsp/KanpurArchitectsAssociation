import React from 'react';
import Image from 'next/image';
import { AdBanner } from '@/components/home/AdBanner';
import { RegistrationForm } from '@/components/membership/RegistrationForm';
import { getActiveAdsForPage } from '@/app/actions/adActions';

export const dynamic = 'force-dynamic';

export default async function MembershipPage() {
  const ads = await getActiveAdsForPage('membership');

  return (
    <>
      <div className="min-h-[90vh] md:min-h-screen bg-[#F5F3EE] text-[#111111] relative overflow-hidden flex flex-col justify-center">

        {/* Background Architectural Image */}
        <div className="absolute right-0 top-0 w-full md:w-[60%] h-full opacity-20 md:opacity-100 mix-blend-multiply md:mix-blend-normal z-0">
          <Image
            src="/kanpur-lal-imli.png"
            alt="Lal Imli Kanpur Architecture"
            fill
            sizes="(max-width: 768px) 100vw, 60vw"
            className="object-cover object-left md:object-center"
            priority
          />
          <div className="hidden md:block absolute inset-0 bg-gradient-to-r from-[#F5F3EE] via-[#F5F3EE]/40 to-transparent w-full"></div>
          <div className="hidden md:block absolute inset-0 bg-gradient-to-b from-[#F5F3EE] via-transparent to-transparent h-40"></div>
          <div className="hidden md:block absolute inset-0 bg-gradient-to-t from-[#F5F3EE] via-transparent to-transparent h-40 bottom-0 top-auto"></div>
        </div>

        {/* Main Content */}
        <div className="container mx-auto px-6 md:px-12 pt-32 pb-20 relative z-10 w-full flex-grow flex flex-col justify-center">
          <div className="max-w-xl">
            <h1 className="font-display text-[48px] md:text-[64px] lg:text-[72px] leading-[1.05] uppercase tracking-wide mb-6">
              <span>Join</span> <br className="hidden md:block" />
              <span className="text-[#B78B5A] italic">The Association</span>
            </h1>

            <p className="text-[#7A7A7A] text-[14px] md:text-[15px] leading-[1.7] font-light max-w-md mb-12">
              Apply to become a verified member of the Kanpur Architects Association and join a community of the finest architectural minds.
            </p>

            {/* Scroll to register button */}
            <div className="flex flex-col gap-6 w-full max-w-[600px]">
              <div>
                <a href="#registration-form" className="inline-flex w-full sm:w-auto bg-charcoal hover:bg-[#2A2A2A] transition-colors rounded-full px-10 py-[18px] text-[12px] font-bold tracking-widest uppercase text-white items-center justify-center gap-3 shadow-md hover:shadow-lg">
                  Fill Application <span className="text-[#B78B5A]">&darr;</span>
                </a>
              </div>
            </div>

          </div>
        </div>
      </div>
      <AdBanner ads={ads} />
      <RegistrationForm />
    </>
  );
}

