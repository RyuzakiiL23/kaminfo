export type ActionResult = { error?: string };

export type EntityRow = {
  id: number;
  name: string;
  description: string;
  image1: string; // public URL
  image2: string | null;
  productCount: number;
  extra?: string;
  parentId?: number;
  active?: boolean;
};

export type SelectOption = { id: number; name: string };

export type ProductRow = {
  id: number;
  name: string;
  sku: string | null;
  image: string | null;
  brand: string | null;
  categories: string[];
  subcategories: string[];
  price: number;
  finalPrice: number;
  quantity: number;
};

export type ProductFormData = {
  id: number;
  name: string;
  description: string;
  sku: string | null;
  price: number;
  quantity: number;
  ram: string | null;
  cpu: string | null;
  storage: string | null;
  brandId: number | null;
  categoryIds: number[];
  subcategoryIds: number[];
  promotions: { id: number; discount: number }[];
  images: (string | null)[]; // 6 slots, public URLs
};

export type ProductFormOptions = {
  brands: SelectOption[];
  categories: SelectOption[];
  subcategoryGroups: { label: string; items: SelectOption[] }[];
  promotions: { id: number; name: string; isActive: boolean }[];
};