import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';
import { AdBanner } from '@/components/home/AdBanner';
import { getActiveAdsForPage } from '@/app/actions/adActions';
import { getLeadershipByRole } from '@/app/actions/leadershipActions';
import { createPageMetadata } from '@/lib/metadata';
import type { Metadata } from 'next';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  const profile = await getLeadershipByRole('president');
  return createPageMetadata({
    title: `President — ${profile.name}`,
    description: `Message from ${profile.name}, President of the Kanpur Architect Association.`,
    path: '/president',
    image: profile.image,
  });
}

export default async function PresidentPage() {
  const [ads, profile] = await Promise.all([
    getActiveAdsForPage('president'),
    getLeadershipByRole('president'),
  ]);

  return (
    <main className="min-h-screen bg-ivory pt-36 pb-20">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <div className="mb-12">
          <Link href="/members" className="inline-flex items-center gap-2 text-graphite hover:text-bronze transition-colors text-[11px] font-bold tracking-[0.2em] uppercase focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze/40 rounded-sm">
            <ChevronLeft size={16} />
            Back to Members
          </Link>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 mb-24">
          <div className="w-full lg:w-[45%]">
            <div className="relative w-full aspect-[4/5] rounded-[24px] overflow-hidden shadow-2xl border border-charcoal/10">
              <Image
                src={profile.image}
                alt={profile.name}
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover object-top"
                priority
              />
            </div>
          </div>

          <div className="w-full lg:w-[55%] flex flex-col justify-center">
            <p className="text-[#B78B5A] text-[12px] font-bold tracking-[0.3em] uppercase mb-4">
              {profile.designation}
            </p>
            <h1 className="font-display text-[48px] md:text-[64px] leading-[1.05] uppercase text-charcoal tracking-wide mb-8">
              {profile.name}
            </h1>

            <div className="space-y-8 text-charcoal/90 text-[18px] md:text-[20px] leading-[1.9] font-light italic">
              {profile.bodyParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-10 pt-8 border-t border-charcoal/10">
              <p className="text-[#867C7D] text-[14px] font-light mb-2">Sincerely,</p>
              <p className="text-charcoal font-display text-[16px] tracking-wide uppercase">{profile.signatureName}</p>
              {profile.signatureLines.map((line, index) => (
                <p key={index} className="text-[#867C7D] text-[13px] font-light leading-[1.6] mt-1">{line}</p>
              ))}
              {profile.signatureTitle && (
                <p className="text-[#B78B5A] text-[12px] font-bold tracking-[0.2em] uppercase mt-2">{profile.signatureTitle}</p>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-12">
        <AdBanner ads={ads} />
      </div>
    </main>
  );
}
