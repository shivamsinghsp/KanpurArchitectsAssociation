"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (pathname?.startsWith('/admin')) {
    return null;
  }

  const navLinks = [
    { name: 'HOME', href: '/' },
    { name: 'MEMBERSHIP', href: '/membership' },
    { name: 'EVENTS', href: '/events' },
    // { name: 'CONTACT', href: '/contact' }, // Removed — Login replaces this
  ];

  return (
    <>
      <header className="fixed top-4 md:top-6 left-0 right-0 z-50 px-4 md:px-0 flex justify-center w-full transition-all duration-300">
        <div className={`transition-all duration-500 w-full max-w-5xl rounded-[2rem] flex items-center justify-between px-6 py-3 md:px-8 md:py-3.5 ${
          isScrolled 
            ? 'bg-white/70 backdrop-blur-2xl border border-white/60 shadow-[0_8px_32px_rgba(0,0,0,0.06)]' 
            : 'bg-white/40 backdrop-blur-md border border-white/40 shadow-[0_4px_16px_rgba(0,0,0,0.02)]'
        }`}>
          {/* Logo */}
          <Link href="/" className="flex-shrink-0 relative w-[160px] h-[36px] md:w-[200px] md:h-[42px] transition-transform hover:opacity-90">
            <Image
              src="/Logo.png"
              alt="Kanpur Architects Logo"
              fill
              className="object-contain object-left"
              priority
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`text-[11px] md:text-xs font-bold tracking-[0.15em] transition-all duration-300 ${
                  pathname === link.href ? 'text-[#B78B5A] scale-105' : 'text-[#958B8C]/80 hover:text-[#B78B5A]'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Login Button & Mobile Toggle */}
          <div className="flex items-center gap-4">
            <Link
              href="/dashboard"
              className="hidden md:flex px-8 py-2.5 rounded-full bg-gradient-to-r from-[#958B8C] to-[#A89E9F] text-white text-sm font-bold tracking-wide hover:shadow-[0_4px_14px_rgba(149,139,140,0.4)] transition-all duration-300 hover:scale-105 active:scale-95"
            >
              LOGIN
            </Link>
            
            <button
              className="md:hidden text-[#958B8C] focus:outline-none p-2 relative z-50"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              <div className={`w-6 h-[2px] bg-current mb-1.5 transition-all duration-300 ${mobileMenuOpen ? 'rotate-45 translate-y-[8px]' : ''}`}></div>
              <div className={`w-6 h-[2px] bg-current mb-1.5 transition-all duration-300 ${mobileMenuOpen ? 'opacity-0' : ''}`}></div>
              <div className={`w-6 h-[2px] bg-current transition-all duration-300 ${mobileMenuOpen ? '-rotate-45 -translate-y-[8px]' : ''}`}></div>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Nav Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white/95 backdrop-blur-2xl pt-32 px-6 md:hidden flex flex-col"
          >
            <nav className="flex flex-col gap-8 items-center">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-xl font-bold tracking-widest text-[#958B8C] hover:text-[#B78B5A] transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                href="/dashboard"
                className="mt-6 px-10 py-3.5 rounded-full bg-gradient-to-r from-[#958B8C] to-[#A89E9F] text-white font-bold tracking-wide w-full max-w-xs text-center shadow-lg"
                onClick={() => setMobileMenuOpen(false)}
              >
                LOGIN
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
