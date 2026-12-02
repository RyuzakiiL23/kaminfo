import { notFound } from "next/navigation";
import { ProductBreadcrumb } from "@/components/product/product-breadcrumb";
import { ProductGallery } from "@/components/product/product-gallery";
import { ProductInfo } from "@/components/product/product-info";
import { ProductDetails } from "@/components/product/product-details";
import { ProductSection } from "@/components/product-section";
import { parseId } from "@/lib/admin/form-helpers";
import { getProductDetail, getSimilarProducts } from "@/lib/queries/product-detail";

export const instant = false;

type ProductPageProps = {
  params: Promise<{ id: string }>;
};

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const productId = parseId(id);
  if (!productId) notFound();

  const product = await getProductDetail(productId);
  if (!product) notFound();

  const similar = await getSimilarProducts(
    product.id,
    product.categories.map((category) => category.id),
    product.subcategories.map((subcategory) => subcategory.id)
  );
  const mainCategory = product.categories[0];

  return (
    <>
      <ProductBreadcrumb name={product.name} category={mainCategory} />

      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-6 pb-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <ProductGallery
            images={product.images}
            name={product.name}
            discount={product.price - product.finalPrice}
          />
        </div>
        <div className="lg:col-span-5">
          <ProductInfo product={product} />
        </div>
      </section>

      <ProductDetails product={product} />

      <ProductSection
        title="Similar products"
        linkLabel="View all"
        href={mainCategory ? `/catalog?category=${mainCategory.id}` : "/catalog"}
        products={similar}
      />
    </>
  );
}