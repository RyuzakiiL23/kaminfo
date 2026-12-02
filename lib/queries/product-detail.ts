import { prisma } from "@/lib/prisma";
import { getFinalPrice } from "@/lib/pricing";
import { imageUrl } from "@/lib/storage/image-url";
import { productCardInclude, toStoreProduct } from "@/lib/queries/store";
import type { ProductDetail } from "@/lib/store/types";

export async function getProductDetail(id: number): Promise<ProductDetail | null> {
  const product = await prisma.product.findUnique({
    where: { id },
    include: {
      brand: { select: { id: true, name: true } },
      categories: { select: { id: true, name: true }, orderBy: { name: "asc" } },
      subcategories: { select: { id: true, name: true }, orderBy: { name: "asc" } },
      images: { orderBy: { position: "asc" }, select: { path: true } },
      promotions: {
        where: { promotion: { isActive: true } },
        select: { discount: true, promotion: { select: { name: true } } },
      },
    },
  });
  if (!product) return null;

  const best = product.promotions.reduce<(typeof product.promotions)[number] | null>(
    (top, link) => (!top || link.discount > top.discount ? link : top),
    null
  );

  return {
    id: product.id,
    name: product.name,
    description: product.description,
    sku: product.sku,
    brand: product.brand,
    ram: product.ram,
    cpu: product.cpu,
    storage: product.storage,
    price: product.price,
    finalPrice: getFinalPrice(
      product.price,
      product.promotions.map((link) => link.discount)
    ),
    quantity: product.quantity,
    promotionName: best?.promotion.name ?? null,
    images: product.images.map((image) => imageUrl(image.path)),
    categories: product.categories,
    subcategories: product.subcategories,
  };
}

// Products that share a category or subcategory with this one.
export async function getSimilarProducts(
  id: number,
  categoryIds: number[],
  subcategoryIds: number[]
) {
  const related =
    categoryIds.length > 0 || subcategoryIds.length > 0
      ? {
          OR: [
            { categories: { some: { id: { in: categoryIds } } } },
            { subcategories: { some: { id: { in: subcategoryIds } } } },
          ],
        }
      : {};

  const products = await prisma.product.findMany({
    where: { id: { not: id }, ...related },
    orderBy: { createdAt: "desc" },
    take: 4,
    include: productCardInclude,
  });

  return products.map(toStoreProduct);
}