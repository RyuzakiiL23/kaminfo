import { ProductCard } from "@/components/product-card";
import { SectionHeader } from "@/components/store/section-header";
import type { StoreProduct } from "@/lib/store/types";

type ProductSectionProps = {
  title: string;
  linkLabel: string;
  href: string;
  products: StoreProduct[];
};

export function ProductSection({ title, linkLabel, href, products }: ProductSectionProps) {
  if (products.length === 0) return null;

  return (
    <section className="mx-auto max-w-7xl px-6 pb-12">
      <SectionHeader title={title} href={href} linkLabel={linkLabel} />
      <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}