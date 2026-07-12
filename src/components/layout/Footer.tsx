"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { FaInstagram, FaFacebookF, FaYoutube, FaWhatsapp } from 'react-icons/fa';
import { getSettings } from '@/app/actions/settingActions';

export function Footer() {
  const pathname = usePathname();
  const [settings, setSettings] = useState<Record<string, string>>({});

  useEffect(() => {
    async function loadSettings() {
      const data = await getSettings();
      setSettings(data);
    }
    loadSettings();
  }, []);

  // Don't render public footer on admin routes
  if (pathname?.startsWith('/admin')) {
    return null;
  }

  return (
    <footer className="relative w-full">
      {/* Outer container, actual footer is a light rounded card */}
      <div className="w-full bg-[#F5F0EB] rounded-t-[30px] relative overflow-hidden shadow-[0_-10px_40px_rgba(0,0,0,0.1)]">

        {/* Subtle Architectural Blueprint Grid */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.06]" style={{
          backgroundImage: `
            linear-gradient(to right, rgba(134,124,125,0.2) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(134,124,125,0.2) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px'
        }}></div>

        {/* Large Architectural Sketch — Left / Behind Heading Only */}
        <div className="absolute left-0 top-0 w-[60%] md:w-[38%] h-full pointer-events-none z-[1]">
          <Image
            src="/building.png"
            alt="Building Sketch Left"
            fill
            sizes="(max-width: 768px) 60vw, 38vw"
            className="object-cover object-left-top invert opacity-[0.15]"
          />
          {/* Fade out on the right edge so it doesn't bleed into links */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#F5F0EB]"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#F5F0EB]/60"></div>
        </div>

        {/* Elegant Architectural Sketch — Top Right Corner */}
        <div className="absolute right-0 top-0 w-[200px] h-[200px] md:w-[320px] md:h-[320px] pointer-events-none z-[1]" style={{ transform: 'translate(5%, -5%)' }}>
          <Image
            src="/building.png"
            alt="Building Sketch Right"
            fill
            sizes="(max-width: 768px) 200px, 320px"
            className="object-contain object-right-top invert opacity-[0.15]"
          />
        </div>

        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16 pt-12 pb-6 relative z-10">

          {/* Top Section */}
          <div className="mb-8">
            <h2 className="font-display text-[28px] md:text-[36px] lg:text-[42px] leading-[1.1] text-charcoal uppercase tracking-wide">
              Architecture
            </h2>
            <h2 className="font-display text-[28px] md:text-[36px] lg:text-[42px] leading-[1.1] text-[#A89292] uppercase tracking-wide mb-3">
              <span className="italic">Design</span> Excellence
            </h2>
            <p className="text-[#7A7275] text-[12px] md:text-[13px] max-w-[480px] font-light leading-[1.6]">
              Connecting visionary architects with clients who demand nothing less than extraordinary craftsmanship.
            </p>
          </div>

          <hr className="border-t border-[#867C7D]/10 mb-8" />

          {/* Middle Section */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-10">

            {/* Logo and Social */}
            <div className="md:col-span-4 pr-0 md:pr-6">
              <h3 className="font-display text-[18px] text-charcoal mb-4 tracking-wider">
                KANPUR<span className="text-[#A89292]">.</span>ARCHITECT ASSOCIATION
              </h3>
              <p className="text-[#7A7275] text-[12px] mb-6 max-w-[280px] font-light leading-[1.6]">
                Kanpur&apos;s premier platform for discovering exceptional architects, designers, and urban planners.
              </p>

              <div className="flex gap-3">
                {[
                  { Icon: FaInstagram, link: settings.instagram || "#", hoverColor: "hover:text-[#E1306C] hover:border-[#E1306C]/30" },
                  { Icon: FaFacebookF, link: settings.facebook || "#", hoverColor: "hover:text-[#1877F2] hover:border-[#1877F2]/30" },
                  { Icon: FaYoutube, link: settings.youtube || "#", hoverColor: "hover:text-[#FF0000] hover:border-[#FF0000]/30" },
                  { Icon: FaWhatsapp, link: settings.whatsapp || "#", hoverColor: "hover:text-[#25D366] hover:border-[#25D366]/30" }
                ].map((social, idx) => (
                  <a key={idx} href={social.link} target="_blank" rel="noopener noreferrer" className={`w-[32px] h-[32px] rounded-[8px] border border-[#867C7D]/15 flex items-center justify-center text-[#867C7D] hover:bg-white transition-all duration-300 cursor-pointer bg-white/50 shadow-sm ${social.hoverColor}`}>
                    <social.Icon size={14} />
                  </a>
                ))}
              </div>
            </div>

            {/* Links Columns */}
            <div className="md:col-span-8 grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-8 bg-[#F5F0EB]/80 backdrop-blur-sm md:bg-transparent rounded-xl md:rounded-none p-4 md:p-0">
              <div>
                <h4 className="text-[#867C7D] text-[9px] font-bold tracking-[2px] uppercase mb-4">Platform</h4>
                <ul className="space-y-3">
                  <li><Link href="/members" className="text-charcoal/80 text-[12px] hover:text-[#A89292] transition-colors font-medium">Our Members</Link></li>
                  <li><Link href="/membership" className="text-charcoal/80 text-[12px] hover:text-[#A89292] transition-colors font-medium">Membership</Link></li>
                  <li><Link href="/events" className="text-charcoal/80 text-[12px] hover:text-[#A89292] transition-colors font-medium">Architecture Events</Link></li>
                </ul>
              </div>

              <div>
                <h4 className="text-[#867C7D] text-[9px] font-bold tracking-[2px] uppercase mb-4">Company</h4>
                <ul className="space-y-3">
                  <li><Link href="/#about-us" className="text-charcoal/80 text-[12px] hover:text-[#A89292] transition-colors font-medium">About the Association</Link></li>
                  <li><Link href="/#leadership" className="text-charcoal/80 text-[12px] hover:text-[#A89292] transition-colors font-medium">Association Leadership</Link></li>
                  <li><Link href="/contact" className="text-charcoal/80 text-[12px] hover:text-[#A89292] transition-colors font-medium">Contact Us</Link></li>
                </ul>
              </div>

              <div className="col-span-2 md:col-span-1">
                <h4 className="text-[#867C7D] text-[9px] font-bold tracking-[2px] uppercase mb-4">Contact</h4>
                <ul className="space-y-3 text-charcoal/80 text-[12px] font-medium">
                  <li>{settings.siteEmail || 'Loading...'}</li>
                  <li>{settings.sitePhone || 'Loading...'}</li>
                  <li className="whitespace-pre-wrap">{settings.siteAddress || 'Loading...'}</li>
                </ul>
              </div>
            </div>

          </div>

          {/* Bottom Section */}
          <div className="flex flex-col md:flex-row justify-between items-center text-[#867C7D] text-[11px] font-light border-t border-[#867C7D]/10 pt-6">
            <p className="mb-4 md:mb-0">&copy; {new Date().getFullYear()} Kanpur Architect Association. All rights reserved.</p>
            <div className="flex flex-col md:flex-row items-center">
              <p className="text-[10px] md:text-[11px] bg-[#EDE8E3] px-3 py-1 rounded-full text-[#7A7275] font-medium tracking-wide">
                Designed & Developed by <a href="https://www.rapsora.com" target="_blank" rel="noopener noreferrer" className="text-[#A89292] font-bold hover:underline transition-all">RapSora</a>
              </p>
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
}
