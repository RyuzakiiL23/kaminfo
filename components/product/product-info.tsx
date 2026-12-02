import Link from "next/link";
import type { IconType } from "react-icons";
import {
  MdDeveloperBoard,
  MdLocalShipping,
  MdMemory,
  MdStorage,
  MdVerifiedUser,
  MdWhatsapp,
} from "react-icons/md";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { StockStatusBadge } from "@/components/admin/products/stock-status-badge";
import { ProductPurchase } from "@/components/product/product-purchase";
import { formatDH } from "@/lib/format";
import { LOW_STOCK_THRESHOLD, getStockStatus } from "@/lib/stock";
import type { ProductDetail } from "@/lib/store/types";

const PERKS: { title: string; text: string; Icon: IconType }[] = [
  { title: "Delivery placeholder", text: "Short delivery description", Icon: MdLocalShipping },
  { title: "Warranty placeholder", text: "Short warranty description", Icon: MdVerifiedUser },
  { title: "Ordering placeholder", text: "You confirm your order on WhatsApp", Icon: MdWhatsapp },
];

export function ProductInfo({ product }: { product: ProductDetail }) {
  const discount = product.price - product.finalPrice;

  const specs: { label: string; value: string; Icon: IconType }[] = [
    ...(product.ram ? [{ label: "RAM", value: product.ram, Icon: MdMemory }] : []),
    ...(product.cpu ? [{ label: "CPU", value: product.cpu, Icon: MdDeveloperBoard }] : []),
    ...(product.storage ? [{ label: "Storage", value: product.storage, Icon: MdStorage }] : []),
  ];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        {product.brand && (
          <Link
            href={`/catalog?brand=${product.brand.id}`}
            className="w-fit text-sm font-medium text-primary hover:underline"
          >
            {product.brand.name}
          </Link>
        )}
        <h1 className="text-balance text-3xl font-bold tracking-tight">{product.name}</h1>
        {product.sku && (
          <p className="text-sm text-muted-foreground">SKU: {product.sku}</p>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex flex-wrap items-end gap-3">
          <span className="text-4xl font-extrabold tabular-nums">
            {formatDH(product.finalPrice)}
          </span>
          {discount > 0 && (
            <>
              <span className="pb-1 text-lg font-medium tabular-nums text-muted-foreground line-through">
                {formatDH(product.price)}
              </span>
              <Badge className="mb-1.5 bg-destructive tabular-nums text-white">
                You save {formatDH(discount)}
              </Badge>
            </>
          )}
        </div>
        {product.promotionName && (
          <p className="text-sm text-muted-foreground">
            Promotion: <span className="font-medium text-foreground">{product.promotionName}</span>
          </p>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <StockStatusBadge status={getStockStatus(product.quantity)} />
        {product.quantity > 0 && product.quantity <= LOW_STOCK_THRESHOLD && (
          <span className="text-sm font-medium text-muted-foreground">
            Only {product.quantity} left
          </span>
        )}
      </div>

      {specs.length > 0 && (
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {specs.map(({ label, value, Icon }) => (
            <li key={label} className="flex items-center gap-3 rounded-md border bg-card p-3">
              <div className="flex size-9 shrink-0 items-center justify-center rounded-md bg-muted text-primary">
                <Icon className="size-5" aria-hidden />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium text-muted-foreground">{label}</p>
                <p className="truncate text-sm font-semibold">{value}</p>
              </div>
            </li>
          ))}
        </ul>
      )}

      <Separator />

      <ProductPurchase id={product.id} quantity={product.quantity} />

      <Card className="gap-0 divide-y p-0">
        {PERKS.map(({ title, text, Icon }) => (
          <div key={title} className="flex items-center gap-3 p-4">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-md bg-secondary text-secondary-foreground">
              <Icon className="size-5" aria-hidden />
            </div>
            <div>
              <p className="text-sm font-semibold">{title}</p>
              <p className="text-xs text-muted-foreground">{text}</p>
            </div>
          </div>
        ))}
      </Card>
    </div>
  );
}