"use client";

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useSession, signIn, signOut } from 'next-auth/react';
import { motion, AnimatePresence } from 'framer-motion';

export function Header() {
  const { data: session, status } = useSession();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const lastScrollY = useRef(0);
  const scrollThreshold = useRef(0);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      setIsScrolled(currentScrollY > 20);

      // Don't hide navbar when mobile menu is open
      if (mobileMenuOpen) {
        lastScrollY.current = currentScrollY;
        return;
      }

      // At the very top, always show
      if (currentScrollY < 80) {
        setIsVisible(true);
        lastScrollY.current = currentScrollY;
        scrollThreshold.current = 0;
        return;
      }

      const scrollDelta = currentScrollY - lastScrollY.current;

      if (scrollDelta > 0) {
        // Scrolling DOWN — accumulate threshold to hide
        scrollThreshold.current += scrollDelta;
        if (scrollThreshold.current > 60) {
          setIsVisible(false);
        }
      } else {
        // Scrolling UP — even a tiny scroll up reveals navbar
        scrollThreshold.current = 0;
        if (scrollDelta < -5) {
          setIsVisible(true);
        }
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [mobileMenuOpen]);

  if (pathname?.startsWith('/admin')) {
    return null;
  }

  const navLinks = [
    { name: 'HOME', href: '/' },
    { name: 'OUR MEMBERS', href: '/members' },
    { name: 'MEMBERSHIP', href: '/membership' },
    { name: 'EVENTS', href: '/events' },
  ];

  // Pages where the navbar background should be transparent at the top
  const isTransparentTop = pathname === '/' || pathname === '/members' || pathname === '/events' || pathname === '/membership' || pathname?.startsWith('/events/');
  
  // Pages where the hero section is dark (requires white text when transparent)
  const hasDarkHero = pathname === '/' || pathname === '/members' || pathname === '/events' || pathname?.startsWith('/events/');
  
  // Text should be dark if we are NOT on a dark hero, OR if we have scrolled
  const useDarkText = !hasDarkHero || isScrolled;
  
  // Background should be solid if we are NOT on a transparent-top page, OR if we have scrolled
  const useSolidBg = !isTransparentTop || isScrolled;

  const handleLogoClick = () => {
    if (pathname === '/' || pathname === '/members' || pathname === '/events') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${isVisible ? 'translate-y-0' : '-translate-y-full'
          }`}
      >
        <div className={`transition-all duration-500 w-full flex items-center justify-between px-6 py-3 md:px-12 lg:px-16 ${useSolidBg
            ? 'bg-white/85 backdrop-blur-2xl border-b border-white/60 shadow-[0_4px_30px_rgba(0,0,0,0.08)]'
            : 'bg-transparent'
          }`}>
          {/* Logo & Title */}
          <Link
            href="/"
            onClick={handleLogoClick}
            className="flex items-center gap-4 transition-all duration-300 hover:opacity-90 group"
          >
            <div className={`relative transition-all duration-500 shrink-0 ${isScrolled
                ? 'w-[52px] h-[52px] md:w-[60px] md:h-[60px]'
                : 'w-[64px] h-[64px] md:w-[80px] md:h-[80px]'
              }`}>
              <Image
                src="/Logo.png"
                alt="Kanpur Architects Association Logo"
                fill
                sizes="(max-width: 768px) 64px, 80px"
                className={`object-contain transition-all duration-300 ${!useDarkText ? 'drop-shadow-[0_0_12px_rgba(255,255,255,0.4)]' : 'drop-shadow-sm'}`}
                priority
              />
            </div>
            <div className="hidden sm:flex flex-col justify-center">
              <span className={`font-display font-bold leading-tight group-hover:text-[#B78B5A] transition-all duration-300 ${useDarkText ? 'text-charcoal text-[16px] md:text-[19px]' : 'text-white text-[18px] md:text-[22px]'
                }`}>
                Kanpur Architects
              </span>
              <span className={`font-sans text-[10px] md:text-[11px] tracking-[0.2em] uppercase font-semibold transition-colors duration-300 ${useDarkText ? 'text-[#867C7D]' : 'text-white/70'
                }`}>
                Association
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`relative text-[11px] md:text-xs font-bold tracking-[0.15em] transition-all duration-300 ${pathname === link.href
                    ? 'text-[#B78B5A]'
                    : useDarkText ? 'text-charcoal hover:text-[#B78B5A]' : 'text-white/90 hover:text-white'
                  }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Login Button & Mobile Toggle */}
          <div className="flex items-center gap-4 md:gap-6">
            {status === "loading" ? (
               <div className={`hidden md:flex px-8 py-3 rounded-[50px] text-[11px] font-bold tracking-[0.15em] transition-all duration-300 shadow-md ${useDarkText ? 'bg-charcoal/50 text-white/50' : 'bg-white/10 text-white/50 border border-white/20'}`}>...</div>
            ) : session ? (
              <div className="hidden md:flex items-center gap-4">
                {session.user?.image && (
                  <Image src={session.user.image} alt={session.user.name || "User"} width={32} height={32} className="rounded-full" />
                )}
                <button
                  onClick={() => signOut()}
                  className={`px-8 py-3 rounded-[50px] text-[11px] font-bold tracking-[0.15em] transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5 ${useDarkText
                      ? 'bg-charcoal text-white hover:bg-[#867C7D]'
                      : 'bg-white/10 text-white border border-white/20 hover:bg-white hover:text-charcoal backdrop-blur-md'
                    }`}
                >
                  LOGOUT
                </button>
              </div>
            ) : (
              <button
                onClick={() => signIn('google')}
                className={`hidden md:flex px-8 py-3 rounded-[50px] text-[11px] font-bold tracking-[0.15em] transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5 ${useDarkText
                    ? 'bg-charcoal text-white hover:bg-[#867C7D]'
                    : 'bg-white/10 text-white border border-white/20 hover:bg-white hover:text-charcoal backdrop-blur-md'
                  }`}
              >
                LOGIN
              </button>
            )}

            <button
              className={`lg:hidden focus:outline-none p-2 relative z-50 hover:text-[#B78B5A] transition-colors ${useDarkText ? 'text-charcoal' : 'text-white'
                }`}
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
            className="fixed inset-0 z-40 bg-ivory/98 backdrop-blur-3xl pt-32 px-6 lg:hidden flex flex-col"
          >
            <nav className="flex flex-col gap-8 items-center">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="font-display text-2xl font-bold tracking-wide text-charcoal hover:text-[#B78B5A] transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              {status === "loading" ? null : session ? (
                <div className="flex flex-col items-center gap-4 mt-8 w-full max-w-xs">
                   {session.user?.image && (
                    <Image src={session.user.image} alt={session.user.name || "User"} width={48} height={48} className="rounded-full" />
                  )}
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      signOut();
                    }}
                    className="px-10 py-4 rounded-[50px] bg-charcoal text-white font-bold tracking-[0.15em] w-full text-center shadow-lg text-sm"
                  >
                    LOGOUT
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    signIn('google');
                  }}
                  className="mt-8 px-10 py-4 rounded-[50px] bg-charcoal text-white font-bold tracking-[0.15em] w-full max-w-xs text-center shadow-lg text-sm"
                >
                  LOGIN
                </button>
              )}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
