"use client";

import { useState } from "react";
import { MdAdd, MdSearch, MdChevronLeft, MdChevronRight } from "react-icons/md";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { PageHeader } from "@/components/admin/page-header";
import { EntityTable } from "@/components/admin/list/entity-table";
import { EntityFormSheet } from "@/components/admin/forms/entity-form-sheet";

type EntityListProps = {
  title: string;
  description: string;
  entityLabel: string;
  extraColumn?: string;
  filterPlaceholder?: string;
  parentCategory?: boolean;
};

export function EntityList({
  title,
  description,
  entityLabel,
  extraColumn,
  filterPlaceholder,
  parentCategory = false,
}: EntityListProps) {
  const [sheetOpen, setSheetOpen] = useState(false);
  const [mode, setMode] = useState<"add" | "edit">("add");

  function openSheet(nextMode: "add" | "edit") {
    setMode(nextMode);
    setSheetOpen(true);
  }

  return (
    <>
      <PageHeader title={title} description={description}>
        <Button onClick={() => openSheet("add")}>
          <MdAdd className="size-5" aria-hidden />
          Add {entityLabel}
        </Button>
      </PageHeader>

      <Card className="gap-0 p-0">
        {/* Toolbar */}
        <div className="flex flex-col gap-3 border-b p-4 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <MdSearch
              className="pointer-events-none absolute start-3 top-1/2 size-5 -translate-y-1/2 text-muted-foreground"
              aria-hidden
            />
            <Input
              type="search"
              placeholder={`Search ${title.toLowerCase()}...`}
              aria-label={`Search ${title.toLowerCase()}`}
              className="ps-10"
            />
          </div>

          {filterPlaceholder && (
            <Select>
              <SelectTrigger className="w-full sm:w-52" aria-label={filterPlaceholder}>
                <SelectValue placeholder={filterPlaceholder} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="one">Option one</SelectItem>
                <SelectItem value="two">Option two</SelectItem>
                <SelectItem value="three">Option three</SelectItem>
              </SelectContent>
            </Select>
          )}
        </div>

        <EntityTable
          entityLabel={entityLabel}
          extraColumn={extraColumn}
          onEdit={() => openSheet("edit")}
        />

        {/* Footer */}
        <div className="flex items-center justify-between gap-3 border-t p-4">
          <p className="text-sm text-muted-foreground">
            Showing <span className="font-semibold text-foreground">1–6</span> of{" "}
            <span className="font-semibold text-foreground">00</span>
          </p>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="icon" aria-label="Previous page" disabled>
              <MdChevronLeft className="size-5" aria-hidden />
            </Button>
            <Button variant="outline" size="icon" aria-label="Next page">
              <MdChevronRight className="size-5" aria-hidden />
            </Button>
          </div>
        </div>
      </Card>

      <EntityFormSheet
        open={sheetOpen}
        onOpenChange={setSheetOpen}
        mode={mode}
        entityLabel={entityLabel}
        withParentCategory={parentCategory}
      />
    </>
  );
}