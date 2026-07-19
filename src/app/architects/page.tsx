import React from 'react';
import Link from 'next/link';
import { connectToDatabase } from '@/lib/db';
import Architect from '@/models/Architect';
import { createPageMetadata } from '@/lib/metadata';
import type { Metadata } from 'next';

export const metadata: Metadata = createPageMetadata({
  title: 'Architect Directory',
  description: 'Explore registered architects and studios in the Kanpur Architect Association network.',
  path: '/architects',
});

export const dynamic = 'force-dynamic';

export default async function ArchitectsDirectory() {
  await connectToDatabase();
  const dbArchitects = await Architect.find().sort({ name: 1 }).limit(12).lean();
  const architects = dbArchitects.map((arch) => ({
    id: arch._id.toString(),
    slug: arch.slug,
    name: arch.name,
    studio: arch.studio,
    specialty: arch.tags?.[0] || arch.role || 'Member',
  }));

  return (
    <div className="pt-32 pb-24 min-h-screen bg-beige">
      <div className="section-container">
        <div className="flex flex-col items-center text-center mb-16">
          <p className="label-caps-accent mb-4">Directory</p>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-charcoal mb-4">
            Architect <span className="text-bronze">Directory</span>
          </h1>
          <p className="text-graphite max-w-2xl font-light">
            Browse registered architects from the Kanpur Architect Association.
          </p>
        </div>

        {architects.length === 0 ? (
          <div className="card-surface p-12 text-center text-graphite">
            No architect profiles are available at the moment.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {architects.map((arch) => (
              <Link href={`/architects/${arch.slug}`} key={arch.id} className="group block h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze/40 focus-visible:ring-offset-2 rounded-2xl">
                <div className="card-surface rounded-2xl overflow-hidden h-full hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border-graphite/10">
                  <div className="aspect-[4/3] bg-graphite/20 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 to-transparent z-10" />
                    <div className="w-full h-full bg-gradient-to-br from-charcoal to-graphite transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-display font-bold text-charcoal group-hover:text-bronze transition-colors uppercase">{arch.name}</h3>
                    <p className="text-bronze text-sm mb-2">{arch.specialty}</p>
                    <p className="text-graphite text-sm">{arch.studio}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        <div className="mt-12 text-center">
          <Link href="/members" className="btn-pill-primary">
            View Full Members Directory
          </Link>
        </div>
      </div>
    </div>
  );
}
