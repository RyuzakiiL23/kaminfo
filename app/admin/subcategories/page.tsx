import { EntityList } from "@/components/admin/list/entity-list";

export default function SubcategoriesPage() {
  return (
    <EntityList
      title="Subcategories"
      description="Manage the subcategories inside each category."
      entityLabel="subcategory"
      extraColumn="Category"
      filterPlaceholder="All categories"
      parentCategory
    />
  );
}