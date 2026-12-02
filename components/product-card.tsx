import Link from "next/link";
import { MdImage } from "react-icons/md";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { StockStatusBadge } from "@/components/admin/products/stock-status-badge";
import { AddToCartButton } from "@/components/store/add-to-cart-button";
import { StoreImage } from "@/components/store/store-image";
import { formatDH } from "@/lib/format";
import { getStockStatus } from "@/lib/stock";
import type { StoreProduct } from "@/lib/store/types";

export function ProductCard({ product }: { product: StoreProduct }) {
  const discount = product.price - product.finalPrice;
  const href = `/product/${product.id}`;

  return (
    <Card className="h-full justify-between gap-4 p-4 transition-colors hover:border-primary">
      <div className="flex flex-col gap-3">
        <Link
          href={href}
          className="relative block aspect-[4/3] overflow-hidden rounded-md bg-muted"
        >
          {product.image ? (
            <StoreImage
              src={product.image}
              alt={product.name}
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover"
            />
          ) : (
            <span className="flex size-full items-center justify-center text-muted-foreground">
              <MdImage className="size-10" aria-hidden />
            </span>
          )}
          {discount > 0 && (
            <Badge
              variant="destructive"
              className="absolute start-2.5 top-2.5 bg-destructive text-white tabular-nums"
            >
              -{formatDH(discount)}
            </Badge>
          )}
        </Link>

        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-primary">{product.brand ?? "\u00A0"}</span>
            <StockStatusBadge status={getStockStatus(product.quantity)} />
          </div>
          <Link href={href} className="font-semibold transition-colors hover:text-primary">
            {product.name}
          </Link>
          {product.specs && (
            <p className="text-sm text-muted-foreground">{product.specs}</p>
          )}
        </div>
      </div>

      <footer className="flex items-center justify-between gap-2 border-t pt-3">
        <div className="flex flex-col">
          {discount > 0 && (
            <span className="text-xs font-medium tabular-nums text-muted-foreground line-through">
              {formatDH(product.price)}
            </span>
          )}
          <span className="text-lg font-bold tabular-nums">{formatDH(product.finalPrice)}</span>
        </div>
        <AddToCartButton id={product.id} quantity={product.quantity} />
      </footer>
    </Card>
  );
}