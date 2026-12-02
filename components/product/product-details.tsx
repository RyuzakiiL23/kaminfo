import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableRow } from "@/components/ui/table";
import type { ProductDetail } from "@/lib/store/types";

export function ProductDetails({ product }: { product: ProductDetail }) {
  const rows: { label: string; value: React.ReactNode }[] = [
    ...(product.brand
      ? [
          {
            label: "Brand",
            value: (
              <Link href={`/catalog?brand=${product.brand.id}`} className="hover:underline">
                {product.brand.name}
              </Link>
            ),
          },
        ]
      : []),
    ...(product.sku ? [{ label: "SKU", value: product.sku }] : []),
    ...(product.ram ? [{ label: "RAM", value: product.ram }] : []),
    ...(product.cpu ? [{ label: "CPU", value: product.cpu }] : []),
    ...(product.storage ? [{ label: "Storage", value: product.storage }] : []),
    ...(product.categories.length > 0
      ? [{ label: "Categories", value: product.categories.map((c) => c.name).join(", ") }]
      : []),
    ...(product.subcategories.length > 0
      ? [{ label: "Subcategories", value: product.subcategories.map((s) => s.name).join(", ") }]
      : []),
  ];

  return (
    <section className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-6 pb-14 lg:grid-cols-12">
      <div className="flex max-w-prose flex-col gap-4 lg:col-span-7">
        <h2 className="text-2xl font-bold tracking-tight">Description</h2>
        {product.description ? (
          <p className="whitespace-pre-line text-pretty text-muted-foreground">
            {product.description}
          </p>
        ) : (
          <p className="text-muted-foreground">No description available.</p>
        )}
      </div>

      {rows.length > 0 && (
        <div className="lg:col-span-5">
          <Card className="gap-0 overflow-hidden p-0">
            <h2 className="border-b bg-muted px-4 py-2.5 text-sm font-semibold">
              Specifications
            </h2>
            <Table>
              <TableBody>
                {rows.map((row) => (
                  <TableRow key={row.label}>
                    <TableHead className="w-2/5 font-medium text-muted-foreground">
                      {row.label}
                    </TableHead>
                    <TableCell className="whitespace-normal">{row.value}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </div>
      )}
    </section>
  );
}