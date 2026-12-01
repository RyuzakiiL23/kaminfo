"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type PromotionOption = { id: number; name: string; isActive: boolean };

type PromotionsFieldProps = {
  promotions: PromotionOption[];
  defaults: { id: number; discount: number }[];
};

export function PromotionsField({ promotions, defaults }: PromotionsFieldProps) {
  // id -> discount text, only for the ticked promotions
  const [selected, setSelected] = useState<Record<number, string>>(() =>
    Object.fromEntries(defaults.map((item) => [item.id, String(item.discount)]))
  );

  function toggle(id: number, checked: boolean) {
    setSelected((prev) => {
      const next = { ...prev };
      if (checked) next[id] = prev[id] ?? "";
      else delete next[id];
      return next;
    });
  }

  function setDiscount(id: number, value: string) {
    setSelected((prev) => ({ ...prev, [id]: value }));
  }

  const count = Object.keys(selected).length;

  return (
    <div role="group" aria-labelledby="product-promotions-label" className="flex flex-col gap-2">
      <div className="flex items-baseline justify-between gap-2">
        <span id="product-promotions-label" className="text-sm font-medium">
          Promotions
        </span>
        <span className="text-xs tabular-nums text-muted-foreground">{count} selected</span>
      </div>
      <p className="-mt-1 text-xs text-muted-foreground">
        Tick a promotion, then enter how many DH it takes off this product.
      </p>

      {promotions.length === 0 ? (
        <p className="rounded-md border border-dashed p-3 text-sm text-muted-foreground">
          No promotions yet.
        </p>
      ) : (
        <ul className="max-h-72 overflow-y-auto rounded-md border">
          {promotions.map((promotion) => {
            const checked = promotion.id in selected;
            const id = `product-promotion-${promotion.id}`;
            return (
              <li
                key={promotion.id}
                className="flex flex-col gap-2 border-b px-3 py-2.5 last:border-b-0"
              >
                <div className="flex items-center gap-2.5">
                  <Checkbox
                    id={id}
                    checked={checked}
                    onCheckedChange={(value) => toggle(promotion.id, value === true)}
                  />
                  <Label htmlFor={id} className="flex-1 cursor-pointer font-normal">
                    {promotion.name}
                  </Label>
                  {!promotion.isActive && <Badge variant="secondary">Inactive</Badge>}
                </div>

                {checked && (
                  <>
                    <input type="hidden" name="promotionIds" value={promotion.id} />
                    <div className="relative ms-7">
                      <Input
                        name={`discount-${promotion.id}`}
                        type="number"
                        inputMode="numeric"
                        min={1}
                        step={1}
                        required
                        placeholder="Discount"
                        aria-label={`Discount for ${promotion.name}`}
                        value={selected[promotion.id]}
                        onChange={(e) => setDiscount(promotion.id, e.target.value)}
                        className="pe-12 tabular-nums"
                      />
                      <span className="pointer-events-none absolute end-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
                        DH
                      </span>
                    </div>
                  </>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}