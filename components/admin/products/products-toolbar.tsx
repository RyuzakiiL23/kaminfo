"use client";

import type { ChangeEvent } from "react";
import Form from "next/form";
import { MdSearch } from "react-icons/md";
import { Input } from "@/components/ui/input";
import type { SelectOption } from "@/lib/admin/types";

const selectClass =
  "h-9 w-full rounded-md border border-input bg-transparent px-3 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 lg:w-44";

type ProductsToolbarProps = {
  q: string;
  category: string;
  brand: string;
  stock: string;
  categories: SelectOption[];
  brands: SelectOption[];
};

export function ProductsToolbar({
  q,
  category,
  brand,
  stock,
  categories,
  brands,
}: ProductsToolbarProps) {
  function submitOnChange(e: ChangeEvent<HTMLSelectElement>) {
    e.currentTarget.form?.requestSubmit();
  }

  return (
    <Form
      action="/admin/products"
      className="flex flex-col gap-3 border-b p-4 lg:flex-row lg:items-center"
    >
      <div className="relative flex-1">
        <MdSearch
          className="pointer-events-none absolute start-3 top-1/2 size-5 -translate-y-1/2 text-muted-foreground"
          aria-hidden
        />
        <Input
          type="search"
          name="q"
          defaultValue={q}
          placeholder="Search by name or SKU... (press Enter)"
          aria-label="Search products"
          className="ps-10"
        />
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:flex">
        <select
          name="category"
          defaultValue={category}
          onChange={submitOnChange}
          aria-label="Filter by category"
          className={selectClass}
        >
          <option value="">All categories</option>
          {categories.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name}
            </option>
          ))}
        </select>

        <select
          name="brand"
          defaultValue={brand}
          onChange={submitOnChange}
          aria-label="Filter by brand"
          className={selectClass}
        >
          <option value="">All brands</option>
          {brands.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name}
            </option>
          ))}
        </select>

        <select
          name="stock"
          defaultValue={stock}
          onChange={submitOnChange}
          aria-label="Filter by stock"
          className={selectClass}
        >
          <option value="">Any stock</option>
          <option value="in">In stock</option>
          <option value="low">Low stock</option>
          <option value="out">Out of stock</option>
        </select>
      </div>
    </Form>
  );
}