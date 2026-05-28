"use server";

import { connectToDatabase } from "@/lib/db";
import Founder from "@/models/Founder";
import { uploadImageToCloudinary, deleteImageFromCloudinary } from "@/lib/cloudinary";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { verifyAuth } from "@/lib/auth";

export async function createFounder(formData: FormData) {
  await verifyAuth();
  await connectToDatabase();

  const name = formData.get("name") as string;
  const designation = formData.get("designation") as string;
  const linkedin = formData.get("linkedin") as string;
  const twitter = formData.get("twitter") as string;
  const order = parseInt(formData.get("order") as string) || 0;
  const isActive = formData.get("isActive") === "true";

  // Handle Image Upload from Cropper
  const croppedImage = formData.get("croppedImage") as string;
  let imageUrl = "";
  
  if (croppedImage && croppedImage.startsWith("data:image")) {
    // Convert base64 to buffer
    const base64Data = croppedImage.replace(/^data:image\/\w+;base64,/, "");
    const buffer = Buffer.from(base64Data, 'base64');
    imageUrl = await uploadImageToCloudinary(buffer, "founders");
  } else {
    throw new Error("Cropped image is required for founder");
  }

  await Founder.create({
    name,
    designation,
    linkedin,
    twitter,
    order,
    isActive,
    image: imageUrl,
  });

  revalidatePath("/");
  revalidatePath("/admin/founders");
  redirect("/admin/founders");
}

export async function updateFounder(id: string, formData: FormData) {
  await verifyAuth();
  await connectToDatabase();

  const name = formData.get("name") as string;
  const designation = formData.get("designation") as string;
  const linkedin = formData.get("linkedin") as string;
  const twitter = formData.get("twitter") as string;
  const order = parseInt(formData.get("order") as string) || 0;
  const isActive = formData.get("isActive") === "true";

  const updateData: any = {
    name,
    designation,
    linkedin,
    twitter,
    order,
    isActive,
  };

  // Handle Image Upload if provided
  const croppedImage = formData.get("croppedImage") as string;
  
  if (croppedImage && croppedImage.startsWith("data:image")) {
    const base64Data = croppedImage.replace(/^data:image\/\w+;base64,/, "");
    const buffer = Buffer.from(base64Data, 'base64');
    updateData.image = await uploadImageToCloudinary(buffer, "founders");
  }

  try {
    await Founder.findByIdAndUpdate(id, updateData);
  } catch (err: any) {
    console.error("Database Update Error:", err);
    throw new Error(`Database Error: ${err.message}`);
  }

  revalidatePath("/");
  revalidatePath("/admin/founders");
  redirect("/admin/founders");
}

export async function deleteFounder(id: string) {
  await verifyAuth();
  await connectToDatabase();
  const founder = await Founder.findById(id);
  if (founder) {
    if (founder.image) await deleteImageFromCloudinary(founder.image);
    await Founder.findByIdAndDelete(id);
  }
  
  revalidatePath("/");
  revalidatePath("/admin/founders");
}
