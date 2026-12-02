"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { getCartProducts } from "@/actions/cart";
import type { StoreProduct } from "@/lib/store/types";

const STORAGE_KEY = "cart";
const MAX_QTY = 99;

type CartItem = { id: number; qty: number };

export type CartLine = {
  product: StoreProduct;
  qty: number;
  available: boolean;
};

type CartContextValue = {
  count: number;
  lines: CartLine[];
  subtotal: number;
  hasUnavailable: boolean;
  loading: boolean;
  add: (id: number, qty?: number, stock?: number) => void;
  setQty: (id: number, qty: number) => void;
  remove: (id: number) => void;
  clear: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside <CartProvider>.");
  return context;
}

function readStoredItems(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(parsed)) return [];

    return parsed.flatMap((entry) => {
      const id = Number((entry as CartItem)?.id);
      const qty = Number((entry as CartItem)?.qty);
      return Number.isInteger(id) && id > 0 && Number.isInteger(qty) && qty > 0
        ? [{ id, qty: Math.min(qty, MAX_QTY) }]
        : [];
    });
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [products, setProducts] = useState<Record<number, StoreProduct>>({});
  const [ready, setReady] = useState(false);

  // Load the saved cart once, in the browser.
  useEffect(() => {
    queueMicrotask(() => {
      setItems(readStoredItems());
      setReady(true);
    });
  }, []);

  // Save every change.
  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Storage can be blocked (private mode); the cart then lasts until reload.
    }
  }, [items, ready]);

  // Fetch the current name, price and stock of what is in the cart.
  const idsKey = items
    .map((item) => item.id)
    .sort((a, b) => a - b)
    .join(",");

  useEffect(() => {
    if (!ready) return;
    const ids = idsKey ? idsKey.split(",").map(Number) : [];
    if (ids.length === 0) {
      queueMicrotask(() => setProducts({}));
      return;
    }

    let cancelled = false;
    getCartProducts(ids)
      .then((list) => {
        if (cancelled) return;
        const map = Object.fromEntries(list.map((product) => [product.id, product]));
        setProducts(map);

        // Drop products that no longer exist and limit quantities to the stock.
        setItems((prev) => {
          const next = prev.flatMap((item) => {
            const product = map[item.id];
            if (!product) return [];
            const qty =
              product.quantity > 0 ? Math.min(item.qty, product.quantity) : item.qty;
            return [{ id: item.id, qty }];
          });
          const unchanged =
            next.length === prev.length &&
            next.every((item, index) => item.qty === prev[index].qty);
          return unchanged ? prev : next;
        });
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, [idsKey, ready]);

  const add = useCallback((id: number, qty = 1, stock = MAX_QTY) => {
    const cap = Math.min(stock, MAX_QTY);
    setItems((prev) => {
      const existing = prev.find((item) => item.id === id);
      const next = Math.min((existing?.qty ?? 0) + qty, cap);
      if (next < 1) return prev;
      return existing
        ? prev.map((item) => (item.id === id ? { ...item, qty: next } : item))
        : [...prev, { id, qty: next }];
    });
  }, []);

  const setQty = useCallback(
    (id: number, qty: number) => {
      const stock = products[id]?.quantity ?? MAX_QTY;
      const cap = Math.max(1, Math.min(stock, MAX_QTY));
      const next = Math.min(Math.max(Math.round(qty) || 1, 1), cap);
      setItems((prev) =>
        prev.map((item) => (item.id === id ? { ...item, qty: next } : item))
      );
    },
    [products]
  );

  const remove = useCallback((id: number) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const lines = useMemo<CartLine[]>(
    () =>
      items.flatMap((item) => {
        const product = products[item.id];
        return product
          ? [{ product, qty: item.qty, available: product.quantity >= item.qty }]
          : [];
      }),
    [items, products]
  );

  const value = useMemo<CartContextValue>(() => {
    const count = items.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = lines.reduce(
      (sum, line) => (line.available ? sum + line.product.finalPrice * line.qty : sum),
      0
    );
    return {
      count,
      lines,
      subtotal,
      hasUnavailable: lines.some((line) => !line.available),
      loading: ready && items.some((item) => !products[item.id]),
      add,
      setQty,
      remove,
      clear,
    };
  }, [items, lines, products, ready, add, setQty, remove, clear]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}