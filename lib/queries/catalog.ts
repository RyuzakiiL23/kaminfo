import type { Prisma } from "@/generated/prisma/client";
import { prisma } from "@/lib/prisma";
import { productCardInclude, toStoreProduct } from "@/lib/queries/store";
import { STORE_PAGE_SIZE, type CatalogParams, type SortKey } from "@/lib/store/catalog";
import type { CatalogFilterOptions } from "@/lib/store/types";

function buildWhere(params: CatalogParams): Prisma.ProductWhereInput {
  const words = params.q.split(/\s+/).filter(Boolean).slice(0, 5);

  const and: Prisma.ProductWhereInput[] = words.map((word) => ({
    OR: [
      { name: { contains: word } },
      { sku: { contains: word } },
      { ram: { contains: word } },
      { cpu: { contains: word } },
      { storage: { contains: word } },
      { brand: { name: { contains: word } } },
    ],
  }));

  if (params.category) and.push({ categories: { some: { id: params.category } } });
  if (params.subcategory) and.push({ subcategories: { some: { id: params.subcategory } } });
  if (params.brand) and.push({ brandId: params.brand });
  if (params.promotion) {
    and.push({
      promotions: {
        some: { promotionId: params.promotion, promotion: { isActive: true } },
      },
    });
  }
  if (params.offers) {
    and.push({ promotions: { some: { promotion: { isActive: true } } } });
  }
  if (params.inStock) and.push({ quantity: { gt: 0 } });
  if (params.min !== null) and.push({ price: { gte: params.min } });
  if (params.max !== null) and.push({ price: { lte: params.max } });

  return { AND: and };
}

function buildOrderBy(sort: SortKey): Prisma.ProductOrderByWithRelationInput[] {
  if (sort === "price-asc") return [{ price: "asc" }, { id: "asc" }];
  if (sort === "price-desc") return [{ price: "desc" }, { id: "asc" }];
  if (sort === "name") return [{ name: "asc" }, { id: "asc" }];
  return [{ createdAt: "desc" }, { id: "desc" }];
}

export async function getCatalogPage(params: CatalogParams) {
  const where = buildWhere(params);

  const total = await prisma.product.count({ where });
  const totalPages = Math.max(1, Math.ceil(total / STORE_PAGE_SIZE));
  const page = Math.min(params.page, totalPages);

  const products = await prisma.product.findMany({
    where,
    orderBy: buildOrderBy(params.sort),
    skip: (page - 1) * STORE_PAGE_SIZE,
    take: STORE_PAGE_SIZE,
    include: productCardInclude,
  });

  return { products: products.map(toStoreProduct), total, totalPages, page };
}

export async function getCatalogFilterOptions(): Promise<CatalogFilterOptions> {
  const [categories, subcategories, brands, promotions] = await Promise.all([
    prisma.category.findMany({
      orderBy: { name: "asc" },
      select: { id: true, name: true, description: true },
    }),
    prisma.subcategory.findMany({
      orderBy: [{ category: { name: "asc" } }, { name: "asc" }],
      select: { id: true, name: true, category: { select: { name: true } } },
    }),
    prisma.brand.findMany({
      orderBy: { name: "asc" },
      select: { id: true, name: true, description: true },
    }),
    prisma.promotion.findMany({
      where: { isActive: true },
      orderBy: { name: "asc" },
      select: { id: true, name: true, description: true },
    }),
  ]);

  const groups = new Map<string, { id: number; name: string }[]>();
  for (const subcategory of subcategories) {
    const list = groups.get(subcategory.category.name) ?? [];
    list.push({ id: subcategory.id, name: subcategory.name });
    groups.set(subcategory.category.name, list);
  }

  return {
    categories,
    subcategoryGroups: [...groups].map(([label, items]) => ({ label, items })),
    brands,
    promotions,
  };
}