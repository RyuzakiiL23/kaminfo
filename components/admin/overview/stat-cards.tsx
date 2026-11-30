import {
  MdLaptopMac,
  MdCategory,
  MdBrandingWatermark,
  MdLocalOffer,
} from "react-icons/md";
import type { IconType } from "react-icons";
import { Card } from "@/components/ui/card";

const STATS: { label: string; hint: string; Icon: IconType }[] = [
  { label: "Products", hint: "00 out of stock", Icon: MdLaptopMac },
  { label: "Categories", hint: "00 subcategories", Icon: MdCategory },
  { label: "Brands", hint: "00 with products", Icon: MdBrandingWatermark },
  { label: "Active promotions", hint: "00 ending soon", Icon: MdLocalOffer },
];

export function StatCards() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {STATS.map(({ label, hint, Icon }) => (
        <Card key={label} className="flex-row items-center gap-4 p-5">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-md bg-muted text-primary">
            <Icon className="size-6" aria-hidden />
          </div>
          <div className="flex min-w-0 flex-col">
            <span className="text-sm text-muted-foreground">{label}</span>
            <span className="text-3xl font-extrabold tabular-nums">00</span>
            <span className="truncate text-xs text-muted-foreground">{hint}</span>
          </div>
        </Card>
      ))}
    </div>
  );
}