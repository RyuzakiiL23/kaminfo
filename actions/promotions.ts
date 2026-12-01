"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth/require-admin";
import { entitySchema } from "@/lib/validation/entity";
import { prepareImages } from "@/lib/admin/entity-images";
import { isUniqueError, parseId } from "@/lib/admin/form-helpers";
import { ImageError, deleteImages } from "@/lib/storage/uploads";
import type { ActionResult } from "@/lib/admin/types";

export async function savePromotion(formData: FormData): Promise<ActionResult> {
  await requireAdmin();

  const parsed = entitySchema.safeParse({
    name: String(formData.get("name") ?? ""),
    description: String(formData.get("description") ?? ""),
  });
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  const isActive = formData.get("isActive") === "on";

  const rawId = formData.get("id");
  const id = rawId === null ? null : parseId(rawId);
  if (rawId !== null && id === null) return { error: "Invalid request." };

  const existing = id ? await prisma.promotion.findUnique({ where: { id } }) : null;
  if (id && !existing) return { error: "This promotion no longer exists." };

  let images;
  try {
    images = await prepareImages("promotions", formData, existing);
  } catch (error) {
    if (error instanceof ImageError) return { error: error.message };
    throw error;
  }

  const data = {
    ...parsed.data,
    isActive,
    image1: images.image1,
    image2: images.image2,
  };

  try {
    if (id) await prisma.promotion.update({ where: { id }, data });
    else await prisma.promotion.create({ data });
  } catch (error) {
    await deleteImages(images.saved);
    if (isUniqueError(error)) {
      return { error: "A promotion with this name already exists." };
    }
    throw error;
  }

  await deleteImages(images.obsolete);
  revalidatePath("/admin/promotions");
  return {};
}

export async function deletePromotion(id: number): Promise<ActionResult> {
  await requireAdmin();

  if (!Number.isInteger(id) || id <= 0) return { error: "Invalid promotion." };

  const promotion = await prisma.promotion.findUnique({ where: { id } });
  if (!promotion) return {};

  await prisma.promotion.delete({ where: { id } });
  await deleteImages([promotion.image1, promotion.image2]);

  revalidatePath("/admin/promotions");
  return {};
}