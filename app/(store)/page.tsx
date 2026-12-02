import { Hero } from "@/components/hero";
import { Categories } from "@/components/categories";
import { ProductSection } from "@/components/product-section";
import { PromotionsStrip } from "@/components/store/promotions-strip";
import { BrandsStrip } from "@/components/store/brands-strip";
import { Trust } from "@/components/trust";
import { getHomeData } from "@/lib/queries/store";

export const instant = false;

export default async function HomePage() {
  const { categories, promotions, brands, newest, onSale } = await getHomeData();

  return (
    <>
      <Hero />
      <Categories categories={categories} />
      <ProductSection
        title="New arrivals"
        linkLabel="View all"
        href="/catalog"
        products={newest}
      />
      <PromotionsStrip promotions={promotions} />
      <ProductSection
        title="On sale"
        linkLabel="View all offers"
        href="/catalog?offers=1"
        products={onSale}
      />
      <BrandsStrip brands={brands} />
      <Trust />
    </>
  );
}