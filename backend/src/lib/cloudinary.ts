import { v2 as cloudinary } from "cloudinary";

if (!process.env.CLOUDINARY_CLOUD_NAME || !process.env.CLOUDINARY_API_KEY || !process.env.CLOUDINARY_API_SECRET) {
  console.warn("[Vendata Core] Cloudinary environment variables are missing. Image uploads will fail.");
} else {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
  });
}

export function uploadImageBufferToCloudinary(input: {
  buffer: Buffer;
  folder: string;
  fileNameNoExt: string;
}) {
  return new Promise<{ publicId: string; secureUrl: string }>(
    (resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        {
          folder: input.folder,
          public_id: input.fileNameNoExt,
          resource_type: "image",
        },
        (err, result) => {
          if (err || !result) {
            console.error("[Vendata Storage] Cloudinary upload failed:", err);
            return reject(err || new Error("Asset upload to cloud storage failed."));
          }

          resolve({
            publicId: result.public_id,
            secureUrl: result.secure_url,
          });
        }
      );

      stream.end(input.buffer);
    }
  );
}