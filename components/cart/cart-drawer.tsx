"use client";

import Link from "next/link";
import {
  MdAdd,
  MdClose,
  MdDeleteOutline,
  MdImage,
  MdLock,
  MdRemove,
  MdShoppingCart,
} from "react-icons/md";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import { Separator } from "@/components/ui/separator";
import { StoreImage } from "@/components/store/store-image";
import { useCart } from "@/components/store/cart-provider";
import { formatDH } from "@/lib/format";

type CartDrawerProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function CartDrawer({ open, onOpenChange }: CartDrawerProps) {
  const { count, lines, subtotal, hasUnavailable, loading, setQty, remove } = useCart();
  const close = () => onOpenChange(false);
  const canCheckout = lines.length > 0 && !hasUnavailable && !loading;

  return (
    <Drawer swipeDirection="right" open={open} onOpenChange={onOpenChange}>
      <DrawerContent className="data-[swipe-direction=right]:w-full sm:data-[swipe-direction=right]:max-w-md">
        <DrawerHeader className="flex-row items-start justify-between gap-4 border-b text-start">
          <div className="flex flex-col gap-1">
            <DrawerTitle className="text-xl font-bold">Your cart ({count})</DrawerTitle>
            <DrawerDescription>Review your items before ordering.</DrawerDescription>
          </div>
          <DrawerClose
            render={<Button variant="ghost" size="icon" aria-label="Close cart" />}
          >
            <MdClose className="size-5" aria-hidden />
          </DrawerClose>
        </DrawerHeader>

        {count === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 p-6 text-center">
            <MdShoppingCart className="size-12 text-muted-foreground" aria-hidden />
            <p className="font-semibold">Your cart is empty</p>
            <Button variant="outline" onClick={close}>
              Continue shopping
            </Button>
          </div>
        ) : (
          <ul className="flex flex-1 flex-col gap-4 overflow-y-auto p-4">
            {lines.length === 0 && loading && (
              <li className="text-sm text-muted-foreground">Loading your cart...</li>
            )}

            {lines.map(({ product, qty, available }) => (
              <li key={product.id} className="flex gap-3 rounded-md border bg-card p-3">
                <div className="relative flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-md bg-muted text-muted-foreground">
                  {product.image ? (
                    <StoreImage
                      src={product.image}
                      alt=""
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  ) : (
                    <MdImage className="size-7" aria-hidden />
                  )}
                </div>

                <div className="flex min-w-0 flex-1 flex-col gap-1">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      {product.brand && (
                        <span className="text-xs font-medium text-primary">{product.brand}</span>
                      )}
                      <p className="truncate text-sm font-semibold">{product.name}</p>
                      {product.specs && (
                        <p className="truncate text-xs text-muted-foreground">{product.specs}</p>
                      )}
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="-me-1 -mt-1 size-8 shrink-0 text-muted-foreground"
                      aria-label={`Remove ${product.name}`}
                      onClick={() => remove(product.id)}
                    >
                      <MdDeleteOutline className="size-[18px]" aria-hidden />
                    </Button>
                  </div>

                  {available ? (
                    <div className="mt-auto flex items-center justify-between gap-2 pt-1">
                      <div className="flex items-center rounded-md border">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="size-8"
                          aria-label="Decrease quantity"
                          disabled={qty <= 1}
                          onClick={() => setQty(product.id, qty - 1)}
                        >
                          <MdRemove className="size-4" aria-hidden />
                        </Button>
                        <span className="w-7 text-center text-sm font-semibold tabular-nums">
                          {qty}
                        </span>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="size-8"
                          aria-label="Increase quantity"
                          disabled={qty >= product.quantity}
                          onClick={() => setQty(product.id, qty + 1)}
                        >
                          <MdAdd className="size-4" aria-hidden />
                        </Button>
                      </div>

                      <div className="flex flex-col items-end">
                        {product.finalPrice < product.price && (
                          <span className="text-xs tabular-nums text-muted-foreground line-through">
                            {formatDH(product.price * qty)}
                          </span>
                        )}
                        <span className="text-sm font-bold tabular-nums">
                          {formatDH(product.finalPrice * qty)}
                        </span>
                      </div>
                    </div>
                  ) : (
                    <p className="mt-auto text-xs font-medium text-destructive">
                      Out of stock. Remove it to continue.
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}

        {count > 0 && (
          <DrawerFooter className="gap-4 border-t bg-muted/40">
            <div className="flex items-end justify-between">
              <span className="text-sm text-muted-foreground">Subtotal (incl. VAT)</span>
              <span className="text-2xl font-extrabold tabular-nums">{formatDH(subtotal)}</span>
            </div>
            <p className="-mt-2 text-xs text-muted-foreground">
              Delivery and payment are confirmed with you on WhatsApp.
            </p>

            <Separator />

            <div className="flex flex-col gap-2">
              {canCheckout ? (
                <Link
                  href="/checkout"
                  onClick={close}
                  className={buttonVariants({ size: "lg", className: "w-full" })}
                >
                  <MdLock className="size-[18px]" aria-hidden />
                  Order
                </Link>
              ) : (
                <Button size="lg" className="w-full" disabled>
                  <MdLock className="size-[18px]" aria-hidden />
                  Order
                </Button>
              )}
              <Link
                href="/cart"
                onClick={close}
                className={buttonVariants({ variant: "outline", size: "lg", className: "w-full" })}
              >
                View cart
              </Link>
            </div>
          </DrawerFooter>
        )}
      </DrawerContent>
    </Drawer>
  );
}