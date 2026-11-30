import { MdSearch } from "react-icons/md";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type FilterSelectProps = {
  label: string;
  options: string[];
};

function FilterSelect({ label, options }: FilterSelectProps) {
  return (
    <Select>
      <SelectTrigger className="w-full lg:w-44" aria-label={label}>
        <SelectValue placeholder={label} />
      </SelectTrigger>
      <SelectContent>
        {options.map((option) => (
          <SelectItem key={option} value={option}>
            {option}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

export function ProductsToolbar() {
  return (
    <div className="flex flex-col gap-3 border-b p-4 lg:flex-row lg:items-center">
      <div className="relative flex-1">
        <MdSearch
          className="pointer-events-none absolute start-3 top-1/2 size-5 -translate-y-1/2 text-muted-foreground"
          aria-hidden
        />
        <Input
          type="search"
          placeholder="Search products by name or SKU..."
          aria-label="Search products"
          className="ps-10"
        />
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:flex">
        <FilterSelect
          label="All categories"
          options={["Category one", "Category two", "Category three"]}
        />
        <FilterSelect
          label="All brands"
          options={["Brand one", "Brand two", "Brand three"]}
        />
        <FilterSelect
          label="Any stock"
          options={["In stock", "Low stock", "Out of stock"]}
        />
      </div>
    </div>
  );
}