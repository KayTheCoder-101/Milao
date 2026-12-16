"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { signOut, useSession } from "@/lib/session";
import { useHydrated } from "@/lib/local-store";

/** Avatar button with the account's name and a sign-out option. */
export function AccountMenu({ role, links }: { role: "creator" | "brand"; links: [string, string][] }) {
  const session = useSession();
  const hydrated = useHydrated();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, [open]);

  if (!hydrated) return <span className="size-11" />;
  if (!session || session.role !== role) {
    return <Link href={`/login?as=${role}`} className="flex h-11 items-center rounded-full border border-ink px-4 text-sm font-bold">Sign in</Link>;
  }
  return (
    <div ref={box} className="relative">
      <button onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-label={`Account: ${session.name}`}
        className={`flex size-11 items-center justify-center rounded-full font-extrabold text-white ${role === "brand" ? "bg-chilli" : "bg-purple"}`}>
        {session.name.trim()[0]?.toUpperCase()}
      </button>
      {open && (
        <div className="absolute right-0 z-40 mt-2 w-60 overflow-hidden rounded-2xl border border-line bg-white shadow-[0_18px_40px_rgb(18_18_18/0.15)]">
          <div className="border-b border-line-soft px-4 py-3"><b className="block">{session.name}</b><span className="text-sm text-muted">@{session.handle} · {role === "brand" ? "Brand" : "Creator"}</span></div>
          {links.map(([label, href]) => (
            <Link key={href} href={href} onClick={() => setOpen(false)} className="block px-4 py-3 text-sm font-semibold hover:bg-cream">{label}</Link>
          ))}
          <button onClick={() => { signOut(); setOpen(false); router.push("/"); }} className="block w-full border-t border-line-soft px-4 py-3 text-left text-sm font-semibold text-chilli-dark hover:bg-cream">Sign out</button>
        </div>
      )}
    </div>
  );
}
