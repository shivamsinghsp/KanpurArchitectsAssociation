import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AdBanner } from '@/components/home/AdBanner';
import { ArchitectGrid } from '@/components/membership/ArchitectGrid';
import { ArchitectSearchBar } from '@/components/membership/ArchitectSearchBar';
import { connectToDatabase } from '@/lib/db';
import Architect from '@/models/Architect';
import { getActiveAdsForPage } from '@/app/actions/adActions';

export const dynamic = 'force-dynamic';

export default async function MembershipPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  await connectToDatabase();
  
  const ads = await getActiveAdsForPage('membership');

  const params = await searchParams;
  const query: any = {};
  
  const search = params?.q as string;
  if (search) {
    query.$or = [
      { name: { $regex: search, $options: 'i' } },
      { studio: { $regex: search, $options: 'i' } },
      { tags: { $regex: search, $options: 'i' } }
    ];
  }

  const exp = params?.exp as string;
  if (exp && exp !== 'Any Experience') {
    if (exp === '0-5 Years') query.experience = { $lte: 5 };
    else if (exp === '5-10 Years') query.experience = { $gt: 5, $lte: 10 };
    else if (exp === '10+ Years') query.experience = { $gt: 10 };
  }

  const rawArchitects = await Architect.find(query).sort({ createdAt: -1 }).lean();
  
  // Convert Mongoose documents to plain objects for the Client Component
  const architectsData = rawArchitects.map(doc => {
    const arch = { ...doc } as any;
    arch.id = arch._id.toString();
    delete arch._id;
    return arch;
  });

  return (
    <>
      <div className="min-h-screen bg-[#F5F3EE] text-[#111111] relative overflow-hidden flex flex-col justify-center">

        {/* Background Architectural Image */}
        <div className="absolute right-0 top-0 w-full md:w-[60%] h-full opacity-20 md:opacity-100 mix-blend-multiply md:mix-blend-normal z-0">
          <Image
            src="/modern-luxury-house.png"
            alt="Architecture Sketch"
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
            <p className="text-[#B78B5A] text-[10px] font-bold tracking-[2.5px] uppercase mb-4">
              {architectsData.length} Professionals Listed
            </p>

            <h1 className="font-display text-[48px] md:text-[64px] lg:text-[72px] leading-[1.05] uppercase tracking-wide mb-6">
              <span>Explore</span> <br className="hidden md:block" />
              <span className="text-[#B78B5A] italic">Architects</span>
            </h1>

            <p className="text-[#7A7A7A] text-[14px] md:text-[15px] leading-[1.7] font-light max-w-md mb-12">
              Discover Kanpur's finest architectural minds — verified, experienced, and ready to bring your vision to life.
            </p>

            {/* Search and Filters Bar */}
            <div className="flex flex-col gap-6 w-full max-w-[600px]">
              
              {/* Top Row: Search & Experience (Client Component) */}
              <ArchitectSearchBar />

              {/* Bottom Row: Register Now */}
              <div>
                <Link href="/membership/register" className="inline-flex w-full sm:w-auto bg-charcoal hover:bg-[#2A2A2A] transition-colors rounded-full px-10 py-[18px] text-[12px] font-bold tracking-widest uppercase text-white items-center justify-center gap-3 shadow-md hover:shadow-lg">
                  Register Now <span className="text-[#B78B5A]">&rarr;</span>
                </Link>
              </div>
            </div>

          </div>
        </div>
      </div>
      <AdBanner ads={ads} />
      <ArchitectGrid architects={architectsData} />
    </>
  );
}
