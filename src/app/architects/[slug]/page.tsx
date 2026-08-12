import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import mongoose from 'mongoose';
import { ArrowLeft, Mail, Phone, MapPin, Hash, Calendar, Heart, Users, GraduationCap, Building2, Cake } from 'lucide-react';
import { connectToDatabase } from '@/lib/db';
import Architect from '@/models/Architect';
import { resolveCoaNumber } from '@/lib/coa';
import { notFound } from 'next/navigation';

export const dynamic = 'force-dynamic';

async function findArchitect(slug: string) {
  await connectToDatabase();
  let architect = await Architect.findOne({ slug }).lean();
  if (!architect && mongoose.Types.ObjectId.isValid(slug)) {
    architect = await Architect.findById(slug).lean();
  }
  return architect;
}

import { createPageMetadata } from '@/lib/metadata';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const architect = await findArchitect(slug);
  if (!architect) {
    return createPageMetadata({ title: 'Architect Not Found', path: `/architects/${slug}`, noIndex: true });
  }

  return createPageMetadata({
    title: architect.name,
    description: `View the professional profile of ${architect.name} at the Kanpur Architect Association.`,
    path: `/architects/${slug}`,
    image: architect.image,
    type: 'profile',
  });
}

export default async function ArchitectProfile({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const architect = await findArchitect(slug);

  if (!architect) {
    notFound();
  }

  const displayCoa = resolveCoaNumber(architect);

  return (
    <div className="pt-32 pb-24 min-h-screen bg-surface-alt selection:bg-bronze selection:text-white">
      <div className="container mx-auto px-6 max-w-6xl">
        <Link href="/members" className="inline-flex items-center gap-2 text-graphite hover:text-bronze transition-colors text-[11px] font-bold tracking-[0.2em] uppercase mb-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze/40 rounded-sm">
          <ArrowLeft size={16} /> Back to Directory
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

            {/* Personal Details */}
            {(architect.maritalStatus === 'Married' || (architect.children && architect.children.length > 0)) && (
              <div className="bg-white rounded-[20px] p-6 shadow-sm border border-charcoal/5">
                <h3 className="text-[12px] font-bold tracking-[1.5px] text-[#867C7D] uppercase mb-6 flex items-center gap-3">
                  <Heart size={16} className="text-[#B78B5A]" /> Family Details
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {architect.maritalStatus && (
                    <div>
                      <p className="text-[10px] uppercase tracking-[1px] text-[#867C7D] mb-1">Status</p>
                      <p className="text-sm font-semibold text-charcoal">{architect.maritalStatus}</p>
                    </div>
                  )}
                  {architect.marriageAnniversary && (
                    <div>
                      <p className="text-[10px] uppercase tracking-[1px] text-[#867C7D] mb-1">Anniversary</p>
                      <p className="text-sm font-semibold text-charcoal">{new Date(architect.marriageAnniversary).toLocaleDateString()}</p>
                    </div>
                  )}
                  {architect.spouseBirthdate && (
                    <div>
                      <p className="text-[10px] uppercase tracking-[1px] text-[#867C7D] mb-1">Spouse Date of Birth</p>
                      <p className="text-sm font-semibold text-charcoal">{new Date(architect.spouseBirthdate).toLocaleDateString()}</p>
                    </div>
                  )}
                  {architect.children && architect.children.length > 0 && (
                    <div className="sm:col-span-2 border-t border-charcoal/5 pt-4 mt-2">
                      <p className="text-[10px] uppercase tracking-[1px] text-[#867C7D] mb-3 flex items-center gap-2">
                        <Users size={12} /> Children
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {architect.children.map((child: string | { name?: string; birthdate?: string }, i: number) => {
                          const childName = typeof child === 'string' ? child : child.name;
                          const childBirthdate = typeof child === 'string' ? '' : child.birthdate;
                          return (
                            <span key={i} className="bg-[#F5F3EE] px-4 py-2 rounded-full text-xs font-semibold text-charcoal flex items-center gap-2">
                              {childName}
                              {childBirthdate && (
                                <span className="text-[10px] text-[#867C7D] flex items-center gap-1">
                                  <Cake size={10} /> {new Date(childBirthdate).toLocaleDateString()}
                                </span>
                              )}
                            </span>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            <section className="bg-white p-8 md:p-10 rounded-[24px] shadow-sm border border-charcoal/5 flex-grow">

              {architect.latestProjectName && architect.latestProjectImage && (
                <>
                  <h2 className="text-[20px] font-display font-bold text-charcoal mb-6 uppercase tracking-wide mt-12">Featured Project</h2>
                  <div className="rounded-[16px] overflow-hidden border border-charcoal/5 shadow-sm group cursor-pointer relative aspect-video">
                    <Image src={architect.latestProjectImage} alt={architect.latestProjectName || 'Featured project'} fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="(max-width: 1024px) 100vw, 66vw" />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent"></div>
                    <div className="absolute bottom-6 left-6 right-6">
                      <p className="text-white font-display text-[20px] tracking-wide shadow-sm">{architect.latestProjectName}</p>
                    </div>
                  </div>
                </>
              )}
            </section>

          </div>
        </div>
      </div>
    </div>
  );
}
