import mongoose from "mongoose";
import { GridFSBucket, ObjectId, type GridFSBucketReadStream } from "mongodb";
import { connectToDatabase } from "@/lib/db";

const BUCKET_NAME = "verificationDocuments";

let cachedBucket: GridFSBucket | null = null;

export async function getVerificationGridFSBucket(): Promise<GridFSBucket> {
  await connectToDatabase();
  const db = mongoose.connection.db;
  if (!db) {
    throw new Error("MongoDB connection is not ready");
  }

  if (!cachedBucket) {
    cachedBucket = new GridFSBucket(db, { bucketName: BUCKET_NAME });
  }

  return cachedBucket;
}

export function toObjectId(id: string): ObjectId {
  if (!ObjectId.isValid(id)) {
    throw new Error("Invalid file id");
  }
  return new ObjectId(id);
}

export type GridFSUploadResult = {
  fileId: ObjectId;
  filename: string;
  length: number;
  contentType?: string;
};

export async function uploadToVerificationGridFS(options: {
  buffer: Buffer;
  filename: string;
  contentType: string;
  metadata: Record<string, unknown>;
}): Promise<GridFSUploadResult> {
  const bucket = await getVerificationGridFSBucket();
  const safeName = options.filename || "document";

  return new Promise((resolve, reject) => {
    // mongodb@7 GridFSBucketWriteStreamOptions no longer accepts contentType —
    // store MIME on metadata and return it from the upload result.
    const uploadStream = bucket.openUploadStream(safeName, {
      metadata: {
        ...options.metadata,
        mimeType: options.contentType,
      },
    });

    uploadStream.on("error", (err) => reject(err));
    uploadStream.on("finish", () => {
      resolve({
        fileId: uploadStream.id as ObjectId,
        filename: safeName,
        length: uploadStream.length,
        contentType: options.contentType,
      });
    });

    uploadStream.end(options.buffer);
  });
}

export async function deleteFromVerificationGridFS(fileId: string | ObjectId): Promise<boolean> {
  const bucket = await getVerificationGridFSBucket();
  const id = typeof fileId === "string" ? toObjectId(fileId) : fileId;
  try {
    await bucket.delete(id);
    return true;
  } catch (error) {
    console.error("[verification-gridfs] delete failed", { fileId: String(id), error });
    return false;
  }
}

export async function findVerificationGridFSFile(fileId: string | ObjectId) {
  const bucket = await getVerificationGridFSBucket();
  const id = typeof fileId === "string" ? toObjectId(fileId) : fileId;
  const files = await bucket.find({ _id: id }).limit(1).toArray();
  return files[0] || null;
}

export async function openVerificationGridFSDownloadStream(
  fileId: string | ObjectId
): Promise<GridFSBucketReadStream> {
  const bucket = await getVerificationGridFSBucket();
  const id = typeof fileId === "string" ? toObjectId(fileId) : fileId;
  return bucket.openDownloadStream(id);
}
