"use client";

import React, { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { ChevronDown, Search } from 'lucide-react';
import { useDebounce } from 'use-debounce';

export function ArchitectSearchBar() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [experience, setExperience] = useState(searchParams.get('exp') || '');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const [debouncedSearch] = useDebounce(searchQuery, 500);

  useEffect(() => {
    const params = new URLSearchParams(searchParams.toString());
    let hasChanges = false;
    
    const currentQ = params.get('q') || '';
    if (debouncedSearch !== currentQ) {
      if (debouncedSearch) params.set('q', debouncedSearch);
      else params.delete('q');
      hasChanges = true;
    }

    const currentExp = params.get('exp') || '';
    const targetExp = (experience === 'Any Experience') ? '' : experience;
    
    if (targetExp !== currentExp) {
      if (targetExp) params.set('exp', targetExp);
      else params.delete('exp');
      hasChanges = true;
    }

    if (hasChanges) {
      router.push(`/membership?${params.toString()}`, { scroll: false });
    }
  }, [debouncedSearch, experience, router, searchParams]);

  const experienceOptions = ['Any Experience', '0-5 Years', '5-10 Years', '10+ Years'];

  return (
    <div className="flex flex-col sm:flex-row gap-4 w-full">
      <div className="relative flex-grow">
        <div className="absolute left-6 top-1/2 -translate-y-1/2 text-[#A0A0A0]">
          <Search size={16} />
        </div>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search by name, studio, specialty..."
          className="w-full bg-[#EAE5DF] border-none rounded-full pl-12 pr-6 py-[18px] text-[13px] text-[#111111] placeholder:text-[#A0A0A0] focus:outline-none focus:ring-2 focus:ring-[#B78B5A] shadow-inner transition-shadow"
        />
      </div>

      <div className="relative sm:w-auto">
        <button 
          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          className="w-full sm:w-auto bg-[#EAE5DF] hover:bg-[#E0DBC5] transition-colors rounded-full px-6 py-[18px] text-[12px] font-medium text-[#111111] flex items-center justify-between gap-3 shadow-sm hover:shadow whitespace-nowrap"
        >
          {experience || 'Any Experience'} <ChevronDown size={14} className="text-[#7A7A7A]" />
        </button>
        
        {isDropdownOpen && (
          <div className="absolute top-full right-0 mt-2 w-full sm:w-48 bg-white rounded-2xl shadow-lg border border-[#867C7D]/10 overflow-hidden z-50">
            {experienceOptions.map(option => (
              <button
                key={option}
                onClick={() => {
                  setExperience(option);
                  setIsDropdownOpen(false);
                }}
                className="w-full text-left px-6 py-3 text-[12px] font-medium text-charcoal hover:bg-[#F5F0EB] transition-colors"
              >
                {option}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
