import { Badge } from "@/components/ui/badge";

export type StockStatus = "in-stock" | "low-stock" | "out-of-stock";

export function StockStatusBadge({ status }: { status: StockStatus }) {
  if (status === "in-stock") {
    return (
      <Badge className="bg-success-container text-success-container-foreground">
        In stock
      </Badge>
    );
  }
  if (status === "out-of-stock") {
    return <Badge className="bg-destructive text-white">Out of stock</Badge>;
  }
  return <Badge variant="secondary">Low stock</Badge>;
}