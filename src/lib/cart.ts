import { useSyncExternalStore } from "react";

/**
 * Browser-side cart (kept in localStorage so it survives refreshes).
 * Prices here are for display only: the server re-prices every line at quote/checkout time.
 */
export interface CartItem {
  key: string;
  productId: number;
  name: string;
  image: string;
  color: string;
  size: string;
  unitPrice: number;
  quantity: number;
  designLabel?: string;
  designUrl?: string;
}

const STORAGE_KEY = "afrprint_cart";

function load(): CartItem[] {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

let items: CartItem[] = load();
const listeners = new Set<() => void>();

function commit(next: CartItem[]) {
  items = next; // new array each time so useSyncExternalStore sees the change
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    /* storage unavailable */
  }
  listeners.forEach((l) => l());
}

// Keep other tabs in sync.
if (typeof window !== "undefined") {
  window.addEventListener("storage", (e) => {
    if (e.key === STORAGE_KEY) {
      items = load();
      listeners.forEach((l) => l());
    }
  });
}

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

export const cart = {
  add(item: Omit<CartItem, "key">) {
    const key = [item.productId, item.color, item.size, item.designUrl ?? ""].join("|");
    const existing = items.find((i) => i.key === key);
    if (existing) {
      commit(items.map((i) => (i.key === key ? { ...i, quantity: Math.min(1000, i.quantity + item.quantity) } : i)));
    } else {
      commit([...items, { ...item, key }]);
    }
  },
  setQuantity(key: string, quantity: number) {
    commit(items.map((i) => (i.key === key ? { ...i, quantity: Math.min(1000, Math.max(1, quantity)) } : i)));
  },
  remove(key: string) {
    commit(items.filter((i) => i.key !== key));
  },
  clear() {
    commit([]);
  },
  /** Shape expected by POST /api/orders and /api/orders/quote. */
  toLines(list: CartItem[] = items) {
    return list.map((i) => ({
      product: i.productId,
      color: i.color,
      size: i.size,
      quantity: i.quantity,
      ...(i.designUrl ? { designUrl: i.designUrl } : {}),
    }));
  },
};

export function useCart() {
  const list = useSyncExternalStore(subscribe, () => items);
  return {
    items: list,
    count: list.reduce((n, i) => n + i.quantity, 0),
    subtotal: list.reduce((n, i) => n + i.unitPrice * i.quantity, 0),
  };
}
