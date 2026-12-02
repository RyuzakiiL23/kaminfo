import { CatalogHeading } from "@/components/catalog/catalog-heading";
import { CatalogSidebar } from "@/components/catalog/catalog-sidebar";
import { CatalogToolbar, type FilterChip } from "@/components/catalog/catalog-toolbar";
import { CatalogGrid } from "@/components/catalog/catalog-grid";
import { CatalogPagination } from "@/components/catalog/catalog-pagination";
import { getCatalogFilterOptions, getCatalogPage } from "@/lib/queries/catalog";
import { STORE_PAGE_SIZE, catalogHref, parseCatalogParams } from "@/lib/store/catalog";
import type { CatalogFilterOptions } from "@/lib/store/types";
import type { CatalogParams } from "@/lib/store/catalog";

export const instant = false;

type CatalogPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

function getHeading(params: CatalogParams, options: CatalogFilterOptions) {
  const promotion = options.promotions.find((item) => item.id === params.promotion);
  const category = options.categories.find((item) => item.id === params.category);
  const brand = options.brands.find((item) => item.id === params.brand);

  if (promotion) return { title: promotion.name, description: promotion.description, crumb: promotion.name };
  if (category) return { title: category.name, description: category.description, crumb: category.name };
  if (brand) return { title: brand.name, description: brand.description, crumb: brand.name };
  if (params.offers) {
    return { title: "Special offers", description: "Products on sale right now.", crumb: "Special offers" };
  }
  if (params.q) return { title: `Results for "${params.q}"`, description: undefined, crumb: "Search" };
  return { title: "All products", description: undefined, crumb: undefined };
}

function getChips(params: CatalogParams, options: CatalogFilterOptions): FilterChip[] {
  const chips: FilterChip[] = [];
  const remove = (overrides: Partial<CatalogParams>) =>
    catalogHref(params, { ...overrides, page: 1 });

  if (params.q) chips.push({ label: `Search: ${params.q}`, href: remove({ q: "" }) });

  const category = options.categories.find((item) => item.id === params.category);
  if (category) chips.push({ label: category.name, href: remove({ category: null }) });

  const subcategory = options.subcategoryGroups
    .flatMap((group) => group.items)
    .find((item) => item.id === params.subcategory);
  if (subcategory) chips.push({ label: subcategory.name, href: remove({ subcategory: null }) });

  const brand = options.brands.find((item) => item.id === params.brand);
  if (brand) chips.push({ label: brand.name, href: remove({ brand: null }) });

  const promotion = options.promotions.find((item) => item.id === params.promotion);
  if (promotion) chips.push({ label: promotion.name, href: remove({ promotion: null }) });

  if (params.offers) chips.push({ label: "On sale", href: remove({ offers: false }) });
  if (params.inStock) chips.push({ label: "In stock", href: remove({ inStock: false }) });

  if (params.min !== null || params.max !== null) {
    chips.push({
      label: `${params.min ?? 0} – ${params.max !== null ? params.max : "∞"} DH`,
      href: remove({ min: null, max: null }),
    });
  }

  return chips;
}

export default async function CatalogPage({ searchParams }: CatalogPageProps) {
  const requested = parseCatalogParams(await searchParams);

  const [{ products, total, totalPages, page }, options] = await Promise.all([
    getCatalogPage(requested),
    getCatalogFilterOptions(),
  ]);

  const params = { ...requested, page };
  const heading = getHeading(params, options);
  const from = total === 0 ? 0 : (page - 1) * STORE_PAGE_SIZE + 1;
  const to = Math.min(page * STORE_PAGE_SIZE, total);

  return (
    <>
      <CatalogHeading
        title={heading.title}
        description={heading.description}
        crumb={heading.crumb}
      />

      <section className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-8 px-6 pb-14 lg:grid-cols-12">
        <aside className="lg:col-span-3">
          <CatalogSidebar params={params} options={options} />
        </aside>

        <div className="flex flex-col gap-6 lg:col-span-9">
          <CatalogToolbar
            params={params}
            options={options}
            chips={getChips(params, options)}
            total={total}
            from={from}
            to={to}
          />
          <CatalogGrid products={products} />
          <CatalogPagination params={params} page={page} totalPages={totalPages} />
        </div>
      </section>
    </>
  );
}