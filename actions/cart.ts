"use server";

import { getProductsByIds } from "@/lib/queries/store";

export async function getCartProducts(ids: number[]) {
  const clean = [...new Set(ids)]
    .filter((id) => Number.isInteger(id) && id > 0)
    .slice(0, 50);
  return getProductsByIds(clean);
}