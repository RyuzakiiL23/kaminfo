import { prisma } from "@/lib/prisma";
import { PAGE_SIZE } from "@/lib/admin/pagination";

export async function getBrandsPage({ q, page }: { q: string; page: number }) {
  const where = q ? { name: { contains: q } } : {};

  const total = await prisma.brand.count({ where });
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);

  const brands = await prisma.brand.findMany({
    where,
    orderBy: { name: "asc" },
    skip: (safePage - 1) * PAGE_SIZE,
    take: PAGE_SIZE,
    include: { _count: { select: { products: true } } },
  });

  return { brands, total, totalPages, page: safePage };
}