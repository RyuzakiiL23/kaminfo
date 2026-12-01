"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth/require-admin";
import { entitySchema } from "@/lib/validation/entity";
import { prepareImages } from "@/lib/admin/entity-images";
import { isUniqueError, parseId } from "@/lib/admin/form-helpers";
import { ImageError, deleteImages } from "@/lib/storage/uploads";
import type { ActionResult } from "@/lib/admin/types";

export async function saveBrand(formData: FormData): Promise<ActionResult> {
  await requireAdmin();

  const parsed = entitySchema.safeParse({
    name: String(formData.get("name") ?? ""),
    description: String(formData.get("description") ?? ""),
  });
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  const rawId = formData.get("id");
  const id = rawId === null ? null : parseId(rawId);
  if (rawId !== null && id === null) return { error: "Invalid request." };

  const existing = id ? await prisma.brand.findUnique({ where: { id } }) : null;
  if (id && !existing) return { error: "This brand no longer exists." };

  let images;
  try {
    images = await prepareImages("brands", formData, existing);
  } catch (error) {
    if (error instanceof ImageError) return { error: error.message };
    throw error;
  }

  const data = {
    ...parsed.data,
    image1: images.image1,
    image2: images.image2,
  };

  try {
    if (id) await prisma.brand.update({ where: { id }, data });
    else await prisma.brand.create({ data });
  } catch (error) {
    await deleteImages(images.saved);
    if (isUniqueError(error)) {
      return { error: "A brand with this name already exists." };
    }
    throw error;
  }

  await deleteImages(images.obsolete);
  revalidatePath("/admin/brands");
  return {};
}

export async function deleteBrand(id: number): Promise<ActionResult> {
  await requireAdmin();

  if (!Number.isInteger(id) || id <= 0) return { error: "Invalid brand." };

  const brand = await prisma.brand.findUnique({ where: { id } });
  if (!brand) return {};

  // Products keep existing; their brand is cleared (see the schema).
  await prisma.brand.delete({ where: { id } });
  await deleteImages([brand.image1, brand.image2]);

  revalidatePath("/admin/brands");
  return {};
}