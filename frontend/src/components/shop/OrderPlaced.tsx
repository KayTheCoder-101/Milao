"use client";
import Link from "next/link";
import { use } from "react";
import { useOrders } from "@/lib/orders";
import { useHydrated } from "@/lib/local-store";
import { creatorInitials } from "@/lib/creators";
import { rs } from "@/lib/pricing";
import { CheckIcon } from "../icons";
import { OrderSteps } from "../form";

export function OrderPlaced({ code: codePromise }: { code: Promise<string> }) {
  const code = use(codePromise);
  const hydrated = useHydrated();
  const o = useOrders().find((x) => x.code === code);
  if (!hydrated) return <main className="min-h-[60vh]" />;
  if (!o) return <main className="mx-auto max-w-md px-6 py-20 text-center"><h1 className="display text-4xl">Order not found</h1></main>;

  const next = [
    ["Creators accept", "Each creator gets your brief on Milao and WhatsApp. Usually within 24 hours."],
    ["You ship the products", "Addresses unlock after they accept. Add the tracking number on your dashboard."],
    ["Reels go live", "Creators post within 7 days of getting the product."],
    [o.total ? "We verify, then pay them" : "We verify the reels", o.total ? "Milao checks each reel, then releases the money. Declined or missed reels are refunded." : "Milao checks each reel follows your brief."],
  ];

  return (
    <main className="mx-auto max-w-[860px] px-5 pt-6 pb-20 sm:px-6">
      <OrderSteps current={3} />
      <div className="flex flex-col items-center gap-4 rounded-[30px] border border-line bg-white p-7 text-center sm:p-10">
        <span className="flex size-20 items-center justify-center rounded-full bg-green text-white"><CheckIcon /></span>
        <h1 className="display text-[clamp(34px,5vw,52px)] leading-none">Order placed!</h1>
        <p className="max-w-md text-muted">Order <b className="text-ink">#{o.code}</b> · {o.lines.length} {o.lines.length === 1 ? "creator" : "creators"} · {o.total ? `${rs(o.total)} ${o.paymentStatus === "checking" ? "(we're confirming your payment)" : ""}` : "barter, no payment"}</p>
        <div className="flex flex-wrap justify-center gap-2">
          {o.lines.map((l) => (
            <span key={l.handle} className="flex items-center gap-2 rounded-full bg-cream py-1 pr-3 pl-1 text-sm font-bold">
              <span className={`flex size-8 items-center justify-center rounded-full text-[11px] text-white ${l.color}`}>{creatorInitials(l.name)}</span>{l.name}
            </span>
          ))}
        </div>
        <div className="flex w-full flex-wrap justify-center gap-2.5 pt-2">
          <Link href={`/dashboard/orders/${o.code}`} className="flex h-[52px] flex-[1_1_200px] items-center justify-center rounded-2xl bg-chilli px-6 font-extrabold text-white">Track this order →</Link>
          <Link href="/creators" className="flex h-[52px] flex-[1_1_160px] items-center justify-center rounded-2xl border border-ink px-6 font-extrabold">Shop more creators</Link>
        </div>
      </div>

      <section className="mt-5 rounded-[26px] bg-ink p-6 text-white">
        <h2 className="text-lg font-extrabold">What happens next</h2>
        <ol className="mt-3 grid gap-3 sm:grid-cols-2">
          {next.map(([t, d], k) => (
            <li key={t} className="flex gap-3 rounded-2xl bg-ink-2 p-4">
              <span className="flex size-8 flex-none items-center justify-center rounded-full bg-chilli text-sm font-extrabold">{k + 1}</span>
              <span><b className="block">{t}</b><span className="text-sm text-stone">{d}</span></span>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
