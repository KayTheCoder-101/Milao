"use client";
import Link from "next/link";
import { compact } from "@/lib/pricing";
import { type Creator, creatorInitials, packagesFor, priceLabel } from "@/lib/creators";
import { useCart } from "@/lib/cart";
import { InstagramIcon, TikTokIcon } from "../icons";

/** Store card: one creator, with a one-tap add to cart. */
export function CreatorCard({ c }: { c: Creator }) {
  const cart = useCart();
  const inCart = cart.has(c.handle);
  const firstPkg = packagesFor(c)[0];

  return (
    <article className="lift flex flex-col overflow-hidden rounded-[22px] border border-line bg-white">
      <Link href={`/creators/${c.handle}`} className={`relative flex aspect-[4/3] items-center justify-center overflow-hidden ${c.color}`} tabIndex={-1} aria-hidden="true">
        <span className="absolute -right-10 -bottom-12 size-[170px] rounded-full border-[26px] border-white/15" />
        <span className="display text-[64px] text-white">{creatorInitials(c.name)}</span>
        <span className="absolute top-3 left-3 flex gap-1.5">
          {c.premium && <span className="rounded-full bg-purple px-2.5 py-[5px] text-[11px] font-extrabold text-white">PREMIUM</span>}
          {c.founding && <span className="rounded-full bg-gold px-2.5 py-[5px] text-[11px] font-extrabold text-ink">FOUNDING</span>}
        </span>
        <span className="absolute top-3 right-3 flex size-7 items-center justify-center rounded-full bg-green text-sm font-extrabold text-white">✓</span>
        <span className="absolute inset-x-3 bottom-3 flex flex-wrap gap-1.5 text-xs font-bold text-white">
          <span className="rounded-[10px] bg-ink/80 px-2.5 py-1.5">★ {c.rating.toFixed(1)} · {c.city}</span>
          {c.barter && <span className="rounded-[10px] bg-white/90 px-2.5 py-1.5 text-ink">Barter OK</span>}
        </span>
      </Link>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <div>
          <Link href={`/creators/${c.handle}`} className="text-[17px] font-extrabold hover:text-chilli-dark">{c.name}</Link>
          <div className="text-[13px] text-muted">@{c.handle} · {c.niche}</div>
        </div>

        <div className="flex flex-wrap gap-1.5 text-xs font-extrabold">
          {c.ig > 0 && <Pill cls="bg-insta-soft text-[#A61E4D]" icon={<span className="flex size-[22px] items-center justify-center rounded-[7px] bg-insta text-white"><InstagramIcon className="size-[13px]" /></span>}>{compact(c.ig)}</Pill>}
          {c.tt > 0 && <Pill cls="bg-[#EDEDED]" icon={<span className="flex size-[22px] items-center justify-center rounded-[7px] bg-ink text-white"><TikTokIcon className="size-[13px]" /></span>}>{compact(c.tt)}</Pill>}
          {c.fb > 0 && <Pill cls="bg-[#E7F0FE] text-[#0B4FB3]" icon={<span className="flex size-[22px] items-center justify-center rounded-[7px] bg-fb text-[9px] text-white">FB</span>}>{compact(c.fb)}</Pill>}
        </div>

        <div className="grid grid-cols-2 gap-2 text-center">
          <div className="rounded-xl bg-cream py-2"><div className="font-extrabold">{compact(c.reach)}</div><div className="text-[11px] text-muted">Reach / month</div></div>
          <div className="rounded-xl bg-cream py-2"><div className="font-extrabold">{c.engagement.toFixed(1)}%</div><div className="text-[11px] text-muted">Engagement</div></div>
        </div>

        <div className="mt-auto flex items-baseline justify-between border-t border-line-soft pt-3">
          <span className="text-[13px] text-muted">{c.price ? "per reel" : "free product"}</span>
          <span className="display text-[22px] text-chilli-dark">{priceLabel(c)}</span>
        </div>

        <div className="grid grid-cols-[auto_1fr] gap-2">
          <Link href={`/creators/${c.handle}`} className="flex h-11 items-center rounded-xl border border-ink px-4 text-sm font-bold">View</Link>
          <button
            onClick={() => (inCart ? cart.remove(c.handle) : cart.add(c.handle, firstPkg.id))}
            aria-pressed={inCart}
            className={`h-11 rounded-xl text-sm font-extrabold ${inCart ? "bg-green-soft text-green-dark" : "bg-chilli text-white"}`}
          >
            {inCart ? "In cart ✓" : "Add to cart"}
          </button>
        </div>
      </div>
    </article>
  );
}

function Pill({ cls, icon, children }: { cls: string; icon: React.ReactNode; children: React.ReactNode }) {
  return <span className={`flex h-[30px] items-center gap-[5px] rounded-[9px] pr-2.5 pl-1 ${cls}`}>{icon}{children}</span>;
}
