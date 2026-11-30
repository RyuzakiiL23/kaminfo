import { EntityList } from "@/components/admin/list/entity-list";

export default function BrandsPage() {
  return (
    <EntityList
      title="Brands"
      description="Manage the brands you sell."
      entityLabel="brand"
    />
  );
}