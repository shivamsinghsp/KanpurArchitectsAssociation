"use server";

import { connectToDatabase } from "@/lib/db";
import Event from "@/models/Event";
import { uploadImageToCloudinary, deleteImageFromCloudinary } from "@/lib/cloudinary";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { verifyAuth } from "@/lib/auth";

function generateSlug(title: string) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '');
}

function getRandomGradient() {
  const gradients = [
    "from-purple-500 to-indigo-600",
    "from-emerald-400 to-teal-500",
    "from-orange-400 to-red-500",
    "from-blue-400 to-cyan-500",
    "from-pink-500 to-rose-500"
  ];
  return gradients[Math.floor(Math.random() * gradients.length)];
}

export async function createEvent(formData: FormData) {
  await verifyAuth();
  await connectToDatabase();

  const title = formData.get("title") as string;
  const dateStr = formData.get("date") as string;
  const venue = formData.get("venue") as string;
  const time = formData.get("time") as string;
  const organizer = formData.get("organizer") as string;
  const category = formData.get("category") as 'Workshop' | 'Exhibition' | 'Competition' | 'Meetup' | 'Conference';
  const description = formData.get("description") as string;
  const scheduleRaw = formData.get("schedule") as string;
  
  let schedule = [];
  try {
    if (scheduleRaw) schedule = JSON.parse(scheduleRaw);
  } catch (e) {
    console.error("Failed to parse schedule");
  }

  // Handle Cover Image Upload
  const coverFile = formData.get("coverImage") as File;
  let coverImageUrl = "";
  if (coverFile && coverFile.size > 0) {
    const arrayBuffer = await coverFile.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    coverImageUrl = await uploadImageToCloudinary(buffer, "events");
  }

  // Handle Gallery Images Upload
  const galleryFiles = formData.getAll("gallery") as File[];
  const galleryUrls = [];
  for (const file of galleryFiles) {
    if (file && file.size > 0) {
      const arrayBuffer = await file.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      const url = await uploadImageToCloudinary(buffer, "events");
      galleryUrls.push(url);
    }
  }

  const slug = generateSlug(title) + '-' + Date.now().toString().slice(-4);

  await Event.create({
    slug,
    title,
    date: new Date(dateStr),
    venue,
    time,
    organizer,
    category,
    description,
    schedule,
    gradient: getRandomGradient(),
    coverImage: coverImageUrl,
    gallery: galleryUrls
  });

  revalidatePath("/");
  revalidatePath("/admin");
  revalidatePath("/events");
  redirect("/admin/events");
}

export async function updateEvent(id: string, formData: FormData) {
  await verifyAuth();
  await connectToDatabase();

  const title = formData.get("title") as string;
  const dateStr = formData.get("date") as string;
  const venue = formData.get("venue") as string;
  const time = formData.get("time") as string;
  const organizer = formData.get("organizer") as string;
  const category = formData.get("category") as 'Workshop' | 'Exhibition' | 'Competition' | 'Meetup' | 'Conference';
  const description = formData.get("description") as string;
  const scheduleRaw = formData.get("schedule") as string;

  let schedule = [];
  try {
    if (scheduleRaw) schedule = JSON.parse(scheduleRaw);
  } catch (e) {
    console.error("Failed to parse schedule");
  }

  const updateData: any = {
    title,
    date: new Date(dateStr),
    venue,
    time,
    organizer,
    category,
    description,
    schedule
  };

  // Handle Cover Image Upload
  const coverFile = formData.get("coverImage") as File;
  if (coverFile && coverFile.size > 0) {
    const arrayBuffer = await coverFile.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    updateData.coverImage = await uploadImageToCloudinary(buffer, "events");
  }

  const existingGalleryRaw = formData.get("existingGallery") as string;
  let existingGallery: string[] = [];
  try {
    if (existingGalleryRaw) existingGallery = JSON.parse(existingGalleryRaw);
  } catch (e) {
    console.error("Failed to parse existing gallery");
  }

  // Handle Gallery Images Upload
  const galleryFiles = formData.getAll("gallery") as File[];
  const newGalleryUrls = [];
  for (const file of galleryFiles) {
    if (file && file.size > 0) {
      const arrayBuffer = await file.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      const url = await uploadImageToCloudinary(buffer, "events");
      newGalleryUrls.push(url);
    }
  }
  
  updateData.gallery = [...existingGallery, ...newGalleryUrls];

  try {
    await Event.findByIdAndUpdate(id, updateData);
  } catch (err: any) {
    console.error("Database Update Error:", err);
    throw new Error(`Database Error: ${err.message}`);
  }

  revalidatePath("/");
  revalidatePath("/admin");
  revalidatePath("/events");
  revalidatePath(`/events/${id}`);
  redirect("/admin/events");
}

export async function deleteEvent(id: string) {
  await verifyAuth();
  await connectToDatabase();
  const ev = await Event.findById(id);
  if (ev) {
    if (ev.coverImage) await deleteImageFromCloudinary(ev.coverImage);
    if (ev.gallery && ev.gallery.length > 0) {
      for (const img of ev.gallery) {
        await deleteImageFromCloudinary(img);
      }
    }
    await Event.findByIdAndDelete(id);
  }
  
  revalidatePath("/");
  revalidatePath("/admin");
  revalidatePath("/events");
}
