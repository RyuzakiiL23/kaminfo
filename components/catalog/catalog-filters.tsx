"use client";

import Form from "next/form";
import Link from "next/link";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Field } from "@/components/checkout/field";
import { clearFiltersHref, type CatalogParams } from "@/lib/store/catalog";
import type { CatalogFilterOptions } from "@/lib/store/types";

const selectClass =
  "h-9 w-full rounded-md border border-input bg-transparent px-3 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50";

type CatalogFiltersProps = {
  params: CatalogParams;
  options: CatalogFilterOptions;
  idPrefix: string;
  onNavigate?: () => void;
};

export function CatalogFilters({
  params,
  options,
  idPrefix,
  onNavigate,
}: CatalogFiltersProps) {
  return (
    <Form action="/catalog" onSubmit={onNavigate} className="flex flex-col gap-5">
      {params.q && <input type="hidden" name="q" value={params.q} />}
      {params.sort !== "new" && <input type="hidden" name="sort" value={params.sort} />}

      <Field id={`${idPrefix}-category`} label="Category">
        <select
          id={`${idPrefix}-category`}
          name="category"
          defaultValue={params.category ?? ""}
          className={selectClass}
        >
          <option value="">All categories</option>
          {options.categories.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name}
            </option>
          ))}
        </select>
      </Field>

      <Field id={`${idPrefix}-subcategory`} label="Subcategory">
        <select
          id={`${idPrefix}-subcategory`}
          name="subcategory"
          defaultValue={params.subcategory ?? ""}
          className={selectClass}
        >
          <option value="">All subcategories</option>
          {options.subcategoryGroups.map((group) => (
            <optgroup key={group.label} label={group.label}>
              {group.items.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
      </Field>

      <Field id={`${idPrefix}-brand`} label="Brand">
        <select
          id={`${idPrefix}-brand`}
          name="brand"
          defaultValue={params.brand ?? ""}
          className={selectClass}
        >
          <option value="">All brands</option>
          {options.brands.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name}
            </option>
          ))}
        </select>
      </Field>

      <Field id={`${idPrefix}-promotion`} label="Promotion">
        <select
          id={`${idPrefix}-promotion`}
          name="promotion"
          defaultValue={params.promotion ?? ""}
          className={selectClass}
        >
          <option value="">Any promotion</option>
          {options.promotions.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name}
            </option>
          ))}
        </select>
      </Field>

      <div className="flex flex-col gap-2">
        <span className="text-sm font-medium">Price (DH)</span>
        <div className="flex items-center gap-2">
          <Input
            name="min"
            type="number"
            inputMode="numeric"
            min={0}
            step={1}
            placeholder="Min"
            aria-label="Minimum price"
            defaultValue={params.min ?? undefined}
            className="tabular-nums"
          />
          <span className="text-muted-foreground">–</span>
          <Input
            name="max"
            type="number"
            inputMode="numeric"
            min={0}
            step={1}
            placeholder="Max"
            aria-label="Maximum price"
            defaultValue={params.max ?? undefined}
            className="tabular-nums"
          />
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <label className="flex items-center gap-2.5 text-sm">
          <input
            type="checkbox"
            name="stock"
            value="1"
            defaultChecked={params.inStock}
            className="size-4 accent-primary"
          />
          In stock only
        </label>
        <label className="flex items-center gap-2.5 text-sm">
          <input
            type="checkbox"
            name="offers"
            value="1"
            defaultChecked={params.offers}
            className="size-4 accent-primary"
          />
          On sale only
        </label>
      </div>

      <div className="flex gap-2">
        <Button type="submit" className="flex-1">
          Apply filters
        </Button>
        <Link
          href={clearFiltersHref(params)}
          onClick={onNavigate}
          className={buttonVariants({ variant: "outline" })}
        >
          Clear
        </Link>
      </div>
    </Form>
  );
}