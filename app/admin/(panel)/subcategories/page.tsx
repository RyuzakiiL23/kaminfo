import { EntityList } from "@/components/admin/list/entity-list";
import { saveSubcategory, deleteSubcategory } from "@/actions/subcategories";
import { requireAdmin } from "@/lib/auth/require-admin";
import { getSubcategoriesPage } from "@/lib/queries/subcategories";
import { getCategoryOptions } from "@/lib/queries/categories";
import { firstParam, parsePage } from "@/lib/admin/pagination";
import { imageUrl } from "@/lib/storage/image-url";
import type { EntityRow } from "@/lib/admin/types";

export const instant = false;

type PageProps = {
  searchParams: Promise<{ q?: string | string[]; page?: string | string[] }>;
};

export default async function SubcategoriesPage({ searchParams }: PageProps) {
  await requireAdmin();

  const params = await searchParams;
  const q = (firstParam(params.q) ?? "").trim();

  const [{ subcategories, total, totalPages, page }, categories] = await Promise.all([
    getSubcategoriesPage({ q, page: parsePage(params.page) }),
    getCategoryOptions(),
  ]);

  const rows: EntityRow[] = subcategories.map((subcategory) => ({
    id: subcategory.id,
    name: subcategory.name,
    description: subcategory.description,
    image1: imageUrl(subcategory.image1),
    image2: subcategory.image2 ? imageUrl(subcategory.image2) : null,
    productCount: subcategory._count.products,
    extra: subcategory.category.name,
    parentId: subcategory.categoryId,
  }));

  return (
    <EntityList
      title="Subcategories"
      description="Manage the subcategories inside each category."
      entityLabel="subcategory"
      basePath="/admin/subcategories"
      extraColumn="Category"
      parentOptions={categories}
      parentLabel="Category"
      rows={rows}
      total={total}
      page={page}
      totalPages={totalPages}
      q={q}
      saveAction={saveSubcategory}
      deleteAction={deleteSubcategory}
    />
  );
}