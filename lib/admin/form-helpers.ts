// A file input with nothing selected still sends an empty File, so ignore it.
export function getFile(formData: FormData, key: string) {
  const value = formData.get(key);
  return value instanceof File && value.size > 0 ? value : null;
}

export function parseId(value: unknown) {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
}

// Several ids from checkboxes with the same name, without duplicates.
export function parseIds(values: FormDataEntryValue[]) {
  const ids = new Set<number>();
  for (const value of values) {
    const id = parseId(value);
    if (id) ids.add(id);
  }
  return [...ids];
}

// Whole numbers only: no decimals, no signs, at most 9 digits.
export function parseWholeNumber(value: FormDataEntryValue | null) {
  if (typeof value !== "string") return null;
  const text = value.trim();
  return /^\d{1,9}$/.test(text) ? Number(text) : null;
}

// MySQL "duplicate value" error from Prisma
export function isUniqueError(error: unknown) {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    (error as { code: unknown }).code === "P2002"
  );
}