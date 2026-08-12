import { v2 as cloudinary } from 'cloudinary';

cloudinary.config({
  cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

function detectFormat(fileName?: string, fileBuffer?: Buffer): string | undefined {
  if (fileName) {
    const ext = fileName.split('.').pop()?.toLowerCase();
    if (ext) return ext;
  }
  // %PDF
  if (
    fileBuffer &&
    fileBuffer.length >= 4 &&
    fileBuffer[0] === 0x25 &&
    fileBuffer[1] === 0x50 &&
    fileBuffer[2] === 0x44 &&
    fileBuffer[3] === 0x46
  ) {
    return 'pdf';
  }
  return undefined;
}

export async function uploadImageToCloudinary(
  fileBuffer: Buffer,
  folder: string = "kanpur-architects",
  fileName?: string
): Promise<string> {
  return new Promise((resolve, reject) => {
    const public_id = `img_${Date.now()}_${Math.random().toString(36).substring(7)}`;
    const format = detectFormat(fileName, fileBuffer);

    // Verification PDFs must NOT use Cloudinary — they go to MongoDB GridFS.
    // This helper is for website images only.
    if (format === "pdf") {
      return reject(new Error("PDF uploads are not allowed through Cloudinary. Use verification document storage."));
    }

    const options: Record<string, unknown> = {
      folder,
      resource_type: "image",
      public_id,
      ...(format ? { format } : {}),
      type: "upload",
    };

    const uploadStream = cloudinary.uploader.upload_stream(
      options,
      (error, result) => {
        if (error) return reject(error);
        if (result?.secure_url) return resolve(result.secure_url);
        return reject(new Error("Cloudinary upload returned no URL"));
      }
    );
    uploadStream.end(fileBuffer);
  });
}

export async function deleteImageFromCloudinary(imageUrl: string): Promise<boolean> {
  try {
    if (!imageUrl) return false;
    const parts = imageUrl.split('/');
    const filenameWithExt = parts[parts.length - 1];
    const folderPath = parts.slice(parts.indexOf('upload') + 2, parts.length - 1).join('/');
    const filename = filenameWithExt.split('.')[0];
    const publicId = folderPath ? `${folderPath}/${filename}` : filename;
    const resource_type = imageUrl.includes('/raw/upload/') ? 'raw' : 'image';

    await cloudinary.uploader.destroy(publicId, { resource_type });
    return true;
  } catch (error) {
    console.error("Cloudinary deletion error:", error);
    return false;
  }
}
