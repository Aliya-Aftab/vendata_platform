import { fileTypeFromBuffer } from "file-type";
import sharp from "sharp";

export async function downloadAndInspectImage(url: string) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 2000);

  try {
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) throw new Error(`Download failed with status: ${res.status}`);

    const createArrayBuffer = await res.arrayBuffer();
    const buffer = Buffer.from(createArrayBuffer);

    // Standardize max bytes for digital products (10MB)
    const MAX_BYTES = 10 * 1024 * 1024; 

    if (buffer.length > MAX_BYTES) {
      throw new Error("Asset exceeds the 10MB size limit.");
    }

    const extractFileType = await fileTypeFromBuffer(buffer);
    if (!extractFileType) throw new Error("Unable to determine file format.");
    if (!extractFileType.mime.startsWith("image/"))
      throw new Error("Invalid file type: Must be an image asset.");

    const meta = await sharp(buffer).metadata();
    const width = meta.width ?? 0;
    const height = meta.height ?? 0;

    const fileName = `vendata_asset_${Date.now()}.${extractFileType.ext}`;

    return {
      buffer,
      contentType: extractFileType.mime,
      sizeBytes: buffer.length,
      width,
      height,
      fileName,
      fileNameNoExt: fileName.replace(/\.[^.]+$/, ""),
    };
  } catch (e) {
    console.error(`[Vendata Core] Error downloading remote asset from ${url}:`, e);
    throw e;
  } finally {
    clearTimeout(timer);
  }
}