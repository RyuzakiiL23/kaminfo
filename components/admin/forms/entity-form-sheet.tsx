"use client";

import type { FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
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

const PARENT_CATEGORIES = [
  "Category one",
  "Category two",
  "Category three",
  "Category four",
];

type EntityFormSheetProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  mode: "add" | "edit";
  entityLabel: string;
  withParentCategory?: boolean;
};

export function EntityFormSheet({
  open,
  onOpenChange,
  mode,
  entityLabel,
  withParentCategory = false,
}: EntityFormSheetProps) {
  const isEdit = mode === "edit";

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    onOpenChange(false);
  }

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

        <form onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col">
          <div className="flex flex-1 flex-col gap-5 overflow-y-auto p-4">
            {withParentCategory && (
              <Field id={`${entityLabel}-parent`} label="Category">
                <Select defaultValue={isEdit ? PARENT_CATEGORIES[0] : undefined}>
                  <SelectTrigger id={`${entityLabel}-parent`} className="w-full">
                    <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                  <SelectContent>
                    {PARENT_CATEGORIES.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>
            )}

            <Field id={`${entityLabel}-name`} label="Name">
              <Input
                id={`${entityLabel}-name`}
                placeholder="Name"
                defaultValue={isEdit ? "Name placeholder" : undefined}
              />
            </Field>

            <Field id={`${entityLabel}-description`} label="Description">
              <Textarea
                id={`${entityLabel}-description`}
                rows={4}
                placeholder="Short description"
                defaultValue={
                  isEdit ? "Description placeholder for this " + entityLabel + "." : undefined
                }
              />
            </Field>

            <ImageUploadField
              label="Images"
              max={2}
              hint="PNG or JPG. The first image is the main one."
              idPrefix={`${entityLabel}-image`}
            />
          </div>

          <SheetFooter className="flex-row justify-end gap-2 border-t">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">{isEdit ? "Save changes" : `Create ${entityLabel}`}</Button>
          </SheetFooter>
        </form>
      </SheetContent>
    </Sheet>
  );
}