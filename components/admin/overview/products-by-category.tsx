import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

const CATEGORIES = [
  { name: "Category one", value: 80 },
  { name: "Category two", value: 55 },
  { name: "Category three", value: 35 },
  { name: "Category four", value: 20 },
];

export function ProductsByCategory() {
  return (
    <Card className="gap-4 p-5">
      <div>
        <h2 className="font-semibold">Products by category</h2>
        <p className="text-sm text-muted-foreground">Share of the catalog.</p>
      </div>

      <ul className="flex flex-col gap-4">
        {CATEGORIES.map(({ name, value }) => (
          <li key={name} className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium">{name}</span>
              <span className="tabular-nums text-muted-foreground">00 products</span>
            </div>
            <Progress value={value} className="h-2" />
          </li>
        ))}
      </ul>
    </Card>
  );
}