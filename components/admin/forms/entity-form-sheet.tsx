"use client";

import { useState, useTransition, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Textarea } from "@/components/ui/textarea";
import { Field } from "@/components/checkout/field";
import { ImageUploadField } from "@/components/admin/forms/image-upload-field";
import type { ActionResult, EntityRow, SelectOption } from "@/lib/admin/types";

type ExtraFields = {
  parentOptions?: SelectOption[];
  parentLabel?: string;
  withActive?: boolean;
};

type EntityFormProps = ExtraFields & {
  entityLabel: string;
  row: EntityRow | null;
  action: (formData: FormData) => Promise<ActionResult>;
  onClose: () => void;
};

function EntityForm({
  entityLabel,
  row,
  action,
  onClose,
  parentOptions,
  parentLabel = "Category",
  withActive,
}: EntityFormProps) {
  const isEdit = row !== null;
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const noParents = parentOptions !== undefined && parentOptions.length === 0;

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    setError(null);

    startTransition(async () => {
      const result = await action(formData);
      if (result.error) setError(result.error);
      else onClose();
    });
  }

  return (
    <form onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col">
      {row && <input type="hidden" name="id" value={row.id} />}

      <div className="flex flex-1 flex-col gap-5 overflow-y-auto p-4">
        {parentOptions && (
          <Field id={`${entityLabel}-parent`} label={parentLabel}>
            <select
              id={`${entityLabel}-parent`}
              name="categoryId"
              required
              defaultValue={row?.parentId ?? ""}
              className="h-9 w-full rounded-md border border-input bg-transparent px-3 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
            >
              <option value="" disabled>
                Select a {parentLabel.toLowerCase()}
              </option>
              {parentOptions.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.name}
                </option>
              ))}
            </select>
            {noParents && (
              <p className="text-xs text-muted-foreground">
                Create a {parentLabel.toLowerCase()} first.
              </p>
            )}
          </Field>
        )}

        <Field id={`${entityLabel}-name`} label="Name">
          <Input
            id={`${entityLabel}-name`}
            name="name"
            required
            maxLength={100}
            defaultValue={row?.name}
          />
        </Field>

        <Field id={`${entityLabel}-description`} label="Description">
          <Textarea
            id={`${entityLabel}-description`}
            name="description"
            rows={4}
            maxLength={2000}
            defaultValue={row?.description}
          />
        </Field>

        {withActive && (
          <label className="flex items-start gap-2.5 text-sm">
            <input
              type="checkbox"
              name="isActive"
              defaultChecked={row ? row.active : true}
              className="mt-0.5 size-4 accent-primary"
            />
            <span className="flex flex-col">
              <span className="font-medium">Active</span>
              <span className="text-muted-foreground">
                Discounts only apply to products while the promotion is active.
              </span>
            </span>
          </label>
        )}

        <ImageUploadField
          label="Images"
          max={2}
          hint="JPG, PNG or WebP, 5 MB max each. The main image is required."
          slotLabels={["Main image", "Second image"]}
          defaultImages={row ? [row.image1, row.image2] : undefined}
          idPrefix={`${entityLabel}-image`}
        />

        {error && (
          <p role="alert" className="text-sm font-medium text-destructive">
            {error}
          </p>
        )}
      </div>

      <SheetFooter className="flex-row justify-end gap-2 border-t">
        <Button type="button" variant="outline" onClick={onClose} disabled={pending}>
          Cancel
        </Button>
        <Button type="submit" disabled={pending || noParents}>
          {pending ? "Saving..." : isEdit ? "Save changes" : `Create ${entityLabel}`}
        </Button>
      </SheetFooter>
    </form>
  );
}

type EntityFormSheetProps = ExtraFields & {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  formKey: number;
  entityLabel: string;
  row: EntityRow | null;
  action: (formData: FormData) => Promise<ActionResult>;
};

export function EntityFormSheet({
  open,
  onOpenChange,
  formKey,
  entityLabel,
  row,
  action,
  ...extra
}: EntityFormSheetProps) {
  const isEdit = row !== null;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="flex w-full flex-col gap-0 p-0 sm:max-w-lg">
        <SheetHeader className="border-b">
          <SheetTitle>
            {isEdit ? "Edit" : "Add"} {entityLabel}
          </SheetTitle>
          <SheetDescription>
            {isEdit ? "Update the details below." : "Fill in the details below."}
          </SheetDescription>
        </SheetHeader>

        <EntityForm
          key={formKey}
          entityLabel={entityLabel}
          row={row}
          action={action}
          onClose={() => onOpenChange(false)}
          {...extra}
        />
      </SheetContent>
    </Sheet>
  );
}