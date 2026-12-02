import type { Prisma } from "@/generated/prisma/client";
import { prisma } from "@/lib/prisma";
import { getFinalPrice } from "@/lib/pricing";
import { imageUrl } from "@/lib/storage/image-url";
import type { StoreProduct } from "@/lib/store/types";

// Everything a product card needs. Only ACTIVE promotions count.
export const productCardInclude = {
  brand: { select: { name: true } },
  images: { orderBy: { position: "asc" }, take: 1, select: { path: true } },
  promotions: {
    where: { promotion: { isActive: true } },
    select: { discount: true },
  },
} satisfies Prisma.ProductInclude;

type CardProduct = Prisma.ProductGetPayload<{ include: typeof productCardInclude }>;

export function toStoreProduct(product: CardProduct): StoreProduct {
  return {
    id: product.id,
    name: product.name,
    brand: product.brand?.name ?? null,
    specs: [product.ram, product.cpu, product.storage].filter(Boolean).join(" • "),
    image: product.images[0] ? imageUrl(product.images[0].path) : null,
    price: product.price,
    finalPrice: getFinalPrice(
      product.price,
      product.promotions.map((link) => link.discount)
    ),
    quantity: product.quantity,
  };
}

export async function getNavCategories() {
  return prisma.category.findMany({
    orderBy: { name: "asc" },
    take: 8,
    select: { id: true, name: true },
  });
}

export async function getHomeData() {
  const onSaleWhere = {
    promotions: { some: { promotion: { isActive: true } } },
  } satisfies Prisma.ProductWhereInput;

  const [categories, promotions, brands, newest, onSale] = await Promise.all([
    prisma.category.findMany({
      orderBy: { name: "asc" },
      take: 8,
      select: {
        id: true,
        name: true,
        image1: true,
        _count: { select: { products: true } },
      },
    }),
    prisma.promotion.findMany({
      where: { isActive: true },
      orderBy: { createdAt: "desc" },
      take: 4,
      select: { id: true, name: true, description: true, image1: true },
    }),
    prisma.brand.findMany({
      orderBy: { name: "asc" },
      take: 12,
      select: { id: true, name: true, image1: true },
    }),
    prisma.product.findMany({
      orderBy: { createdAt: "desc" },
      take: 8,
      include: productCardInclude,
    }),
    prisma.product.findMany({
      where: onSaleWhere,
      orderBy: { createdAt: "desc" },
      take: 4,
      include: productCardInclude,
    }),
  ]);

  return {
    categories: categories.map((category) => ({
      id: category.id,
      name: category.name,
      image: imageUrl(category.image1),
      productCount: category._count.products,
    })),
    promotions: promotions.map((promotion) => ({
      id: promotion.id,
      name: promotion.name,
      description: promotion.description,
      image: imageUrl(promotion.image1),
    })),
    brands: brands.map((brand) => ({
      id: brand.id,
      name: brand.name,
      image: imageUrl(brand.image1),
    })),
    newest: newest.map(toStoreProduct),
    onSale: onSale.map(toStoreProduct),
  };
}

export async function getProductsByIds(ids: number[]) {
  if (ids.length === 0) return [];
  const products = await prisma.product.findMany({
    where: { id: { in: ids } },
    include: productCardInclude,
  });
  return products.map(toStoreProduct);
}