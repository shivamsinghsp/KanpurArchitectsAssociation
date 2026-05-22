"use server";

import { connectToDatabase } from '@/lib/db';
import Ad from '@/models/Ad';
import { revalidatePath } from 'next/cache';
import { uploadImageToCloudinary } from "@/lib/cloudinary";
import { verifyAuth } from '@/lib/auth';

export async function createAd(formData: FormData) {
  try {
    await verifyAuth();
    await connectToDatabase();

    const title = formData.get("title") as string;
    const subtitle = formData.get("subtitle") as string;
    const brand = formData.get("brand") as string;
    const placementsRaw = formData.get("placements") as string;
    
    let placements: string[] = [];
    if (placementsRaw) {
      placements = JSON.parse(placementsRaw);
    }

    // Handle Image Upload
    const imageFile = formData.get("image") as File;
    let imageUrl = "";
    if (imageFile && imageFile.size > 0) {
      const arrayBuffer = await imageFile.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      imageUrl = await uploadImageToCloudinary(buffer, "ads");
    } else {
      return { success: false, error: "Image is required" };
    }

    const data = {
      title,
      subtitle,
      brand,
      image: imageUrl,
      placements
    };

    await Ad.create(data);
    revalidatePath('/admin/ads');
    revalidatePath('/');
    revalidatePath('/membership');
    revalidatePath('/events');
    return { success: true };
  } catch (error: any) {
    console.error("Error creating ad:", error);
    return { success: false, error: error.message };
  }
}

export async function getAds() {
  try {
    await connectToDatabase();
    const rawAds = await Ad.find({}).sort({ createdAt: -1 });
    return rawAds.map(doc => {
      const ad = doc.toObject();
      ad.id = ad._id.toString();
      delete ad._id;
      return ad;
    });
  } catch (error) {
    console.error("Error fetching ads:", error);
    return [];
  }
}

export async function getAdById(id: string) {
  try {
    await connectToDatabase();
    const doc = await Ad.findById(id);
    if (!doc) return null;
    const ad = doc.toObject();
    ad.id = ad._id.toString();
    delete ad._id;
    return ad;
  } catch (error) {
    console.error("Error fetching ad:", error);
    return null;
  }
}

export async function updateAd(id: string, formData: FormData) {
  try {
    await verifyAuth();
    await connectToDatabase();

    const title = formData.get("title") as string;
    const subtitle = formData.get("subtitle") as string;
    const brand = formData.get("brand") as string;
    const placementsRaw = formData.get("placements") as string;
    
    let placements: string[] = [];
    if (placementsRaw) {
      placements = JSON.parse(placementsRaw);
    }

    const updateData: any = {
      title,
      subtitle,
      brand,
      placements
    };

    // Handle Image Upload if exists
    const imageFile = formData.get("image") as File;
    if (imageFile && imageFile.size > 0) {
      const arrayBuffer = await imageFile.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      updateData.image = await uploadImageToCloudinary(buffer, "ads");
    }

    await Ad.findByIdAndUpdate(id, updateData);
    revalidatePath('/admin/ads');
    revalidatePath('/');
    revalidatePath('/membership');
    revalidatePath('/events');
    return { success: true };
  } catch (error: any) {
    console.error("Error updating ad:", error);
    return { success: false, error: error.message };
  }
}

export async function toggleAdStatus(id: string, isActive: boolean) {
  try {
    await verifyAuth();
    await connectToDatabase();
    await Ad.findByIdAndUpdate(id, { isActive });
    revalidatePath('/admin/ads');
    revalidatePath('/');
    revalidatePath('/membership');
    revalidatePath('/events');
    return { success: true };
  } catch (error: any) {
    console.error("Error toggling ad status:", error);
    return { success: false, error: error.message };
  }
}

export async function deleteAd(id: string) {
  try {
    await verifyAuth();
    await connectToDatabase();
    await Ad.findByIdAndDelete(id);
    revalidatePath('/admin/ads');
    revalidatePath('/');
    revalidatePath('/membership');
    revalidatePath('/events');
    return { success: true };
  } catch (error: any) {
    console.error("Error deleting ad:", error);
    return { success: false, error: error.message };
  }
}

// Frontend query function with fallback logic
export async function getActiveAdsForPage(page: 'homepage' | 'membership' | 'events' | string) {
  try {
    await connectToDatabase();
    
    // First, try to find ads explicitly targeted to this exact page (if it's one of the 3 main zones)
    let queryPage = page;
    
    // If it's not a main zone (e.g., 'president', 'general-secretary'), fallback to homepage
    if (page !== 'homepage' && page !== 'membership' && page !== 'events') {
      queryPage = 'homepage';
    }

    let ads = await Ad.find({
      isActive: true,
      placements: queryPage
    }).sort({ createdAt: -1 });

    // If no ads found for membership or events, fallback to homepage ads as requested
    // "other pages except membership and events will copy the same as homepage's ad"
    // Wait, the user said: "if the user want to share an ad only on homepage and membership but not on the events then admin can handle that too and other pages except membership and events will copy the same as homepage's ad"
    // So if page == 'events', and there are no event ads, should it fallback to homepage? 
    // The user said "except membership and events will copy the same as homepage's ad".
    // This implies Membership and Events DO NOT fallback to homepage. They are independent. Only "other pages" fallback to homepage.
    
    return ads.map(doc => {
      const ad = doc.toObject();
      ad.id = ad._id.toString();
      delete ad._id;
      return ad;
    });
  } catch (error) {
    console.error("Error fetching active ads:", error);
    return [];
  }
}
