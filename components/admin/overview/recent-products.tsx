import { MdImage } from "react-icons/md";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const ROWS = [
  { status: "In stock" },
  { status: "In stock" },
  { status: "Low stock" },
  { status: "Out of stock" },
  { status: "In stock" },
];

function StatusBadge({ status }: { status: string }) {
  if (status === "In stock") {
    return (
      <Badge className="bg-success-container text-success-container-foreground">{status}</Badge>
    );
  }
  if (status === "Out of stock") {
    return <Badge className="bg-destructive text-white">{status}</Badge>;
  }
  return <Badge variant="secondary">{status}</Badge>;
}

export function RecentProducts() {
  return (
    <Card className="gap-0 p-0">
      <div className="flex items-center justify-between gap-3 p-5">
        <div>
          <h2 className="font-semibold">Recent products</h2>
          <p className="text-sm text-muted-foreground">Latest additions to the catalog.</p>
        </div>
        <Button variant="outline" size="sm">
          View all
        </Button>
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="ps-5">Product</TableHead>
            <TableHead className="hidden md:table-cell">Category</TableHead>
            <TableHead>Price</TableHead>
            <TableHead className="hidden sm:table-cell">Stock</TableHead>
            <TableHead className="pe-5">Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {ROWS.map(({ status }, i) => (
            <TableRow key={i}>
              <TableCell className="ps-5">
                <div className="flex items-center gap-3">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground">
                    <MdImage className="size-5" aria-hidden />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold">Product name placeholder</p>
                    <p className="truncate text-xs text-muted-foreground">Brand</p>
                  </div>
                </div>
              </TableCell>
              <TableCell className="hidden text-sm text-muted-foreground md:table-cell">
                Category one
              </TableCell>
              <TableCell className="text-sm font-medium tabular-nums">00 000 DH</TableCell>
              <TableCell className="hidden text-sm tabular-nums sm:table-cell">00</TableCell>
              <TableCell className="pe-5">
                <StatusBadge status={status} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Card>
  );
}