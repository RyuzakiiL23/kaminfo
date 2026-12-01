import { prisma } from "@/lib/prisma";
import { PAGE_SIZE } from "@/lib/admin/pagination";

export async function getCategoriesPage({ q, page }: { q: string; page: number }) {
  const where = q ? { name: { contains: q } } : {};

  const total = await prisma.category.count({ where });
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);

  const categories = await prisma.category.findMany({
    where,
    orderBy: { name: "asc" },
    skip: (safePage - 1) * PAGE_SIZE,
    take: PAGE_SIZE,
    include: { _count: { select: { products: true } } },
  });

  return { categories, total, totalPages, page: safePage };
}

// All categories, for the parent select in the subcategory form.
export async function getCategoryOptions() {
  return prisma.category.findMany({
    orderBy: { name: "asc" },
    select: { id: true, name: true },
  });
}