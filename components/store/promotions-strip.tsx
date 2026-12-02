import Link from "next/link";
import { Card } from "@/components/ui/card";
import { SectionHeader } from "@/components/store/section-header";
import { StoreImage } from "@/components/store/store-image";
import type { StorePromotion } from "@/lib/store/types";

export function PromotionsStrip({ promotions }: { promotions: StorePromotion[] }) {
  if (promotions.length === 0) return null;

  return (
    <section className="mx-auto max-w-7xl px-6 pb-12">
      <SectionHeader title="Promotions" href="/catalog?offers=1" linkLabel="View all offers" />
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {promotions.map((promotion) => (
          <Link key={promotion.id} href={`/catalog?promotion=${promotion.id}`} className="group block">
            <Card className="h-full gap-0 overflow-hidden p-0 transition-colors group-hover:border-primary">
              <div className="relative aspect-[16/9] bg-muted">
                <StoreImage
                  src={promotion.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col gap-1 p-4">
                <h3 className="font-semibold">{promotion.name}</h3>
                {promotion.description && (
                  <p className="line-clamp-2 text-sm text-muted-foreground">
                    {promotion.description}
                  </p>
                )}
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </section>
  );
}