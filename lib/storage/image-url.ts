// Turns the path stored in the database into the public URL.
export function imageUrl(path: string) {
  return `/uploads/${path}`;
}