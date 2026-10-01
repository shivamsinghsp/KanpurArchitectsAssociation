"use client";

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useFocusTrap } from '@/lib/hooks/useFocusTrap';

const navLinks = [
  { name: 'HOME', href: '/' },
  { name: 'OUR EXECUTIVES', href: '/our-executives' },
  { name: 'OUR MEMBERS', href: '/members' },
  { name: 'MEMBERSHIP', href: '/membership' },
  { name: 'EVENTS', href: '/events' },
];

function isNavActive(pathname: string, href: string) {
  if (href === '/') return pathname === '/';
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const lastScrollY = useRef(0);
  const scrollThreshold = useRef(0);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const closeMobileMenu = useCallback(() => {
    setMobileMenuOpen(false);
    menuButtonRef.current?.focus();
  }, []);

  const mobileDrawerRef = useFocusTrap(mobileMenuOpen, closeMobileMenu);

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
    if (!mobileMenuOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeMobileMenu();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen, closeMobileMenu]);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      setIsScrolled(currentScrollY > 20);

      if (mobileMenuOpen) {
        lastScrollY.current = currentScrollY;
        return;
      }

      if (currentScrollY < 80) {
        setIsVisible(true);
        lastScrollY.current = currentScrollY;
        scrollThreshold.current = 0;
        return;
      }

      const scrollDelta = currentScrollY - lastScrollY.current;

      if (scrollDelta > 0) {
        scrollThreshold.current += scrollDelta;
        if (scrollThreshold.current > 60) {
          setIsVisible(false);
        }
      } else {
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

  if (pathname?.startsWith('/admin') || pathname?.startsWith('/document-preview')) {
    return null;
  }

  const isTransparentTop =
    pathname === '/' ||
    pathname === '/our-executives' ||
    pathname === '/members' ||
    pathname === '/events' ||
    pathname === '/membership' ||
    pathname?.startsWith('/events/');

  const hasDarkHero =
    pathname === '/' ||
    pathname === '/our-executives' ||
    pathname === '/members' ||
    pathname === '/events' ||
    pathname?.startsWith('/events/');

  const useDarkText = !hasDarkHero || isScrolled;
  const useSolidBg = !isTransparentTop || isScrolled;

  const handleLogoClick = () => {
    if (pathname === '/' || pathname === '/members' || pathname === '/events') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const navLinkClass = (href: string) => {
    const active = isNavActive(pathname ?? '', href);
    if (active) return 'text-bronze';
    return useDarkText
      ? 'text-charcoal hover:text-bronze'
      : 'text-white/90 hover:text-white';
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isVisible ? 'translate-y-0' : '-translate-y-full'
        }`}
      >
        <div
          className={`transition-all duration-500 w-full flex items-center justify-between px-6 py-3 md:px-12 lg:px-16 ${
            useSolidBg
              ? 'bg-white/85 backdrop-blur-2xl border-b border-white/60 shadow-[0_4px_30px_rgba(0,0,0,0.08)]'
              : 'bg-transparent'
          }`}
        >
          <Link
            href="/"
            onClick={handleLogoClick}
            className="flex items-center gap-4 transition-all duration-300 hover:opacity-90 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze/40 focus-visible:ring-offset-2 rounded-lg"
          >
            <div
              className={`relative transition-all duration-500 shrink-0 ${
                isScrolled
                  ? 'w-[52px] h-[52px] md:w-[60px] md:h-[60px]'
                  : 'w-16 h-16 md:w-20 md:h-20'
              }`}
            >
              <Image
                src="/Logo.png"
                alt="Kanpur Architect Association Logo"
                fill
                sizes="(max-width: 768px) 64px, 80px"
                className={`object-contain transition-all duration-300 ${
                  !useDarkText
                    ? 'drop-shadow-[0_0_12px_rgba(255,255,255,0.4)]'
                    : 'drop-shadow-sm'
                }`}
              />
            </div>
            <div className="hidden sm:flex flex-col justify-center">
              <span
                className={`font-display font-bold leading-tight group-hover:text-bronze transition-all duration-300 ${
                  useDarkText
                    ? 'text-charcoal text-base md:text-[19px]'
                    : 'text-white text-lg md:text-[22px]'
                }`}
              >
                Kanpur Architect
              </span>
              <span
                className={`font-sans text-[10px] md:text-[11px] tracking-[0.2em] uppercase font-semibold transition-colors duration-300 ${
                  useDarkText ? 'text-graphite' : 'text-white/90'
                }`}
              >
                Association
              </span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-10" aria-label="Main navigation">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                aria-current={isNavActive(pathname ?? '', link.href) ? 'page' : undefined}
                className={`relative text-[11px] md:text-xs font-bold tracking-[0.15em] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze/40 focus-visible:ring-offset-2 rounded-sm ${navLinkClass(link.href)}`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4 md:gap-6">
            <Link
              href="/dashboard"
              className={`hidden md:flex px-8 py-3 rounded-full text-[11px] font-bold tracking-[0.15em] transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze/40 focus-visible:ring-offset-2 ${
                useDarkText
                  ? 'bg-charcoal text-white hover:bg-graphite'
                  : 'bg-white/10 text-white border border-white/20 hover:bg-white hover:text-charcoal backdrop-blur-md'
              }`}
            >
              MEMBERS PORTAL
            </Link>

            <button
              ref={menuButtonRef}
              type="button"
              className={`lg:hidden p-2 relative z-50 hover:text-bronze transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze/40 focus-visible:ring-offset-2 rounded-md ${
                useDarkText ? 'text-charcoal' : 'text-white'
              }`}
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
            >
              <div
                className={`w-6 h-0.5 bg-current mb-1.5 transition-all duration-300 ${
                  mobileMenuOpen ? 'rotate-45 translate-y-2' : ''
                }`}
              />
              <div
                className={`w-6 h-0.5 bg-current mb-1.5 transition-all duration-300 ${
                  mobileMenuOpen ? 'opacity-0' : ''
                }`}
              />
              <div
                className={`w-6 h-0.5 bg-current transition-all duration-300 ${
                  mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            ref={mobileDrawerRef}
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-ivory/98 backdrop-blur-3xl pt-32 px-6 lg:hidden flex flex-col"
          >
            <nav className="flex flex-col gap-8 items-center" aria-label="Mobile navigation">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  aria-current={isNavActive(pathname ?? '', link.href) ? 'page' : undefined}
                  className={`font-display text-2xl font-bold tracking-wide transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze/40 focus-visible:ring-offset-2 rounded-sm ${
                    isNavActive(pathname ?? '', link.href)
                      ? 'text-bronze'
                      : 'text-charcoal hover:text-bronze'
                  }`}
                  onClick={closeMobileMenu}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                href="/dashboard"
                onClick={closeMobileMenu}
                className="mt-8 px-10 py-4 rounded-full bg-charcoal text-white font-bold tracking-[0.15em] w-full max-w-xs text-center shadow-lg text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze/40 focus-visible:ring-offset-2"
              >
                MEMBERS PORTAL
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
