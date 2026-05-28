import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { connectToDatabase } from '@/lib/db';
import Founder from '@/models/Founder';
import Architect from '@/models/Architect';
import { FounderShowcase } from '@/components/home/FounderShowcase';

export const dynamic = 'force-dynamic';

export default async function MembersPage() {
  await connectToDatabase();

  // Fetch Founders
  const rawFounders = await Founder.find({ isActive: true }).sort({ order: 1 }).lean();
  const founders = rawFounders.map(doc => {
    const f = { ...doc } as any;
    f._id = f._id.toString();
    return f;
  });

  // Fetch all other Members (Architects)
  const rawArchitects = await Architect.find().collation({ locale: 'en', strength: 2 }).sort({ name: 1 }).lean();
  const members = rawArchitects.map(doc => {
    const arch = { ...doc } as any;
    arch.id = arch._id.toString();
    delete arch._id;
    return arch;
  });

  // Group members by first letter
  const groupedMembers = members.reduce((acc, member) => {
    let firstLetter = member.name.charAt(0).toUpperCase();
    if (!/[A-Z]/.test(firstLetter)) firstLetter = '#';
    if (!acc[firstLetter]) acc[firstLetter] = [];
    acc[firstLetter].push(member);
    return acc;
  }, {} as Record<string, typeof members>);

  const sortedLetters = Object.keys(groupedMembers).sort();

  return (
    <div className="min-h-screen bg-[#F5F0EB]">
      {/* Hero Section for Members Page */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-charcoal text-white">
        <div className="absolute inset-0 z-0 opacity-20">
          <Image
            src="/modern-luxury-house.png"
            alt="Architecture Background"
            fill
            className="object-cover object-center grayscale"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal via-charcoal/80 to-charcoal"></div>
        </div>

        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex items-center justify-center gap-4 mb-6">
              <span className="w-12 h-[1px] bg-[#B78B5A]"></span>
              <p className="text-[#B78B5A] text-[11px] font-bold tracking-[0.3em] uppercase">
                Kanpur Architects Association
              </p>
              <span className="w-12 h-[1px] bg-[#B78B5A]"></span>
            </div>
            
            <h1 className="font-display text-[48px] md:text-[72px] lg:text-[84px] leading-[1.05] uppercase tracking-wide mb-8">
              Our <span className="text-[#B78B5A] italic">Members</span>
            </h1>
            
            <p className="text-white/70 text-[16px] md:text-[18px] leading-[1.7] font-light max-w-2xl mx-auto">
              Meet the visionary founders and the esteemed network of architects who shape the skyline of Kanpur. A community dedicated to excellence, innovation, and sustainable design.
            </p>
          </div>
        </div>
      </section>

      {/* Founder Showcase Section */}
      <div className="relative z-20 -mt-8 md:-mt-12 bg-[#F5F0EB] rounded-t-[40px] md:rounded-t-[60px] overflow-hidden pt-12 md:pt-20">
        <FounderShowcase founders={founders} />
      </div>

      {/* General Members / Architects Directory */}
      <section className="py-20 md:py-32 bg-white relative z-20">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
            <div>
              <div className="flex items-center gap-4 mb-4">
                <span className="w-12 h-[1px] bg-[#B78B5A]"></span>
                <p className="text-[#B78B5A] text-[11px] font-bold tracking-[0.3em] uppercase">
                  Esteemed Professionals
                </p>
              </div>
              <h2 className="font-display text-[40px] md:text-[56px] leading-[1.05] uppercase text-charcoal tracking-tight">
                Association <span className="text-[#867C7D] font-light italic">Members</span>
              </h2>
            </div>
            
            <div className="md:max-w-md border-l border-[#1A1A1A]/10 pl-6">
              <p className="text-[#867C7D] text-[14px] leading-[1.6] font-light">
                Browse through our comprehensive directory of registered architects, each bringing their unique expertise and creative vision to the association.
              </p>
            </div>
          </div>

          {/* Members List & Index */}
          <div className="flex flex-col lg:flex-row gap-12 relative">
            
            {/* Left Column: Members List */}
            <div className="lg:w-[85%] flex flex-col gap-16">
              {sortedLetters.length === 0 ? (
                <div className="w-full text-center py-20 text-[#867C7D]">
                  <p>No members found at the moment.</p>
                </div>
              ) : (
                sortedLetters.map((letter) => (
                  <div key={letter} id={`section-${letter}`} className="scroll-mt-32">
                    {/* Letter Heading */}
                    <div className="flex items-center gap-6 mb-8">
                      <h2 className="text-5xl md:text-6xl font-display text-charcoal">{letter}</h2>
                      <div className="h-[1px] bg-charcoal/10 flex-grow"></div>
                    </div>

                    <div className="flex flex-col gap-8">
                      {groupedMembers[letter].map((member: any) => (
                        <Link href={`/members/${member.id}`} key={member.id} className="group relative bg-[#F5F0EB] rounded-2xl overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition-all duration-500 flex flex-col md:flex-row min-h-[240px] cursor-pointer ring-1 ring-black/5">
                          
                          {/* Left Side - Architect Profile */}
                          <div className="p-6 md:p-8 md:w-[35%] flex flex-col relative z-10 bg-[#F5F0EB]">
                            <div className="flex justify-between items-start mb-4">
                              {member.image ? (
                                <div className="w-20 h-20 rounded-xl overflow-hidden shadow-md relative">
                                   <Image src={member.image} alt={member.name} fill className="object-cover" sizes="80px" />
                                </div>
                              ) : (
                                <div className={`w-20 h-20 rounded-xl shadow-md flex items-center justify-center text-white text-3xl font-bold ${member.avatarColor}`}>
                                  {member.initials}
                                </div>
                              )}
                              <div className="flex flex-col items-end gap-2">
                                <span className="bg-charcoal text-white text-[9px] font-bold px-3 py-1.5 rounded-full uppercase tracking-widest shadow-sm">
                                  {member.role || 'Member'}
                                </span>
                                {/* Interactive Arrow Indicator */}
                                <div className="w-8 h-8 rounded-full border border-[#867C7D]/30 flex items-center justify-center text-charcoal group-hover:bg-[#B78B5A] group-hover:text-white group-hover:border-[#B78B5A] transition-all">
                                  <svg className="w-4 h-4 transform group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
                                </div>
                              </div>
                            </div>

                            <h3 className="font-display text-xl font-bold text-charcoal uppercase mb-1 group-hover:text-[#B78B5A] transition-colors">{member.name}</h3>
                            <p className="text-[#867C7D] text-[12px] uppercase tracking-[1.5px] font-semibold mb-4">{member.studio}</p>

                            <div className="space-y-2 text-[13px] text-charcoal/80 mt-auto pt-4 border-t border-[#867C7D]/10">
                              {member.experience > 0 && (
                                <div className="flex items-center gap-3">
                                  <svg className="w-4 h-4 text-[#B78B5A]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                                  <span>{member.experience}+ Years Exp.</span>
                                </div>
                              )}
                              {member.officeLocation && (
                                <div className="flex items-center gap-3">
                                  <svg className="w-4 h-4 text-[#B78B5A]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                                  <span className="truncate">{member.officeLocation}</span>
                                </div>
                              )}
                            </div>
                          </div>

                          {/* Right Side - Latest Project */}
                          <div className="md:w-[65%] bg-white relative p-6 md:p-8 flex flex-col justify-center border-t md:border-t-0 md:border-l border-[#867C7D]/10">
                            <h4 className="text-[10px] font-bold text-[#867C7D] tracking-[2px] uppercase mb-3">Latest Featured Work</h4>
                            {member.latestProjectImage ? (
                              <div className="relative w-full h-[200px] md:h-[240px] rounded-xl overflow-hidden shadow-sm group-hover:shadow-md transition-shadow">
                                <Image 
                                  src={member.latestProjectImage} 
                                  alt={member.latestProjectName || 'Project Image'} 
                                  fill 
                                  className="object-cover group-hover:scale-105 transition-transform duration-700" 
                                  sizes="(max-width: 768px) 100vw, 65vw"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent"></div>
                                <div className="absolute bottom-4 left-4 right-4 md:bottom-6 md:left-6">
                                  <p className="text-white font-display text-lg md:text-xl uppercase tracking-wide">
                                    {member.latestProjectName || 'View Details'}
                                  </p>
                                </div>
                              </div>
                            ) : (
                              <div className="w-full h-[200px] md:h-[240px] rounded-xl bg-[#F5F0EB]/50 border-2 border-dashed border-[#867C7D]/20 flex flex-col items-center justify-center text-[#867C7D] group-hover:border-[#B78B5A]/50 transition-colors">
                                <svg className="w-10 h-10 mb-3 opacity-50 group-hover:text-[#B78B5A] transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg>
                                <p className="text-xs font-medium uppercase tracking-widest group-hover:text-[#B78B5A] transition-colors">View Full Profile</p>
                              </div>
                            )}
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Right Column: Sticky Alphabetical Index */}
            <div className="hidden lg:block lg:w-[15%] relative">
              <div className="sticky top-32 bg-white rounded-3xl border border-charcoal/5 shadow-sm p-6">
                <h3 className="text-[9px] font-bold text-[#867C7D] tracking-[2px] uppercase mb-6 text-center">Directory Index</h3>
                <div className="flex flex-col items-center gap-2">
                  {sortedLetters.map(letter => (
                     <a key={letter} href={`#section-${letter}`} className="w-8 h-8 flex items-center justify-center rounded-full text-charcoal font-bold hover:bg-[#B78B5A] hover:text-white transition-colors text-sm">
                       {letter}
                     </a>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
