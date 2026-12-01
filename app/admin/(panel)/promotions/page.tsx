import { EntityList } from "@/components/admin/list/entity-list";
import { savePromotion, deletePromotion } from "@/actions/promotions";
import { requireAdmin } from "@/lib/auth/require-admin";
import { getPromotionsPage } from "@/lib/queries/promotions";
import { firstParam, parsePage } from "@/lib/admin/pagination";
import { imageUrl } from "@/lib/storage/image-url";
import type { EntityRow } from "@/lib/admin/types";

export const instant = false;

type PageProps = {
  searchParams: Promise<{ q?: string | string[]; page?: string | string[] }>;
};

export default async function PromotionsPage({ searchParams }: PageProps) {
  await requireAdmin();

  const params = await searchParams;
  const q = (firstParam(params.q) ?? "").trim();

  const { promotions, total, totalPages, page } = await getPromotionsPage({
    q,
    page: parsePage(params.page),
  });

  const rows: EntityRow[] = promotions.map((promotion) => ({
    id: promotion.id,
    name: promotion.name,
    description: promotion.description,
    image1: imageUrl(promotion.image1),
    image2: promotion.image2 ? imageUrl(promotion.image2) : null,
    productCount: promotion._count.products,
    extra: promotion.isActive ? "Active" : "Inactive",
    active: promotion.isActive,
  }));

  return (
    <EntityList
      title="Promotions"
      description="Manage sales campaigns and special offers."
      entityLabel="promotion"
      basePath="/admin/promotions"
      extraColumn="Status"
      withActive
      rows={rows}
      total={total}
      page={page}
      totalPages={totalPages}
      q={q}
      saveAction={savePromotion}
      deleteAction={deletePromotion}
    />
  );
}