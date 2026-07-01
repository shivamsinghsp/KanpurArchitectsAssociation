import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { connectToDatabase } from '@/lib/db';
import Architect from '@/models/Architect';

export const dynamic = 'force-dynamic';

export default async function MemberDetailPage({ params }: { params: Promise<{ id: string }> }) {
  await connectToDatabase();
  const { id } = await params;

  let architect;
  try {
    const doc = await Architect.findById(id).lean();
    if (!doc) notFound();
    architect = { ...doc, id: doc._id.toString() } as any;
  } catch (error) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-[#F5F3EE] text-charcoal pb-32">
      {/* Hero Section */}
      <section className="relative pt-40 pb-20 bg-charcoal text-white overflow-hidden">
        {architect.latestProjectImage && (
          <div className="absolute inset-0 z-0 opacity-10">
            <Image
              src={architect.latestProjectImage}
              alt="Background"
              fill
              className="object-cover object-center grayscale blur-sm"
              priority
            />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/90 to-charcoal/40 z-0"></div>

        <div className="container mx-auto px-6 md:px-12 relative z-10 flex flex-col items-center text-center">
          <Link href="/members" className="absolute left-6 md:left-12 top-0 flex items-center gap-2 text-[#B78B5A] hover:text-white transition-colors text-sm font-bold uppercase tracking-widest">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
            Back to Directory
          </Link>

          {architect.image ? (
            <div className="w-32 h-32 md:w-40 md:h-40 rounded-3xl overflow-hidden border-4 border-charcoal shadow-2xl mb-6 relative">
              <Image src={architect.image} alt={architect.name} fill className="object-cover" sizes="160px" />
            </div>
          ) : (
            <div className={`w-32 h-32 md:w-40 md:h-40 rounded-3xl border-4 border-charcoal shadow-2xl flex items-center justify-center text-white text-5xl font-bold mb-6 ${architect.avatarColor}`}>
              {architect.initials}
            </div>
          )}

          <div className="flex items-center gap-4 mb-4">
            <span className="w-8 h-[1px] bg-[#B78B5A]"></span>
            <p className="text-[#B78B5A] text-[11px] font-bold tracking-[0.3em] uppercase">
              {architect.role || 'Member'}
            </p>
            <span className="w-8 h-[1px] bg-[#B78B5A]"></span>
          </div>

          <h1 className="font-display text-[40px] md:text-[64px] leading-tight uppercase tracking-wide mb-2">
            {architect.name}
          </h1>
          <p className="text-white/70 text-lg md:text-xl font-light uppercase tracking-widest mb-8">
            {architect.studio}
          </p>



        </div>
      </section>

      {/* Main Details */}
      <section className="container mx-auto px-6 md:px-12 mt-16 md:mt-24">
        <div className="flex flex-col lg:flex-row gap-16">
          
          {/* Left Column: Stats & Tags */}
          <div className="w-full lg:w-1/3 space-y-12">
            
            {/* Expertise */}
            {architect.tags && architect.tags.length > 0 && (
              <div>
                <h3 className="text-[11px] font-bold text-[#867C7D] tracking-[2px] uppercase mb-6">Areas of Expertise</h3>
                <div className="flex flex-wrap gap-3">
                  {architect.tags.map((tag: string, i: number) => (
                    <span key={i} className="bg-white border border-[#867C7D]/20 text-charcoal px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider shadow-sm">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Quick Facts */}
            <div>
              <h3 className="text-[11px] font-bold text-[#867C7D] tracking-[2px] uppercase mb-6">Professional Info</h3>
              <div className="bg-white rounded-3xl p-8 border border-[#867C7D]/10 shadow-sm space-y-6">
                
                {architect.experience > 0 && (
                  <div>
                    <p className="text-[10px] text-[#867C7D] uppercase tracking-widest font-bold mb-1">Experience</p>
                    <p className="text-lg text-charcoal font-medium">{architect.experience}+ Years</p>
                  </div>
                )}
                
                {architect.projects > 0 && (
                  <div>
                    <p className="text-[10px] text-[#867C7D] uppercase tracking-widest font-bold mb-1">Projects Completed</p>
                    <p className="text-lg text-charcoal font-medium">{architect.projects}+</p>
                  </div>
                )}

                {architect.coaRegistration && (
                  <div>
                    <p className="text-[10px] text-[#867C7D] uppercase tracking-widest font-bold mb-1">COA Registration</p>
                    <p className="text-lg text-charcoal font-medium">{architect.coaRegistration}</p>
                  </div>
                )}

                {architect.officeLocation && (
                  <div>
                    <p className="text-[10px] text-[#867C7D] uppercase tracking-widest font-bold mb-1">Office Location</p>
                    <p className="text-lg text-charcoal font-medium">{architect.officeLocation}</p>
                  </div>
                )}

                {architect.residentialAddress && (
                  <div>
                    <p className="text-[10px] text-[#867C7D] uppercase tracking-widest font-bold mb-1">Residential Address</p>
                    <p className="text-lg text-charcoal font-medium">{architect.residentialAddress}</p>
                  </div>
                )}
              </div>
            </div>

          </div>

          {/* Right Column: Latest Project */}
          <div className="w-full lg:w-2/3">
            <h3 className="text-[11px] font-bold text-[#867C7D] tracking-[2px] uppercase mb-6">Featured Work</h3>
            
            {architect.latestProjectImage ? (
              <div className="bg-white rounded-3xl overflow-hidden border border-[#867C7D]/10 shadow-sm">
                <div className="relative w-full aspect-[16/9]">
                  <Image 
                    src={architect.latestProjectImage} 
                    alt={architect.latestProjectName || 'Project Showcase'} 
                    fill 
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 66vw"
                  />
                </div>
                <div className="p-8 md:p-12">
                  <h4 className="font-display text-3xl text-charcoal uppercase tracking-wide mb-4">
                    {architect.latestProjectName || 'Untitled Project'}
                  </h4>
                  <p className="text-[#867C7D] leading-relaxed">
                    A featured architectural project designed and executed by {architect.name}. This represents the signature style and approach of {architect.studio}.
                  </p>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-3xl border border-[#867C7D]/10 shadow-sm p-16 flex flex-col items-center justify-center text-center">
                <svg className="w-16 h-16 text-[#867C7D]/30 mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                <h4 className="font-display text-2xl text-charcoal uppercase tracking-wide mb-2">No Project Showcase</h4>
                <p className="text-[#867C7D]">This architect hasn't uploaded a featured project yet.</p>
              </div>
            )}
          </div>

        </div>
      </section>
    </div>
  );
}
