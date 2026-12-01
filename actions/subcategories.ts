"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth/require-admin";
import { entitySchema } from "@/lib/validation/entity";
import { prepareImages } from "@/lib/admin/entity-images";
import { isUniqueError, parseId } from "@/lib/admin/form-helpers";
import { ImageError, deleteImages } from "@/lib/storage/uploads";
import type { ActionResult } from "@/lib/admin/types";

export async function saveSubcategory(formData: FormData): Promise<ActionResult> {
  await requireAdmin();

  const parsed = entitySchema.safeParse({
    name: String(formData.get("name") ?? ""),
    description: String(formData.get("description") ?? ""),
  });
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  const categoryId = parseId(formData.get("categoryId"));
  if (!categoryId) return { error: "Choose a category." };

  const category = await prisma.category.findUnique({
    where: { id: categoryId },
    select: { id: true },
  });
  if (!category) return { error: "This category no longer exists." };

  const rawId = formData.get("id");
  const id = rawId === null ? null : parseId(rawId);
  if (rawId !== null && id === null) return { error: "Invalid request." };

  const existing = id ? await prisma.subcategory.findUnique({ where: { id } }) : null;
  if (id && !existing) return { error: "This subcategory no longer exists." };

  let images;
  try {
    images = await prepareImages("subcategories", formData, existing);
  } catch (error) {
    if (error instanceof ImageError) return { error: error.message };
    throw error;
  }

  const data = {
    ...parsed.data,
    categoryId,
    image1: images.image1,
    image2: images.image2,
  };

  try {
    if (id) await prisma.subcategory.update({ where: { id }, data });
    else await prisma.subcategory.create({ data });
  } catch (error) {
    await deleteImages(images.saved);
    if (isUniqueError(error)) {
      return { error: "This category already has a subcategory with this name." };
    }
    throw error;
  }

  await deleteImages(images.obsolete);
  revalidatePath("/admin/subcategories");
  return {};
}

export async function deleteSubcategory(id: number): Promise<ActionResult> {
  await requireAdmin();

  if (!Number.isInteger(id) || id <= 0) return { error: "Invalid subcategory." };

  const subcategory = await prisma.subcategory.findUnique({ where: { id } });
  if (!subcategory) return {};

  await prisma.subcategory.delete({ where: { id } });
  await deleteImages([subcategory.image1, subcategory.image2]);

  revalidatePath("/admin/subcategories");
  return {};
}