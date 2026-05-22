"use server";

import { connectToDatabase } from '@/lib/db';
import Application from '@/models/Application';
import { revalidatePath } from 'next/cache';
import { verifyAuth } from '@/lib/auth';

export async function submitApplication(data: {
  name: string;
  email: string;
  phone: string;
  coaRegistration: string;
  firmName?: string;
  officeLocation: string;
  summary?: string;
}) {
  try {
    await connectToDatabase();
    await Application.create(data);
    revalidatePath('/admin');
    revalidatePath('/admin/applications');
    return { success: true };
  } catch (error: any) {
    console.error("Error submitting application:", error);
    return { success: false, error: error.message };
  }
}

export async function getApplications() {
  try {
    await verifyAuth();
    await connectToDatabase();
    const rawApps = await Application.find({}).sort({ createdAt: -1 });
    return rawApps.map(doc => {
      const app = doc.toObject();
      app.id = app._id.toString();
      delete app._id;
      return app;
    });
  } catch (error) {
    console.error("Error fetching applications:", error);
    return [];
  }
}

export async function getPendingApplicationsCount() {
  try {
    await connectToDatabase();
    return await Application.countDocuments({ status: 'pending' });
  } catch (error) {
    console.error("Error fetching pending count:", error);
    return 0;
  }
}

export async function updateApplicationStatus(id: string, status: 'approved' | 'rejected') {
  try {
    await verifyAuth();
    await connectToDatabase();
    await Application.findByIdAndUpdate(id, { status });
    revalidatePath('/admin');
    revalidatePath('/admin/applications');
    return { success: true };
  } catch (error: any) {
    console.error("Error updating application status:", error);
    return { success: false, error: error.message };
  }
}

export async function deleteApplication(id: string) {
  try {
    await verifyAuth();
    await connectToDatabase();
    await Application.findByIdAndDelete(id);
    revalidatePath('/admin');
    revalidatePath('/admin/applications');
    return { success: true };
  } catch (error: any) {
    console.error("Error deleting application:", error);
    return { success: false, error: error.message };
  }
}
