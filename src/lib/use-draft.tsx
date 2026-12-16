"use client";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

/**
 * Keeps a multi-step form's answers while the user moves between steps,
 * and in sessionStorage so a page refresh doesn't wipe them.
 */
export function createDraft<T extends object>(storageKey: string, initial: T) {
  const Ctx = createContext<{ draft: T; ready: boolean; update: (p: Partial<T>) => void; reset: () => void } | null>(null);

  function Provider({ children }: { children: ReactNode }) {
    const [draft, setDraft] = useState<T>(initial);
    const [loaded, setLoaded] = useState(false);

    useEffect(() => {
      try {
        const saved = sessionStorage.getItem(storageKey);
        if (saved) setDraft({ ...initial, ...JSON.parse(saved) });
      } catch {}
      setLoaded(true);
    }, []);

    useEffect(() => {
      if (!loaded) return;
      try { sessionStorage.setItem(storageKey, JSON.stringify(draft)); } catch {}
    }, [draft, loaded]);

    return (
      <Ctx.Provider value={{ draft, ready: loaded, update: (p) => setDraft((d) => ({ ...d, ...p })), reset: () => setDraft(initial) }}>
        {loaded ? children : null}
      </Ctx.Provider>
    );
  }

  function useDraft() {
    const v = useContext(Ctx);
    if (!v) throw new Error(`useDraft for ${storageKey} must be inside its Provider`);
    return v;
  }

  return { Provider, useDraft };
}
