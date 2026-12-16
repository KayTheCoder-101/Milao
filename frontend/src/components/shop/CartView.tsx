"use client";
import Link from "next/link";
import { type Creator, creatorInitials, packagesFor } from "@/lib/creators";
import { platformFee, useCart } from "@/lib/cart";
import { compact, rs } from "@/lib/pricing";
import { FEES } from "@/lib/config";
import { OrderSteps } from "../form";
import { CartIcon, InstagramIcon, ShieldIcon, TikTokIcon, TrashIcon, TruckIcon } from "../icons";

export function CartView({ creators }: { creators: Creator[] }) {
  const cart = useCart();
  if (!cart.ready) return <main className="min-h-[60vh]" />;

  // Join cart lines with creator data; drop lines whose creator no longer exists.
  const rows = cart.items.flatMap((item) => {
    const c = creators.find((x) => x.handle === item.handle);
    if (!c) return [];
    const pkgs = packagesFor(c);
    const cur = pkgs.find((p) => p.id === item.pkg) ?? pkgs[0];
    return [{ c, pkgs, cur }];
  });
  const subtotal = rows.reduce((s, r) => s + r.cur.price, 0);
  const fee = platformFee(subtotal);
  const barterCount = rows.filter((r) => r.cur.price === 0).length;

  return (
    <main className="mx-auto max-w-[1240px] px-5 pt-6 pb-20 sm:px-6">
      <OrderSteps current={0} />

      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="display text-[clamp(34px,4.4vw,50px)] leading-none">Your cart</h1>
          <p className="mt-1.5 text-muted">
            {rows.length === 0 ? "Nothing here yet." : `${rows.length} ${rows.length === 1 ? "creator" : "creators"} · pick a package for each`}
          </p>
        </div>
        {rows.length > 0 && <Link href="/creators" className="flex h-11 items-center rounded-full border border-ink px-5 text-sm font-bold">+ Add more creators</Link>}
      </div>

      {rows.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-[28px] border border-dashed border-stone bg-white px-6 py-16 text-center">
          <span className="flex size-20 items-center justify-center rounded-full bg-chilli-soft text-chilli-dark"><CartIcon className="size-9" /></span>
          <h2 className="display text-3xl">Your cart is empty</h2>
          <p className="max-w-sm text-muted">Browse verified creators and tap &quot;Add to cart&quot; on the ones you like.</p>
          <Link href="/creators" className="mt-2 flex h-12 items-center rounded-full bg-chilli px-7 font-extrabold text-white">Shop creators</Link>
        </div>
      ) : (
        <div className="flex flex-wrap items-start gap-6">
          <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-3">
            {rows.map(({ c, pkgs, cur }) => (
              <article key={c.handle} className="flex flex-wrap gap-4 rounded-[24px] border border-line bg-white p-4 sm:flex-nowrap">
                <Link href={`/creators/${c.handle}`} className={`relative flex size-24 flex-none items-center justify-center rounded-[18px] text-white ${c.color}`}>
                  <span className="display text-3xl">{creatorInitials(c.name)}</span>
                  <span className="absolute -top-1.5 -right-1.5 flex size-6 items-center justify-center rounded-full border-2 border-white bg-green text-xs font-extrabold">✓</span>
                </Link>

                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <Link href={`/creators/${c.handle}`} className="text-lg font-extrabold hover:text-chilli-dark">{c.name}</Link>
                      <div className="text-[13px] text-muted">@{c.handle} · {c.niche} · {c.city} · ★ {c.rating.toFixed(1)}</div>
                    </div>
                    <button onClick={() => cart.remove(c.handle)} aria-label={`Remove ${c.name}`} className="flex size-11 flex-none items-center justify-center rounded-xl text-muted hover:bg-cream hover:text-chilli-dark">
                      <TrashIcon />
                    </button>
                  </div>

                  <div className="mt-2 flex flex-wrap gap-1.5 text-xs font-bold">
                    {c.ig > 0 && <span className="flex items-center gap-1 rounded-lg bg-insta-soft px-2 py-1 text-[#A61E4D]"><InstagramIcon className="size-3.5" />{compact(c.ig)}</span>}
                    {c.tt > 0 && <span className="flex items-center gap-1 rounded-lg bg-[#EDEDED] px-2 py-1"><TikTokIcon className="size-3.5" />{compact(c.tt)}</span>}
                    {c.fb > 0 && <span className="rounded-lg bg-[#E7F0FE] px-2 py-1 text-[#0B4FB3]">FB {compact(c.fb)}</span>}
                    <span className="rounded-lg bg-cream px-2 py-1 text-muted">{compact(c.reach)} reach</span>
                  </div>

                  <div className="mt-3 text-xs font-extrabold tracking-[1px] text-muted">PACKAGE</div>
                  <div className="mt-1.5 flex flex-wrap gap-1.5" role="radiogroup" aria-label={`Package for ${c.name}`}>
                    {pkgs.map((p) => {
                      const on = p.id === cur.id;
                      return (
                        <button key={p.id} role="radio" aria-checked={on} onClick={() => cart.setPkg(c.handle, p.id)}
                          className={`flex min-h-11 flex-col items-start justify-center rounded-xl px-3 py-1.5 text-left ${on ? "border-2 border-ink bg-ink text-white" : "border border-line bg-white"}`}>
                          <span className="text-[13px] font-extrabold">{p.label}</span>
                          <span className={`text-xs ${on ? "text-stone" : "text-muted"}`}>{p.price ? rs(p.price) : "Free product"}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex w-full items-baseline justify-between gap-1 border-t border-line-soft pt-3 sm:w-36 sm:flex-col sm:items-end sm:justify-start sm:border-0 sm:pt-0">
                  <span className="display text-2xl">{cur.price ? rs(cur.price) : "Free"}</span>
                  <span className="text-xs text-muted">{cur.price ? `creator gets ${rs(cur.price)}` : "no cash, just the product"}</span>
                </div>
              </article>
            ))}

            <div className="flex gap-3 rounded-2xl bg-sand px-4 py-3.5 text-sm leading-normal">
              <span className="flex size-9 flex-none items-center justify-center rounded-xl bg-white"><TruckIcon /></span>
              <p><b>You&apos;ll send the product to each creator.</b> Their addresses unlock after they accept. Next step: write one brief for everyone (or one per creator).</p>
            </div>
          </div>

          <aside className="flex w-full min-w-0 flex-[1_1_320px] flex-col gap-3 lg:sticky lg:top-24">
            <div className="flex flex-col gap-3 rounded-[26px] border border-line bg-white p-5">
              <h2 className="text-lg font-extrabold">Order summary</h2>
              <ul className="flex flex-col gap-2 text-sm">
                {rows.map(({ c, cur }) => (
                  <li key={c.handle} className="flex justify-between gap-3">
                    <span className="min-w-0 truncate">{c.name} <span className="text-muted">· {cur.label}</span></span>
                    <b className="flex-none">{cur.price ? rs(cur.price) : "Free"}</b>
                  </li>
                ))}
              </ul>
              <div className="flex flex-col gap-1.5 border-t border-line-soft pt-3 text-sm">
                <div className="flex justify-between"><span className="text-muted">Subtotal (paid)</span><b>{subtotal ? rs(subtotal) : "Rs 0"}</b></div>
                <div className="flex justify-between"><span className="text-muted">Milao fee · {FEES.platformPercent}%</span><b>{fee ? rs(fee) : "Rs 0"}</b></div>
                {barterCount > 0 && <div className="flex justify-between"><span className="text-muted">Barter creators</span><b>{barterCount} · product only</b></div>}
              </div>
              <div className="flex items-baseline justify-between border-t border-line-soft pt-3">
                <span className="font-bold">Total</span>
                <span className="display text-[32px]">{subtotal + fee ? rs(subtotal + fee) : "Rs 0"}</span>
              </div>
              <Link href="/brief" className="flex h-[54px] items-center justify-center rounded-2xl bg-chilli text-base font-extrabold text-white">Write the brief →</Link>
              <p className="text-center text-xs text-muted">Creators get their full price. You pay only when you place the order.</p>
            </div>
            <div className="flex gap-3 rounded-2xl bg-ink px-4 py-3.5 text-sm leading-normal text-white">
              <ShieldIcon className="size-[22px] flex-none" />
              <span><b>Money held safely.</b> Milao pays the creator only after their reel is live and verified.</span>
            </div>
          </aside>
        </div>
      )}
    </main>
  );
}
