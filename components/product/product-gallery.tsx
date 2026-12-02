"use client";

import { useState } from "react";
import { MdImage } from "react-icons/md";
import { Badge } from "@/components/ui/badge";
import { StoreImage } from "@/components/store/store-image";
import { cn } from "@/lib/utils";
import { formatDH } from "@/lib/format";

type ProductGalleryProps = {
  images: string[];
  name: string;
  discount: number;
};

export function ProductGallery({ images, name, discount }: ProductGalleryProps) {
  const [index, setIndex] = useState(0);
  const current = images[index] ?? null;

  return (
    <div className="flex flex-col gap-4">
      <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-lg border bg-muted text-muted-foreground">
        {current ? (
          <StoreImage
            src={current}
            alt={name}
            fill
            priority
            sizes="(min-width: 1024px) 58vw, 100vw"
            className="object-contain"
          />
        ) : (
          <MdImage className="size-16" aria-hidden />
        )}
        {discount > 0 && (
          <Badge
            variant="destructive"
            className="absolute start-4 top-4 bg-destructive text-white tabular-nums"
          >
            -{formatDH(discount)}
          </Badge>
        )}
      </div>

      {images.length > 1 && (
        <div className="grid grid-cols-6 gap-3">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              aria-label={`Show image ${i + 1}`}
              aria-current={i === index}
              onClick={() => setIndex(i)}
              className={cn(
                "relative aspect-square overflow-hidden rounded-md border bg-muted",
                i === index && "border-primary ring-1 ring-primary"
              )}
            >
              <StoreImage src={src} alt="" fill sizes="100px" className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}