"use client";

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
import {
  StockStatusBadge,
  type StockStatus,
} from "@/components/admin/products/stock-status-badge";

const ROWS: { status: StockStatus; promo: boolean }[] = [
  { status: "in-stock", promo: true },
  { status: "in-stock", promo: false },
  { status: "low-stock", promo: false },
  { status: "in-stock", promo: true },
  { status: "out-of-stock", promo: false },
  { status: "in-stock", promo: false },
  { status: "low-stock", promo: true },
  { status: "in-stock", promo: false },
];

export function ProductsTable() {
  const router = useRouter();

  return (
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
        {ROWS.map(({ status, promo }, i) => (
          <TableRow key={i}>
            <TableCell className="ps-5">
              <div className="flex items-center gap-3">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground">
                  <MdImage className="size-5" aria-hidden />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">
                    Product name placeholder
                  </p>
                  <p className="truncate text-xs text-muted-foreground">
                    SKU: 000000
                  </p>
                </div>
              </div>
            </TableCell>

            <TableCell className="hidden md:table-cell">
              <div className="flex flex-wrap gap-1">
                <Badge variant="secondary">Category one</Badge>
                <Badge variant="outline">Subcategory</Badge>
              </div>
            </TableCell>

            <TableCell className="hidden text-sm text-muted-foreground lg:table-cell">
              Brand
            </TableCell>

            <TableCell>
              <div className="flex flex-col">
                {promo && (
                  <span className="text-xs tabular-nums text-muted-foreground line-through">
                    00 000 DH
                  </span>
                )}
                <span className="text-sm font-semibold tabular-nums">
                  00 000 DH
                </span>
              </div>
            </TableCell>

            <TableCell className="hidden text-end text-sm tabular-nums sm:table-cell">
              00
            </TableCell>

            <TableCell>
              <StockStatusBadge status={status} />
            </TableCell>

            <TableCell className="pe-5">
              <RowActions
                entityLabel="product"
                name="Product name placeholder"
                onEdit={() => router.push("/admin/products/edit")}
              />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}