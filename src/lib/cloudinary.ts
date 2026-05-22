import { v2 as cloudinary } from 'cloudinary';

cloudinary.config({
  cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export async function uploadImageToCloudinary(fileBuffer: Buffer, folder: string = "kanpur-architects"): Promise<string> {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      { folder },
      (error, result) => {
        if (error) return reject(error);
        if (result) return resolve(result.secure_url);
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

    await cloudinary.uploader.destroy(publicId);
    return true;
  } catch (error) {
    console.error("Cloudinary deletion error:", error);
    return false;
  }
}
