"use client";

import { useEffect, useRef, useState, type ChangeEvent } from "react";
import Image from "next/image";
import { MdAddPhotoAlternate, MdClose } from "react-icons/md";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type ImageUploadFieldProps = {
  label: string;
  max: number;
  hint?: string;
  slotLabels?: string[];
  defaultImages?: (string | null)[];
  columnsClassName?: string;
  aspectClassName?: string;
  idPrefix?: string;
};

function release(url: string | null | undefined) {
  if (url && url.startsWith("blob:")) URL.revokeObjectURL(url);
}

export function ImageUploadField({
  label,
  max,
  hint,
  slotLabels,
  defaultImages,
  columnsClassName = "grid-cols-2",
  aspectClassName = "aspect-[4/3]",
  idPrefix = "image",
}: ImageUploadFieldProps) {
  const [previews, setPreviews] = useState<(string | null)[]>(() =>
    Array.from({ length: max }, (_, i) => defaultImages?.[i] ?? null)
  );

  // Free the temporary preview URLs when the field unmounts.
  const latest = useRef(previews);
  useEffect(() => {
    latest.current = previews;
  }, [previews]);
  useEffect(() => {
    return () => {
      latest.current.forEach(release);
    };
  }, []);

  function setSlot(index: number, file: File | null) {
    release(previews[index]);
    const url = file ? URL.createObjectURL(file) : null;
    setPreviews((prev) => prev.map((p, i) => (i === index ? url : p)));
  }

  function handleChange(index: number, e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) setSlot(index, file);
    e.target.value = "";
  }

  const labelId = `${idPrefix}-label`;

  return (
    <div role="group" aria-labelledby={labelId} className="flex flex-col gap-3">
      <div className="flex flex-col gap-0.5">
        <span id={labelId} className="text-sm font-medium">
          {label}
        </span>
        {hint && <span className="text-xs text-muted-foreground">{hint}</span>}
      </div>

      <div className={cn("grid gap-3", columnsClassName)}>
        {previews.map((url, i) => {
          const slotLabel = slotLabels?.[i] ?? `Image ${i + 1}`;
          const id = `${idPrefix}-${i}`;

          if (url) {
            return (
              <div
                key={i}
                className={cn(
                  "relative overflow-hidden rounded-md border bg-muted",
                  aspectClassName
                )}
              >
                <Image
                  src={url}
                  alt={slotLabel}
                  fill
                  unoptimized
                  className="object-cover"
                />
                <span className="absolute bottom-2 start-2 rounded bg-background/90 px-1.5 py-0.5 text-xs font-medium">
                  {slotLabel}
                </span>
                <Button
                  type="button"
                  variant="secondary"
                  size="icon"
                  className="absolute end-2 top-2 size-7 rounded-full"
                  aria-label={`Remove ${slotLabel}`}
                  onClick={() => setSlot(i, null)}
                >
                  <MdClose className="size-4" aria-hidden />
                </Button>
              </div>
            );
          }

          return (
            <label
              key={i}
              htmlFor={id}
              className={cn(
                "flex cursor-pointer flex-col items-center justify-center gap-1 rounded-md border border-dashed bg-muted/40 p-3 text-center text-muted-foreground transition-colors hover:border-primary hover:bg-secondary/40 hover:text-foreground has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring",
                aspectClassName
              )}
            >
              <MdAddPhotoAlternate className="size-7" aria-hidden />
              <span className="text-xs font-medium">{slotLabel}</span>
              <span className="text-xs">Click to upload</span>
              <input
                id={id}
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={(e) => handleChange(i, e)}
              />
            </label>
          );
        })}
      </div>
    </div>
  );
}