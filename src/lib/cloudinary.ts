import { v2 as cloudinary } from 'cloudinary';

cloudinary.config({
  cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export async function uploadImageToCloudinary(fileBuffer: Buffer, folder: string = "kanpur-architects", fileName?: string): Promise<string> {
  return new Promise((resolve, reject) => {
    let public_id = `doc_${Date.now()}_${Math.random().toString(36).substring(7)}`;
    let format = undefined;
    let resource_type: "image" | "raw" | "auto" = "image";

    if (fileName) {
      format = fileName.split('.').pop()?.toLowerCase();
      // PDFs must be uploaded as "raw" so Cloudinary serves them correctly
      // for inline browser viewing instead of mangling them through the image pipeline
      if (format === 'pdf') {
        resource_type = "raw";
      }
    }

    const options: any = { 
      folder, 
      resource_type,
      public_id,
      ...(format && { format })
    };

    const uploadStream = cloudinary.uploader.upload_stream(
      options,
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
