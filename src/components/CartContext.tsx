"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

export interface BagItem {
  id: string;
  slug?: string;
  name: string;
  price: number;
  image: string;
  variant?: string;
  qty: number;
}

interface CartContextValue {
  items: BagItem[];
  totalCount: number;
  subtotal: number;
  addItem: (item: Omit<BagItem, "qty">, qty?: number) => void;
  updateQty: (id: string, variant: string | undefined, delta: number) => void;
  updateVariant: (id: string, oldVariant: string | undefined, newVariant: string) => void;
  removeItem: (id: string, variant?: string) => void;
  clearBag: () => void;
}

const STORAGE_KEY = "javanica_cart_v1";
const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<BagItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  // Hydrate cart from localStorage after mount (prevents SSR mismatch)
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setItems(parsed);
      }
    } catch {
      // ignore storage errors
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore storage errors
    }
  }, [items, hydrated]);

  const addItem = (incoming: Omit<BagItem, "qty">, qty = 1) => {
    const safeQty = Math.max(1, qty);
    setItems((prev) => {
      const idx = prev.findIndex(
        (i) => i.id === incoming.id && i.variant === incoming.variant
      );
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], qty: next[idx].qty + safeQty };
        return next;
      }
      return [...prev, { ...incoming, qty: safeQty }];
    });
  };

  const updateQty = (id: string, variant: string | undefined, delta: number) => {
    setItems((prev) =>
      prev
        .map((i) =>
          i.id === id && i.variant === variant ? { ...i, qty: i.qty + delta } : i
        )
        .filter((i) => i.qty > 0)
    );
  };

  const updateVariant = (id: string, oldVariant: string | undefined, newVariant: string) => {
    if (oldVariant === newVariant) return;
    setItems((prev) => {
      const target = prev.find((i) => i.id === id && i.variant === oldVariant);
      if (!target) return prev;
      const existingSame = prev.find((i) => i.id === id && i.variant === newVariant);
      if (existingSame) {
        return prev
          .filter((i) => !(i.id === id && i.variant === oldVariant))
          .map((i) =>
            i.id === id && i.variant === newVariant
              ? { ...i, qty: i.qty + target.qty }
              : i
          );
      }
      return prev.map((i) =>
        i.id === id && i.variant === oldVariant ? { ...i, variant: newVariant } : i
      );
    });
  };

  const removeItem = (id: string, variant?: string) => {
    setItems((prev) => prev.filter((i) => !(i.id === id && i.variant === variant)));
  };

  const clearBag = () => setItems([]);

  const value = useMemo<CartContextValue>(() => {
    const totalCount = items.reduce((sum, i) => sum + i.qty, 0);
    const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
    return {
      items,
      totalCount,
      subtotal,
      addItem,
      updateQty,
      updateVariant,
      removeItem,
      clearBag,
    };
  }, [items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
