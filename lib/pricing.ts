export function getFinalPrice(price: number, discounts: number[]) {
  const best = Math.max(0, ...discounts);
  return Math.max(price - best, 0);
}