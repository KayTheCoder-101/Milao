"use client";
import Link from "next/link";
import { timeAgo, useOrders, useRequests } from "@/lib/orders";
import { useSession } from "@/lib/session";
import { useHydrated } from "@/lib/local-store";
import { rs } from "@/lib/pricing";
import { NeedsAccount } from "../NeedsAccount";

type Item = { when: string; title: string; text: string; href: string; tone: string; mono: string };

/** Activity built from the creator's orders and requests. TODO (backend): a notifications table + WhatsApp alerts. */
export function Notifications() {
  const hydrated = useHydrated();
  const session = useSession();
  const orders = useOrders();
  const requests = useRequests();
  if (!hydrated) return <main className="min-h-[60vh]" />;
  if (session?.role !== "creator") return <NeedsAccount role="creator" />;

  const items: Item[] = [];
  for (const o of orders) {
    const l = o.lines.find((x) => x.handle === session.handle);
    if (!l) continue;
    const href = `/orders/${o.code}`;
    items.push({ when: o.createdAt, title: `New order from ${o.brandName}`, text: `${l.pkgLabel} · ${l.price ? rs(l.price) : "barter"} · ${o.brief.product}`, href, tone: o.brandColor, mono: o.brandMono });
    if (["shipped", "received", "submitted", "verified", "paid"].includes(l.status) && l.courier)
      items.push({ when: l.receivedAt ?? o.createdAt, title: `${o.brandName} sent your product`, text: `${l.courier}${l.tracking ? ` · ${l.tracking}` : ""}`, href, tone: "bg-purple", mono: "→" });
    if (l.status === "paid" && l.paidAt)
      items.push({ when: l.paidAt, title: l.price ? `${rs(l.price)} sent to your wallet` : "Collab complete", text: `Reel for ${o.brandName} verified`, href, tone: "bg-green", mono: "✓" });
  }
  for (const r of requests.filter((x) => x.creatorHandle === session.handle))
    items.push({ when: r.createdAt, title: "Request sent", text: `You pitched @${r.brandHandle}`, href: `/brands/${r.brandHandle}`, tone: "bg-ink", mono: "↗" });
  items.sort((a, b) => b.when.localeCompare(a.when));

  return (
    <main className="mx-auto max-w-[760px] px-5 pt-7 pb-20 sm:px-6">
      <h1 className="display mb-5 text-[clamp(32px,4.4vw,50px)] leading-none">Notifications</h1>
      {items.length === 0 ? (
        <p className="rounded-[24px] border border-dashed border-stone bg-white px-6 py-14 text-center text-muted">Nothing yet. New orders and payouts show up here, and on WhatsApp.</p>
      ) : (
        <ul className="flex flex-col divide-y divide-line-soft overflow-hidden rounded-[24px] border border-line bg-white">
          {items.map((it, k) => (
            <li key={k}>
              <Link href={it.href} className="flex items-center gap-3 px-4 py-3.5 hover:bg-cream">
                <span className={`flex size-11 flex-none items-center justify-center rounded-xl font-extrabold text-white ${it.tone}`}>{it.mono}</span>
                <span className="min-w-0 flex-1"><b className="block">{it.title}</b><span className="block truncate text-sm text-muted">{it.text}</span></span>
                <span className="flex-none text-xs text-muted">{timeAgo(it.when)}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
