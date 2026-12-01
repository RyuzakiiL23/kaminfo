import { prisma } from "@/lib/prisma";
import { PAGE_SIZE } from "@/lib/admin/pagination";

export async function getSubcategoriesPage({ q, page }: { q: string; page: number }) {
  const where = q
    ? {
        OR: [
          { name: { contains: q } },
          { category: { name: { contains: q } } },
        ],
      }
    : {};

  const total = await prisma.subcategory.count({ where });
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);

  const subcategories = await prisma.subcategory.findMany({
    where,
    orderBy: [{ category: { name: "asc" } }, { name: "asc" }],
    skip: (safePage - 1) * PAGE_SIZE,
    take: PAGE_SIZE,
    include: {
      category: { select: { name: true } },
      _count: { select: { products: true } },
    },
  });

  return { subcategories, total, totalPages, page: safePage };
}