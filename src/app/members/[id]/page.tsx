import React from 'react';
import Image from 'next/image';
import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Mail, Phone, MapPin, Hash, Briefcase, Award, Calendar, Heart, Users, GraduationCap, Building2, Cake } from 'lucide-react';
import { connectToDatabase } from '@/lib/db';
import Architect from '@/models/Architect';
import { resolveCoaNumber } from '@/lib/coa';
import { notFound } from 'next/navigation';

export const dynamic = 'force-dynamic';

import { createPageMetadata } from '@/lib/metadata';

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  await connectToDatabase();

  try {
    const architect = await Architect.findById(id);
    if (!architect) {
      return createPageMetadata({ title: 'Member Not Found', path: `/members/${id}`, noIndex: true });
    }

    return createPageMetadata({
      title: architect.name,
      description: `View the professional profile of ${architect.name} at the Kanpur Architect Association.`,
      // Keep the legacy ID route working, but consolidate indexing on the slug URL.
      path: architect.slug ? `/architects/${architect.slug}` : `/members/${id}`,
      image: architect.image,
      type: 'profile',
    });
  } catch {
    return createPageMetadata({ title: 'Member Not Found', path: `/members/${id}`, noIndex: true });
  }
}

export default async function MemberDetailPage({ 
  params,
  searchParams
}: { 
  params: Promise<{ id: string }>;
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { id } = await params;
  const resolvedSearchParams = searchParams ? await searchParams : {};
  const isFromExecutives = resolvedSearchParams.from === 'executives';
  const backLink = isFromExecutives ? '/our-executives' : '/members';
  const backText = isFromExecutives ? 'Back to Executives' : 'Back to Directory';
  
  await connectToDatabase();
  
  let architect = null;
  try {
    architect = await Architect.findById(id).lean();
  } catch (e) {
    // If CastError, let architect remain null
  }

  if (!architect) {
    notFound();
  }

  const displayCoa = resolveCoaNumber(architect);

  return (
    <div className="pt-32 pb-24 min-h-screen bg-surface-alt selection:bg-bronze selection:text-white">
      <div className="container mx-auto px-6 max-w-6xl">
        <Link href={backLink} className="inline-flex items-center gap-2 text-graphite hover:text-bronze transition-colors text-[11px] font-bold tracking-[0.2em] uppercase mb-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze/40 rounded-sm">
          <ArrowLeft size={16} /> {backText}
        </Link>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Profile Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white p-8 rounded-[24px] text-center shadow-xl shadow-black/5 border border-charcoal/5">
              
              <div className="w-48 h-48 mx-auto rounded-full mb-6 relative overflow-hidden shadow-sm border-4 border-surface-alt">
                {architect.image ? (
                  <Image src={architect.image} alt={architect.name} fill className="object-cover object-top" sizes="192px" />
                ) : (
                  <div className={`w-full h-full flex items-center justify-center text-white text-5xl font-display ${architect.avatarColor || 'bg-charcoal'}`}>
                    {architect.initials}
                  </div>
                )}
              </div>

              <h1 className="text-[28px] font-display font-bold text-charcoal mb-1 uppercase tracking-wide">{architect.name}</h1>
              <p className="text-[#B78B5A] text-[10px] font-bold tracking-[2px] uppercase mb-8">{architect.organizationName || architect.studio}</p>
              
              <div className="flex flex-col gap-4 text-[13px] text-left text-charcoal/70">
                {architect.officeLocation && (
                  <div className="flex items-start gap-3 pb-4 border-b border-charcoal/5">
                    <MapPin className="text-[#B78B5A] shrink-0 mt-[2px]" size={18} />
                    <div>
                      <p className="text-[10px] uppercase tracking-[1px] text-[#867C7D] mb-1">Office Location</p>
                      <p>{architect.officeLocation}</p>
                      {architect.pincode && <p className="text-[11px] text-[#867C7D] mt-1">PIN: {architect.pincode}</p>}
                      {architect.googleMapsUrl && (
                        <a href={architect.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 mt-2 text-[10px] font-bold tracking-wide uppercase text-[#B78B5A] hover:text-charcoal transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B78B5A]/50 rounded-sm">
                          📍 View on Google Maps
                        </a>
                      )}
                    </div>
                  </div>
                )}
                {architect.residentialAddress && (
                  <div className="flex items-start gap-3 pb-4 border-b border-charcoal/5">
                    <MapPin className="text-[#B78B5A] shrink-0 mt-[2px]" size={18} />
                    <div>
                      <p className="text-[10px] uppercase tracking-[1px] text-[#867C7D] mb-1">Residential Address</p>
                      <p>{architect.residentialAddress}</p>
                    </div>
                  </div>
                )}
                <div className="flex items-center gap-3 pb-4 border-b border-charcoal/5">
                  <Mail className="text-[#B78B5A] shrink-0" size={18} />
                  <div>
                    <p className="text-[10px] uppercase tracking-[1px] text-[#867C7D] mb-1">Email</p>
                    <p>{architect.email?.trim() || "Not provided"}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 pb-4 border-b border-charcoal/5">
                  <Phone className="text-[#B78B5A] shrink-0" size={18} />
                  <div>
                    <p className="text-[10px] uppercase tracking-[1px] text-[#867C7D] mb-1">Phone</p>
                    <p>{architect.phone?.trim() || "Not provided"}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 pb-4 border-b border-charcoal/5">
                  <Hash className="text-[#B78B5A] shrink-0" size={18} />
                  <div>
                    <p className="text-[10px] uppercase tracking-[1px] text-[#867C7D] mb-1">COA No.</p>
                    <p className="font-bold text-charcoal">{displayCoa || "Not provided"}</p>
                  </div>
                </div>
                {architect.dateOfBirth && (
                  <div className="flex items-center gap-3">
                    <Calendar className="text-[#B78B5A] shrink-0" size={18} />
                    <span>DOB: {new Date(architect.dateOfBirth).toLocaleDateString()}</span>
                  </div>
                )}
              </div>

            </div>
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-2 flex flex-col gap-8">
            
            {/* Quick Stats: Education & Employment */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               
               <div className="bg-white rounded-[20px] p-6 shadow-sm border border-charcoal/5 flex flex-col justify-center">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-10 h-10 rounded-full bg-[#F5F0EB] flex items-center justify-center text-[#B78B5A] shrink-0">
                       <GraduationCap size={20} />
                    </div>
                    <h3 className="text-[12px] font-bold tracking-[1.5px] text-[#867C7D] uppercase">Education</h3>
                  </div>
                  <p className="text-[16px] font-bold text-charcoal mb-1 leading-snug">{architect.university || "N/A"}</p>
                  <p className="text-[12px] text-[#867C7D]">Class of {architect.graduationYear || "N/A"}</p>
               </div>
               
               <div className="bg-white rounded-[20px] p-6 shadow-sm border border-charcoal/5 flex flex-col justify-center">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-10 h-10 rounded-full bg-[#F5F0EB] flex items-center justify-center text-[#B78B5A] shrink-0">
                       <Building2 size={20} />
                    </div>
                    <h3 className="text-[12px] font-bold tracking-[1.5px] text-[#867C7D] uppercase">Employment</h3>
                  </div>
                  <p className="text-[16px] font-bold text-charcoal mb-1 leading-snug">{architect.organizationName || architect.studio}</p>
                  <p className="text-[12px] text-[#867C7D]">Type: {architect.employmentType || "Private"}</p>
               </div>

            </div>

            {/* Family Details removed for privacy */}

            <section className="bg-white p-8 md:p-10 rounded-[24px] shadow-sm border border-charcoal/5 flex-grow">

              {architect.latestProjectName && architect.latestProjectImage ? (
                <>
                  <h2 className="text-[20px] font-display font-bold text-charcoal mb-6 uppercase tracking-wide mt-12">Featured Project</h2>
                  <div className="rounded-2xl overflow-hidden border border-charcoal/5 shadow-sm group relative aspect-video">
                    <Image src={architect.latestProjectImage} alt={architect.latestProjectName || 'Featured project'} fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="(max-width: 1024px) 100vw, 66vw" />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent"></div>
                    <div className="absolute bottom-6 left-6 right-6">
                      <p className="text-white font-display text-[20px] tracking-wide shadow-sm">{architect.latestProjectName}</p>
                    </div>
                  </div>
                </>
              ) : (
                <div className="flex flex-col items-center justify-center h-full min-h-[200px] text-[#867C7D] opacity-60">
                   <Building2 size={48} className="mb-4" />
                   <p className="font-display text-xl uppercase tracking-widest">No Featured Projects</p>
                </div>
              )}
            </section>

          </div>
        </div>
      </div>
    </div>
  );
}
