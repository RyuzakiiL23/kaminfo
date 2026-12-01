export const PAGE_SIZE = 10;

export function firstParam(value?: string | string[]) {
  return Array.isArray(value) ? value[0] : value;
}

export function parsePage(value?: string | string[]) {
  const page = Number(firstParam(value));
  return Number.isInteger(page) && page > 0 ? page : 1;
}