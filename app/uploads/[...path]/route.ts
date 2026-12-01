import { readFile } from "node:fs/promises";
import { resolveUploadPath } from "@/lib/storage/uploads";

const notFound = () => new Response("Not found", { status: 404 });

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ path: string[] }> }
) {
  const { path: segments } = await params;
  const relativePath = segments.join("/");

  if (!relativePath.endsWith(".webp")) return notFound();

  const fullPath = resolveUploadPath(relativePath);
  if (!fullPath) return notFound();

  try {
    const file = await readFile(fullPath);
    return new Response(new Uint8Array(file), {
      headers: {
        "Content-Type": "image/webp",
        "Cache-Control": "public, max-age=31536000, immutable",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return notFound();
  }
}