import Link from "next/link";
import { MdAdd } from "react-icons/md";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { PageHeader } from "@/components/admin/page-header";
import { PaginationLinks } from "@/components/admin/list/pagination-links";
import { ProductsToolbar } from "@/components/admin/products/products-toolbar";
import { ProductsTable } from "@/components/admin/products/products-table";
import { deleteProduct } from "@/actions/products";
import { requireAdmin } from "@/lib/auth/require-admin";
import { getProductsPage } from "@/lib/queries/products";
import { getFilterOptions } from "@/lib/queries/product-form";
import { firstParam, parsePage } from "@/lib/admin/pagination";
import { parseId } from "@/lib/admin/form-helpers";
import { getFinalPrice } from "@/lib/pricing";
import { imageUrl } from "@/lib/storage/image-url";
import type { ProductRow } from "@/lib/admin/types";

export const instant = false;

type ProductsPageProps = {
  searchParams: Promise<{
    q?: string | string[];
    category?: string | string[];
    brand?: string | string[];
    stock?: string | string[];
    page?: string | string[];
  }>;
};

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  await requireAdmin();

  const params = await searchParams;
  const q = (firstParam(params.q) ?? "").trim();
  const category = firstParam(params.category) ?? "";
  const brand = firstParam(params.brand) ?? "";
  const stockParam = firstParam(params.stock);
  const stock =
    stockParam === "in" || stockParam === "low" || stockParam === "out" ? stockParam : null;

  const [{ products, total, totalPages, page }, { brands, categories }] = await Promise.all([
    getProductsPage({
      q,
      categoryId: parseId(category),
      brandId: parseId(brand),
      stock,
      page: parsePage(params.page),
    }),
    getFilterOptions(),
  ]);

  const rows: ProductRow[] = products.map((product) => ({
    id: product.id,
    name: product.name,
    sku: product.sku,
    image: product.images[0] ? imageUrl(product.images[0].path) : null,
    brand: product.brand?.name ?? null,
    categories: product.categories.map((c) => c.name),
    subcategories: product.subcategories.map((s) => s.name),
    price: product.price,
    finalPrice: getFinalPrice(
      product.price,
      product.promotions.filter((link) => link.promotion.isActive).map((link) => link.discount)
    ),
    quantity: product.quantity,
  }));

  const filtered = Boolean(q || category || brand || stock);

  return (
    <>
      <PageHeader title="Products" description="Manage your catalog, prices and stock.">
        <Link href="/admin/products/new" className={buttonVariants()}>
          <MdAdd className="size-5" aria-hidden />
          Add product
        </Link>
      </PageHeader>

      <Card className="gap-0 p-0">
        <ProductsToolbar
          q={q}
          category={category}
          brand={brand}
          stock={stock ?? ""}
          categories={categories}
          brands={brands}
        />
        <ProductsTable
          rows={rows}
          emptyMessage={filtered ? "No products match your filters." : "No products yet."}
          deleteAction={deleteProduct}
        />
        <PaginationLinks
          basePath="/admin/products"
          q={q}
          extraParams={{ category, brand, stock: stock ?? "" }}
          page={page}
          totalPages={totalPages}
          total={total}
        />
      </Card>
    </>
  );
}