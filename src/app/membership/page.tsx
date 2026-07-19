import React from 'react';
import Image from 'next/image';
import { AdBanner } from '@/components/home/AdBanner';
import { RegistrationForm } from '@/components/membership/RegistrationForm';
import { getActiveAdsForPage } from '@/app/actions/adActions';
import { createPageMetadata } from '@/lib/metadata';
import type { Metadata } from 'next';

export const metadata: Metadata = createPageMetadata({
  title: 'Membership Application',
  description: 'Apply to join the Kanpur Architect Association and connect with the city’s architecture community.',
  path: '/membership',
});

export const dynamic = 'force-dynamic';

export default async function MembershipPage() {
  const ads = await getActiveAdsForPage('membership');

  return (
    <>
      <div className="relative min-h-[80vh] lg:min-h-[720px] bg-ivory flex items-center justify-center overflow-hidden w-full pt-24 pb-12 lg:pt-20 lg:pb-16">
        
        {/* Subtle Background Pattern/Texture */}
        <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none" 
             style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23000000\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }}>
        </div>

        <div className="container mx-auto px-6 md:px-12 lg:px-16 relative z-10 w-full h-full flex items-center">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16 w-full">
            
            {/* Left Content Column */}
            <div className="w-full lg:w-1/2 flex flex-col justify-center max-w-2xl">
              
              <div className="flex items-center gap-4 mb-6">
                <span className="w-12 h-px bg-bronze-accessible"></span>
                <p className="label-caps-accent text-[12px] md:text-[14px] tracking-[0.3em]">
                  Membership Application
                </p>
              </div>

              <h1 className="font-display text-[42px] md:text-[56px] lg:text-[72px] leading-[1.05] uppercase tracking-tight text-charcoal mb-6">
                Elevate Your <br />
                <span className="display-accent font-light">Practice</span>
              </h1>

              <p className="text-charcoal/75 text-[15px] md:text-[17px] leading-[1.8] font-light mb-10 max-w-[90%]">
                Join the <strong className="text-charcoal font-medium">Kanpur Architect Association</strong> and become part of a prestigious community dedicated to shaping the city&rsquo;s skyline. Access exclusive resources, professional networking, and industry leadership.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <a href="#registration-form" className="inline-flex items-center justify-center bg-charcoal hover:bg-[#B78B5A] text-white transition-all duration-300 rounded-full px-10 py-[18px] text-[12px] font-bold tracking-[0.2em] uppercase shadow-[0_10px_25px_rgba(0,0,0,0.1)] hover:shadow-[0_15px_35px_rgba(183,139,90,0.25)] hover:-translate-y-1">
                  Apply Now <span className="ml-3">&rarr;</span>
                </a>
              </div>
            </div>

            {/* Right Image Column */}
            <div className="w-full lg:w-1/2 relative h-[400px] md:h-[500px] lg:h-[560px] lg:max-h-[680px] rounded-[32px] overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.15)] group">
              <Image
                src="/JK Temple.jpeg"
                alt="JK Temple Kanpur Architecture"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center transition-all duration-[2s] group-hover:scale-105"
                priority
              />
              {/* Elegant overlay frame */}
              <div className="absolute inset-4 border border-white/40 rounded-[20px] z-10 pointer-events-none transition-all duration-700 group-hover:inset-5 group-hover:border-white/60"></div>
              
              {/* Subtle gradient for depth */}
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 via-transparent to-transparent z-0 opacity-80 group-hover:opacity-40 transition-opacity duration-700"></div>
              
              {/* Subtle Warm filter */}
              <div className="absolute inset-0 bg-[#B78B5A]/10 mix-blend-color z-0 group-hover:opacity-0 transition-opacity duration-700"></div>
            </div>

          </div>
        </div>
      </div>
      <AdBanner ads={ads} />
      <RegistrationForm />
    </>
  );
}
