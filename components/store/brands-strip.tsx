import Link from "next/link";
import { Card } from "@/components/ui/card";
import { SectionHeader } from "@/components/store/section-header";
import { StoreImage } from "@/components/store/store-image";
import type { StoreBrand } from "@/lib/store/types";

export function BrandsStrip({ brands }: { brands: StoreBrand[] }) {
  if (brands.length === 0) return null;

  return (
    <section className="mx-auto max-w-7xl px-6 pb-12">
      <SectionHeader title="Our brands" href="/catalog" linkLabel="All products" />
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {brands.map((brand) => (
          <Link key={brand.id} href={`/catalog?brand=${brand.id}`} className="group block">
            <Card className="items-center gap-2 p-4 transition-colors group-hover:border-primary">
              <div className="relative h-14 w-full">
                <StoreImage
                  src={brand.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 16vw, (min-width: 640px) 33vw, 50vw"
                  className="object-contain"
                />
              </div>
              <span className="text-sm font-medium">{brand.name}</span>
            </Card>
          </Link>
        ))}
      </div>
    </section>
  );
}