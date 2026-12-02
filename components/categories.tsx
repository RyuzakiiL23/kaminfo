import Link from "next/link";
import { MdImage } from "react-icons/md";
import { Card } from "@/components/ui/card";
import { SectionHeader } from "@/components/store/section-header";
import { StoreImage } from "@/components/store/store-image";
import type { StoreCategory } from "@/lib/store/types";

export function Categories({ categories }: { categories: StoreCategory[] }) {
  if (categories.length === 0) return null;

  return (
    <section className="mx-auto max-w-7xl px-6 pb-12">
      <SectionHeader title="Browse by category" href="/catalog" linkLabel="View all" />
      <div className="grid grid-cols-2 items-stretch gap-4 lg:grid-cols-4">
        {categories.map((category) => (
          <Link key={category.id} href={`/catalog?category=${category.id}`} className="block h-full">
            <Card className="h-full flex-row items-center gap-3.5 p-4 transition-colors hover:border-primary">
              <div className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md bg-muted text-muted-foreground">
                {category.image ? (
                  <StoreImage
                    src={category.image}
                    alt=""
                    fill
                    sizes="48px"
                    className="object-cover"
                  />
                ) : (
                  <MdImage className="size-6" aria-hidden />
                )}
              </div>
              <div className="min-w-0">
                <h3 className="truncate font-semibold">{category.name}</h3>
                <p className="text-xs font-medium text-muted-foreground">
                  {category.productCount} product{category.productCount === 1 ? "" : "s"}
                </p>
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </section>
  );
}