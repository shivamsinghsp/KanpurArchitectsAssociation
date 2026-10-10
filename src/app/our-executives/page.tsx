import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { connectToDatabase } from '@/lib/db';
import Architect from '@/models/Architect';
import { EXECUTIVE_ROLE_VALUES, getDesignationOrder } from '@/lib/designations';
import { createPageMetadata } from '@/lib/metadata';
import { resolveCoaNumber } from '@/lib/coa';
import type { Metadata } from 'next';

export const metadata: Metadata = createPageMetadata({
  title: 'Our Executives',
  description:
    'Meet the executive committee of the Kanpur Architect Association — the leaders shaping architecture policy and community development in Kanpur.',
  path: '/our-executives',
});

export const revalidate = 60;

interface Executive {
  id: string;
  name: string;
  role: string;
  studio: string;
  image?: string;
  initials: string;
  avatarColor: string;
  displayCoa: string;
  email?: string;
  phone?: string;
  officeLocation?: string;
}

export default async function OurExecutivesPage() {
  await connectToDatabase();

  const rawExecutives = await Architect.find({
    role: { $in: [...EXECUTIVE_ROLE_VALUES] },
  })
    .select(
      'name role studio initials avatarColor image email phone coaNumber coaRegistration officeLocation'
    )
    .lean();

  const executives: Executive[] = rawExecutives
    .map((doc) => {
      const { _id, ...rest } = doc as typeof doc & { _id: { toString(): string } };
      return {
        ...rest,
        id: _id.toString(),
        displayCoa: resolveCoaNumber(rest) || '',
      };
    })
    .sort((a, b) => {
      const orderDiff = getDesignationOrder(a.role) - getDesignationOrder(b.role);
      if (orderDiff !== 0) return orderDiff;
      return a.name.localeCompare(b.name);
    });

  return (
    <div className="min-h-screen bg-beige">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center justify-center pt-32 pb-24 md:pt-40 md:pb-32 overflow-hidden bg-charcoal text-white w-full">
        <div className="absolute inset-0 z-0">
          <Image
            src="/kanpur-central-station.png"
            alt="Kanpur Architecture"
            fill
            sizes="100vw"
            className="object-cover object-center opacity-40"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal/70 via-charcoal/40 to-charcoal/80" />
        </div>

        <div className="container mx-auto px-6 md:px-12 relative z-10 w-full">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex items-center justify-center gap-4 mb-6">
              <span className="w-12 h-px bg-white/90" />
              <p className="text-white text-[11px] font-bold tracking-[0.3em] uppercase drop-shadow-[0_1px_8px_rgba(0,0,0,0.6)]">
                Kanpur Architect Association
              </p>
              <span className="w-12 h-px bg-white/90" />
            </div>

            <h1 className="font-display text-[48px] md:text-[72px] lg:text-[84px] leading-[1.05] uppercase tracking-wide mb-8 drop-shadow-lg">
              Our{' '}
              <span className="text-bronze-light italic drop-shadow-md">
                Executives
              </span>
            </h1>

            <p className="text-white text-[16px] md:text-[18px] leading-[1.7] font-normal max-w-2xl mx-auto drop-shadow-md">
              The distinguished leaders who guide the Kanpur Architect
              Association&rsquo;s mission of promoting architectural excellence,
              professional development, and community collaboration.
            </p>
          </div>
        </div>
      </section>

      {/* Executives Grid */}
      <section className="relative z-20 -mt-8 md:-mt-12 bg-white rounded-t-[40px] md:rounded-t-[60px] py-16 md:py-24">
        <div className="container mx-auto px-6 md:px-12">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
            <div>
              <div className="flex items-center gap-4 mb-4">
                <span className="w-12 h-[1px] bg-[#B78B5A]" />
                <p className="text-[#B78B5A] text-[11px] font-bold tracking-[0.3em] uppercase">
                  Executive Committee
                </p>
              </div>
              <h2 className="font-display text-[40px] md:text-[56px] leading-[1.05] uppercase text-charcoal tracking-tight">
                Association{' '}
                <span className="text-[#867C7D] font-light italic">
                  Leadership
                </span>
              </h2>
            </div>

            <div className="md:max-w-md border-l border-[#1A1A1A]/10 pl-6">
              <p className="text-[#867C7D] text-[14px] leading-[1.6] font-light">
                Our executive committee members lead initiatives to advance
                architectural standards, foster innovation, and strengthen the
                professional community in Kanpur.
              </p>
            </div>
          </div>

          {/* Executives Cards */}
          {executives.length === 0 ? (
            <div className="w-full text-center py-20 text-[#867C7D]">
              <div className="w-16 h-16 bg-beige rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-8 h-8 text-[#867C7D]/60"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
              </div>
              <p className="font-display text-lg text-charcoal mb-2">
                No executives to display
              </p>
              <p className="text-sm">
                Executive profiles will appear here once they are assigned by an
                administrator.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {executives.map((exec) => (
                <Link
                  key={exec.id}
                  href={`/members/${exec.id}?from=executives`}
                  className="group bg-[#F5F0EB] rounded-2xl overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition-all duration-500 ring-1 ring-black/5 block cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-bronze/50"
                >
                  {/* Profile Image */}
                  <div className="relative w-full aspect-[4/3] bg-charcoal overflow-hidden">
                    {exec.image ? (
                      <Image
                        src={exec.image}
                        alt={exec.name}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
                      />
                    ) : (
                      <div
                        className={`w-full h-full flex items-center justify-center text-white text-5xl font-display ${exec.avatarColor}`}
                      >
                        {exec.initials}
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent" />

                    {/* Designation Badge */}
                    <div className="absolute top-4 right-4">
                      <span className="bg-bronze text-white text-[9px] font-bold px-3 py-1.5 rounded-full uppercase tracking-widest shadow-md">
                        {exec.role}
                      </span>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-6 md:p-8">
                    <h3 className="font-display text-xl font-bold text-charcoal uppercase mb-1 group-hover:text-[#B78B5A] transition-colors">
                      {exec.name}
                    </h3>
                    <p className="text-[#867C7D] text-[12px] uppercase tracking-[1.5px] font-semibold mb-5">
                      {exec.studio}
                    </p>

                    <div className="space-y-2.5 text-[13px] text-charcoal/80 border-t border-[#867C7D]/10 pt-5">
                      {exec.displayCoa && (
                        <div className="flex items-center gap-3">
                          <svg
                            className="w-4 h-4 text-[#B78B5A] shrink-0"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="1.5"
                              d="M7 20l4-16m2 16l4-16M6 9h14M4 15h14"
                            />
                          </svg>
                          <span className="truncate">{exec.displayCoa}</span>
                        </div>
                      )}
                      {exec.email && (
                        <div className="flex items-center gap-3">
                          <svg
                            className="w-4 h-4 text-[#B78B5A] shrink-0"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="1.5"
                              d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                            />
                          </svg>
                          <span className="truncate">{exec.email}</span>
                        </div>
                      )}
                      {exec.phone && (
                        <div className="flex items-center gap-3">
                          <svg
                            className="w-4 h-4 text-[#B78B5A] shrink-0"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="1.5"
                              d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                            />
                          </svg>
                          <span className="truncate">{exec.phone}</span>
                        </div>
                      )}
                      {exec.officeLocation && (
                        <div className="flex items-center gap-3">
                          <svg
                            className="w-4 h-4 text-[#B78B5A] shrink-0"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="1.5"
                              d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                            />
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="1.5"
                              d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                            />
                          </svg>
                          <span className="truncate">
                            {exec.officeLocation}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
