"use client";

import React from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';

const mockAds = [
  { id: '1', title: 'Premium Building Materials', placement: 'homepage-hero', advertiser: 'BuildRight Co.', status: 'Active', clicks: 342, impressions: 8500 },
  { id: '2', title: 'Architecture Software Suite', placement: 'sidebar', advertiser: 'DesignPro', status: 'Active', clicks: 128, impressions: 3200 },
  { id: '3', title: 'Interior Design Expo', placement: 'events-page', advertiser: 'EventCraft', status: 'Expired', clicks: 89, impressions: 2100 },
];

export default function AdminAdsPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold font-display">Advertisements</h1>
          <p className="text-sm text-gray-500 mt-1">
            Manage banner ads, placements, and track performance.
          </p>
        </div>
        <Button className="bg-lime text-charcoal hover:bg-lime/80 font-medium">
          + New Ad
        </Button>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-panel rounded-xl p-6">
          <div className="text-sm text-gray-400 mb-1">Total Active Ads</div>
          <div className="text-3xl font-bold">2</div>
        </div>
        <div className="glass-panel rounded-xl p-6">
          <div className="text-sm text-gray-400 mb-1">Total Clicks</div>
          <div className="text-3xl font-bold">559</div>
        </div>
        <div className="glass-panel rounded-xl p-6">
          <div className="text-sm text-gray-400 mb-1">Total Impressions</div>
          <div className="text-3xl font-bold">13.8K</div>
        </div>
      </div>

      {/* Ads Table */}
      <div className="glass-panel p-6 rounded-xl bg-white dark:bg-graphite">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/10 text-left text-sm text-gray-400">
              <th className="pb-3 font-medium">Title</th>
              <th className="pb-3 font-medium">Placement</th>
              <th className="pb-3 font-medium">Advertiser</th>
              <th className="pb-3 font-medium">Status</th>
              <th className="pb-3 font-medium">Clicks</th>
              <th className="pb-3 font-medium">Impressions</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            {mockAds.map((ad) => (
              <tr key={ad.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                <td className="py-4 font-medium text-ivory">{ad.title}</td>
                <td className="py-4 capitalize text-gray-400">{ad.placement.replace('-', ' ')}</td>
                <td className="py-4 text-gray-400">{ad.advertiser}</td>
                <td className="py-4">
                  <Badge className={ad.status === 'Active' ? 'bg-lime text-charcoal' : 'bg-gray-600 text-gray-300'}>
                    {ad.status}
                  </Badge>
                </td>
                <td className="py-4 text-gray-400">{ad.clicks}</td>
                <td className="py-4 text-gray-400">{ad.impressions.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
