import { EntityList } from "@/components/admin/list/entity-list";
import { saveCategory, deleteCategory } from "@/actions/categories";
import { requireAdmin } from "@/lib/auth/require-admin";
import { getCategoriesPage } from "@/lib/queries/categories";
import { firstParam, parsePage } from "@/lib/admin/pagination";
import { imageUrl } from "@/lib/storage/image-url";
import type { EntityRow } from "@/lib/admin/types";

export const instant = false;

type PageProps = {
  searchParams: Promise<{ q?: string | string[]; page?: string | string[] }>;
};

export default async function CategoriesPage({ searchParams }: PageProps) {
  await requireAdmin();

  const params = await searchParams;
  const q = (firstParam(params.q) ?? "").trim();

  const { categories, total, totalPages, page } = await getCategoriesPage({
    q,
    page: parsePage(params.page),
  });

  const rows: EntityRow[] = categories.map((category) => ({
    id: category.id,
    name: category.name,
    description: category.description,
    image1: imageUrl(category.image1),
    image2: category.image2 ? imageUrl(category.image2) : null,
    productCount: category._count.products,
  }));

  return (
    <EntityList
      title="Categories"
      description="Manage the main product categories."
      entityLabel="category"
      basePath="/admin/categories"
      rows={rows}
      total={total}
      page={page}
      totalPages={totalPages}
      q={q}
      saveAction={saveCategory}
      deleteAction={deleteCategory}
    />
  );
}