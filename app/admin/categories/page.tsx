import { EntityList } from "@/components/admin/list/entity-list";

export default function CategoriesPage() {
  return (
    <EntityList
      title="Categories"
      description="Manage the main product categories."
      entityLabel="category"
    />
  );
}