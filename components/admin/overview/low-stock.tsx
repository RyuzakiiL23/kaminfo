import { MdImage, MdWarningAmber } from "react-icons/md";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const ITEMS = [{ left: 3 }, { left: 2 }, { left: 1 }, { left: 1 }];

export function LowStock() {
  return (
    <Card className="gap-4 p-5">
      <div className="flex items-center gap-2">
        <MdWarningAmber className="size-5 text-destructive" aria-hidden />
        <h2 className="font-semibold">Low stock</h2>
      </div>

      <ul className="flex flex-col gap-4">
        {ITEMS.map(({ left }, i) => (
          <li key={i} className="flex items-center gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground">
              <MdImage className="size-5" aria-hidden />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">Product name placeholder</p>
              <p className="text-xs text-muted-foreground">SKU: 000000</p>
            </div>
            <span className="text-sm font-bold tabular-nums text-destructive">
              {left} left
            </span>
          </li>
        ))}
      </ul>

      <Button variant="outline" className="w-full">
        Manage stock
      </Button>
    </Card>
  );
}