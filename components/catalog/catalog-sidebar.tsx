import { MdTune } from "react-icons/md";
import { Card } from "@/components/ui/card";
import { CatalogFilters } from "@/components/catalog/catalog-filters";
import { catalogHref, type CatalogParams } from "@/lib/store/catalog";
import type { CatalogFilterOptions } from "@/lib/store/types";

type CatalogSidebarProps = {
  params: CatalogParams;
  options: CatalogFilterOptions;
};

export function CatalogSidebar({ params, options }: CatalogSidebarProps) {
  return (
    <Card className="sticky top-28 hidden max-h-[calc(100vh-8rem)] gap-4 overflow-y-auto p-5 lg:flex">
      <h2 className="flex items-center gap-2 font-semibold">
        <MdTune className="size-5 text-primary" aria-hidden />
        Filters
      </h2>
      <CatalogFilters
        key={catalogHref(params)}
        idPrefix="desktop"
        params={params}
        options={options}
      />
    </Card>
  );
}