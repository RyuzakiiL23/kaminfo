import { prisma } from "@/lib/prisma";
import { PAGE_SIZE } from "@/lib/admin/pagination";

export async function getPromotionsPage({ q, page }: { q: string; page: number }) {
  const where = q ? { name: { contains: q } } : {};

  const total = await prisma.promotion.count({ where });
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);

  const promotions = await prisma.promotion.findMany({
    where,
    orderBy: { createdAt: "desc" },
    skip: (safePage - 1) * PAGE_SIZE,
    take: PAGE_SIZE,
    include: { _count: { select: { products: true } } },
  });

  return { promotions, total, totalPages, page: safePage };
}