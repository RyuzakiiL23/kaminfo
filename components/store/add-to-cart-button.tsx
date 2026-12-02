"use client";

import { useEffect, useState } from "react";
import { MdAddShoppingCart, MdCheck } from "react-icons/md";
import { Button } from "@/components/ui/button";
import { useCart } from "@/components/store/cart-provider";

type AddToCartButtonProps = {
  id: number;
  quantity: number; // stock available
  className?: string;
};

export function AddToCartButton({ id, quantity, className }: AddToCartButtonProps) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);
  const soldOut = quantity <= 0;

  useEffect(() => {
    if (!added) return;
    const timer = setTimeout(() => setAdded(false), 1500);
    return () => clearTimeout(timer);
  }, [added]);

  return (
    <Button
      size="sm"
      className={className}
      disabled={soldOut}
      onClick={() => {
        add(id, 1, quantity);
        setAdded(true);
      }}
    >
      {added ? (
        <MdCheck className="size-[18px]" aria-hidden />
      ) : (
        <MdAddShoppingCart className="size-[18px]" aria-hidden />
      )}
      {soldOut ? "Sold out" : added ? "Added" : "Add"}
    </Button>
  );
}