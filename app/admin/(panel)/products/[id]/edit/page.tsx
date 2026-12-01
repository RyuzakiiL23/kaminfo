import { notFound } from "next/navigation";
import { ProductForm } from "@/components/admin/products/product-form";
import { saveProduct, deleteProduct } from "@/actions/products";
import { requireAdmin } from "@/lib/auth/require-admin";
import { parseId } from "@/lib/admin/form-helpers";
import { getProductForForm, getProductFormOptions } from "@/lib/queries/product-form";

export const instant = false;

type EditProductPageProps = {
  params: Promise<{ id: string }>;
};

export default async function EditProductPage({ params }: EditProductPageProps) {
  await requireAdmin();

  const { id } = await params;
  const productId = parseId(id);
  if (!productId) notFound();

  const [product, options] = await Promise.all([
    getProductForForm(productId),
    getProductFormOptions(),
  ]);
  if (!product) notFound();

  return (
    <ProductForm
      product={product}
      options={options}
      saveAction={saveProduct}
      deleteAction={deleteProduct}
    />
  );
}