"use client";

import { useState } from "react";
import { MdMoreVert, MdEdit, MdDeleteOutline } from "react-icons/md";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { DeleteDialog } from "@/components/admin/list/delete-dialog";

type RowActionsProps = {
  entityLabel: string;
  name: string;
  onEdit: () => void;
  onDelete?: () => void | Promise<void>;
  deleteNote?: string;
};

export function RowActions({
  entityLabel,
  name,
  onEdit,
  onDelete,
  deleteNote,
}: RowActionsProps) {
  const [deleteOpen, setDeleteOpen] = useState(false);

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button variant="ghost" size="icon" aria-label={`Actions for ${name}`} />
          }
        >
          <MdMoreVert className="size-5" aria-hidden />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onClick={onEdit}>
            <MdEdit className="size-4" aria-hidden />
            Edit
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            variant="destructive"
            onClick={() => setDeleteOpen(true)}
          >
            <MdDeleteOutline className="size-4" aria-hidden />
            Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <DeleteDialog
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        entityLabel={entityLabel}
        name={name}
        onConfirm={onDelete}
      />
    </>
  );
}