"use client";
import Link from "next/link";
import { useState } from "react";
import { type Brand, collabLabel } from "@/lib/brands";
import { requestsLeftToday, useRequests } from "@/lib/orders";
import { useSession } from "@/lib/session";
import { useHydrated } from "@/lib/local-store";
import { RULES } from "@/lib/config";
import { SearchIcon } from "../icons";

const TYPES = [["all", "All"], ["barter", "Free products"], ["paid", "Paid"]] as const;

export function BrandsBrowser({ brands }: { brands: Brand[] }) {
  const hydrated = useHydrated();
  const session = useSession();
  const requests = useRequests();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const [type, setType] = useState<(typeof TYPES)[number][0]>("all");

  const cats = ["All", ...new Set(brands.map((b) => b.category))];
  const term = q.trim().toLowerCase();
  const list = brands.filter((b) =>
    (cat === "All" || b.category === cat)
    && (type === "all" || b.collabType === type || b.collabType === "both")
    && (!term || b.name.toLowerCase().includes(term) || b.handle.includes(term)));
  const left = hydrated && session?.role === "creator" ? requestsLeftToday(requests, session.handle) : RULES.creatorRequestsPerDay;
  const sent = new Set(requests.filter((r) => r.creatorHandle === session?.handle).map((r) => r.brandHandle));

  return (
    <main className="mx-auto max-w-[1240px] px-5 pt-7 pb-20 sm:px-6">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="text-[13px] font-extrabold tracking-[1.5px] text-chilli-dark">FOR CREATORS</div>
          <h1 className="display mt-1 text-[clamp(32px,4.4vw,50px)] leading-none">Brands looking for creators</h1>
          <p className="mt-2 text-muted">{list.length} verified {list.length === 1 ? "brand" : "brands"} · tap one to pitch yourself</p>
        </div>
        <label className="flex h-12 w-full items-center gap-2 rounded-xl border border-line bg-white px-3.5 sm:w-72">
          <SearchIcon className="size-[18px] text-muted" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search brands" aria-label="Search brands" className="min-w-0 flex-1 bg-transparent outline-none" />
        </label>
      </div>

      <div className="mb-5 flex flex-wrap items-center gap-3 rounded-[22px] bg-ink px-5 py-4 text-white">
        <div className="min-w-0 flex-1"><b>{left} of {RULES.creatorRequestsPerDay} requests left today</b><span className="block text-sm text-stone">Pick the brands that fit you best. The count resets every 24 hours.</span></div>
        <div className="flex gap-1.5" aria-hidden="true">
          {Array.from({ length: RULES.creatorRequestsPerDay }, (_, k) => <span key={k} className={`h-2.5 w-6 rounded-full ${k < left ? "bg-chilli" : "bg-[#3A3632]"}`} />)}
        </div>
      </div>

      <div className="mb-5 flex flex-wrap gap-2">
        {cats.map((c) => (
          <button key={c} onClick={() => setCat(c)} aria-pressed={cat === c} className={`h-10 rounded-full border px-4 text-sm font-bold ${cat === c ? "border-ink bg-ink text-white" : "border-line bg-white"}`}>{c}</button>
        ))}
        <span className="mx-1 hidden w-px bg-line sm:block" />
        {TYPES.map(([id, label]) => (
          <button key={id} onClick={() => setType(id)} aria-pressed={type === id} className={`h-10 rounded-full border px-4 text-sm font-bold ${type === id ? "border-chilli bg-chilli-soft text-chilli-dark" : "border-line bg-white"}`}>{label}</button>
        ))}
      </div>

      {list.length === 0 ? (
        <p className="rounded-[24px] border border-dashed border-stone bg-white px-6 py-14 text-center text-muted">No brands match. Try another category.</p>
      ) : (
        <div className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-4">
          {list.map((b) => (
            <Link key={b.handle} href={`/brands/${b.handle}`} className="lift flex flex-col overflow-hidden rounded-[24px] border border-line bg-white">
              <div className={`relative h-24 ${b.color}`}>
                <span className="absolute -right-8 -bottom-10 size-32 rounded-full border-[20px] border-white/15" />
                {b.founding && <span className="absolute top-3 right-3 rounded-full bg-gold px-2.5 py-1 text-[11px] font-extrabold">FOUNDING</span>}
              </div>
              <div className="relative -mt-8 flex flex-1 flex-col gap-2.5 px-5 pb-5">
                <span className={`display flex size-16 items-center justify-center rounded-[20px] border-4 border-white text-3xl text-white ${b.color}`}>{b.mono}</span>
                <div>
                  <div className="flex items-center gap-1.5 text-lg font-extrabold">{b.name} <span className="flex size-5 items-center justify-center rounded-full bg-green text-[10px] text-white">✓</span></div>
                  <div className="text-[13px] text-muted">{b.category} · {b.city} · ★ {b.rating.toFixed(1)} ({b.reviews})</div>
                </div>
                <div className="rounded-xl bg-cream px-3 py-2 text-sm"><b>You get:</b> {b.gives}</div>
                <div className="mt-auto flex items-center justify-between pt-1">
                  <span className="rounded-full bg-sand px-2.5 py-1 text-xs font-bold">{collabLabel[b.collabType]}</span>
                  <span className={`text-sm font-extrabold ${sent.has(b.handle) ? "text-green-dark" : "text-chilli-dark"}`}>{sent.has(b.handle) ? "Request sent ✓" : "View & pitch →"}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}
