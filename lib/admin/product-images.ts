import { ImageError, deleteImages, saveImage } from "@/lib/storage/uploads";
import { getFile } from "@/lib/admin/form-helpers";

const MAX_IMAGES = 6;

type ExistingImage = { id: number; path: string; position: number };

export async function prepareProductImages(
  formData: FormData,
  existing: ExistingImage[]
) {
  const saved: string[] = []; // new files: delete them if the database write fails
  const obsolete: string[] = []; // replaced or removed files: delete after success
  const deleteIds: number[] = []; // image rows to remove
  const toCreate: { path: string; position: number }[] = [];

  try {
    for (let slot = 1; slot <= MAX_IMAGES; slot++) {
      const position = slot - 1;
      const current = existing.find((image) => image.position === position);
      const file = getFile(formData, `image${slot}`);
      const removed = formData.get(`remove${slot}`) === "1";

      if (file) {
        const path = await saveImage("products", file);
        saved.push(path);
        toCreate.push({ path, position });
        if (current) {
          deleteIds.push(current.id);
          obsolete.push(current.path);
        }
      } else if (removed && current) {
        deleteIds.push(current.id);
        obsolete.push(current.path);
      }
    }

    const currentCover = existing.find((image) => image.position === 0);
    const keepsCover = currentCover && !deleteIds.includes(currentCover.id);
    const addsCover = toCreate.some((image) => image.position === 0);
    if (!keepsCover && !addsCover) {
      throw new ImageError("The cover image is required.");
    }

    return { saved, obsolete, deleteIds, toCreate };
  } catch (error) {
    await deleteImages(saved);
    throw error;
  }
}