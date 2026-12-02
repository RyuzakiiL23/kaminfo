"use client";

import { useEffect, useState } from "react";
import { MdAdd, MdAddShoppingCart, MdCheck, MdRemove } from "react-icons/md";
import { Button } from "@/components/ui/button";
import { useCart } from "@/components/store/cart-provider";

type ProductPurchaseProps = {
  id: number;
  quantity: number; // stock available
};

export function ProductPurchase({ id, quantity }: ProductPurchaseProps) {
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const max = Math.min(quantity, 99);

  useEffect(() => {
    if (!added) return;
    const timer = setTimeout(() => setAdded(false), 1800);
    return () => clearTimeout(timer);
  }, [added]);

  if (quantity <= 0) {
    return (
      <Button size="lg" disabled className="w-full">
        Out of stock
      </Button>
    );
  }

  return (
    <div className="flex items-center gap-3">
      <div className="flex items-center rounded-md border">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label="Decrease quantity"
          disabled={qty <= 1}
          onClick={() => setQty((value) => value - 1)}
        >
          <MdRemove className="size-[18px]" aria-hidden />
        </Button>
        <span className="w-10 text-center text-sm font-semibold tabular-nums" aria-live="polite">
          {qty}
        </span>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label="Increase quantity"
          disabled={qty >= max}
          onClick={() => setQty((value) => value + 1)}
        >
          <MdAdd className="size-[18px]" aria-hidden />
        </Button>
      </div>

      <Button
        size="lg"
        className="flex-1"
        onClick={() => {
          add(id, qty, quantity);
          setAdded(true);
        }}
      >
        {added ? (
          <MdCheck className="size-5" aria-hidden />
        ) : (
          <MdAddShoppingCart className="size-5" aria-hidden />
        )}
        {added ? "Added to cart" : "Add to cart"}
      </Button>
    </div>
  );
}