import React from 'react';
import { DataTable } from '@/components/admin/DataTable';
import { columns, ArchitectColumnData } from '@/components/admin/columns';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

// Mock data to scaffold the UI without hitting the DB yet
const data: ArchitectColumnData[] = [
  {
    id: '1',
    name: 'Rajesh Sharma',
    email: 'rajesh@example.com',
    city: 'Kanpur',
    status: 'Active',
    featured: true,
  },
  {
    id: '2',
    name: 'Priya Patel',
    email: 'priya@example.com',
    city: 'Lucknow',
    status: 'Inactive',
    featured: false,
  },
  {
    id: '3',
    name: 'Amit Kumar',
    email: 'amit@example.com',
    city: 'Kanpur',
    status: 'Active',
    featured: true,
  },
];

export default function ArchitectsPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold font-display">Architects</h1>
          <p className="text-sm text-gray-500 mt-1">
            Manage architect profiles, features, and statuses.
          </p>
        </div>
        <Link href="/admin/architects/new">
          <Button className="bg-lime text-charcoal hover:bg-lime/80 font-medium">
            + Add Architect
          </Button>
        </Link>
      </div>

      <div className="glass-panel p-6 rounded-xl bg-white dark:bg-graphite">
        <DataTable columns={columns} data={data} />
      </div>
    </div>
  );
}
