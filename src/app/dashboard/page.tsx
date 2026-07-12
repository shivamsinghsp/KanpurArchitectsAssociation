import React from 'react';
import { redirect } from 'next/navigation';
import { verifyArchitectAuth } from '@/lib/auth';
import { connectToDatabase } from '@/lib/db';
import Architect from '@/models/Architect';
import { ArchitectProfileForm } from '@/components/dashboard/ArchitectProfileForm';
import Link from 'next/link';
import { LogOut, ArrowLeft } from 'lucide-react';

export default async function DashboardPage() {
  let architect = null;

  try {
    const payload = await verifyArchitectAuth();
    await connectToDatabase();
    const doc = await Architect.findById(payload.id).lean();
    if (!doc) throw new Error("Not found");
    
    architect = { ...doc, _id: doc._id.toString(), createdAt: doc.createdAt?.toISOString(), updatedAt: doc.updatedAt?.toISOString() };
  } catch (err) {
    redirect('/login');
  }

  return (
    <main className="min-h-screen bg-[#F5F3EE] selection:bg-[#B78B5A] selection:text-white pb-20 pt-32">
      {/* Main Content */}
      <div className="max-w-[1200px] mx-auto px-6 py-12">
        <div className="mb-12 flex flex-col md:flex-row md:items-start justify-between gap-6">
          <div>
            <p className="text-[#B78B5A] text-[10px] font-bold tracking-[2.5px] uppercase mb-4">
              Manage Profile
            </p>
            <h2 className="font-display text-[32px] md:text-[40px] leading-[1.1] uppercase tracking-wide text-charcoal mb-4">
              Welcome, <span className="text-[#B78B5A] italic">{architect.name}</span>
            </h2>
            <p className="text-[#7A7A7A] text-[14px] md:text-[15px] leading-[1.7] font-light max-w-xl">
              Update your professional details, contact information, and portfolio. Changes made here will be instantly reflected on the members directory.
            </p>
          </div>
          
          {/* Logout Button */}
          <form action={async () => {
            "use server";
            const { cookies } = await import('next/headers');
            const cookieStore = await cookies();
            cookieStore.delete('architect-token');
            redirect('/login');
          }}>
            <button type="submit" className="flex items-center gap-2 text-red-500 hover:text-red-700 transition-colors text-[11px] font-bold tracking-[0.2em] uppercase bg-red-50 hover:bg-red-100 px-6 py-3 rounded-full border border-red-100 shadow-sm">
              Logout <LogOut size={14} />
            </button>
          </form>
        </div>

        <ArchitectProfileForm architect={architect} />
      </div>
    </main>
  );
}
