import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Mail, Phone, MapPin, Globe } from 'lucide-react';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const resolvedParams = await params;
  
  // In production, fetch architect details from DB using resolvedParams.slug
  const architectName = resolvedParams.slug.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  
  return {
    title: `${architectName} - Kanpur Architects`,
    description: `View the portfolio and details of ${architectName} on Kanpur Architects.`,
  };
}

export default async function ArchitectProfile({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  
  // Mock data, in production fetch from DB using resolvedParams.slug
  const architect = {
    name: 'Rajesh Sharma',
    slug: resolvedParams.slug,
    city: 'Kanpur',
    specialty: 'Commercial & Residential',
    about: 'With over 15 years of experience in creating sustainable urban spaces, Rajesh Sharma brings a unique blend of modern aesthetics and traditional sensibilities to every project. His firm specializes in high-end residential and commercial architecture, focusing on energy-efficient designs that harmonize with the local environment.',
    email: 'contact@rajeshdesigns.com',
    phone: '+91 98765 43210',
    website: 'www.rajeshdesigns.com',
    projects: [1, 2, 3, 4]
  };

  return (
    <div className="pt-24 pb-24 min-h-screen bg-charcoal">
      <div className="container mx-auto px-6">
        <Link href="/architects" className="inline-flex items-center gap-2 text-lime hover:text-white transition-colors mb-8">
          <ArrowLeft size={16} /> Back to Directory
        </Link>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Profile Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            <div className="glass-panel p-6 rounded-2xl text-center">
              <div className="w-48 h-48 mx-auto bg-gray-800 rounded-full mb-6 border-4 border-lime/20"></div>
              <h1 className="text-3xl font-display font-bold text-ivory mb-2">{architect.name}</h1>
              <p className="text-lime font-medium mb-6">{architect.specialty}</p>
              
              <div className="flex flex-col gap-4 text-sm text-left text-gray-300">
                <div className="flex items-center gap-3">
                  <MapPin className="text-gray-500" size={18} />
                  <span>{architect.city}, India</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="text-gray-500" size={18} />
                  <span>{architect.email}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="text-gray-500" size={18} />
                  <span>{architect.phone}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Globe className="text-gray-500" size={18} />
                  <span>{architect.website}</span>
                </div>
              </div>

              <button className="w-full mt-8 bg-lime text-charcoal font-bold py-3 rounded-xl hover:bg-lime/90 transition-colors">
                Contact Architect
              </button>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-2 space-y-12">
            <section className="glass-panel p-8 rounded-2xl">
              <h2 className="text-2xl font-bold text-ivory mb-4 border-b border-white/10 pb-4">About the Architect</h2>
              <p className="text-gray-400 leading-relaxed">
                {architect.about}
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-ivory mb-6">Portfolio</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {architect.projects.map((p) => (
                  <div key={p} className="aspect-[4/3] bg-gray-800 rounded-xl overflow-hidden relative group cursor-pointer">
                     <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <span className="text-white font-medium border border-white px-4 py-2 rounded-full">View Project</span>
                     </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
