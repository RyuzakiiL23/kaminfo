import type { Prisma } from "@/generated/prisma/client";
import { prisma } from "@/lib/prisma";
import { PAGE_SIZE } from "@/lib/admin/pagination";
import { LOW_STOCK_THRESHOLD } from "@/lib/stock";

export type StockFilter = "in" | "low" | "out";

type ProductFilters = {
  q: string;
  categoryId: number | null;
  brandId: number | null;
  stock: StockFilter | null;
  page: number;
};

function stockWhere(stock: StockFilter | null): Prisma.ProductWhereInput {
  if (stock === "out") return { quantity: 0 };
  if (stock === "low") return { quantity: { gt: 0, lte: LOW_STOCK_THRESHOLD } };
  if (stock === "in") return { quantity: { gt: LOW_STOCK_THRESHOLD } };
  return {};
}

export async function getProductsPage(filters: ProductFilters) {
  const where: Prisma.ProductWhereInput = {
    AND: [
      filters.q
        ? {
            OR: [
              { name: { contains: filters.q } },
              { sku: { contains: filters.q } },
            ],
          }
        : {},
      filters.categoryId
        ? { categories: { some: { id: filters.categoryId } } }
        : {},
      filters.brandId ? { brandId: filters.brandId } : {},
      stockWhere(filters.stock),
    ],
  };

  const total = await prisma.product.count({ where });
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const page = Math.min(filters.page, totalPages);

  const products = await prisma.product.findMany({
    where,
    orderBy: { createdAt: "desc" },
    skip: (page - 1) * PAGE_SIZE,
    take: PAGE_SIZE,
    include: {
      brand: { select: { name: true } },
      categories: { select: { name: true }, orderBy: { name: "asc" } },
      subcategories: { select: { name: true }, orderBy: { name: "asc" } },
      images: { orderBy: { position: "asc" }, take: 1, select: { path: true } },
      promotions: {
        select: { discount: true, promotion: { select: { isActive: true } } },
      },
    },
  });

  return { products, total, totalPages, page };
}