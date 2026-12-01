"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth/require-admin";
import { productSchema } from "@/lib/validation/product";
import { prepareProductImages } from "@/lib/admin/product-images";
import {
  isUniqueError,
  parseId,
  parseIds,
  parseWholeNumber,
} from "@/lib/admin/form-helpers";
import { ImageError, deleteImages } from "@/lib/storage/uploads";
import type { ActionResult } from "@/lib/admin/types";

function revalidateAdminPages() {
  for (const path of [
    "/admin/products",
    "/admin/categories",
    "/admin/subcategories",
    "/admin/brands",
    "/admin/promotions",
  ]) {
    revalidatePath(path);
  }
}

export async function saveProduct(formData: FormData): Promise<ActionResult> {
  await requireAdmin();

  const parsed = productSchema.safeParse({
    name: String(formData.get("name") ?? ""),
    description: String(formData.get("description") ?? ""),
    sku: String(formData.get("sku") ?? ""),
    ram: String(formData.get("ram") ?? ""),
    cpu: String(formData.get("cpu") ?? ""),
    storage: String(formData.get("storage") ?? ""),
  });
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  const price = parseWholeNumber(formData.get("price"));
  if (price === null || price < 1) {
    return { error: "Enter a price of at least 1 DH, in whole numbers." };
  }

  const quantity = parseWholeNumber(formData.get("quantity"));
  if (quantity === null) {
    return { error: "Enter the quantity in stock (0 or more, whole numbers)." };
  }

  const rawId = formData.get("id");
  const id = rawId === null ? null : parseId(rawId);
  if (rawId !== null && id === null) return { error: "Invalid request." };

  const existing = id
    ? await prisma.product.findUnique({ where: { id }, include: { images: true } })
    : null;
  if (id && !existing) return { error: "This product no longer exists." };

  // Relations: check that everything selected still exists.
  const rawBrand = String(formData.get("brandId") ?? "");
  const brandId = rawBrand === "" ? null : parseId(rawBrand);
  if (rawBrand !== "" && brandId === null) return { error: "Invalid brand." };
  if (brandId) {
    const brand = await prisma.brand.findUnique({
      where: { id: brandId },
      select: { id: true },
    });
    if (!brand) return { error: "This brand no longer exists." };
  }

  const categoryIds = parseIds(formData.getAll("categoryIds"));
  const subcategoryIds = parseIds(formData.getAll("subcategoryIds"));
  const promotionIds = parseIds(formData.getAll("promotionIds"));

  const [categoryCount, subcategoryCount, promotions] = await Promise.all([
    prisma.category.count({ where: { id: { in: categoryIds } } }),
    prisma.subcategory.count({ where: { id: { in: subcategoryIds } } }),
    prisma.promotion.findMany({
      where: { id: { in: promotionIds } },
      select: { id: true, name: true },
    }),
  ]);
  if (categoryCount !== categoryIds.length) {
    return { error: "A selected category no longer exists." };
  }
  if (subcategoryCount !== subcategoryIds.length) {
    return { error: "A selected subcategory no longer exists." };
  }
  if (promotions.length !== promotionIds.length) {
    return { error: "A selected promotion no longer exists." };
  }

  // One flat discount (in DH) per ticked promotion.
  const links: { promotionId: number; discount: number }[] = [];
  for (const promotion of promotions) {
    const discount = parseWholeNumber(formData.get(`discount-${promotion.id}`));
    if (discount === null || discount < 1) {
      return { error: `Enter a discount of at least 1 DH for "${promotion.name}".` };
    }
    if (discount >= price) {
      return {
        error: `The discount for "${promotion.name}" must be lower than the price (${price} DH).`,
      };
    }
    links.push({ promotionId: promotion.id, discount });
  }

  let images;
  try {
    images = await prepareProductImages(formData, existing?.images ?? []);
  } catch (error) {
    if (error instanceof ImageError) return { error: error.message };
    throw error;
  }

  const fields = { ...parsed.data, price, quantity, brandId };

  try {
    if (id) {
      await prisma.$transaction([
        prisma.productPromotion.deleteMany({ where: { productId: id } }),
        prisma.productImage.deleteMany({ where: { id: { in: images.deleteIds } } }),
        prisma.product.update({
          where: { id },
          data: {
            ...fields,
            categories: { set: categoryIds.map((categoryId) => ({ id: categoryId })) },
            subcategories: {
              set: subcategoryIds.map((subcategoryId) => ({ id: subcategoryId })),
            },
            promotions: { create: links },
            images: { create: images.toCreate },
          },
        }),
      ]);
    } else {
      await prisma.product.create({
        data: {
          ...fields,
          categories: {
            connect: categoryIds.map((categoryId) => ({ id: categoryId })),
          },
          subcategories: {
            connect: subcategoryIds.map((subcategoryId) => ({ id: subcategoryId })),
          },
          promotions: { create: links },
          images: { create: images.toCreate },
        },
      });
    }
  } catch (error) {
    await deleteImages(images.saved);
    if (isUniqueError(error)) {
      return { error: "This SKU is already used by another product." };
    }
    throw error;
  }

  await deleteImages(images.obsolete);
  revalidateAdminPages();
  return {};
}

export async function deleteProduct(id: number): Promise<ActionResult> {
  await requireAdmin();

  if (!Number.isInteger(id) || id <= 0) return { error: "Invalid product." };

  const product = await prisma.product.findUnique({
    where: { id },
    include: { images: true },
  });
  if (!product) return {};

  // The schema removes the image rows and the promotion links with it.
  await prisma.product.delete({ where: { id } });
  await deleteImages(product.images.map((image) => image.path));

  revalidateAdminPages();
  return {};
}