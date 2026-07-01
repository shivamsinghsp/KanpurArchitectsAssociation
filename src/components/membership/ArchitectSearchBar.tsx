"use client";

import React, { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Search } from 'lucide-react';
import { useDebounce } from 'use-debounce';

export function ArchitectSearchBar() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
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

    if (hasChanges) {
      router.push(`/membership?${params.toString()}`, { scroll: false });
    }
  }, [debouncedSearch, router, searchParams]);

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
    </div>
  );
}
