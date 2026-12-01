"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth/require-admin";
import { entitySchema } from "@/lib/validation/entity";
import { prepareImages } from "@/lib/admin/entity-images";
import { isUniqueError, parseId } from "@/lib/admin/form-helpers";
import { ImageError, deleteImages } from "@/lib/storage/uploads";
import type { ActionResult } from "@/lib/admin/types";

export async function saveCategory(formData: FormData): Promise<ActionResult> {
  await requireAdmin();

  const parsed = entitySchema.safeParse({
    name: String(formData.get("name") ?? ""),
    description: String(formData.get("description") ?? ""),
  });
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  const rawId = formData.get("id");
  const id = rawId === null ? null : parseId(rawId);
  if (rawId !== null && id === null) return { error: "Invalid request." };

  const existing = id ? await prisma.category.findUnique({ where: { id } }) : null;
  if (id && !existing) return { error: "This category no longer exists." };

  let images;
  try {
    images = await prepareImages("categories", formData, existing);
  } catch (error) {
    if (error instanceof ImageError) return { error: error.message };
    throw error;
  }

  const data = { ...parsed.data, image1: images.image1, image2: images.image2 };

  try {
    if (id) await prisma.category.update({ where: { id }, data });
    else await prisma.category.create({ data });
  } catch (error) {
    await deleteImages(images.saved);
    if (isUniqueError(error)) {
      return { error: "A category with this name already exists." };
    }
    throw error;
  }

  await deleteImages(images.obsolete);
  revalidatePath("/admin/categories");
  revalidatePath("/admin/subcategories");
  return {};
}

export async function deleteCategory(id: number): Promise<ActionResult> {
  await requireAdmin();

  if (!Number.isInteger(id) || id <= 0) return { error: "Invalid category." };

  const category = await prisma.category.findUnique({ where: { id } });
  if (!category) return {};

  const subcategories = await prisma.subcategory.count({ where: { categoryId: id } });
  if (subcategories > 0) {
    return {
      error: `"${category.name}" still has ${subcategories} subcategor${
        subcategories === 1 ? "y" : "ies"
      }. Delete them or move them to another category first.`,
    };
  }

  await prisma.category.delete({ where: { id } });
  await deleteImages([category.image1, category.image2]);

  revalidatePath("/admin/categories");
  return {};
}