"use server";

import { connectToDatabase } from '@/lib/db';
import Inquiry from '@/models/Inquiry';
import { revalidatePath } from 'next/cache';
import { verifyAuth } from '@/lib/auth';

export async function submitInquiry(data: {
  name: string;
  email: string;
  subject: string;
  message: string;
}) {
  try {
    await connectToDatabase();
    await Inquiry.create(data);
    revalidatePath('/admin');
    revalidatePath('/admin/inquiries');
    return { success: true };
  } catch (error: any) {
    console.error("Error submitting inquiry:", error);
    return { success: false, error: error.message };
  }
}

export async function getInquiries() {
  try {
    await verifyAuth();
    await connectToDatabase();
    const rawInquiries = await Inquiry.find({}).sort({ createdAt: -1 }).lean();
    return rawInquiries.map(doc => {
      const inquiry = { ...doc } as any;
      inquiry.id = inquiry._id.toString();
      delete inquiry._id;
      delete inquiry.__v;
      return inquiry;
    });
  } catch (error) {
    console.error("Error fetching inquiries:", error);
    return [];
  }
}

export async function getUnreadInquiriesCount() {
  try {
    await connectToDatabase();
    return await Inquiry.countDocuments({ status: 'unread' });
  } catch (error) {
    console.error("Error fetching unread count:", error);
    return 0;
  }
}

export async function markInquiryAsRead(id: string) {
  try {
    await verifyAuth();
    await connectToDatabase();
    await Inquiry.findByIdAndUpdate(id, { status: 'read' });
    revalidatePath('/admin');
    revalidatePath('/admin/inquiries');
    return { success: true };
  } catch (error: any) {
    console.error("Error marking inquiry as read:", error);
    return { success: false, error: error.message };
  }
}

export async function deleteInquiry(id: string) {
  try {
    await verifyAuth();
    await connectToDatabase();
    await Inquiry.findByIdAndDelete(id);
    revalidatePath('/admin');
    revalidatePath('/admin/inquiries');
    return { success: true };
  } catch (error: any) {
    console.error("Error deleting inquiry:", error);
    return { success: false, error: error.message };
  }
}
