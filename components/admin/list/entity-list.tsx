"use client";

import { useState } from "react";
import Form from "next/form";
import { MdAdd, MdSearch } from "react-icons/md";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { PageHeader } from "@/components/admin/page-header";
import { EntityTable } from "@/components/admin/list/entity-table";
import { PaginationLinks } from "@/components/admin/list/pagination-links";
import { EntityFormSheet } from "@/components/admin/forms/entity-form-sheet";
import type { ActionResult, EntityRow, SelectOption } from "@/lib/admin/types";

type EntityListProps = {
  title: string;
  description: string;
  entityLabel: string;
  basePath: string;
  rows: EntityRow[];
  total: number;
  page: number;
  totalPages: number;
  q: string;
  saveAction: (formData: FormData) => Promise<ActionResult>;
  deleteAction: (id: number) => Promise<ActionResult>;
  extraColumn?: string;
  parentOptions?: SelectOption[];
  parentLabel?: string;
  withActive?: boolean;
};

export function EntityList({
  title,
  description,
  entityLabel,
  basePath,
  rows,
  total,
  page,
  totalPages,
  q,
  saveAction,
  deleteAction,
  extraColumn,
  parentOptions,
  parentLabel,
  withActive,
}: EntityListProps) {
  const [sheetOpen, setSheetOpen] = useState(false);
  const [editing, setEditing] = useState<EntityRow | null>(null);
  const [formKey, setFormKey] = useState(0);
  const [message, setMessage] = useState<string | null>(null);

  function openSheet(row: EntityRow | null) {
    setEditing(row);
    setFormKey((key) => key + 1);
    setSheetOpen(true);
  }

  async function handleDelete(row: EntityRow) {
    setMessage(null);
    const result = await deleteAction(row.id);
    if (result.error) setMessage(result.error);
  }

  return (
    <>
      <PageHeader title={title} description={description}>
        <Button onClick={() => openSheet(null)}>
          <MdAdd className="size-5" aria-hidden />
          Add {entityLabel}
        </Button>
      </PageHeader>

      {message && (
        <p
          role="alert"
          className="rounded-md border border-destructive/40 bg-destructive/10 p-3 text-sm font-medium text-destructive"
        >
          {message}
        </p>
      )}

      <Card className="gap-0 p-0">
        <div className="border-b p-4">
          <Form action={basePath} className="relative">
            <MdSearch
              className="pointer-events-none absolute start-3 top-1/2 size-5 -translate-y-1/2 text-muted-foreground"
              aria-hidden
            />
            <Input
              type="search"
              name="q"
              defaultValue={q}
              placeholder={`Search ${title.toLowerCase()}... (press Enter)`}
              aria-label={`Search ${title.toLowerCase()}`}
              className="ps-10"
            />
          </Form>
        </div>

        <EntityTable
          rows={rows}
          entityLabel={entityLabel}
          emptyMessage={
            q
              ? `No ${title.toLowerCase()} match "${q}".`
              : `No ${title.toLowerCase()} yet.`
          }
          extraColumn={extraColumn}
          onEdit={openSheet}
          onDelete={handleDelete}
        />

        <PaginationLinks
          basePath={basePath}
          q={q}
          page={page}
          totalPages={totalPages}
          total={total}
        />
      </Card>

      <EntityFormSheet
        open={sheetOpen}
        onOpenChange={setSheetOpen}
        formKey={formKey}
        entityLabel={entityLabel}
        row={editing}
        action={saveAction}
        parentOptions={parentOptions}
        parentLabel={parentLabel}
        withActive={withActive}
      />
    </>
  );
}