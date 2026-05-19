import React from 'react';
import { ArchitectForm } from '@/components/admin/ArchitectForm';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

export default function NewArchitectPage() {
  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex items-center gap-4">
        <Link href="/admin/architects">
          <Button variant="outline" size="icon" className="h-8 w-8 rounded-full border-gray-200 dark:border-white/10 dark:text-ivory dark:hover:bg-white/10">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold font-display">Add New Architect</h1>
          <p className="text-sm text-gray-500 mt-1">
            Create a new architect profile in the directory.
          </p>
        </div>
      </div>

      <div className="glass-panel p-6 rounded-xl bg-white dark:bg-graphite">
        <ArchitectForm />
      </div>
    </div>
  );
}
