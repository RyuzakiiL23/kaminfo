"use client";

import { useState, useTransition, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { MdArrowBack, MdDeleteOutline } from "react-icons/md";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Field } from "@/components/checkout/field";
import { PageHeader } from "@/components/admin/page-header";
import { DeleteDialog } from "@/components/admin/list/delete-dialog";
import { ImageUploadField } from "@/components/admin/forms/image-upload-field";
import { MultiSelectField } from "@/components/admin/forms/multi-select-field";
import { PromotionsField } from "@/components/admin/forms/promotions-field";
import type {
  ActionResult,
  ProductFormData,
  ProductFormOptions,
} from "@/lib/admin/types";

const IMAGE_LABELS = ["Cover", "Image 2", "Image 3", "Image 4", "Image 5", "Image 6"];

const selectClass =
  "h-9 w-full rounded-md border border-input bg-transparent px-3 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50";

type SectionCardProps = {
  title: string;
  description?: string;
  children: ReactNode;
};

function SectionCard({ title, description, children }: SectionCardProps) {
  return (
    <Card className="gap-5 p-6">
      <div className="flex flex-col gap-1">
        <h2 className="font-semibold">{title}</h2>
        {description && <p className="text-sm text-muted-foreground">{description}</p>}
      </div>
      {children}
    </Card>
  );
}

type ProductFormProps = {
  options: ProductFormOptions;
  product?: ProductFormData;
  saveAction: (formData: FormData) => Promise<ActionResult>;
  deleteAction?: (id: number) => Promise<ActionResult>;
};

export function ProductForm({
  options,
  product,
  saveAction,
  deleteAction,
}: ProductFormProps) {
  const router = useRouter();
  const isEdit = product !== undefined;
  const [error, setError] = useState<string | null>(null);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [pending, startTransition] = useTransition();

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    setError(null);

    startTransition(async () => {
      const result = await saveAction(formData);
      if (result.error) setError(result.error);
      else router.push("/admin/products");
    });
  }

  function handleDelete() {
    if (!product || !deleteAction) return;
    setError(null);

    startTransition(async () => {
      const result = await deleteAction(product.id);
      if (result.error) setError(result.error);
      else router.push("/admin/products");
    });
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      {product && <input type="hidden" name="id" value={product.id} />}

      <div className="flex flex-col gap-3">
        <Link
          href="/admin/products"
          className="inline-flex w-fit items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
        >
          <MdArrowBack className="size-4" aria-hidden />
          Back to products
        </Link>
        <PageHeader
          title={isEdit ? "Edit product" : "Add product"}
          description={
            isEdit
              ? "Update this product's details, stock and relations."
              : "Fill in the details to add a product to the catalog."
          }
        />
      </div>

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        {/* Main column */}
        <div className="flex flex-col gap-6 lg:col-span-8">
          <SectionCard title="General information">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field id="product-name" label="Name" className="sm:col-span-2">
                <Input
                  id="product-name"
                  name="name"
                  required
                  maxLength={150}
                  defaultValue={product?.name}
                />
              </Field>

              <Field id="product-description" label="Description" className="sm:col-span-2">
                <Textarea
                  id="product-description"
                  name="description"
                  rows={6}
                  maxLength={5000}
                  defaultValue={product?.description}
                />
              </Field>

              <Field id="product-sku" label="SKU (optional)">
                <Input
                  id="product-sku"
                  name="sku"
                  maxLength={50}
                  className="tabular-nums"
                  defaultValue={product?.sku ?? undefined}
                />
              </Field>
            </div>
          </SectionCard>

          <SectionCard title="Pricing and stock">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field id="product-price" label="Price (incl. VAT)">
                <div className="relative">
                  <Input
                    id="product-price"
                    name="price"
                    type="number"
                    inputMode="numeric"
                    min={1}
                    step={1}
                    required
                    className="pe-12 tabular-nums"
                    defaultValue={product?.price}
                  />
                  <span className="pointer-events-none absolute end-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
                    DH
                  </span>
                </div>
              </Field>

              <Field id="product-quantity" label="Quantity in stock">
                <Input
                  id="product-quantity"
                  name="quantity"
                  type="number"
                  inputMode="numeric"
                  min={0}
                  step={1}
                  required
                  className="tabular-nums"
                  defaultValue={product?.quantity ?? 0}
                />
              </Field>
            </div>
          </SectionCard>

          <SectionCard
            title="Specifications"
            description="Optional. Fill these in for laptops, PCs and components."
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <Field id="product-ram" label="RAM">
                <Input
                  id="product-ram"
                  name="ram"
                  maxLength={100}
                  placeholder="16 GB"
                  defaultValue={product?.ram ?? undefined}
                />
              </Field>
              <Field id="product-cpu" label="CPU">
                <Input
                  id="product-cpu"
                  name="cpu"
                  maxLength={100}
                  placeholder="Processor"
                  defaultValue={product?.cpu ?? undefined}
                />
              </Field>
              <Field id="product-storage" label="Storage">
                <Input
                  id="product-storage"
                  name="storage"
                  maxLength={100}
                  placeholder="512 GB SSD"
                  defaultValue={product?.storage ?? undefined}
                />
              </Field>
            </div>
          </SectionCard>

          <SectionCard title="Images">
            <ImageUploadField
              label="Product images"
              hint="Up to 6 images, JPG, PNG or WebP, 5 MB max each. The cover is required."
              max={6}
              slotLabels={IMAGE_LABELS}
              defaultImages={product?.images}
              columnsClassName="grid-cols-2 sm:grid-cols-3"
              aspectClassName="aspect-square"
              idPrefix="product-image"
            />
          </SectionCard>
        </div>

        {/* Side column */}
        <div className="flex flex-col gap-6 lg:col-span-4">
          <SectionCard title="Organization">
            <Field id="product-brand" label="Brand">
              <select
                id="product-brand"
                name="brandId"
                defaultValue={product?.brandId ?? ""}
                className={selectClass}
              >
                <option value="">No brand</option>
                {options.brands.map((brand) => (
                  <option key={brand.id} value={brand.id}>
                    {brand.name}
                  </option>
                ))}
              </select>
            </Field>

            <MultiSelectField
              name="categoryIds"
              label="Categories"
              groups={[{ items: options.categories }]}
              defaultSelected={product?.categoryIds}
              emptyMessage="Create a category first."
              idPrefix="product-category"
            />

            <MultiSelectField
              name="subcategoryIds"
              label="Subcategories"
              groups={options.subcategoryGroups}
              defaultSelected={product?.subcategoryIds}
              emptyMessage="Create a subcategory first."
              idPrefix="product-subcategory"
            />

            <PromotionsField
              promotions={options.promotions}
              defaults={product?.promotions ?? []}
            />
          </SectionCard>

          {isEdit && deleteAction && (
            <Card className="gap-3 border-destructive/40 p-6">
              <h2 className="font-semibold text-destructive">Danger zone</h2>
              <p className="text-sm text-muted-foreground">
                Deleting a product removes it from the store, with its images and discounts.
                This cannot be undone.
              </p>
              <Button
                type="button"
                variant="outline"
                disabled={pending}
                className="w-full border-destructive/40 text-destructive hover:bg-destructive/10"
                onClick={() => setDeleteOpen(true)}
              >
                <MdDeleteOutline className="size-[18px]" aria-hidden />
                Delete product
              </Button>
            </Card>
          )}
        </div>
      </div>

      {/* Sticky action bar */}
      <div className="sticky bottom-0 -mx-4 -mb-4 flex items-center justify-end gap-3 border-t bg-background p-4 md:-mx-6 md:-mb-6 md:px-6">
        {error && (
          <p role="alert" className="me-auto text-sm font-medium text-destructive">
            {error}
          </p>
        )}
        <Link href="/admin/products" className={buttonVariants({ variant: "outline" })}>
          Cancel
        </Link>
        <Button type="submit" disabled={pending}>
          {pending ? "Saving..." : isEdit ? "Save changes" : "Create product"}
        </Button>
      </div>

      {product && (
        <DeleteDialog
          open={deleteOpen}
          onOpenChange={setDeleteOpen}
          entityLabel="product"
          name={product.name}
          onConfirm={handleDelete}
        />
      )}
    </form>
  );
}