"use client";
import Link from "next/link";
import { useState } from "react";
import { daysLeft, timeAgo, updateLine, useOrders, type LineStatus } from "@/lib/orders";
import { useSession } from "@/lib/session";
import { useHydrated } from "@/lib/local-store";
import { rs } from "@/lib/pricing";
import { StatusPill } from "../orders/LineProgress";
import { NeedsAccount } from "../NeedsAccount";

const TABS: { id: string; label: string; has: LineStatus[] }[] = [
  { id: "new", label: "New", has: ["requested"] },
  { id: "active", label: "In progress", has: ["accepted", "shipped", "received", "submitted", "verified"] },
  { id: "done", label: "Done", has: ["paid", "declined"] },
];

export function CreatorOrders() {
  const hydrated = useHydrated();
  const session = useSession();
  const orders = useOrders();
  const [tab, setTab] = useState<string | null>(null);
  if (!hydrated) return <main className="min-h-[60vh]" />;
  if (session?.role !== "creator") return <NeedsAccount role="creator" />;

  const mine = orders.flatMap((o) => o.lines.filter((l) => l.handle === session.handle).map((l) => ({ o, l })));
  const count = (has: LineStatus[]) => mine.filter((x) => has.includes(x.l.status)).length;
  const current = tab ?? (count(TABS[0].has) ? "new" : "active");
  const shown = mine.filter((x) => TABS.find((t) => t.id === current)!.has.includes(x.l.status));
  const earned = mine.filter((x) => x.l.status === "paid").reduce((s, x) => s + x.l.price, 0);
  const held = mine.filter((x) => ["accepted", "shipped", "received", "submitted", "verified"].includes(x.l.status)).reduce((s, x) => s + x.l.price, 0);
  const first = session.name.split(" ")[0];

  return (
    <main className="mx-auto max-w-[1000px] px-5 pt-7 pb-20 sm:px-6">
      <div className="text-[13px] font-extrabold tracking-[1.5px] text-chilli-dark">MY ORDERS</div>
      <h1 className="display mt-1 text-[clamp(32px,4.4vw,50px)] leading-none">Salaam, {first}</h1>

      <div className="mt-5 grid grid-cols-3 gap-3">
        {[["Earned", earned ? rs(earned) : "Rs 0", "paid to your wallet"], ["Coming to you", held ? rs(held) : "Rs 0", "held safely by Milao"], ["Collabs done", String(count(["paid"])), "brands worked with"]].map(([l, v, s]) => (
          <div key={l} className="min-w-0 rounded-[20px] border border-line bg-white p-3 sm:p-4">
            <div className="text-xs font-bold text-muted">{l}</div>
            <div className="display mt-1 text-[clamp(17px,3vw,30px)] whitespace-nowrap">{v}</div>
            <div className="hidden text-xs text-muted sm:block">{s}</div>
          </div>
        ))}
      </div>

      <div className="mt-6 mb-4 flex gap-1.5 rounded-2xl bg-sand p-1" role="tablist">
        {TABS.map((t) => {
          const n = count(t.has);
          return (
            <button key={t.id} role="tab" aria-selected={current === t.id} onClick={() => setTab(t.id)}
              className={`flex h-11 flex-1 items-center justify-center gap-1.5 rounded-xl text-sm font-bold ${current === t.id ? "bg-white shadow-sm" : "text-muted"}`}>
              {t.label}{n > 0 && <span className={`rounded-full px-1.5 text-xs ${t.id === "new" ? "bg-chilli text-white" : "bg-sand-2"}`}>{n}</span>}
            </button>
          );
        })}
      </div>

      {shown.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-[26px] border border-dashed border-stone bg-white px-6 py-14 text-center">
          <h2 className="display text-3xl">{current === "new" ? "No new requests" : current === "active" ? "Nothing in progress" : "Nothing here yet"}</h2>
          <p className="max-w-sm text-muted">Brands send you orders after seeing your profile. You can also pitch brands yourself, up to 5 a day.</p>
          <Link href="/brands" className="mt-2 rounded-full bg-chilli px-6 py-3 font-extrabold text-white">Browse brands</Link>
        </div>
      ) : (
        <ul className="flex flex-col gap-3">
          {shown.map(({ o, l }) => {
            const left = daysLeft(l);
            return (
              <li key={o.code} className="rounded-[24px] border border-line bg-white p-4 sm:p-5">
                <Link href={`/orders/${o.code}`} className="flex items-center gap-3">
                  <span className={`display flex size-12 flex-none items-center justify-center rounded-2xl text-xl text-white ${o.brandColor}`}>{o.brandMono}</span>
                  <span className="min-w-0 flex-1">
                    <b className="block">{o.brandName} <span className="font-normal text-muted">· #{o.code}</span></b>
                    <span className="block truncate text-sm text-muted">{o.brief.type} · {o.brief.product}{o.brief.productValue ? ` (${rs(o.brief.productValue)})` : ""}</span>
                  </span>
                  <span className="text-right">
                    <b className="block text-lg">{l.price ? rs(l.price) : "Barter"}</b>
                    <span className="text-xs text-muted">{l.status === "requested" ? timeAgo(o.createdAt) : l.pkgLabel}</span>
                  </span>
                </Link>
                <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-line-soft pt-3">
                  <StatusPill status={l.status} barter={l.price === 0} viewer="creator" />
                  {l.status === "received" && left !== null && <span className="text-sm font-bold text-chilli-dark">{left} {left === 1 ? "day" : "days"} left to post</span>}
                  <span className="flex-1" />
                  {l.status === "requested" ? (
                    <>
                      <button onClick={() => updateLine(o.code, l.handle, { status: "declined" })} className="h-10 rounded-xl border border-line px-4 text-sm font-bold">Decline</button>
                      <button onClick={() => updateLine(o.code, l.handle, { status: "accepted" })} className="h-10 rounded-xl bg-chilli px-4 text-sm font-extrabold text-white">Accept</button>
                    </>
                  ) : (
                    <Link href={`/orders/${o.code}`} className="text-sm font-extrabold text-chilli-dark">Open →</Link>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </main>
  );
}
