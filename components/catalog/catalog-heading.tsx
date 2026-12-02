import Link from "next/link";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

type CatalogHeadingProps = {
  title: string;
  description?: string;
  crumb?: string;
};

export function CatalogHeading({ title, description, crumb }: CatalogHeadingProps) {
  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 pb-6 pt-8">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <Link href="/" className="hover:text-foreground">
              Home
            </Link>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          {crumb ? (
            <>
              <BreadcrumbItem>
                <Link href="/catalog" className="hover:text-foreground">
                  Catalog
                </Link>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbPage>{crumb}</BreadcrumbPage>
            </>
          ) : (
            <BreadcrumbPage>Catalog</BreadcrumbPage>
          )}
        </BreadcrumbList>
      </Breadcrumb>

      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
        {description && (
          <p className="max-w-prose text-muted-foreground">{description}</p>
        )}
      </div>
    </div>
  );
}