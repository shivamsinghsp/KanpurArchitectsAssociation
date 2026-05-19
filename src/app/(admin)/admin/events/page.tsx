import React from 'react';
import { DataTable } from '@/components/admin/DataTable';
import { eventColumns, EventColumnData } from '@/components/admin/event-columns';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

const mockEvents: EventColumnData[] = [
  {
    id: '1',
    title: 'Sustainable Materials Expo',
    startDate: new Date('2026-10-15'),
    status: 'published',
    category: 'conference',
  },
  {
    id: '2',
    title: 'Annual General Meeting 2026',
    startDate: new Date('2026-11-01'),
    status: 'draft',
    category: 'agm',
  },
  {
    id: '3',
    title: 'Modern Homes Workshop',
    startDate: new Date('2026-12-05'),
    status: 'published',
    category: 'workshop',
  },
];

export default function AdminEventsPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold font-display">Events</h1>
          <p className="text-sm text-gray-500 mt-1">
            Create, manage, and schedule platform events.
          </p>
        </div>
        <Link href="/admin/events/new">
          <Button className="bg-lime text-charcoal hover:bg-lime/80 font-medium">
            + Create Event
          </Button>
        </Link>
      </div>

      <div className="glass-panel p-6 rounded-xl bg-white dark:bg-graphite">
        <DataTable columns={eventColumns} data={mockEvents} />
      </div>
    </div>
  );
}
