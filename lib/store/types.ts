export type StoreProduct = {
  id: number;
  name: string;
  brand: string | null;
  specs: string;
  image: string | null;
  price: number;
  finalPrice: number;
  quantity: number;
};

export type StoreCategory = {
  id: number;
  name: string;
  image: string;
  productCount: number;
};

export type StorePromotion = {
  id: number;
  name: string;
  description: string;
  image: string;
};

export type StoreBrand = {
  id: number;
  name: string;
  image: string;
};

export type FilterOption = { id: number; name: string; description?: string };

export type CatalogFilterOptions = {
  categories: FilterOption[];
  subcategoryGroups: { label: string; items: FilterOption[] }[];
  brands: FilterOption[];
  promotions: FilterOption[];
};

export type ProductDetail = {
  id: number;
  name: string;
  description: string;
  sku: string | null;
  brand: { id: number; name: string } | null;
  ram: string | null;
  cpu: string | null;
  storage: string | null;
  price: number;
  finalPrice: number;
  quantity: number;
  promotionName: string | null;
  images: string[];
  categories: { id: number; name: string }[];
  subcategories: { id: number; name: string }[];
};