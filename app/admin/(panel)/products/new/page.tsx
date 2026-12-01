import { ProductForm } from "@/components/admin/products/product-form";
import { saveProduct } from "@/actions/products";
import { requireAdmin } from "@/lib/auth/require-admin";
import { getProductFormOptions } from "@/lib/queries/product-form";

export const instant = false;

export default async function NewProductPage() {
  await requireAdmin();
  const options = await getProductFormOptions();

  return <ProductForm options={options} saveAction={saveProduct} />;
}