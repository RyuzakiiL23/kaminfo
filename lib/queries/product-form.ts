import { prisma } from "@/lib/prisma";
import { imageUrl } from "@/lib/storage/image-url";
import type {
  ProductFormData,
  ProductFormOptions,
  SelectOption,
} from "@/lib/admin/types";

const IMAGE_SLOTS = 6;

// Lighter version for the filters on the products list.
export async function getFilterOptions() {
  const [brands, categories] = await Promise.all([
    prisma.brand.findMany({ orderBy: { name: "asc" }, select: { id: true, name: true } }),
    prisma.category.findMany({ orderBy: { name: "asc" }, select: { id: true, name: true } }),
  ]);
  return { brands, categories };
}

export async function getProductFormOptions(): Promise<ProductFormOptions> {
  const [{ brands, categories }, subcategories, promotions] = await Promise.all([
    getFilterOptions(),
    prisma.subcategory.findMany({
      orderBy: [{ category: { name: "asc" } }, { name: "asc" }],
      select: { id: true, name: true, category: { select: { name: true } } },
    }),
    prisma.promotion.findMany({
      orderBy: { name: "asc" },
      select: { id: true, name: true, isActive: true },
    }),
  ]);

  const groups = new Map<string, SelectOption[]>();
  for (const subcategory of subcategories) {
    const list = groups.get(subcategory.category.name) ?? [];
    list.push({ id: subcategory.id, name: subcategory.name });
    groups.set(subcategory.category.name, list);
  }

  return {
    brands,
    categories,
    subcategoryGroups: [...groups].map(([label, items]) => ({ label, items })),
    promotions,
  };
}

export async function getProductForForm(id: number): Promise<ProductFormData | null> {
  const product = await prisma.product.findUnique({
    where: { id },
    include: {
      categories: { select: { id: true } },
      subcategories: { select: { id: true } },
      promotions: { select: { promotionId: true, discount: true } },
      images: { orderBy: { position: "asc" } },
    },
  });
  if (!product) return null;

  const images = Array.from({ length: IMAGE_SLOTS }, (_, position) => {
    const image = product.images.find((item) => item.position === position);
    return image ? imageUrl(image.path) : null;
  });

  return {
    id: product.id,
    name: product.name,
    description: product.description,
    sku: product.sku,
    price: product.price,
    quantity: product.quantity,
    ram: product.ram,
    cpu: product.cpu,
    storage: product.storage,
    brandId: product.brandId,
    categoryIds: product.categories.map((c) => c.id),
    subcategoryIds: product.subcategories.map((s) => s.id),
    promotions: product.promotions.map((link) => ({
      id: link.promotionId,
      discount: link.discount,
    })),
    images,
  };
}