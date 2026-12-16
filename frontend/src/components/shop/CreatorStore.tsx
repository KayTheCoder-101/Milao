"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { type Creator, creatorInitials, packagesFor, topFollowers } from "@/lib/creators";
import { useCart } from "@/lib/cart";
import { rs } from "@/lib/pricing";
import { FilterIcon, SearchIcon } from "../icons";
import { CreatorCard } from "./CreatorCard";

const FOLLOWERS = [
  ["all", "Any", 0, Infinity], ["u5", "Under 5k", 0, 4999], ["a", "5k–10k", 5000, 9999], ["b", "10k–25k", 10000, 24999],
  ["c", "25k–50k", 25000, 49999], ["d", "50k–100k", 50000, 99999], ["e", "100k+", 100000, Infinity],
] as const;
const PRICES = [
  ["all", "Any", -1, Infinity], ["barter", "Barter", -1, 0], ["u2", "Under Rs 2k", 1, 1999], ["p2", "Rs 2k–5k", 2000, 4999],
  ["p5", "Rs 5k–10k", 5000, 9999], ["p10", "Rs 10k–30k", 10000, 29999], ["p30", "Rs 30k+", 30000, Infinity],
] as const;
const PLATFORMS = [["ig", "Instagram", "bg-insta", "IG"], ["tt", "TikTok", "bg-ink", "TT"], ["fb", "Facebook", "bg-fb", "FB"]] as const;
const CITIES = ["Lahore", "Karachi", "Islamabad", "Rawalpindi", "Faisalabad", "Multan", "Peshawar", "Sialkot"];
const SORTS = { rec: "Recommended", fol: "Most followers", plo: "Price: low to high", rat: "Top rated" } as const;
type Sort = keyof typeof SORTS;
type Platform = (typeof PLATFORMS)[number][0];

const EMPTY = { niches: [] as string[], plats: [] as Platform[], city: "", fol: "all", price: "all", barter: false };

export function CreatorStore({ creators }: { creators: Creator[] }) {
  const [f, setF] = useState(EMPTY);
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<Sort>("rec");
  const [drawer, setDrawer] = useState(false);
  const set = (p: Partial<typeof EMPTY>) => setF((x) => ({ ...x, ...p }));

  const niches = useMemo(() => [...new Set(creators.map((c) => c.niche))].sort(), [creators]);
  const activeCount = f.niches.length + f.plats.length + (f.city ? 1 : 0) + (f.fol !== "all" ? 1 : 0) + (f.price !== "all" ? 1 : 0) + (f.barter ? 1 : 0);

  const shown = useMemo(() => {
    const [, , fMin, fMax] = FOLLOWERS.find((x) => x[0] === f.fol)!;
    const [, , pMin, pMax] = PRICES.find((x) => x[0] === f.price)!;
    const term = q.trim().toLowerCase().replace(/^@/, "");
    const list = creators.filter((c) => {
      const fol = topFollowers(c);
      return (f.niches.length === 0 || f.niches.includes(c.niche))
        && f.plats.every((p) => c[p] > 0)
        && (!f.city || c.city === f.city)
        && fol >= fMin && fol <= fMax
        && c.price >= pMin && c.price <= pMax
        && (!f.barter || c.barter)
        && (!term || c.name.toLowerCase().includes(term) || c.handle.includes(term));
    });
    const by: Record<Sort, (a: Creator, b: Creator) => number> = {
      rec: (a, b) => Number(!!b.premium) - Number(!!a.premium) || Number(!!b.founding) - Number(!!a.founding) || b.rating - a.rating,
      fol: (a, b) => topFollowers(b) - topFollowers(a),
      plo: (a, b) => a.price - b.price,
      rat: (a, b) => b.rating - a.rating,
    };
    return list.sort(by[sort]);
  }, [creators, f, q, sort]);

  const filters = (
    <div className="flex flex-col gap-5">
      <Group label="CATEGORY">
        {niches.map((n) => {
          const on = f.niches.includes(n);
          return <Toggle key={n} on={on} onClick={() => set({ niches: on ? f.niches.filter((x) => x !== n) : [...f.niches, n] })}>{n}</Toggle>;
        })}
      </Group>
      <Group label="PLATFORM">
        {PLATFORMS.map(([id, label, color, mono]) => {
          const on = f.plats.includes(id);
          return (
            <button key={id} type="button" aria-pressed={on} onClick={() => set({ plats: on ? f.plats.filter((x) => x !== id) : [...f.plats, id] })}
              className={`flex h-11 w-full items-center gap-2.5 rounded-xl px-3 text-sm font-bold ${on ? "border-2 border-ink bg-cream" : "border border-line bg-white"}`}>
              <span className={`flex size-6 items-center justify-center rounded-md text-[10px] font-extrabold text-white ${color}`}>{mono}</span>
              <span className="flex-1 text-left">{label}</span>{on && "✓"}
            </button>
          );
        })}
      </Group>
      <Group label="CITY">
        <select value={f.city} onChange={(e) => set({ city: e.target.value })} aria-label="City" className="h-11 w-full rounded-xl border border-line bg-white px-3 text-sm font-semibold">
          <option value="">All cities</option>
          {CITIES.map((c) => <option key={c}>{c}</option>)}
        </select>
      </Group>
      <Group label="FOLLOWERS">
        {FOLLOWERS.map(([id, label]) => <Toggle key={id} on={f.fol === id} onClick={() => set({ fol: id })}>{label}</Toggle>)}
      </Group>
      <Group label="PRICE PER REEL">
        {PRICES.map(([id, label]) => <Toggle key={id} on={f.price === id} onClick={() => set({ price: id })}>{label}</Toggle>)}
      </Group>
      <label className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-line bg-white px-3.5 py-3 text-sm font-bold">
        Accepts barter (free product)
        <input type="checkbox" checked={f.barter} onChange={(e) => set({ barter: e.target.checked })} className="size-5 accent-chilli" />
      </label>
    </div>
  );

  return (
    <main className="mx-auto max-w-[1320px] px-5 pt-7 pb-32 sm:px-6">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="text-[13px] font-extrabold tracking-[1.5px] text-chilli-dark">SHOP CREATORS</div>
          <h1 className="display mt-1 text-[clamp(32px,4.4vw,52px)] leading-none">Find your next creator</h1>
          <p className="mt-2 text-muted" aria-live="polite">{shown.length} verified {shown.length === 1 ? "creator" : "creators"}{activeCount ? " match your filters" : ""}</p>
        </div>
        <div className="flex w-full flex-wrap gap-2 sm:w-auto">
          <label className="flex h-12 min-w-0 flex-[1_1_240px] items-center gap-2 rounded-xl border border-line bg-white px-3.5 focus-within:outline-2 focus-within:outline-chilli">
            <SearchIcon className="size-[18px] text-muted" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name or @handle" aria-label="Search creators" className="min-w-0 flex-1 bg-transparent outline-none" />
          </label>
          <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} aria-label="Sort" className="h-12 rounded-xl border border-line bg-white px-3 text-sm font-semibold">
            {Object.entries(SORTS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
          <button onClick={() => setDrawer(true)} className="flex h-12 items-center gap-2 rounded-xl border border-ink bg-white px-4 text-sm font-bold lg:hidden">
            <FilterIcon /> Filters{activeCount ? ` (${activeCount})` : ""}
          </button>
        </div>
      </div>

      <div className="flex items-start gap-7">
        <aside className="sticky top-24 hidden w-[270px] flex-none lg:block" aria-label="Filters">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-lg font-extrabold">Filters</span>
            {activeCount > 0 && <button onClick={() => setF(EMPTY)} className="text-sm font-bold text-chilli-dark">Clear all</button>}
          </div>
          {filters}
        </aside>

        <div className="min-w-0 flex-1">
          {shown.length === 0 ? (
            <div className="rounded-[26px] border border-dashed border-stone bg-white px-6 py-16 text-center">
              <div className="display text-3xl">No creators match</div>
              <p className="mt-2 text-muted">Try removing a filter or two.</p>
              <button onClick={() => { setF(EMPTY); setQ(""); }} className="mt-5 h-11 rounded-full bg-ink px-6 font-bold text-white">Clear filters</button>
            </div>
          ) : (
            <div className="grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-4">
              {shown.map((c) => <CreatorCard key={c.handle} c={c} />)}
            </div>
          )}
        </div>
      </div>

      {/* Phone filter drawer */}
      {drawer && (
        <div className="fixed inset-0 z-40 lg:hidden" role="dialog" aria-modal="true" aria-label="Filters">
          <button className="absolute inset-0 bg-ink/50" aria-label="Close filters" onClick={() => setDrawer(false)} />
          <div className="absolute inset-x-0 bottom-0 flex max-h-[85vh] flex-col rounded-t-[26px] bg-cream">
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <span className="text-lg font-extrabold">Filters</span>
              <button onClick={() => setF(EMPTY)} className="text-sm font-bold text-chilli-dark">Clear all</button>
            </div>
            <div className="overflow-y-auto px-5 py-5">{filters}</div>
            <div className="border-t border-line p-4">
              <button onClick={() => setDrawer(false)} className="h-[52px] w-full rounded-2xl bg-ink font-extrabold text-white">Show {shown.length} {shown.length === 1 ? "creator" : "creators"}</button>
            </div>
          </div>
        </div>
      )}

      <CartBar creators={creators} />
    </main>
  );
}

/** Floating bar once something is in the cart. */
function CartBar({ creators }: { creators: Creator[] }) {
  const cart = useCart();
  if (!cart.ready || cart.items.length === 0) return null;
  const inCart = cart.items.map((i) => ({ i, c: creators.find((c) => c.handle === i.handle) })).filter((x) => x.c);
  const total = inCart.reduce((sum, { i, c }) => sum + (packagesFor(c!).find((p) => p.id === i.pkg)?.price ?? 0), 0);
  return (
    <div className="fixed inset-x-0 bottom-4 z-30 flex justify-center px-4">
      <div className="flex w-full max-w-[640px] items-center gap-3 rounded-[20px] bg-ink py-2.5 pr-2.5 pl-3.5 text-white shadow-[0_18px_40px_rgb(18_18_18/0.3)]">
        <div className="flex flex-none">
          {inCart.slice(0, 3).map(({ c }, k) => (
            <span key={c!.handle} className={`flex size-9 items-center justify-center rounded-full border-2 border-ink text-xs font-extrabold ${c!.color} ${k ? "-ml-2.5" : ""}`}>{creatorInitials(c!.name)}</span>
          ))}
        </div>
        <span className="min-w-0 flex-1 text-sm leading-tight">
          <b>{cart.items.length} in your cart</b>
          <span className="block text-[#B9B2AA] sm:inline"> · {total ? `${rs(total)} + 4% fee` : "barter only"}</span>
        </span>
        <Link href="/cart" className="flex h-11 flex-none items-center rounded-[14px] bg-chilli px-4 text-sm font-extrabold">Go to cart →</Link>
      </div>
    </div>
  );
}

function Group({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <fieldset>
      <legend className="mb-2 text-xs font-extrabold tracking-[1px] text-muted">{label}</legend>
      <div className="flex flex-wrap gap-1.5">{children}</div>
    </fieldset>
  );
}

function Toggle({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button type="button" aria-pressed={on} onClick={onClick}
      className={`h-10 rounded-full border px-3.5 text-[13px] font-bold ${on ? "border-ink bg-ink text-white" : "border-line bg-white hover:border-ink"}`}>
      {children}
    </button>
  );
}
