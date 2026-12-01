import { EntityList } from "@/components/admin/list/entity-list";
import { saveBrand, deleteBrand } from "@/actions/brands";
import { requireAdmin } from "@/lib/auth/require-admin";
import { getBrandsPage } from "@/lib/queries/brands";
import { firstParam, parsePage } from "@/lib/admin/pagination";
import { imageUrl } from "@/lib/storage/image-url";
import type { EntityRow } from "@/lib/admin/types";

export const instant = false;

type BrandsPageProps = {
  searchParams: Promise<{ q?: string | string[]; page?: string | string[] }>;
};

export default async function BrandsPage({ searchParams }: BrandsPageProps) {
  await requireAdmin();

  const params = await searchParams;
  const q = (firstParam(params.q) ?? "").trim();

  const { brands, total, totalPages, page } = await getBrandsPage({
    q,
    page: parsePage(params.page),
  });

  const rows: EntityRow[] = brands.map((brand) => ({
    id: brand.id,
    name: brand.name,
    description: brand.description,
    image1: imageUrl(brand.image1),
    image2: brand.image2 ? imageUrl(brand.image2) : null,
    productCount: brand._count.products,
  }));

  return (
    <EntityList
      title="Brands"
      description="Manage the brands you sell."
      entityLabel="brand"
      basePath="/admin/brands"
      rows={rows}
      total={total}
      page={page}
      totalPages={totalPages}
      q={q}
      saveAction={saveBrand}
      deleteAction={deleteBrand}
    />
  );
}