"use client";
import { createContext, useContext, useSyncExternalStore, type ReactNode } from "react";
import type { PackageId } from "./creators";
import { FEES } from "./config";

/** One creator in the brand's cart and the package picked for them. */
export type CartItem = { handle: string; pkg: PackageId };

type CartCtx = {
  items: CartItem[];
  ready: boolean;
  has: (handle: string) => boolean;
  pkgOf: (handle: string) => PackageId | undefined;
  add: (handle: string, pkg: PackageId) => void;
  setPkg: (handle: string, pkg: PackageId) => void;
  remove: (handle: string) => void;
  clear: () => void;
};

const Ctx = createContext<CartCtx | null>(null);
const KEY = "milao-cart";

// A tiny store over localStorage, read with useSyncExternalStore so every
// component sees the same cart and other tabs stay in sync.
const NONE: CartItem[] = [];
let cache: CartItem[] | null = null;
const listeners = new Set<() => void>();

function read(): CartItem[] {
  if (cache === null) {
    try { cache = JSON.parse(localStorage.getItem(KEY) ?? "[]"); } catch { cache = []; }
  }
  return cache ?? NONE;
}
function write(next: CartItem[]) {
  cache = next;
  try { localStorage.setItem(KEY, JSON.stringify(next)); } catch {}
  listeners.forEach((l) => l());
}
function subscribe(l: () => void) {
  listeners.add(l);
  const onStorage = (e: StorageEvent) => { if (e.key === KEY) { cache = null; l(); } };
  window.addEventListener("storage", onStorage);
  return () => { listeners.delete(l); window.removeEventListener("storage", onStorage); };
}
const noop = () => () => {};

/** Cart lives in the browser for now. TODO: save to the brand's account once login is real. */
export function CartProvider({ children }: { children: ReactNode }) {
  const items = useSyncExternalStore(subscribe, read, () => NONE);
  const ready = useSyncExternalStore(noop, () => true, () => false);
  const update = (fn: (xs: CartItem[]) => CartItem[]) => write(fn(read()));

  const value: CartCtx = {
    items,
    ready,
    has: (h) => items.some((i) => i.handle === h),
    pkgOf: (h) => items.find((i) => i.handle === h)?.pkg,
    add: (h, pkg) => update((xs) => (xs.some((i) => i.handle === h) ? xs.map((i) => (i.handle === h ? { ...i, pkg } : i)) : [...xs, { handle: h, pkg }])),
    setPkg: (h, pkg) => update((xs) => xs.map((i) => (i.handle === h ? { ...i, pkg } : i))),
    remove: (h) => update((xs) => xs.filter((i) => i.handle !== h)),
    clear: () => write([]),
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useCart must be used inside <CartProvider>");
  return v;
}

/** Milao's fee on the paid part of an order. Barter lines add nothing. */
export const platformFee = (subtotal: number) => Math.round((subtotal * FEES.platformPercent) / 100);
