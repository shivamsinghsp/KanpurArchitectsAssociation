import React from "react";
import Link from "next/link";
import { connectToDatabase } from '@/lib/db';
import Architect from '@/models/Architect';

export const dynamic = 'force-dynamic';

export async function VisionaryArchitects() {
  await connectToDatabase();
  const rawArchitects = await Architect.find({}).sort({ createdAt: -1 }).limit(6).lean();
  
  const architects = rawArchitects.map(doc => {
    const arch = { ...doc } as any;
    arch.id = arch._id.toString();
    return arch;
  });

  return (
    <section id="visionaries" className="bg-[#F5F3EE] py-24 px-6 md:px-12 w-full">
      <div className="max-w-[1200px] mx-auto">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
          <div>
            <p className="text-[#B78B5A] text-[10px] md:text-[11px] font-bold tracking-[2px] uppercase mb-3">
              Featured Talent
            </p>
            <h2 className="text-charcoal font-display text-4xl md:text-5xl lg:text-[56px] uppercase leading-[1.1] tracking-wide flex flex-col md:flex-row gap-0 md:gap-4">
              <span>Visionary</span>
              <span className="text-[#B78B5A] italic">Architects</span>
            </h2>
          </div>
          <Link href="/membership" className="border border-black/10 rounded-[50px] px-8 py-[10px] text-[10px] font-bold tracking-[1.5px] uppercase text-charcoal hover:bg-white transition-colors duration-200">
            View All &rarr;
          </Link>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {architects.map((architect) => (
            <div key={architect.id} className="bg-white rounded-[20px] overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 flex flex-col border border-black/5">
              
              {/* Cover Image Placeholder matching the abstract style */}
              <div className={`h-[220px] w-full relative ${architect.coverGradient || 'bg-charcoal'} flex items-center justify-center overflow-hidden`}>
                 {architect.image ? (
                   <img src={architect.image} alt={architect.name} className="w-full h-full object-cover object-top" />
                 ) : (
                   <>
                     <div className="absolute w-[40%] h-[60%] bg-black/20 bottom-0 left-[20%]"></div>
                     <div className="absolute w-[30%] h-[100%] bg-black/10 right-[15%]"></div>
                   </>
                 )}
              </div>

              {/* Content area */}
              <div className="p-8 pt-10 relative flex flex-col flex-grow bg-white">
                {/* Avatar overlapping cover */}
                <div className={`absolute -top-[24px] left-8 w-[48px] h-[48px] rounded-full ${architect.avatarColor || 'bg-charcoal'} border-[3px] border-white flex items-center justify-center text-white font-display text-sm z-10 shadow-sm`}>
                  {architect.initials}
                </div>

                <div className="mb-4">
                  <h3 className="text-charcoal font-display text-[20px] tracking-wide mb-[2px] uppercase">
                    {architect.name}
                  </h3>
                  <p className="text-[#B78B5A] text-[9px] tracking-[1.5px] uppercase font-bold">
                    {architect.studio}
                  </p>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {architect.tags?.filter((t: string) => t.trim() !== "").map((tag: string) => (
                    <span key={tag} className="border border-[rgba(0,0,0,0.1)] text-[#888888] rounded-[50px] px-[14px] py-[4px] text-[9px] font-medium tracking-[0.5px]">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Stats (Rating Removed, Centered Exp and Projects) */}
                <div className="flex justify-around items-center mb-8 border-t border-[rgba(0,0,0,0.04)] pt-6 mt-auto">
                  <div className="flex flex-col items-center">
                    <span className="text-charcoal text-[13px] font-bold">{architect.experience || 0} Yrs</span>
                    <span className="text-[#A0A0A0] text-[9px] font-semibold uppercase tracking-[1px] mt-1">Experience</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="text-charcoal text-[13px] font-bold">{architect.projects || 0}</span>
                    <span className="text-[#A0A0A0] text-[9px] font-semibold uppercase tracking-[1px] mt-1">Projects</span>
                  </div>
                </div>

                {/* Action Button */}
                <Link href={`/architects/${architect.id}`} className="w-full mt-auto block bg-[#F5F3EE] hover:bg-[#EBE8E1] transition-colors duration-200 text-[#B78B5A] text-[10px] font-bold tracking-[1.5px] uppercase py-[12px] rounded-[8px] text-center">
                  View Profile &rarr;
                </Link>
              </div>
            </div>
          ))}

          {architects.length === 0 && (
            <div className="col-span-1 md:col-span-2 lg:col-span-3 text-center py-20 text-[#867C7D]">
              <p>No verified architects have been added to the directory yet.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
