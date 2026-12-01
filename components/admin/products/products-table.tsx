"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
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
import { StockStatusBadge } from "@/components/admin/products/stock-status-badge";
import { formatDH } from "@/lib/format";
import { getStockStatus } from "@/lib/stock";
import type { ActionResult, ProductRow } from "@/lib/admin/types";

type ProductsTableProps = {
  rows: ProductRow[];
  emptyMessage: string;
  deleteAction: (id: number) => Promise<ActionResult>;
};

function Tags({ categories, subcategories }: Pick<ProductRow, "categories" | "subcategories">) {
  const all = [
    ...categories.map((name) => ({ name, kind: "category" as const })),
    ...subcategories.map((name) => ({ name, kind: "subcategory" as const })),
  ];
  if (all.length === 0) return <span className="text-sm text-muted-foreground">—</span>;

  const shown = all.slice(0, 3);
  const hidden = all.length - shown.length;

  return (
    <div className="flex flex-wrap gap-1">
      {shown.map(({ name, kind }) => (
        <Badge key={`${kind}-${name}`} variant={kind === "category" ? "secondary" : "outline"}>
          {name}
        </Badge>
      ))}
      {hidden > 0 && <Badge variant="outline">+{hidden}</Badge>}
    </div>
  );
}

export function ProductsTable({ rows, emptyMessage, deleteAction }: ProductsTableProps) {
  const router = useRouter();
  const [message, setMessage] = useState<string | null>(null);

  async function handleDelete(row: ProductRow) {
    setMessage(null);
    const result = await deleteAction(row.id);
    if (result.error) setMessage(result.error);
  }

  return (
    <>
      {message && (
        <p
          role="alert"
          className="m-4 rounded-md border border-destructive/40 bg-destructive/10 p-3 text-sm font-medium text-destructive"
        >
          {message}
        </p>
      )}

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="ps-5">Product</TableHead>
            <TableHead className="hidden md:table-cell">Categories</TableHead>
            <TableHead className="hidden lg:table-cell">Brand</TableHead>
            <TableHead>Price</TableHead>
            <TableHead className="hidden text-end sm:table-cell">Stock</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="w-14 pe-5">
              <span className="sr-only">Actions</span>
            </TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {rows.length === 0 && (
            <TableRow>
              <TableCell colSpan={7} className="py-10 text-center text-sm text-muted-foreground">
                {emptyMessage}
              </TableCell>
            </TableRow>
          )}

          {rows.map((row) => (
            <TableRow key={row.id}>
              <TableCell className="ps-5">
                <div className="flex items-center gap-3">
                  <div className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md bg-muted text-muted-foreground">
                    {row.image ? (
                      <Image
                        src={row.image}
                        alt=""
                        fill
                        unoptimized
                        sizes="48px"
                        className="object-cover"
                      />
                    ) : (
                      <MdImage className="size-5" aria-hidden />
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold">{row.name}</p>
                    <p className="truncate text-xs text-muted-foreground">
                      {row.sku ? `SKU: ${row.sku}` : "No SKU"}
                    </p>
                  </div>
                </div>
              </TableCell>

              <TableCell className="hidden md:table-cell">
                <Tags categories={row.categories} subcategories={row.subcategories} />
              </TableCell>

              <TableCell className="hidden text-sm text-muted-foreground lg:table-cell">
                {row.brand ?? "—"}
              </TableCell>

              <TableCell>
                <div className="flex flex-col">
                  {row.finalPrice < row.price && (
                    <span className="text-xs tabular-nums text-muted-foreground line-through">
                      {formatDH(row.price)}
                    </span>
                  )}
                  <span className="text-sm font-semibold tabular-nums">
                    {formatDH(row.finalPrice)}
                  </span>
                </div>
              </TableCell>

              <TableCell className="hidden text-end text-sm tabular-nums sm:table-cell">
                {row.quantity}
              </TableCell>

              <TableCell>
                <StockStatusBadge status={getStockStatus(row.quantity)} />
              </TableCell>

              <TableCell className="pe-5">
                <RowActions
                  entityLabel="product"
                  name={row.name}
                  onEdit={() => router.push(`/admin/products/${row.id}/edit`)}
                  onDelete={() => handleDelete(row)}
                />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </>
  );
}