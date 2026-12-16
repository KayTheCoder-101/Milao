"use client";
import { useEffect, useState } from "react";

export function RotatingWord({ words, every = 2600 }: { words: string[]; every?: number }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % words.length), every);
    return () => clearInterval(t);
  }, [words.length, every]);
  return (
    <span className="relative inline-block text-chilli" aria-live="polite">
      {words[i]}
      <svg viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-x-0 -bottom-2.5 h-4 w-full">
        <path d="M4 14 C 60 2, 140 2, 296 10" fill="none" stroke="#121212" strokeWidth="5" strokeLinecap="round" />
      </svg>
    </span>
  );
}
