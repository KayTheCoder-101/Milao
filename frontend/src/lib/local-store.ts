"use client";
import { useSyncExternalStore } from "react";

/**
 * A small shared store saved in the browser (localStorage).
 * Every component that reads it updates together, and other tabs stay in sync.
 * This stands in for the database until the backend is connected.
 */
export function createLocalStore<T>(key: string, initial: T, seed?: () => T) {
  let cache: T | undefined;
  const listeners = new Set<() => void>();

  const get = (): T => {
    if (cache === undefined) {
      try {
        const raw = localStorage.getItem(key);
        cache = raw ? (JSON.parse(raw) as T) : seed ? seed() : initial;
        if (!raw && seed) localStorage.setItem(key, JSON.stringify(cache));
      } catch {
        cache = initial;
      }
    }
    return cache as T;
  };

  const set = (next: T | ((prev: T) => T)) => {
    cache = typeof next === "function" ? (next as (p: T) => T)(get()) : next;
    try { localStorage.setItem(key, JSON.stringify(cache)); } catch {}
    listeners.forEach((l) => l());
  };

  const subscribe = (l: () => void) => {
    listeners.add(l);
    const onStorage = (e: StorageEvent) => { if (e.key === key) { cache = undefined; l(); } };
    window.addEventListener("storage", onStorage);
    return () => { listeners.delete(l); window.removeEventListener("storage", onStorage); };
  };

  const use = (): T => useSyncExternalStore(subscribe, get, () => initial);

  return { get, set, use };
}

const noop = () => () => {};
/** False on the server and the first paint, true once the browser has the saved data. */
export const useHydrated = () => useSyncExternalStore(noop, () => true, () => false);
