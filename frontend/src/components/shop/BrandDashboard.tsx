"use client";
import Link from "next/link";
import { useOrders, shortDate } from "@/lib/orders";
import { useSession } from "@/lib/session";
import { useHydrated } from "@/lib/local-store";
import { creatorInitials } from "@/lib/creators";
import { rs } from "@/lib/pricing";
import { StatusPill } from "../orders/LineProgress";
import { NeedsAccount } from "../NeedsAccount";

export function BrandDashboard() {
  const hydrated = useHydrated();
  const session = useSession();
  const all = useOrders();
  if (!hydrated) return <main className="min-h-[60vh]" />;
  if (session?.role !== "brand") return <NeedsAccount role="brand" />;

  const orders = all.filter((o) => o.brandHandle === session.handle);
  const lines = orders.flatMap((o) => o.lines);
  const working = lines.filter((l) => !["paid", "declined"].includes(l.status)).length;
  const live = lines.filter((l) => ["submitted", "verified", "paid"].includes(l.status)).length;
  const spent = orders.filter((o) => o.paymentStatus !== "not_needed").reduce((s, o) => s + o.total, 0);
  const todo = orders.flatMap((o) => o.lines.filter((l) => l.status === "accepted").map((l) => ({ o, l })));

  const stats = [
    ["Orders", String(orders.length), "all time"],
    ["Creators working", String(working), "right now"],
    ["Reels live", String(live), "posted for you"],
    ["Spent", spent ? rs(spent) : "Rs 0", "held safely until verified"],
  ];

  return (
    <main className="mx-auto max-w-[1240px] px-5 pt-7 pb-20 sm:px-6">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="text-[13px] font-extrabold tracking-[1.5px] text-chilli-dark">BRAND DASHBOARD</div>
          <h1 className="display mt-1 text-[clamp(32px,4.4vw,50px)] leading-none">Salaam, {session.name}</h1>
        </div>
        <Link href="/creators" className="flex h-12 items-center rounded-full bg-chilli px-6 font-extrabold text-white">+ New collab</Link>
      </div>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {stats.map(([l, v, s]) => (
          <div key={l} className="rounded-[22px] border border-line bg-white p-4">
            <div className="text-xs font-bold text-muted">{l}</div>
            <div className="display mt-1 text-[clamp(24px,3vw,32px)]">{v}</div>
            <div className="text-xs text-muted">{s}</div>
          </div>
        ))}
      </div>

      {todo.length > 0 && (
        <section className="mt-6 rounded-[24px] bg-ink p-5 text-white">
          <h2 className="text-lg font-extrabold">Ship these products</h2>
          <p className="text-sm text-stone">These creators accepted. Send the product and add the tracking number.</p>
          <ul className="mt-3 flex flex-col gap-2">
            {todo.map(({ o, l }) => (
              <li key={o.code + l.handle}>
                <Link href={`/dashboard/orders/${o.code}`} className="flex items-center gap-3 rounded-2xl bg-ink-2 p-3 hover:bg-[#2A2724]">
                  <span className={`flex size-10 items-center justify-center rounded-xl text-sm font-extrabold ${l.color}`}>{creatorInitials(l.name)}</span>
                  <span className="min-w-0 flex-1"><b className="block">{l.name}</b><span className="text-xs text-stone">#{o.code} · {o.brief.product} {o.brief.sizes[l.handle] ? `· ${o.brief.sizes[l.handle]}` : ""}</span></span>
                  <span className="text-sm font-bold text-peach">Ship →</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="mt-6">
        <h2 className="mb-3 text-xl font-extrabold">Your orders</h2>
        {orders.length === 0 ? (
          <div className="flex flex-col items-center gap-3 rounded-[26px] border border-dashed border-stone bg-white px-6 py-14 text-center">
            <h3 className="display text-3xl">No orders yet</h3>
            <p className="max-w-sm text-muted">Pick a few creators, write one brief and pay once. Reels usually go live within a week.</p>
            <Link href="/creators" className="mt-2 rounded-full bg-chilli px-6 py-3 font-extrabold text-white">Shop creators</Link>
          </div>
        ) : (
          <ul className="flex flex-col gap-3">
            {orders.map((o) => (
              <li key={o.code}>
                <Link href={`/dashboard/orders/${o.code}`} className="lift flex flex-wrap items-center gap-4 rounded-[24px] border border-line bg-white p-4 sm:p-5">
                  <div className="min-w-[180px] flex-1">
                    <div className="text-xs font-bold text-muted">#{o.code} · {shortDate(o.createdAt)}</div>
                    <div className="mt-0.5 text-lg font-extrabold">{o.brief.product || "Campaign"}</div>
                    <div className="text-sm text-muted">{o.lines.length} {o.lines.length === 1 ? "creator" : "creators"} · {o.total ? rs(o.total) : "Barter"}{o.paymentStatus === "checking" ? " · payment being checked" : ""}</div>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {o.lines.map((l) => (
                      <span key={l.handle} className="flex items-center gap-1.5 rounded-full bg-cream py-1 pr-1 pl-1">
                        <span className={`flex size-7 items-center justify-center rounded-full text-[10px] font-extrabold text-white ${l.color}`}>{creatorInitials(l.name)}</span>
                        <StatusPill status={l.status} barter={l.price === 0} />
                      </span>
                    ))}
                  </div>
                  <span className="text-sm font-extrabold text-chilli-dark">Track →</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
