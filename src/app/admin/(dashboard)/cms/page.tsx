"use client";

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Save } from 'lucide-react';

const mockSections = [
  {
    id: '1',
    slug: 'homepage-hero',
    title: 'Homepage Hero',
    sectionType: 'hero',
    content: {
      heading: "Discover Kanpur's Finest Architects",
      subheading: "KANPUR'S PREMIER ARCHITECTURE PLATFORM",
      body: 'Explore visionary architects, studios, and modern design experts shaping Kanpur\'s skyline.',
    },
    isActive: true,
  },
  {
    id: '2',
    slug: 'about-section',
    title: 'About Section',
    sectionType: 'about',
    content: {
      heading: 'About Kanpur Architect Association',
      body: 'A premier association dedicated to promoting architectural excellence in Kanpur and beyond.',
    },
    isActive: true,
  },
  {
    id: '3',
    slug: 'membership-intro',
    title: 'Membership Introduction',
    sectionType: 'membership',
    content: {
      heading: 'Become a Member',
      body: 'Join our community of architects and gain access to exclusive events, networking opportunities, and industry resources.',
    },
    isActive: true,
  },
  {
    id: '4',
    slug: 'contact-info',
    title: 'Contact Information',
    sectionType: 'contact',
    content: {
      heading: 'Get In Touch',
      body: 'We would love to hear from you. Reach out for collaborations, memberships, or general inquiries.',
    },
    isActive: false,
  },
];

export default function AdminCMSPage() {
  const [editing, setEditing] = useState<string | null>(null);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold font-display">CMS Sections</h1>
          <p className="text-sm text-gray-500 mt-1">
            Edit the text content displayed on each public page section.
          </p>
        </div>
        <Button className="bg-bronze text-white hover:bg-bronze/80 font-medium">
          + New Section
        </Button>
      </div>

      <div className="space-y-4">
        {mockSections.map((section) => (
          <div key={section.id} className="glass-panel rounded-xl p-6 bg-white dark:bg-graphite">
            <div className="flex justify-between items-start mb-4">
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <h3 className="text-lg font-bold text-ivory">{section.title}</h3>
                  <Badge className={section.isActive ? 'bg-bronze text-white' : 'bg-gray-600 text-gray-300'}>
                    {section.isActive ? 'Active' : 'Inactive'}
                  </Badge>
                </div>
                <span className="text-xs text-gray-500 font-mono">slug: {section.slug} • type: {section.sectionType}</span>
              </div>
              <Button
                variant="outline"
                size="sm"
                className="dark:border-white/10 dark:text-ivory dark:hover:bg-white/10"
                onClick={() => setEditing(editing === section.id ? null : section.id)}
              >
                {editing === section.id ? 'Close' : 'Edit'}
              </Button>
            </div>

            {editing === section.id ? (
              <div className="space-y-4 border-t border-white/10 pt-4">
                <div>
                  <label className="text-sm text-gray-400 mb-1 block">Heading</label>
                  <Input defaultValue={section.content.heading} className="dark:bg-charcoal dark:border-white/10" />
                </div>
                {section.content.subheading && (
                  <div>
                    <label className="text-sm text-gray-400 mb-1 block">Subheading</label>
                    <Input defaultValue={section.content.subheading} className="dark:bg-charcoal dark:border-white/10" />
                  </div>
                )}
                <div>
                  <label className="text-sm text-gray-400 mb-1 block">Body</label>
                  <textarea
                    defaultValue={section.content.body}
                    rows={4}
                    className="w-full bg-charcoal border border-white/10 rounded-md px-3 py-2 text-ivory text-sm focus:outline-none focus:border-bronze focus-visible:ring-2 focus-visible:ring-bronze/30"
                  />
                </div>
                <Button className="bg-bronze text-white hover:bg-bronze/80 font-medium gap-2">
                  <Save size={16} /> Save Changes
                </Button>
              </div>
            ) : (
              <div className="text-sm text-gray-400 border-t border-white/10 pt-4">
                <strong className="text-gray-300">Preview:</strong> {section.content.body?.substring(0, 120)}...
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
