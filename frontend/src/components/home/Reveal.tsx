"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";

/** Fades its content up when it scrolls into view. Visible without JavaScript. */
export function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"shown" | "hidden">("shown");

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return; // already on screen
    const hide = requestAnimationFrame(() => setState("hidden"));
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setState("shown"); io.disconnect(); }
    }, { rootMargin: "0px 0px -10% 0px" });
    io.observe(el);
    return () => { cancelAnimationFrame(hide); io.disconnect(); };
  }, []);

  return <div ref={ref} data-reveal={state} style={{ transitionDelay: `${delay}ms` }} className={className}>{children}</div>;
}
