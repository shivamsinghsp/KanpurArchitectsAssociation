import React, { type ComponentProps } from 'react';
import { redirect } from 'next/navigation';
import { verifyArchitectAuth } from '@/lib/auth';
import { connectToDatabase } from '@/lib/db';
import Architect from '@/models/Architect';
import { ArchitectProfileForm } from '@/components/dashboard/ArchitectProfileForm';
import Link from 'next/link';
import { LogOut, ArrowLeft } from 'lucide-react';
import { serializeVerificationDocuments } from '@/lib/services/architectVerificationDocs';
import { resolveCoaNumber } from '@/lib/coa';

export default async function DashboardPage() {
  let payload: Awaited<ReturnType<typeof verifyArchitectAuth>> | null = null;
  try {
    payload = await verifyArchitectAuth();
  } catch {
    payload = null;
  }

  if (!payload?.id) {
    redirect('/login');
  }

  await connectToDatabase();
  const doc = await Architect.findById(payload.id).lean();
  if (!doc) {
    redirect('/login');
  }

  const architect: ComponentProps<typeof ArchitectProfileForm>['architect'] = {
    _id: String(doc._id),
    name: doc.name,
    email: doc.email,
    phone: doc.phone,
    dateOfBirth: doc.dateOfBirth,
    coaNumber: resolveCoaNumber({ coaNumber: doc.coaNumber, coaRegistration: doc.coaRegistration }) || "",
    marriageAnniversary: doc.marriageAnniversary,
    spouseBirthdate: doc.spouseBirthdate,
    children: (doc.children || []).map((c) =>
      typeof c === "string" ? c : { name: c.name || "", birthdate: c.birthdate || "" }
    ),
    officeLocation: doc.officeLocation,
    googleMapsUrl: doc.googleMapsUrl,
    residentialAddress: doc.residentialAddress,
    pincode: doc.pincode,
    employmentType: doc.employmentType,
    organizationName: doc.organizationName,
    studio: doc.studio,
    university: doc.university,
    graduationYear: doc.graduationYear,
    verificationDocuments: serializeVerificationDocuments(doc.verificationDocuments),
    latestProjectName: doc.latestProjectName,
    image: doc.image?.startsWith("http") ? doc.image : null,
    latestProjectImage: doc.latestProjectImage?.startsWith("http") ? doc.latestProjectImage : null,
    maritalStatus: doc.maritalStatus,
    tags: doc.tags || [],
  };

  return (
    <main className="min-h-screen bg-surface-alt selection:bg-bronze selection:text-white pb-20 pt-32">
      <div className="max-w-[1200px] mx-auto px-6 py-12">
        <Link href="/" className="inline-flex items-center gap-2 text-graphite hover:text-bronze transition-colors text-[11px] font-bold tracking-[0.2em] uppercase mb-8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze/40 rounded-sm">
          <ArrowLeft size={16} />
          Back to Home
        </Link>

        <div className="mb-12 flex flex-col md:flex-row md:items-start justify-between gap-6">
          <div>
            <p className="label-caps-accent mb-4">
              Manage Profile
            </p>
            <h2 className="font-display text-[32px] md:text-[40px] leading-[1.1] uppercase tracking-wide text-charcoal mb-4">
              Welcome, <span className="text-bronze italic">{architect.name}</span>
            </h2>
            <p className="body-muted max-w-xl">
              Update your professional details, contact information, and portfolio. Changes made here will be instantly reflected on the members directory.
            </p>
          </div>

          <form action={async () => {
            "use server";
            const { cookies } = await import('next/headers');
            const cookieStore = await cookies();
            cookieStore.delete('architect-token');
            redirect('/login');
          }} className="shrink-0">
            <button
              type="submit"
              className="flex items-center gap-2 text-red-500 hover:text-red-700 transition-colors text-[11px] font-bold tracking-[0.2em] uppercase bg-red-50 hover:bg-red-100 px-6 py-3 rounded-full border border-red-100 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-300"
            >
              Logout <LogOut size={14} />
            </button>
          </form>
        </div>

        <ArchitectProfileForm architect={architect} />
      </div>
    </main>
  );
}
