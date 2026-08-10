"use server";

import { connectToDatabase } from "@/lib/db";
import ArchiveImage from "@/models/ArchiveImage";
import { uploadImageToCloudinary, deleteImageFromCloudinary } from "@/lib/cloudinary";
import { revalidatePath } from "next/cache";
import { verifyAuth } from "@/lib/auth";
import {
  looksLikeImageBuffer,
  validateArchiveImageFile,
} from "@/lib/archiveImageValidation";

export type ArchiveImageView = {
  id: string;
  imageUrl: string;
  order: number;
};

function serialize(doc: {
  _id: { toString(): string };
  imageUrl: string;
  order: number;
}): ArchiveImageView {
  return {
    id: doc._id.toString(),
    imageUrl: doc.imageUrl,
    order: doc.order,
  };
}

function revalidateArchives() {
  revalidatePath("/events");
  revalidatePath("/admin/events");
  revalidatePath("/admin/events/archives");
}

export async function getArchiveImages(): Promise<ArchiveImageView[]> {
  await connectToDatabase();
  const images = await ArchiveImage.find().sort({ order: 1, createdAt: 1 }).lean();
  return images.map((img) =>
    serialize({
      _id: img._id as { toString(): string },
      imageUrl: img.imageUrl,
      order: img.order,
    })
  );
}

export async function uploadArchiveImage(
  formData: FormData
): Promise<{ success: boolean; image?: ArchiveImageView; error?: string }> {
  try {
    await verifyAuth();
  } catch {
    return { success: false, error: "Unauthorized." };
  }

  try {
    const file = formData.get("image") as File | null;
    if (!file || !(file instanceof File)) {
      return { success: false, error: "Upload failed. Please try again." };
    }

    const validation = validateArchiveImageFile({
      type: file.type,
      size: file.size,
      name: file.name,
    });
    if (!validation.ok) {
      return { success: false, error: validation.error };
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    if (!looksLikeImageBuffer(buffer)) {
      return { success: false, error: "Unsupported image format." };
    }

    await connectToDatabase();

    const last = await ArchiveImage.findOne().sort({ order: -1 }).select("order").lean();
    const nextOrder = typeof last?.order === "number" ? last.order + 1 : 0;

    const imageUrl = await uploadImageToCloudinary(buffer, "archives", file.name);

    const created = await ArchiveImage.create({
      imageUrl,
      order: nextOrder,
    });

    revalidateArchives();

    return {
      success: true,
      image: serialize(created),
    };
  } catch (error) {
    console.error("Archive upload error:", error);
    return { success: false, error: "Upload failed. Please try again." };
  }
}

export async function deleteArchiveImage(
  id: string
): Promise<{ success: boolean; error?: string }> {
  try {
    await verifyAuth();
  } catch {
    return { success: false, error: "Unauthorized." };
  }

  try {
    if (!id) {
      return { success: false, error: "Delete failed. Please try again." };
    }

    await connectToDatabase();
    const image = await ArchiveImage.findById(id);
    if (!image) {
      return { success: false, error: "Photo not found." };
    }

    await deleteImageFromCloudinary(image.imageUrl);
    await ArchiveImage.findByIdAndDelete(id);

    revalidateArchives();
    return { success: true };
  } catch (error) {
    console.error("Archive delete error:", error);
    return { success: false, error: "Delete failed. Please try again." };
  }
}

export async function deleteArchiveImages(
  ids: string[]
): Promise<{ success: boolean; deletedCount?: number; error?: string }> {
  try {
    await verifyAuth();
  } catch {
    return { success: false, error: "Unauthorized." };
  }

  try {
    const uniqueIds = Array.from(new Set(ids.filter(Boolean)));
    if (uniqueIds.length === 0) {
      return { success: false, error: "No photos selected." };
    }

    await connectToDatabase();
    const images = await ArchiveImage.find({ _id: { $in: uniqueIds } });

    for (const image of images) {
      await deleteImageFromCloudinary(image.imageUrl);
    }

    const result = await ArchiveImage.deleteMany({ _id: { $in: uniqueIds } });

    revalidateArchives();
    return { success: true, deletedCount: result.deletedCount ?? 0 };
  } catch (error) {
    console.error("Archive bulk delete error:", error);
    return { success: false, error: "Delete failed. Please try again." };
  }
}

export async function reorderArchiveImages(
  orderedIds: string[]
): Promise<{ success: boolean; error?: string }> {
  try {
    await verifyAuth();
  } catch {
    return { success: false, error: "Unauthorized." };
  }

  try {
    if (!Array.isArray(orderedIds) || orderedIds.length === 0) {
      return { success: false, error: "Reorder failed. Please try again." };
    }

    await connectToDatabase();

    const ops = orderedIds.map((id, index) => ({
      updateOne: {
        filter: { _id: id },
        update: { $set: { order: index } },
      },
    }));

    await ArchiveImage.bulkWrite(ops);
    revalidateArchives();
    return { success: true };
  } catch (error) {
    console.error("Archive reorder error:", error);
    return { success: false, error: "Reorder failed. Please try again." };
  }
}
