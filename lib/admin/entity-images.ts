import {
  ImageError,
  deleteImages,
  saveImage,
  type UploadFolder,
} from "@/lib/storage/uploads";
import { getFile } from "@/lib/admin/form-helpers";

type ExistingImages = { image1: string; image2: string | null } | null;

export async function prepareImages(
  folder: UploadFolder,
  formData: FormData,
  existing: ExistingImages
) {
  const saved: string[] = [];
  const obsolete: string[] = [];

  async function apply(slot: 1 | 2, current: string | null) {
    const file = getFile(formData, `image${slot}`);
    if (file) {
      const path = await saveImage(folder, file);
      saved.push(path);
      if (current) obsolete.push(current);
      return path;
    }
    if (formData.get(`remove${slot}`) === "1") {
      if (current) obsolete.push(current);
      return null;
    }
    return current;
  }

  try {
    const image1 = await apply(1, existing?.image1 ?? null);
    const image2 = await apply(2, existing?.image2 ?? null);
    if (!image1) throw new ImageError("The main image is required.");
    return { image1, image2, saved, obsolete };
  } catch (error) {
    await deleteImages(saved);
    throw error;
  }
}