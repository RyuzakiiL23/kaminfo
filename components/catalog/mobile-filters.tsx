"use client";

import { useState } from "react";
import { MdTune } from "react-icons/md";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { CatalogFilters } from "@/components/catalog/catalog-filters";
import { catalogHref, type CatalogParams } from "@/lib/store/catalog";
import type { CatalogFilterOptions } from "@/lib/store/types";

type MobileFiltersProps = {
  params: CatalogParams;
  options: CatalogFilterOptions;
};

export function MobileFilters({ params, options }: MobileFiltersProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button variant="outline" className="lg:hidden" onClick={() => setOpen(true)}>
        <MdTune className="size-[18px]" aria-hidden />
        Filters
      </Button>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="left" className="flex w-full flex-col gap-0 p-0 sm:max-w-sm">
          <SheetHeader className="border-b">
            <SheetTitle>Filters</SheetTitle>
            <SheetDescription className="sr-only">Filter the products</SheetDescription>
          </SheetHeader>
          <div className="flex-1 overflow-y-auto p-4">
            <CatalogFilters
              key={catalogHref(params)}
              idPrefix="mobile"
              params={params}
              options={options}
              onNavigate={() => setOpen(false)}
            />
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}