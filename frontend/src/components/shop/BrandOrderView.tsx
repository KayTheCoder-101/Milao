"use client";
import Link from "next/link";
import { use, useState } from "react";
import { daysLeft, ordersStore, shortDate, updateLine, useOrders, type Order, type OrderLine } from "@/lib/orders";
import { useSession } from "@/lib/session";
import { useHydrated } from "@/lib/local-store";
import { creatorInitials } from "@/lib/creators";
import { rs } from "@/lib/pricing";
import { LineProgress, StatusPill } from "../orders/LineProgress";
import { BriefView } from "../orders/BriefView";
import { NeedsAccount } from "../NeedsAccount";
import { TextInput } from "../form";

export function BrandOrderView({ code: codePromise }: { code: Promise<string> }) {
  const code = use(codePromise);
  const hydrated = useHydrated();
  const session = useSession();
  const orders = useOrders();
  if (!hydrated) return <main className="min-h-[60vh]" />;
  if (session?.role !== "brand") return <NeedsAccount role="brand" />;
  const o = orders.find((x) => x.code === code && x.brandHandle === session.handle);
  if (!o) {
    return (
      <main className="mx-auto max-w-md px-6 py-20 text-center">
        <h1 className="display text-4xl">Order not found</h1>
        <Link href="/dashboard" className="mt-6 inline-block rounded-full bg-ink px-6 py-3.5 font-extrabold text-white">Back to dashboard</Link>
      </main>
    );
  }
  const refund = o.lines.filter((l) => l.status === "declined").reduce((s, l) => s + l.price, 0);

  return (
    <main className="mx-auto max-w-[1240px] px-5 pt-5 pb-20 sm:px-6">
      <nav className="mb-4 text-sm text-muted" aria-label="Breadcrumb"><Link href="/dashboard" className="font-semibold text-ink">Dashboard</Link> / #{o.code}</nav>
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="text-xs font-bold text-muted">ORDER #{o.code} · {shortDate(o.createdAt)}</div>
          <h1 className="display mt-1 text-[clamp(30px,4vw,46px)] leading-none">{o.brief.product || "Campaign"}</h1>
        </div>
        <div className="sm:text-right">
          <div className="display text-3xl">{o.total ? rs(o.total) : "Barter"}</div>
          <div className="text-xs text-muted">{o.payment ? `${o.payment.method} · TID ${o.payment.tid}` : "No payment needed"}</div>
        </div>
      </div>

      {o.paymentStatus === "checking" && (
        <div className="mb-4 flex flex-wrap items-center gap-3 rounded-2xl bg-[#FEF3C7] px-4 py-3 text-sm text-[#92400E]">
          <span className="min-w-0 flex-1"><b>We&apos;re confirming your payment.</b> Usually within an hour. Creators already have your request.</span>
          <DemoButton onClick={() => ordersStore.set((xs) => xs.map((x) => (x.code === o.code ? { ...x, paymentStatus: "confirmed" } : x)))}>Demo: confirm payment</DemoButton>
        </div>
      )}
      {refund > 0 && <div className="mb-4 rounded-2xl bg-sand px-4 py-3 text-sm"><b>{rs(refund)} refund</b> on the way for declined creators.</div>}

      <div className="flex flex-wrap items-start gap-6">
        <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-3">
          {o.lines.map((l) => <LineCard key={l.handle} o={o} l={l} />)}
        </div>
        <aside className="w-full min-w-0 flex-[1_1_340px]">
          <BriefView brief={o.brief} brandName="you" />
        </aside>
      </div>
    </main>
  );
}

function LineCard({ o, l }: { o: Order; l: OrderLine }) {
  const [courier, setCourier] = useState("TCS");
  const [tracking, setTracking] = useState("");
  const barter = l.price === 0;
  const left = daysLeft(l);

  return (
    <article className="flex flex-col gap-4 rounded-[24px] border border-line bg-white p-4 sm:p-5">
      <div className="flex items-center gap-3">
        <Link href={`/creators/${l.handle}`} className={`flex size-12 flex-none items-center justify-center rounded-2xl font-extrabold text-white ${l.color}`}>{creatorInitials(l.name)}</Link>
        <div className="min-w-0 flex-1">
          <Link href={`/creators/${l.handle}`} className="font-extrabold hover:text-chilli-dark">{l.name}</Link>
          <div className="text-xs text-muted">@{l.handle} · {l.pkgLabel} · {l.price ? rs(l.price) : "Free product"}</div>
        </div>
        <StatusPill status={l.status} barter={barter} />
      </div>
      <LineProgress status={l.status} barter={barter} />

      {l.status === "requested" && <Note>Waiting for {l.name.split(" ")[0]} to accept. Most creators reply within 24 hours. If they decline, you get {l.price ? rs(l.price) : "nothing to refund"} back.</Note>}

      {l.status === "accepted" && (
        <div className="flex flex-col gap-2.5 rounded-2xl bg-cream p-4">
          <b>Send the product</b>
          <span className="text-sm text-muted-2">{o.brief.product}{o.brief.sizes[l.handle] ? ` · ${o.brief.sizes[l.handle]}` : ""}. The address is shared on WhatsApp after acceptance.</span>
          <div className="flex flex-wrap gap-2">
            <select value={courier} onChange={(e) => setCourier(e.target.value)} aria-label="Courier" className="h-12 rounded-xl border border-line bg-white px-3 font-semibold">
              {["TCS", "Leopards", "M&P", "Trax", "PostEx", "Hand delivery"].map((c) => <option key={c}>{c}</option>)}
            </select>
            <TextInput value={tracking} onChange={(e) => setTracking(e.target.value)} placeholder="Tracking number" className="min-w-0 flex-1" aria-label="Tracking number" />
            <button disabled={!tracking.trim() && courier !== "Hand delivery"} onClick={() => updateLine(o.code, l.handle, { status: "shipped", courier, tracking: tracking.trim() })}
              className="h-12 rounded-xl bg-chilli px-5 font-extrabold text-white disabled:bg-sand-2 disabled:text-faint">Mark as sent</button>
          </div>
        </div>
      )}

      {l.status === "shipped" && <Note>Sent with {l.courier}{l.tracking ? ` · ${l.tracking}` : ""}. Once {l.name.split(" ")[0]} confirms it arrived, they have 7 days to post.</Note>}
      {l.status === "received" && <Note>{l.name.split(" ")[0]} has the product. Reel due in <b>{left} {left === 1 ? "day" : "days"}</b>{o.brief.draftApproval ? ". They'll send you the draft on WhatsApp first." : "."}</Note>}

      {l.status === "submitted" && (
        <div className="flex flex-wrap items-center gap-3 rounded-2xl bg-chilli-soft p-4 text-sm">
          <span className="min-w-0 flex-1"><b>Reel is live:</b> <a href={l.reelUrl} target="_blank" rel="noopener noreferrer" className="break-all font-bold text-chilli-dark underline">{l.reelUrl}</a><br />Milao is checking the tag and brief. Usually within 24 hours.</span>
          <DemoButton onClick={() => updateLine(o.code, l.handle, { status: "paid", paidAt: new Date().toISOString() })}>Demo: Milao verifies</DemoButton>
        </div>
      )}

      {l.status === "paid" && (
        <div className="flex flex-wrap items-center gap-3 rounded-2xl bg-green-soft p-4 text-sm">
          <span className="min-w-0 flex-1 text-green-dark"><b>Done.</b> {barter ? "Reel verified." : `${rs(l.price)} released to ${l.name.split(" ")[0]}.`} {l.reelUrl && <a href={l.reelUrl} target="_blank" rel="noopener noreferrer" className="font-bold underline">View reel</a>}</span>
          <Stars value={l.rating ?? 0} onChange={(r) => updateLine(o.code, l.handle, { rating: r })} label={`Rate ${l.name}`} />
        </div>
      )}
      {l.status === "declined" && <Note>{l.name.split(" ")[0]} couldn&apos;t take this one. {l.price ? `${rs(l.price)} will be refunded to you.` : ""} <Link href="/creators" className="font-bold text-chilli-dark underline">Pick another creator</Link></Note>}
    </article>
  );
}

function Note({ children }: { children: React.ReactNode }) {
  return <p className="rounded-2xl bg-cream px-4 py-3 text-sm leading-normal text-muted-2">{children}</p>;
}

/** Stands in for the Milao admin team until the admin panel exists. */
export function DemoButton({ onClick, children }: { onClick: () => void; children: React.ReactNode }) {
  return <button onClick={onClick} className="h-10 rounded-xl border border-dashed border-current px-3 text-xs font-extrabold" title="Only for testing, until the admin panel is built">{children}</button>;
}

export function Stars({ value, onChange, label }: { value: number; onChange: (v: number) => void; label: string }) {
  return (
    <span className="flex" role="radiogroup" aria-label={label}>
      {[1, 2, 3, 4, 5].map((n) => (
        <button key={n} role="radio" aria-checked={value === n} aria-label={`${n} star${n > 1 ? "s" : ""}`} onClick={() => onChange(n)}
          className={`flex size-9 items-center justify-center text-2xl ${n <= value ? "text-[#E0A100]" : "text-stone"}`}>★</button>
      ))}
    </span>
  );
}
