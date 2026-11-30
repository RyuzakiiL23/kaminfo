import { MdImage } from "react-icons/md";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { RowActions } from "@/components/admin/list/row-actions";

type EntityTableProps = {
  entityLabel: string;
  onEdit: () => void;
  extraColumn?: string;
  rows?: number;
};

function Thumb({ className = "size-10" }: { className?: string }) {
  return (
    <div
      className={`flex shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground ${className}`}
    >
      <MdImage className="size-4" aria-hidden />
    </div>
  );
}

export function EntityTable({
  entityLabel,
  onEdit,
  extraColumn,
  rows = 6,
}: EntityTableProps) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="ps-5">Name</TableHead>
          <TableHead className="hidden md:table-cell">Description</TableHead>
          {extraColumn && (
            <TableHead className="hidden sm:table-cell">{extraColumn}</TableHead>
          )}
          <TableHead className="hidden lg:table-cell">Images</TableHead>
          <TableHead className="hidden text-end sm:table-cell">Products</TableHead>
          <TableHead className="w-14 pe-5">
            <span className="sr-only">Actions</span>
          </TableHead>
        </TableRow>
      </TableHeader>

      <TableBody>
        {Array.from({ length: rows }).map((_, i) => (
          <TableRow key={i}>
            <TableCell className="ps-5">
              <div className="flex items-center gap-3">
                <Thumb />
                <span className="truncate text-sm font-semibold">Name placeholder</span>
              </div>
            </TableCell>

            <TableCell className="hidden max-w-xs truncate text-sm text-muted-foreground md:table-cell">
              Short description placeholder for this {entityLabel}.
            </TableCell>

            {extraColumn && (
              <TableCell className="hidden sm:table-cell">
                <Badge variant="secondary">Category one</Badge>
              </TableCell>
            )}

            <TableCell className="hidden lg:table-cell">
              <div className="flex gap-1.5">
                <Thumb className="size-8" />
                <Thumb className="size-8" />
              </div>
            </TableCell>

            <TableCell className="hidden text-end text-sm tabular-nums sm:table-cell">
              00
            </TableCell>

            <TableCell className="pe-5">
              <RowActions
                entityLabel={entityLabel}
                name="Name placeholder"
                onEdit={onEdit}
              />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}