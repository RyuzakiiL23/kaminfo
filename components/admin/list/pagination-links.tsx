import Link from "next/link";
import { MdChevronLeft, MdChevronRight } from "react-icons/md";
import { Button, buttonVariants } from "@/components/ui/button";
import { PAGE_SIZE } from "@/lib/admin/pagination";

type PaginationLinksProps = {
  basePath: string;
  q: string;
  page: number;
  totalPages: number;
  total: number;
  extraParams?: Record<string, string>;
};

function pageHref(
  basePath: string,
  q: string,
  extraParams: Record<string, string>,
  page: number
) {
  const params = new URLSearchParams();
  if (q) params.set("q", q);
  for (const [key, value] of Object.entries(extraParams)) {
    if (value) params.set(key, value);
  }
  if (page > 1) params.set("page", String(page));
  const query = params.toString();
  return query ? `${basePath}?${query}` : basePath;
}

export function PaginationLinks({
  basePath,
  q,
  page,
  totalPages,
  total,
  extraParams = {},
}: PaginationLinksProps) {
  const from = total === 0 ? 0 : (page - 1) * PAGE_SIZE + 1;
  const to = Math.min(page * PAGE_SIZE, total);

  return (
    <div className="flex items-center justify-between gap-3 border-t p-4">
      <p className="text-sm text-muted-foreground">
        Showing{" "}
        <span className="font-semibold tabular-nums text-foreground">
          {from}–{to}
        </span>{" "}
        of <span className="font-semibold tabular-nums text-foreground">{total}</span>
      </p>

      <div className="flex items-center gap-2">
        {page > 1 ? (
          <Link
            href={pageHref(basePath, q, extraParams, page - 1)}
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

        {page < totalPages ? (
          <Link
            href={pageHref(basePath, q, extraParams, page + 1)}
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
      </div>
    </div>
  );
}