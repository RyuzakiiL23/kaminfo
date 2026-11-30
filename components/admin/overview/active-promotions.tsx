import { MdImage } from "react-icons/md";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

const PROMOTIONS = ["Promotion one", "Promotion two", "Promotion three"];

export function ActivePromotions() {
  return (
    <Card className="gap-4 p-5">
      <h2 className="font-semibold">Active promotions</h2>

      <ul className="flex flex-col gap-4">
        {PROMOTIONS.map((name) => (
          <li key={name} className="flex items-center gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground">
              <MdImage className="size-5" aria-hidden />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">{name}</p>
              <p className="text-xs text-muted-foreground">00 products</p>
            </div>
            <Badge className="bg-success-container text-success-container-foreground">
              Active
            </Badge>
          </li>
        ))}
      </ul>
    </Card>
  );
}