"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { MdArrowBack, MdDeleteOutline } from "react-icons/md";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Field } from "@/components/checkout/field";
import { PageHeader } from "@/components/admin/page-header";
import { DeleteDialog } from "@/components/admin/list/delete-dialog";
import { ImageUploadField } from "@/components/admin/forms/image-upload-field";
import { MultiSelectField } from "@/components/admin/forms/multi-select-field";

const BRANDS = ["Brand one", "Brand two", "Brand three", "Brand four"];
const CATEGORIES = ["Category one", "Category two", "Category three", "Category four"];
const SUBCATEGORY_GROUPS = [
  { label: "Category one", items: ["Subcategory one", "Subcategory two"] },
  { label: "Category two", items: ["Subcategory three", "Subcategory four"] },
  { label: "Category three", items: ["Subcategory five"] },
];
const PROMOTIONS = ["Promotion one", "Promotion two", "Promotion three"];

const IMAGE_LABELS = ["Cover", "Image 2", "Image 3", "Image 4", "Image 5", "Image 6"];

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
  mode: "add" | "edit";
};

export function ProductForm({ mode }: ProductFormProps) {
  const router = useRouter();
  const isEdit = mode === "edit";
  const [deleteOpen, setDeleteOpen] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    router.push("/admin/products");
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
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
                  placeholder="Product name"
                  defaultValue={isEdit ? "Product name placeholder" : undefined}
                />
              </Field>

              <Field id="product-description" label="Description" className="sm:col-span-2">
                <Textarea
                  id="product-description"
                  rows={6}
                  placeholder="Describe the product"
                  defaultValue={
                    isEdit ? "Description placeholder for this product." : undefined
                  }
                />
              </Field>

              <Field id="product-sku" label="SKU (optional)">
                <Input
                  id="product-sku"
                  placeholder="000000"
                  className="tabular-nums"
                  defaultValue={isEdit ? "000000" : undefined}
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
                    type="number"
                    inputMode="decimal"
                    min={0}
                    placeholder="0"
                    className="pe-12 tabular-nums"
                    defaultValue={isEdit ? 0 : undefined}
                  />
                  <span className="pointer-events-none absolute end-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
                    DH
                  </span>
                </div>
              </Field>

              <Field id="product-quantity" label="Quantity in stock">
                <Input
                  id="product-quantity"
                  type="number"
                  inputMode="numeric"
                  min={0}
                  step={1}
                  placeholder="0"
                  className="tabular-nums"
                  defaultValue={isEdit ? 0 : undefined}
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
                  placeholder="16 GB"
                  defaultValue={isEdit ? "16 GB" : undefined}
                />
              </Field>
              <Field id="product-cpu" label="CPU">
                <Input
                  id="product-cpu"
                  placeholder="Processor"
                  defaultValue={isEdit ? "CPU placeholder" : undefined}
                />
              </Field>
              <Field id="product-storage" label="Storage">
                <Input
                  id="product-storage"
                  placeholder="512 GB SSD"
                  defaultValue={isEdit ? "512 GB SSD" : undefined}
                />
              </Field>
            </div>
          </SectionCard>

          <SectionCard title="Images">
            <ImageUploadField
              label="Product images"
              hint="Up to 6 images. The first one is the cover shown in the store."
              max={6}
              slotLabels={IMAGE_LABELS}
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
              <Select defaultValue={isEdit ? BRANDS[0] : undefined}>
                <SelectTrigger id="product-brand" className="w-full">
                  <SelectValue placeholder="Select a brand" />
                </SelectTrigger>
                <SelectContent>
                  {BRANDS.map((brand) => (
                    <SelectItem key={brand} value={brand}>
                      {brand}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>

            <MultiSelectField
              label="Categories"
              groups={[{ items: CATEGORIES }]}
              defaultSelected={isEdit ? [CATEGORIES[0]] : []}
              idPrefix="product-categories"
            />

            <MultiSelectField
              label="Subcategories"
              groups={SUBCATEGORY_GROUPS}
              defaultSelected={isEdit ? ["Subcategory one"] : []}
              idPrefix="product-subcategories"
            />

            <MultiSelectField
              label="Promotions"
              hint="The product appears in every promotion you tick."
              groups={[{ items: PROMOTIONS }]}
              defaultSelected={isEdit ? [PROMOTIONS[0]] : []}
              idPrefix="product-promotions"
            />
          </SectionCard>

          {isEdit && (
            <Card className="gap-3 border-destructive/40 p-6">
              <h2 className="font-semibold text-destructive">Danger zone</h2>
              <p className="text-sm text-muted-foreground">
                Deleting a product removes it from the store and cannot be undone.
              </p>
              <Button
                type="button"
                variant="outline"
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
      <div className="sticky bottom-0 -mx-4 -mb-4 flex justify-end gap-2 border-t bg-background p-4 md:-mx-6 md:-mb-6 md:px-6">
        <Link href="/admin/products" className={buttonVariants({ variant: "outline" })}>
          Cancel
        </Link>
        <Button type="submit">{isEdit ? "Save changes" : "Create product"}</Button>
      </div>

      <DeleteDialog
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        entityLabel="product"
        name="Product name placeholder"
        onConfirm={() => router.push("/admin/products")}
      />
    </form>
  );
}