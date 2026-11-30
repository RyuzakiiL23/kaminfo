import { EntityList } from "@/components/admin/list/entity-list";

export default function PromotionsPage() {
  return (
    <EntityList
      title="Promotions"
      description="Manage sales campaigns and special offers."
      entityLabel="promotion"
    />
  );
}