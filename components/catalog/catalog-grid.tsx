import Link from "next/link";
import { MdSearchOff } from "react-icons/md";
import { buttonVariants } from "@/components/ui/button";
import { ProductCard } from "@/components/product-card";
import type { StoreProduct } from "@/lib/store/types";

export function CatalogGrid({ products }: { products: StoreProduct[] }) {
  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-lg border border-dashed p-12 text-center">
        <MdSearchOff className="size-12 text-muted-foreground" aria-hidden />
        <p className="font-semibold">No products found</p>
        <p className="max-w-sm text-sm text-muted-foreground">
          Try a different search or remove some filters.
        </p>
        <Link href="/catalog" className={buttonVariants({ variant: "outline" })}>
          Clear filters
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}