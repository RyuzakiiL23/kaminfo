"use client";

import type { ChangeEvent } from "react";
import Form from "next/form";
import Link from "next/link";
import { MdClose } from "react-icons/md";
import { MobileFilters } from "@/components/catalog/mobile-filters";
import { SORT_OPTIONS, clearFiltersHref, type CatalogParams } from "@/lib/store/catalog";
import type { CatalogFilterOptions } from "@/lib/store/types";

export type FilterChip = { label: string; href: string };

type CatalogToolbarProps = {
  params: CatalogParams;
  options: CatalogFilterOptions;
  chips: FilterChip[];
  total: number;
  from: number;
  to: number;
};

const selectClass =
  "h-9 w-full rounded-md border border-input bg-transparent px-3 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 sm:w-52";

export function CatalogToolbar({
  params,
  options,
  chips,
  total,
  from,
  to,
}: CatalogToolbarProps) {
  // The sort form keeps every current filter as hidden fields.
  const hidden: [string, string | number | boolean | null][] = [
    ["q", params.q],
    ["category", params.category],
    ["subcategory", params.subcategory],
    ["brand", params.brand],
    ["promotion", params.promotion],
    ["offers", params.offers && "1"],
    ["stock", params.inStock && "1"],
    ["min", params.min],
    ["max", params.max],
  ];

  function submitOnChange(e: ChangeEvent<HTMLSelectElement>) {
    e.currentTarget.form?.requestSubmit();
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">
          Showing{" "}
          <span className="font-semibold tabular-nums text-foreground">
            {from}–{to}
          </span>{" "}
          of <span className="font-semibold tabular-nums text-foreground">{total}</span>{" "}
          product{total === 1 ? "" : "s"}
        </p>

        <div className="flex items-center gap-3">
          <MobileFilters params={params} options={options} />

          <Form action="/catalog" key={params.sort}>
            {hidden.map(([name, value]) =>
              value === null || value === false || value === "" ? null : (
                <input key={name} type="hidden" name={name} value={String(value)} />
              )
            )}
            <select
              name="sort"
              defaultValue={params.sort}
              onChange={submitOnChange}
              aria-label="Sort products"
              className={selectClass}
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </Form>
        </div>
      </div>

      {chips.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          {chips.map((chip) => (
            <Link
              key={chip.label}
              href={chip.href}
              aria-label={`Remove filter: ${chip.label}`}
              className="inline-flex items-center gap-1.5 rounded-full border bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground transition-colors hover:bg-secondary/70"
            >
              {chip.label}
              <MdClose className="size-3.5" aria-hidden />
            </Link>
          ))}
          {chips.length > 1 && (
            <Link
              href={clearFiltersHref(params)}
              className="text-xs font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
            >
              Clear all
            </Link>
          )}
        </div>
      )}
    </div>
  );
}