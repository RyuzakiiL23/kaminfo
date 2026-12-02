export const STORE_PAGE_SIZE = 12;

export const SORT_OPTIONS = [
  { value: "new", label: "Newest" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "name", label: "Name: A to Z" },
] as const;

export type SortKey = (typeof SORT_OPTIONS)[number]["value"];

export type CatalogParams = {
  q: string;
  category: number | null;
  subcategory: number | null;
  brand: number | null;
  promotion: number | null;
  offers: boolean;
  inStock: boolean;
  min: number | null;
  max: number | null;
  sort: SortKey;
  page: number;
};

type RawParams = Record<string, string | string[] | undefined>;

function first(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

function toId(value?: string) {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
}

function toAmount(value?: string) {
  const text = (value ?? "").trim();
  return /^\d{1,9}$/.test(text) ? Number(text) : null;
}

export function parseCatalogParams(raw: RawParams): CatalogParams {
  let min = toAmount(first(raw.min));
  let max = toAmount(first(raw.max));
  if (min !== null && max !== null && min > max) [min, max] = [max, min];

  const sort = first(raw.sort);
  const page = Number(first(raw.page));

  return {
    q: (first(raw.q) ?? "").trim().slice(0, 100),
    category: toId(first(raw.category)),
    subcategory: toId(first(raw.subcategory)),
    brand: toId(first(raw.brand)),
    promotion: toId(first(raw.promotion)),
    offers: first(raw.offers) === "1",
    inStock: first(raw.stock) === "1",
    min,
    max,
    sort: SORT_OPTIONS.some((option) => option.value === sort) ? (sort as SortKey) : "new",
    page: Number.isInteger(page) && page > 0 ? page : 1,
  };
}

export function catalogHref(params: CatalogParams, overrides: Partial<CatalogParams> = {}) {
  const next = { ...params, ...overrides };
  const search = new URLSearchParams();

  if (next.q) search.set("q", next.q);
  if (next.category) search.set("category", String(next.category));
  if (next.subcategory) search.set("subcategory", String(next.subcategory));
  if (next.brand) search.set("brand", String(next.brand));
  if (next.promotion) search.set("promotion", String(next.promotion));
  if (next.offers) search.set("offers", "1");
  if (next.inStock) search.set("stock", "1");
  if (next.min !== null) search.set("min", String(next.min));
  if (next.max !== null) search.set("max", String(next.max));
  if (next.sort !== "new") search.set("sort", next.sort);
  if (next.page > 1) search.set("page", String(next.page));

  const query = search.toString();
  return query ? `/catalog?${query}` : "/catalog";
}

// Removes every filter but keeps the search text and the sort order.
export function clearFiltersHref(params: CatalogParams) {
  return catalogHref(params, {
    category: null,
    subcategory: null,
    brand: null,
    promotion: null,
    offers: false,
    inStock: false,
    min: null,
    max: null,
    page: 1,
  });
}