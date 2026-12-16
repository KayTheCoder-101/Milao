"use client";
import Link from "next/link";
import { useState } from "react";
import { type Creator, type PackageId, packagesFor } from "@/lib/creators";
import { platformFee, useCart } from "@/lib/cart";
import { rs } from "@/lib/pricing";
import { FEES } from "@/lib/config";

/** Package picker + add to cart, on the creator profile. */
export function PriceCard({ c }: { c: Creator }) {
  const cart = useCart();
  const pkgs = packagesFor(c);
  const inCart = cart.has(c.handle);
  // In the cart, the cart's package wins; otherwise use what was tapped here.
  const [localPick, setLocalPick] = useState<PackageId>(pkgs[0].id);
  const picked = (inCart && cart.pkgOf(c.handle)) || localPick;
  const cur = pkgs.find((p) => p.id === picked) ?? pkgs[0];
  const first = c.name.split(" ")[0];

  const pick = (id: PackageId) => {
    setLocalPick(id);
    if (inCart) cart.setPkg(c.handle, id);
  };

  const toggle = () => (inCart ? cart.remove(c.handle) : cart.add(c.handle, cur.id));

  return (
    <>
    <div id="prices" className="flex scroll-mt-24 flex-col gap-3 rounded-[26px] border border-line bg-white p-5 shadow-[0_18px_40px_rgb(18_18_18/0.06)]">
      <div className="text-lg font-extrabold">Prices</div>
      <div className="flex flex-col gap-2" role="radiogroup" aria-label="Package">
        {pkgs.map((p) => {
          const on = p.id === cur.id;
          return (
            <button key={p.id} role="radio" aria-checked={on} onClick={() => pick(p.id)}
              className={`flex items-center gap-3 rounded-2xl px-3.5 py-3 text-left ${on ? "border-2 border-chilli bg-[#FFFBFA]" : "border border-line bg-white"}`}>
              <span className={`size-5 flex-none rounded-full ${on ? "border-[6px] border-chilli" : "border-2 border-[#C9C1B6]"}`} />
              <span className="flex-1"><span className="block font-extrabold">{p.label}</span><span className="block text-xs text-muted">{p.sub}</span></span>
              <span className="font-extrabold">{p.price ? rs(p.price) : "Free"}</span>
            </button>
          );
        })}
      </div>
      <div className="flex justify-between text-sm text-muted">
        <span>+ Milao fee ({FEES.platformPercent}%)</span>
        <span>{cur.price ? rs(platformFee(cur.price)) : "None"}</span>
      </div>
      <button
        onClick={toggle}
        aria-pressed={inCart}
        className={`h-[54px] rounded-2xl text-base font-extrabold ${inCart ? "bg-green-soft text-green-dark" : "bg-chilli text-white"}`}
      >
        {inCart ? `In your cart ✓ (${cur.label})` : `Add to cart · ${cur.price ? rs(cur.price) : "Barter"}`}
      </button>
      {inCart && <Link href="/cart" className="text-center text-sm font-extrabold text-chilli-dark">Go to cart →</Link>}
      <p className="rounded-2xl bg-cream px-3.5 py-3 text-[13px] leading-normal text-muted-2">
        Payment is held by Milao and released only after {first}&apos;s reel is verified. WhatsApp is shared after {first} accepts.
      </p>
    </div>

    {/* Phones: prices sit at the bottom of the page, so keep the action in reach. */}
    <div className="fixed inset-x-0 bottom-0 z-30 flex items-center gap-3 border-t border-line bg-white px-4 py-3 lg:hidden">
      <a href="#prices" className="min-w-0 flex-1">
        <span className="block truncate text-[13px] text-muted">{cur.label} · change ↓</span>
        <span className="display block text-xl">{cur.price ? rs(cur.price) : "Barter"}</span>
      </a>
      {inCart ? (
        <Link href="/cart" className="flex h-12 items-center rounded-2xl bg-green-soft px-5 font-extrabold text-green-dark">In cart · Go →</Link>
      ) : (
        <button onClick={toggle} className="h-12 rounded-2xl bg-chilli px-5 font-extrabold text-white">Add to cart</button>
      )}
    </div>
    </>
  );
}
