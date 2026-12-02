import Link from "next/link";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

type ProductBreadcrumbProps = {
  name: string;
  category?: { id: number; name: string };
};

export function ProductBreadcrumb({ name, category }: ProductBreadcrumbProps) {
  return (
    <div className="mx-auto max-w-7xl px-6 pb-6 pt-8">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <Link href="/" className="hover:text-foreground">
              Home
            </Link>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          {category && (
            <>
              <BreadcrumbItem>
                <Link href={`/catalog?category=${category.id}`} className="hover:text-foreground">
                  {category.name}
                </Link>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
            </>
          )}
          <BreadcrumbPage>{name}</BreadcrumbPage>
        </BreadcrumbList>
      </Breadcrumb>
    </div>
  );
}