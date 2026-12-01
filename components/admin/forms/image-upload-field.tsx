"use client";

import { useEffect, useRef, useState, type ChangeEvent } from "react";
import Image from "next/image";
import { MdAddPhotoAlternate, MdClose } from "react-icons/md";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const MAX_FILE_SIZE = 5 * 1024 * 1024;

type Slot = {
  preview: string | null; // temporary URL of a newly chosen file
  existing: string | null; // URL of the image already saved
  removed: boolean;
};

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
  const [slots, setSlots] = useState<Slot[]>(() =>
    Array.from({ length: max }, (_, i) => ({
      preview: null,
      existing: defaultImages?.[i] ?? null,
      removed: false,
    }))
  );
  const [error, setError] = useState<string | null>(null);
  const inputs = useRef<(HTMLInputElement | null)[]>([]);

  // Free the temporary preview URLs when the field unmounts.
  const latest = useRef(slots);
  useEffect(() => {
    latest.current = slots;
  }, [slots]);
  useEffect(() => {
    return () => {
      latest.current.forEach((s) => s.preview && URL.revokeObjectURL(s.preview));
    };
  }, []);

  function updateSlot(index: number, change: Partial<Slot>) {
    setSlots((prev) =>
      prev.map((slot, i) => (i === index ? { ...slot, ...change } : slot))
    );
  }

  function handleChange(index: number, e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    const old = slots[index].preview;
    if (old) URL.revokeObjectURL(old);

    if (!file) {
      updateSlot(index, { preview: null });
      return;
    }
    if (file.size > MAX_FILE_SIZE) {
      e.target.value = "";
      updateSlot(index, { preview: null });
      setError("Each image must be 5 MB or smaller.");
      return;
    }

    setError(null);
    updateSlot(index, { preview: URL.createObjectURL(file), removed: false });
  }

  function handleRemove(index: number) {
    const input = inputs.current[index];
    if (input) input.value = "";
    const old = slots[index].preview;
    if (old) URL.revokeObjectURL(old);
    setError(null);
    updateSlot(index, { preview: null, removed: true });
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
        {slots.map((slot, i) => {
          const slotLabel = slotLabels?.[i] ?? `Image ${i + 1}`;
          const id = `${idPrefix}-${i}`;
          const src = slot.preview ?? (slot.removed ? null : slot.existing);

          return (
            <div key={i} className="relative">
              <input
                ref={(el) => {
                  inputs.current[i] = el;
                }}
                id={id}
                name={`image${i + 1}`}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                className="sr-only"
                onChange={(e) => handleChange(i, e)}
              />
              {slot.removed && !slot.preview && (
                <input type="hidden" name={`remove${i + 1}`} value="1" />
              )}

              {src ? (
                <div
                  className={cn(
                    "relative overflow-hidden rounded-md border bg-muted",
                    aspectClassName
                  )}
                >
                  <Image
                    src={src}
                    alt={slotLabel}
                    fill
                    unoptimized
                    className="object-cover"
                  />
                  <span className="absolute bottom-2 start-2 rounded bg-background/90 px-1.5 py-0.5 text-xs font-medium">
                    {slotLabel}
                  </span>
                  <label
                    htmlFor={id}
                    className="absolute bottom-2 end-2 cursor-pointer rounded bg-background/90 px-1.5 py-0.5 text-xs font-medium hover:bg-background"
                  >
                    Change
                  </label>
                  <Button
                    type="button"
                    variant="secondary"
                    size="icon"
                    className="absolute end-2 top-2 size-7 rounded-full"
                    aria-label={`Remove ${slotLabel}`}
                    onClick={() => handleRemove(i)}
                  >
                    <MdClose className="size-4" aria-hidden />
                  </Button>
                </div>
              ) : (
                <label
                  htmlFor={id}
                  className={cn(
                    "flex cursor-pointer flex-col items-center justify-center gap-1 rounded-md border border-dashed bg-muted/40 p-3 text-center text-muted-foreground transition-colors hover:border-primary hover:bg-secondary/40 hover:text-foreground has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring",
                    aspectClassName
                  )}
                >
                  <MdAddPhotoAlternate className="size-7" aria-hidden />
                  <span className="text-xs font-medium">{slotLabel}</span>
                  <span className="text-xs">Click to upload</span>
                </label>
              )}
            </div>
          );
        })}
      </div>

      {error && (
        <p role="alert" className="text-sm font-medium text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}