"use client";

import Image from "next/image";
import { MdImage } from "react-icons/md";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { RowActions } from "@/components/admin/list/row-actions";
import type { EntityRow } from "@/lib/admin/types";

type EntityTableProps = {
  rows: EntityRow[];
  entityLabel: string;
  emptyMessage: string;
  extraColumn?: string;
  onEdit: (row: EntityRow) => void;
  onDelete: (row: EntityRow) => void | Promise<void>;
};

function Thumb({ src, className = "size-10" }: { src?: string | null; className?: string }) {
  return (
    <div
      className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-md bg-muted text-muted-foreground ${className}`}
    >
      {src ? (
        <Image src={src} alt="" fill unoptimized className="object-cover" />
      ) : (
        <MdImage className="size-4" aria-hidden />
      )}
    </div>
  );
}

export function EntityTable({
  rows,
  entityLabel,
  emptyMessage,
  extraColumn,
  onEdit,
  onDelete,
}: EntityTableProps) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="ps-5">Name</TableHead>
          <TableHead className="hidden md:table-cell">Description</TableHead>
          {extraColumn && (
            <TableHead className="hidden sm:table-cell">{extraColumn}</TableHead>
          )}
          <TableHead className="hidden lg:table-cell">Images</TableHead>
          <TableHead className="hidden text-end sm:table-cell">Products</TableHead>
          <TableHead className="w-14 pe-5">
            <span className="sr-only">Actions</span>
          </TableHead>
        </TableRow>
      </TableHeader>

      <TableBody>
        {rows.length === 0 && (
          <TableRow>
            <TableCell colSpan={6} className="py-10 text-center text-sm text-muted-foreground">
              {emptyMessage}
            </TableCell>
          </TableRow>
        )}

        {rows.map((row) => (
          <TableRow key={row.id}>
            <TableCell className="ps-5">
              <div className="flex items-center gap-3">
                <Thumb src={row.image1} />
                <span className="truncate text-sm font-semibold">{row.name}</span>
              </div>
            </TableCell>

            <TableCell className="hidden max-w-xs truncate text-sm text-muted-foreground md:table-cell">
              {row.description || "—"}
            </TableCell>

            {extraColumn && (
              <TableCell className="hidden sm:table-cell">
                {row.extra && <Badge variant="secondary">{row.extra}</Badge>}
              </TableCell>
            )}

            <TableCell className="hidden lg:table-cell">
              <div className="flex gap-1.5">
                <Thumb src={row.image1} className="size-8" />
                <Thumb src={row.image2} className="size-8" />
              </div>
            </TableCell>

            <TableCell className="hidden text-end text-sm tabular-nums sm:table-cell">
              {row.productCount}
            </TableCell>

            <TableCell className="pe-5">
              <RowActions
                entityLabel={entityLabel}
                name={row.name}
                onEdit={() => onEdit(row)}
                onDelete={() => onDelete(row)}
                deleteNote={
                  row.productCount > 0
                    ? `${row.productCount} linked product(s) will be kept but will no longer be linked to it.`
                    : undefined
                }
              />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}