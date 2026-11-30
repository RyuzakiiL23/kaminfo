import { MdChevronLeft, MdChevronRight } from "react-icons/md";
import { Button } from "@/components/ui/button";

export function ListPagination() {
  return (
    <div className="flex items-center justify-between gap-3 border-t p-4">
      <p className="text-sm text-muted-foreground">
        Showing <span className="font-semibold text-foreground">1–8</span> of{" "}
        <span className="font-semibold text-foreground">00</span>
      </p>
      <div className="flex items-center gap-2">
        <Button variant="outline" size="icon" aria-label="Previous page" disabled>
          <MdChevronLeft className="size-5" aria-hidden />
        </Button>
        <Button variant="outline" size="icon" aria-label="Next page">
          <MdChevronRight className="size-5" aria-hidden />
        </Button>
      </div>
    </div>
  );
}