"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { FaInstagram, FaFacebookF, FaYoutube, FaWhatsapp } from 'react-icons/fa';
import { getSettings } from '@/app/actions/settingActions';

const socialConfig = [
  { key: 'instagram', Icon: FaInstagram, label: 'Instagram', hoverColor: 'hover:text-[#E1306C] hover:border-[#E1306C]/30' },
  { key: 'facebook', Icon: FaFacebookF, label: 'Facebook', hoverColor: 'hover:text-[#1877F2] hover:border-[#1877F2]/30' },
  { key: 'youtube', Icon: FaYoutube, label: 'YouTube', hoverColor: 'hover:text-[#FF0000] hover:border-[#FF0000]/30' },
  { key: 'whatsapp', Icon: FaWhatsapp, label: 'WhatsApp', hoverColor: 'hover:text-[#25D366] hover:border-[#25D366]/30' },
] as const;

function isValidLink(url?: string) {
  return Boolean(url && url !== '#' && url.trim().length > 0);
}

function shouldHideSiteChrome(pathname: string | null) {
  return Boolean(
    pathname?.startsWith('/admin') || pathname?.startsWith('/document-preview')
  );
}

export function Footer() {
  const pathname = usePathname();
  if (shouldHideSiteChrome(pathname)) {
    return null;
  }
  return <FooterContent />;
}

function FooterContent() {
  const [settings, setSettings] = useState<Record<string, string>>({});
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let cancelled = false;
    async function loadSettings() {
      try {
        const data = await getSettings();
        if (!cancelled) setSettings(data);
      } finally {
        if (!cancelled) setLoaded(true);
      }
    }
    loadSettings();
    return () => {
      cancelled = true;
    };
  }, []);

  const activeSocials = socialConfig.filter(({ key }) =>
    isValidLink(settings[key])
  );

  const contactEmail = settings.siteEmail?.trim();
  const contactPhone = settings.sitePhone?.trim();
  const contactAddress = settings.siteAddress?.trim();

  return (
    <footer className="relative w-full">
      <div className="w-full bg-beige rounded-t-[30px] relative overflow-hidden shadow-[0_-10px_40px_rgba(0,0,0,0.1)]">

        <div
          className="absolute inset-0 pointer-events-none opacity-[0.06]"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgba(134,124,125,0.2) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(134,124,125,0.2) 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px',
          }}
        />

        <div className="absolute left-0 top-0 w-[60%] md:w-[38%] h-full pointer-events-none z-[1]">
          <Image
            src="/building.png"
            alt=""
            aria-hidden="true"
            fill
            sizes="(max-width: 768px) 60vw, 38vw"
            className="object-cover object-left-top invert opacity-[0.15]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-beige" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-beige/60" />
        </div>

        <div
          className="absolute right-0 top-0 w-[200px] h-[200px] md:w-[320px] md:h-[320px] pointer-events-none z-[1]"
          style={{ transform: 'translate(5%, -5%)' }}
        >
          <Image
            src="/building.png"
            alt=""
            aria-hidden="true"
            fill
            sizes="(max-width: 768px) 200px, 320px"
            className="object-contain object-right-top invert opacity-[0.15]"
          />
        </div>

        <div className="section-container pt-12 pb-6 relative z-10">

          <div className="mb-8">
            <h2 className="font-display text-[28px] md:text-[36px] lg:text-[42px] leading-[1.1] text-charcoal uppercase tracking-wide">
              Architecture
            </h2>
            <h2 className="font-display text-[28px] md:text-[36px] lg:text-[42px] leading-[1.1] text-rose uppercase tracking-wide mb-3">
              <span className="italic">Design</span> Excellence
            </h2>
            <p className="text-graphite text-xs md:text-[13px] max-w-[480px] font-light leading-relaxed">
              Connecting visionary architects with clients who demand nothing less than extraordinary craftsmanship.
            </p>
          </div>

          <hr className="border-t border-graphite/10 mb-8" />

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-10">

            <div className="md:col-span-4 pr-0 md:pr-6">
              <h3 className="font-display text-lg text-charcoal mb-4 tracking-wider">
                KANPUR<span className="text-rose">.</span>ARCHITECT ASSOCIATION
              </h3>
              <p className="text-graphite text-xs mb-6 max-w-[280px] font-light leading-relaxed">
                Kanpur&apos;s premier platform for discovering exceptional architects, designers, and urban planners.
              </p>

              {activeSocials.length > 0 && (
                <div className="flex flex-wrap gap-3">
                  {activeSocials.map(({ key, Icon, label, hoverColor }) => (
                    <a
                      key={key}
                      href={settings[key]}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Follow us on ${label}`}
                      className={`w-8 h-8 rounded-lg border border-graphite/15 flex items-center justify-center text-graphite hover:bg-white transition-all duration-300 bg-white/50 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze/40 ${hoverColor}`}
                    >
                      <Icon size={14} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              )}
            </div>

            <div className="md:col-span-8 grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-8 bg-beige/80 backdrop-blur-sm md:bg-transparent rounded-xl md:rounded-none p-4 md:p-0">
              <div>
                <h4 className="label-caps text-[9px] tracking-[2px] mb-4">Platform</h4>
                <ul className="space-y-3">
                  <li><Link href="/our-executives" className="text-charcoal/80 text-xs hover:text-rose transition-colors font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze/40 rounded-sm">Our Executives</Link></li>
                  <li><Link href="/members" className="text-charcoal/80 text-xs hover:text-rose transition-colors font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze/40 rounded-sm">Our Members</Link></li>
                  <li><Link href="/membership" className="text-charcoal/80 text-xs hover:text-rose transition-colors font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze/40 rounded-sm">Membership</Link></li>
                  <li><Link href="/events" className="text-charcoal/80 text-xs hover:text-rose transition-colors font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze/40 rounded-sm">Architecture Events</Link></li>
                </ul>
              </div>

              <div>
                <h4 className="label-caps text-[9px] tracking-[2px] mb-4">Company</h4>
                <ul className="space-y-3">
                  <li><Link href="/#about-us" className="text-charcoal/80 text-xs hover:text-rose transition-colors font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze/40 rounded-sm">About the Association</Link></li>
                  <li><Link href="/#leadership" className="text-charcoal/80 text-xs hover:text-rose transition-colors font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze/40 rounded-sm">Association Leadership</Link></li>
                  <li><Link href="/contact" className="text-charcoal/80 text-xs hover:text-rose transition-colors font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze/40 rounded-sm">Contact Us</Link></li>
                </ul>
              </div>

              <div className="col-span-2 md:col-span-1">
                <h4 className="label-caps text-[9px] tracking-[2px] mb-4">Contact</h4>
                <ul className="space-y-3 text-charcoal/80 text-xs font-medium">
                  <li>
                    {loaded ? (
                      contactEmail || <span className="text-graphite font-light">Email not configured</span>
                    ) : (
                      <span className="inline-block h-3 w-32 bg-graphite/10 rounded animate-pulse" aria-hidden="true" />
                    )}
                  </li>
                  <li>
                    {loaded ? (
                      contactPhone || <span className="text-graphite font-light">Phone not configured</span>
                    ) : (
                      <span className="inline-block h-3 w-24 bg-graphite/10 rounded animate-pulse" aria-hidden="true" />
                    )}
                  </li>
                  <li className="whitespace-pre-wrap">
                    {loaded ? (
                      contactAddress || <span className="text-graphite font-light">Address not configured</span>
                    ) : (
                      <span className="inline-block h-3 w-40 bg-graphite/10 rounded animate-pulse" aria-hidden="true" />
                    )}
                  </li>
                </ul>
              </div>
            </div>

          </div>

          <div className="flex flex-col md:flex-row justify-between items-center text-graphite text-[11px] font-light border-t border-graphite/10 pt-6">
            <p className="mb-4 md:mb-0">&copy; {new Date().getFullYear()} Kanpur Architect Association. All rights reserved.</p>
            <div className="flex flex-col md:flex-row items-center">
              <p className="text-[10px] md:text-[11px] bg-stone/80 px-3 py-1 rounded-full text-graphite font-medium tracking-wide">
                Designed & Developed by{' '}
                <a
                  href="https://www.rapsora.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-rose font-bold hover:underline transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze/40 rounded-sm"
                >
                  RapSora
                </a>
              </p>
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
}
