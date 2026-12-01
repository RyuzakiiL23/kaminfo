import { randomUUID } from "node:crypto";
import { mkdir, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

export const UPLOAD_FOLDERS = [
  "categories",
  "subcategories",
  "brands",
  "promotions",
  "products",
] as const;

export type UploadFolder = (typeof UPLOAD_FOLDERS)[number];

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB
const MAX_DIMENSION = 1600;
const ALLOWED_FORMATS = ["jpeg", "png", "webp"];

// Errors with a message that is safe to show to the admin.
export class ImageError extends Error {}

export function getUploadsRoot() {
  const dir = process.env.UPLOADS_DIR;
  if (!dir) throw new Error("UPLOADS_DIR is not set in .env");
  return path.resolve(dir);
}

// Turns "products/abc.webp" into an absolute path.
// Returns null if the result would fall outside the uploads folder.
export function resolveUploadPath(relativePath: string) {
  const root = getUploadsRoot();
  const fullPath = path.resolve(root, relativePath);
  return fullPath.startsWith(root + path.sep) ? fullPath : null;
}

export async function saveImage(folder: UploadFolder, file: File) {
  if (!UPLOAD_FOLDERS.includes(folder)) throw new Error("Unknown upload folder.");
  if (file.size === 0) throw new ImageError("The file is empty.");
  if (file.size > MAX_FILE_SIZE) throw new ImageError("Each image must be 5 MB or smaller.");

  const input = Buffer.from(await file.arrayBuffer());
  let output: Buffer;

  try {
    const image = sharp(input, { limitInputPixels: 40_000_000 });
    const { format } = await image.metadata();

    if (!format || !ALLOWED_FORMATS.includes(format)) {
      throw new ImageError("Use a JPG, PNG or WebP image.");
    }

    output = await image
      .rotate()
      .resize({
        width: MAX_DIMENSION,
        height: MAX_DIMENSION,
        fit: "inside",
        withoutEnlargement: true,
      })
      .webp({ quality: 82 })
      .toBuffer();
  } catch (error) {
    if (error instanceof ImageError) throw error;
    throw new ImageError("This file is not a valid image.");
  }

  const relativePath = `${folder}/${randomUUID()}.webp`;
  const fullPath = resolveUploadPath(relativePath);
  if (!fullPath) throw new Error("Invalid upload path.");

  await mkdir(path.dirname(fullPath), { recursive: true });
  await writeFile(fullPath, output);

  return relativePath;
}

// Saves several images. If one fails, the ones already saved are removed.
export async function saveImages(folder: UploadFolder, files: File[]) {
  const saved: string[] = [];
  try {
    for (const file of files) saved.push(await saveImage(folder, file));
    return saved;
  } catch (error) {
    await deleteImages(saved);
    throw error;
  }
}

export async function deleteImage(relativePath?: string | null) {
  if (!relativePath) return;
  const fullPath = resolveUploadPath(relativePath);
  if (!fullPath) return;

  try {
    await unlink(fullPath);
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
  }
}

export async function deleteImages(paths: (string | null | undefined)[]) {
  await Promise.all(paths.map((p) => deleteImage(p)));
}