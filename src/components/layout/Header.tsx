"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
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
      <header className="fixed top-6 left-0 right-0 z-50 px-4 md:px-0 flex justify-center w-full">
        <div className={`transition-all duration-300 w-full max-w-5xl rounded-[2rem] flex items-center justify-between px-8 py-3 ${
          isScrolled 
            ? 'bg-[#867C7D]/90 backdrop-blur-xl border border-white/15 shadow-2xl' 
            : 'bg-[#867C7D]/70 backdrop-blur-md border border-white/10'
        }`}>
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <h1 className="text-2xl font-serif text-white tracking-wide">
              Kanpur<span className="text-[#EDE8E3]">.</span>Architects
            </h1>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`text-xs font-semibold tracking-[0.15em] transition-colors ${
                  pathname === link.href ? 'text-white' : 'text-white/70 hover:text-white'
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
              className="hidden md:flex px-8 py-2.5 rounded-full bg-white text-[#867C7D] text-sm font-bold tracking-wide hover:bg-white/90 transition-transform hover:scale-105 active:scale-95"
            >
              LOGIN
            </Link>
            
            <button
              className="md:hidden text-white focus:outline-none p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              <div className={`w-6 h-0.5 bg-current mb-1.5 transition-all ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></div>
              <div className={`w-6 h-0.5 bg-current mb-1.5 transition-all ${mobileMenuOpen ? 'opacity-0' : ''}`}></div>
              <div className={`w-6 h-0.5 bg-current transition-all ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></div>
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
            className="fixed inset-0 z-40 bg-[#867C7D] pt-32 px-6 md:hidden"
          >
            <nav className="flex flex-col gap-8 items-center">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-xl font-semibold tracking-widest text-white/80 hover:text-white transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                href="/dashboard"
                className="mt-4 px-10 py-3 rounded-full bg-white text-[#867C7D] font-bold tracking-wide w-full max-w-xs text-center"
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
