import Link from "next/link";
import { MdChevronLeft, MdChevronRight } from "react-icons/md";
import { Button, buttonVariants } from "@/components/ui/button";
import { catalogHref, type CatalogParams } from "@/lib/store/catalog";

type CatalogPaginationProps = {
  params: CatalogParams;
  page: number;
  totalPages: number;
};

export function CatalogPagination({ params, page, totalPages }: CatalogPaginationProps) {
  if (totalPages <= 1) return null;

  const start = Math.max(1, Math.min(page - 2, totalPages - 4));
  const end = Math.min(totalPages, start + 4);
  const pages = Array.from({ length: end - start + 1 }, (_, i) => start + i);

  return (
    <nav aria-label="Pagination" className="flex items-center justify-center gap-1.5 pt-4">
      {page > 1 ? (
        <Link
          href={catalogHref(params, { page: page - 1 })}
          aria-label="Previous page"
          className={buttonVariants({ variant: "outline", size: "icon" })}
        >
          <MdChevronLeft className="size-5" aria-hidden />
        </Link>
      ) : (
        <Button variant="outline" size="icon" aria-label="Previous page" disabled>
          <MdChevronLeft className="size-5" aria-hidden />
        </Button>
      )}

      {pages.map((n) => (
        <Link
          key={n}
          href={catalogHref(params, { page: n })}
          aria-current={n === page ? "page" : undefined}
          className={buttonVariants({
            variant: n === page ? "default" : "outline",
            size: "icon",
            className: "tabular-nums",
          })}
        >
          {n}
        </Link>
      ))}

      {page < totalPages ? (
        <Link
          href={catalogHref(params, { page: page + 1 })}
          aria-label="Next page"
          className={buttonVariants({ variant: "outline", size: "icon" })}
        >
          <MdChevronRight className="size-5" aria-hidden />
        </Link>
      ) : (
        <Button variant="outline" size="icon" aria-label="Next page" disabled>
          <MdChevronRight className="size-5" aria-hidden />
        </Button>
      )}
    </nav>
  );
}