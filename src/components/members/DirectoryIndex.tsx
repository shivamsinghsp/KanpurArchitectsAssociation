"use client";

import React, { useState, useEffect, useRef, useCallback } from 'react';

interface DirectoryIndexProps {
  letters: string[];
  letterCounts?: Record<string, number>;
  totalMembers?: number;
  children: React.ReactNode;
}

export function DirectoryIndex({
  letters,
  letterCounts = {},
  totalMembers,
  children,
}: DirectoryIndexProps) {
  const [activeLetter, setActiveLetter] = useState<string>(letters[0] || '');
  const activeMobileBtnRef = useRef<HTMLAnchorElement | null>(null);
  const mobileContainerRef = useRef<HTMLDivElement | null>(null);
  const desktopScrollRef = useRef<HTMLDivElement | null>(null);

  // Smooth scroll handler with offset for sticky navigation
  const scrollToSection = useCallback((e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>, letter: string) => {
    e.preventDefault();
    const section = document.getElementById(`section-${letter}`);
    if (section) {
      const isMobile = window.innerWidth < 1024;
      // Clearance for fixed navbar (64-80px) + mobile index bar (48px)
      const offset = isMobile ? -130 : -100;
      const y = section.getBoundingClientRect().top + window.pageYOffset + offset;
      window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      setActiveLetter(letter);
    }
  }, []);

  // Sync active letter with scrolling using IntersectionObserver
  useEffect(() => {
    if (letters.length === 0) return;

    const observerCallback: IntersectionObserverCallback = (entries) => {
      const visibleEntries = entries.filter((entry) => entry.isIntersecting);
      if (visibleEntries.length > 0) {
        visibleEntries.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        const letter = visibleEntries[0].target.id.replace('section-', '');
        setActiveLetter(letter);
      }
    };

    const observer = new IntersectionObserver(observerCallback, {
      rootMargin: '-100px 0px -60% 0px',
      threshold: [0, 0.1, 0.5],
    });

    letters.forEach((letter) => {
      const el = document.getElementById(`section-${letter}`);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [letters]);

  // Auto-scroll the mobile horizontal strip to keep the active letter centered
  useEffect(() => {
    if (activeMobileBtnRef.current && mobileContainerRef.current) {
      activeMobileBtnRef.current.scrollIntoView({
        behavior: 'smooth',
        inline: 'center',
        block: 'nearest',
      });
    }
  }, [activeLetter]);

  // Auto-scroll the desktop sidebar to keep the active letter visible
  useEffect(() => {
    if (!desktopScrollRef.current) return;
    const container = desktopScrollRef.current;
    const activeEl = container.querySelector<HTMLElement>('[aria-current="true"]');
    if (activeEl) {
      activeEl.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
      });
    }
  }, [activeLetter]);

  if (letters.length === 0) {
    return <>{children}</>;
  }

  return (
    <div className="relative">
      {/* ======================================================== */}
      {/* MOBILE / TABLET VIEW: Sticky Horizontal Alphabet Bar     */}
      {/* ======================================================== */}
      <div className="lg:hidden sticky top-[56px] sm:top-[64px] md:top-[72px] z-30 -mx-6 md:-mx-12 px-4 md:px-8 py-2.5 bg-white/95 backdrop-blur-xl border-y border-[#867C7D]/15 shadow-[0_4px_16px_rgba(0,0,0,0.04)] mb-8 transition-all">
        <div className="flex items-center gap-3">
          {/* Label indicator */}
          <div className="shrink-0 flex items-center gap-1.5 pl-1 pr-2 border-r border-[#867C7D]/20 text-[10px] font-bold tracking-[1.5px] uppercase text-[#867C7D]">
            <span>A–Z</span>
          </div>

          {/* Horizontally scrollable strip */}
          <div
            ref={mobileContainerRef}
            className="flex-grow overflow-x-auto no-scrollbar scroll-smooth flex items-center gap-1.5 py-0.5"
            role="navigation"
            aria-label="Mobile Directory Alphabetical Index"
          >
            {letters.map((letter) => {
              const isActive = activeLetter === letter;
              const count = letterCounts[letter];

              return (
                <a
                  key={`mobile-${letter}`}
                  ref={isActive ? activeMobileBtnRef : null}
                  href={`#section-${letter}`}
                  onClick={(e) => scrollToSection(e, letter)}
                  aria-current={isActive ? 'true' : undefined}
                  className={`shrink-0 min-w-[34px] h-[34px] px-2 flex items-center justify-center rounded-full text-xs font-bold transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-bronze/50 ${
                    isActive
                      ? 'bg-bronze text-white shadow-md scale-105'
                      : 'bg-[#F5F0EB] text-charcoal hover:bg-bronze/15 hover:text-bronze'
                  }`}
                  title={`${letter} (${count || 0} members)`}
                >
                  <span>{letter}</span>
                  {count !== undefined && count > 0 && (
                    <span className={`ml-1 text-[9px] ${isActive ? 'text-white/80' : 'text-[#867C7D]'}`}>
                      {count}
                    </span>
                  )}
                </a>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Container: Members List + Desktop Sticky Sidebar */}
      <div className="flex flex-col lg:flex-row gap-12 relative">
        {/* Left Column: Members List */}
        <div className="w-full lg:w-[85%] flex flex-col gap-16">
          {children}
        </div>

        {/* Right Column: Desktop Sticky Vertical Index */}
        <div className="hidden lg:block lg:w-[15%] relative">
          <aside
            className="sticky top-20 bg-white rounded-[28px] border border-charcoal/10 shadow-[0_4px_24px_rgba(0,0,0,0.04)] transition-shadow duration-300 hover:shadow-lg"
            style={{ maxHeight: 'calc(100vh - 5rem)' }}
            aria-label="Alphabetical Directory Index"
          >
            {/* Header */}
            <div className="px-3 pt-3 pb-2 border-b border-[#867C7D]/10 text-center">
              <h3 className="text-[10px] font-bold text-[#867C7D] tracking-[2px] uppercase">
                Directory Index
              </h3>
              {totalMembers !== undefined && totalMembers > 0 && (
                <p className="text-[10px] text-[#867C7D]/80 mt-0.5 font-medium">
                  {totalMembers} Architects
                </p>
              )}
            </div>

            {/* Scrollable Letter List — overflow-y-scroll ensures mouse-wheel scrolling always works */}
            <div
              ref={desktopScrollRef}
              className="overflow-y-scroll directory-scrollbar flex flex-col items-center gap-0.5 px-3 py-2"
              style={{ maxHeight: 'calc(100vh - 10rem)' }}
              tabIndex={0}
              role="region"
              aria-label="Scrollable alphabet index"
            >
              {letters.map((letter) => {
                const isActive = activeLetter === letter;
                const count = letterCounts[letter];

                return (
                  <a
                    key={`desktop-${letter}`}
                    href={`#section-${letter}`}
                    onClick={(e) => scrollToSection(e, letter)}
                    aria-current={isActive ? 'true' : undefined}
                    className={`shrink-0 w-8 h-8 xl:w-9 xl:h-9 flex items-center justify-center rounded-full text-[11px] xl:text-xs font-bold transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-bronze/50 group relative ${
                      isActive
                        ? 'bg-bronze text-white shadow-sm scale-110'
                        : 'text-charcoal/80 hover:bg-[#F5F0EB] hover:text-bronze'
                    }`}
                  >
                    <span>{letter}</span>

                    {/* Tooltip on hover showing count */}
                    {count !== undefined && count > 0 && (
                      <span className="pointer-events-none absolute right-full mr-2 hidden group-hover:flex items-center px-2 py-0.5 rounded-md bg-charcoal text-white text-[10px] font-medium tracking-wide whitespace-nowrap shadow-md z-30">
                        {letter}: {count} {count === 1 ? 'member' : 'members'}
                      </span>
                    )}
                  </a>
                );
              })}
            </div>

            {/* Jump to top */}
            <div className="px-3 pb-3 pt-2 border-t border-[#867C7D]/10 text-center">
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="text-[10px] font-bold uppercase tracking-wider text-[#867C7D] hover:text-bronze transition-colors flex items-center justify-center gap-1 mx-auto py-0.5"
                title="Back to Top"
              >
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 10l7-7m0 0l7 7m-7-7v18" />
                </svg>
                <span>Top</span>
              </button>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
