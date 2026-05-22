import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Mail, Phone, MapPin, Hash, Briefcase, Award } from 'lucide-react';
import { connectToDatabase } from '@/lib/db';
import Architect from '@/models/Architect';
import { notFound } from 'next/navigation';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  await connectToDatabase();
  
  try {
    const architect = await Architect.findById(slug);
    if (!architect) return { title: 'Not Found' };
    
    return {
      title: `${architect.name} - Kanpur Architects Association`,
      description: `View the professional profile of ${architect.name}.`,
    };
  } catch (e) {
    return { title: 'Not Found' };
  }
}

export default async function ArchitectProfile({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  await connectToDatabase();
  
  let architect;
  try {
    architect = await Architect.findById(slug);
  } catch (e) {
    notFound();
  }

  if (!architect) {
    notFound();
  }

  return (
    <div className="pt-32 pb-24 min-h-screen bg-[#F5F3EE] selection:bg-[#B78B5A] selection:text-white">
      <div className="container mx-auto px-6 max-w-6xl">
        <Link href="/membership" className="inline-flex items-center gap-2 text-[#867C7D] hover:text-[#B78B5A] transition-colors text-[11px] font-bold tracking-[0.2em] uppercase mb-10">
          <ArrowLeft size={16} /> Back to Directory
        </Link>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Profile Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white p-8 rounded-[24px] text-center shadow-xl shadow-black/5 border border-charcoal/5">
              
              <div className="w-48 h-48 mx-auto rounded-full mb-6 relative overflow-hidden shadow-sm border-[4px] border-[#F5F3EE]">
                {architect.image ? (
                  <img src={architect.image} alt={architect.name} className="w-full h-full object-cover object-top" />
                ) : (
                  <div className={`w-full h-full flex items-center justify-center text-white text-5xl font-display ${architect.avatarColor || 'bg-charcoal'}`}>
                    {architect.initials}
                  </div>
                )}
              </div>

              <h1 className="text-[28px] font-display font-bold text-charcoal mb-1 uppercase tracking-wide">{architect.name}</h1>
              <p className="text-[#B78B5A] text-[10px] font-bold tracking-[2px] uppercase mb-8">{architect.studio}</p>
              
              <div className="flex flex-col gap-4 text-[13px] text-left text-charcoal/70">
                {architect.officeLocation && (
                  <div className="flex items-center gap-3 pb-4 border-b border-charcoal/5">
                    <MapPin className="text-[#B78B5A] shrink-0" size={18} />
                    <span>{architect.officeLocation}</span>
                  </div>
                )}
                {architect.email && (
                  <div className="flex items-center gap-3 pb-4 border-b border-charcoal/5">
                    <Mail className="text-[#B78B5A] shrink-0" size={18} />
                    <span>{architect.email}</span>
                  </div>
                )}
                {architect.phone && (
                  <div className="flex items-center gap-3 pb-4 border-b border-charcoal/5">
                    <Phone className="text-[#B78B5A] shrink-0" size={18} />
                    <span>{architect.phone}</span>
                  </div>
                )}
                {architect.coaRegistration && (
                  <div className="flex items-center gap-3">
                    <Hash className="text-[#B78B5A] shrink-0" size={18} />
                    <span>COA: {architect.coaRegistration}</span>
                  </div>
                )}
              </div>

            </div>
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-2 flex flex-col gap-8">
            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-4">
               <div className="bg-white rounded-[20px] p-6 shadow-sm border border-charcoal/5 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#F5F0EB] flex items-center justify-center text-[#B78B5A]">
                     <Award size={24} />
                  </div>
                  <div>
                     <p className="text-[24px] font-display font-bold text-charcoal">{architect.experience || 0} Yrs</p>
                     <p className="text-[10px] font-bold tracking-[1.5px] text-[#867C7D] uppercase">Experience</p>
                  </div>
               </div>
               <div className="bg-white rounded-[20px] p-6 shadow-sm border border-charcoal/5 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#F5F0EB] flex items-center justify-center text-[#B78B5A]">
                     <Briefcase size={24} />
                  </div>
                  <div>
                     <p className="text-[24px] font-display font-bold text-charcoal">{architect.projects || 0}</p>
                     <p className="text-[10px] font-bold tracking-[1.5px] text-[#867C7D] uppercase">Projects Completed</p>
                  </div>
               </div>
            </div>

            <section className="bg-white p-8 md:p-10 rounded-[24px] shadow-sm border border-charcoal/5 flex-grow">
              <h2 className="text-[20px] font-display font-bold text-charcoal mb-6 uppercase tracking-wide">Professional Summary</h2>
              <div className="text-charcoal/70 leading-[1.8] text-[14px] font-light whitespace-pre-wrap mb-10">
                {architect.quote || "No professional summary provided."}
              </div>

              <h2 className="text-[14px] font-display font-bold text-charcoal mb-4 uppercase tracking-wide">Areas of Expertise</h2>
              <div className="flex flex-wrap gap-2">
                {architect.tags?.filter((t: string) => t.trim() !== "").map((tag: string) => (
                  <span key={tag} className="border border-[rgba(0,0,0,0.1)] text-charcoal bg-[#F5F3EE] rounded-[50px] px-5 py-2 text-[11px] font-bold tracking-[1px] uppercase">
                    {tag}
                  </span>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
