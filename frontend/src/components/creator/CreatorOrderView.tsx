"use client";
import Link from "next/link";
import { use, useState } from "react";
import { daysLeft, dueDate, shortDate, STEP_ORDER, updateLine, useOrders, type LineStatus } from "@/lib/orders";
import { useSession } from "@/lib/session";
import { useHydrated } from "@/lib/local-store";
import { rs } from "@/lib/pricing";
import { BriefView } from "../orders/BriefView";
import { StatusPill } from "../orders/LineProgress";
import { NeedsAccount } from "../NeedsAccount";
import { DemoButton, Stars } from "../shop/BrandOrderView";
import { TextInput } from "../form";

const STEPS: { at: LineStatus; title: string }[] = [
  { at: "requested", title: "Order request" },
  { at: "accepted", title: "You accepted" },
  { at: "shipped", title: "Product on the way" },
  { at: "received", title: "Make the reel" },
  { at: "submitted", title: "Reel submitted" },
  { at: "paid", title: "Get paid" },
];

const validReel = (u: string) => /^https?:\/\/(www\.)?(instagram\.com\/(reel|p)\/|tiktok\.com\/@?[^/]+\/video\/|vt\.tiktok\.com\/|facebook\.com\/)/i.test(u.trim());

export function CreatorOrderView({ code: codePromise }: { code: Promise<string> }) {
  const code = use(codePromise);
  const hydrated = useHydrated();
  const session = useSession();
  const orders = useOrders();
  const [link, setLink] = useState("");
  const [tried, setTried] = useState(false);
  if (!hydrated) return <main className="min-h-[60vh]" />;
  if (session?.role !== "creator") return <NeedsAccount role="creator" />;

  const o = orders.find((x) => x.code === code);
  const l = o?.lines.find((x) => x.handle === session.handle);
  if (!o || !l) {
    return (
      <main className="mx-auto max-w-md px-6 py-20 text-center">
        <h1 className="display text-4xl">Order not found</h1>
        <Link href="/orders" className="mt-6 inline-block rounded-full bg-ink px-6 py-3.5 font-extrabold text-white">My orders</Link>
      </main>
    );
  }

  const at = l.status === "verified" ? STEP_ORDER.indexOf("submitted") : STEP_ORDER.indexOf(l.status);
  const left = daysLeft(l);
  const due = dueDate(l);
  const barter = l.price === 0;
  const set = (patch: Parameters<typeof updateLine>[2]) => updateLine(o.code, l.handle, patch);

  const body: Partial<Record<LineStatus, React.ReactNode>> = {
    requested: (
      <div className="flex flex-col gap-3">
        <p className="text-sm text-muted-2">{o.brandName} wants a <b>{l.pkgLabel}</b> {barter ? "in exchange for the product" : `for ${rs(l.price)}`}. {barter ? "" : "They've already paid, and Milao holds the money for you."} Read the brief, then decide.</p>
        <div className="flex gap-2">
          <button onClick={() => set({ status: "declined" })} className="h-12 flex-1 rounded-xl border border-line font-bold">Decline</button>
          <button onClick={() => set({ status: "accepted" })} className="h-12 flex-[2] rounded-xl bg-chilli font-extrabold text-white">Accept order</button>
        </div>
      </div>
    ),
    accepted: <p className="text-sm text-muted-2">{o.brandName} is sending your {o.brief.product}{o.brief.sizes[l.handle] ? ` (${o.brief.sizes[l.handle]})` : ""}. They&apos;ll message you on WhatsApp for your address.</p>,
    shipped: (
      <div className="flex flex-col gap-3">
        <div className="rounded-xl bg-cream px-3.5 py-2.5 text-sm"><b>{l.courier}</b>{l.tracking ? ` · ${l.tracking}` : ""}<span className="block text-muted">Usually arrives in 2–3 days</span></div>
        <button onClick={() => set({ status: "received", receivedAt: new Date().toISOString() })} className="h-12 rounded-xl bg-chilli font-extrabold text-white">I received it</button>
        <span className="text-xs text-muted">Tap only when the parcel is in your hands. Your 7 days to post start then.</span>
      </div>
    ),
    received: (
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-4 rounded-2xl bg-ink p-4 text-white">
          <div className="text-center"><div className="display text-4xl leading-none">{left}</div><div className="text-[11px] font-bold text-stone">DAYS LEFT</div></div>
          <div className="text-sm">Post by <b>{due ? shortDate(due) : "–"}</b>{o.brief.draftApproval ? ". Send the draft to the brand on WhatsApp first." : "."}</div>
        </div>
        {o.brief.tags.length > 0 && <div className="flex flex-wrap gap-1.5">{o.brief.tags.map((t) => <span key={t} className="rounded-lg bg-insta-soft px-2.5 py-1 text-sm font-bold text-[#A61E4D]">{t}</span>)}{o.brief.collabPost && <span className="rounded-lg bg-sand px-2.5 py-1 text-sm font-bold">Collab post</span>}</div>}
        <form onSubmit={(e) => { e.preventDefault(); setTried(true); if (validReel(link)) set({ status: "submitted", reelUrl: link.trim() }); }} className="flex flex-col gap-2">
          <label className="text-sm font-bold" htmlFor="reel">Paste your live reel link</label>
          <div className="flex gap-2">
            <TextInput id="reel" value={link} onChange={(e) => setLink(e.target.value)} placeholder="https://instagram.com/reel/…" inputMode="url" />
            <button className="h-12 rounded-xl bg-chilli px-5 font-extrabold text-white">Submit</button>
          </div>
          {tried && !validReel(link) && <span className="text-sm font-semibold text-chilli-dark" role="alert">That doesn&apos;t look like an Instagram, TikTok or Facebook post link.</span>}
        </form>
      </div>
    ),
    submitted: (
      <div className="flex flex-col gap-2 text-sm text-muted-2">
        <span>Submitted: <a href={l.reelUrl} target="_blank" rel="noopener noreferrer" className="break-all font-bold text-chilli-dark underline">{l.reelUrl}</a></span>
        <span>We check it&apos;s live, the tag and the brief. Usually within 24 hours.</span>
        <div><DemoButton onClick={() => set({ status: "paid", paidAt: new Date().toISOString() })}>Demo: Milao verifies</DemoButton></div>
      </div>
    ),
    paid: (
      <div className="flex flex-col gap-3">
        <div className="rounded-2xl bg-green-soft p-4 text-green-dark">
          <b className="block text-lg">{barter ? "Collab complete" : `${rs(l.price)} sent to you`}</b>
          <span className="text-sm">{barter ? "The product is yours to keep." : `To your JazzCash wallet${l.paidAt ? ` on ${shortDate(l.paidAt)}` : ""}.`}</span>
        </div>
        <div className="flex items-center justify-between gap-2"><span className="text-sm font-bold">Rate {o.brandName}</span><Stars value={l.rating ?? 0} onChange={(r) => set({ rating: r })} label={`Rate ${o.brandName}`} /></div>
      </div>
    ),
    declined: <p className="text-sm text-muted-2">You declined this order. {o.brandName} gets their money back. No problem, it doesn&apos;t affect your profile.</p>,
  };

  return (
    <main className="mx-auto max-w-[1180px] px-5 pt-5 pb-20 sm:px-6">
      <nav className="mb-4 text-sm text-muted" aria-label="Breadcrumb"><Link href="/orders" className="font-semibold text-ink">My orders</Link> / #{o.code}</nav>

      <header className="mb-5 flex flex-wrap items-center gap-4 rounded-[26px] border border-line bg-white p-5">
        <span className={`display flex size-14 flex-none items-center justify-center rounded-2xl text-2xl text-white ${o.brandColor}`}>{o.brandMono}</span>
        <div className="min-w-[180px] flex-1">
          <div className="text-xs font-bold text-muted">ORDER #{o.code} · {shortDate(o.createdAt)}</div>
          <h1 className="text-2xl font-extrabold">{o.brandName} <span className="text-green-dark">✓</span></h1>
          <div className="text-sm text-muted">{o.brief.type} · {o.brief.length} · {o.brief.product}</div>
        </div>
        <div className="w-full border-t border-line-soft pt-3 sm:w-auto sm:border-0 sm:pt-0 sm:text-right">
          <div className="text-xs font-bold text-muted">YOU GET</div>
          <div className="display text-3xl">{barter ? "Barter" : rs(l.price)}</div>
          <div className="text-xs text-muted">+ {o.brief.product}{o.brief.productValue ? ` · ${rs(o.brief.productValue)}` : ""}</div>
        </div>
        <StatusPill status={l.status} barter={barter} viewer="creator" />
      </header>

      <div className="flex flex-wrap items-start gap-6">
        <ol className="flex min-w-0 flex-[999_1_480px] flex-col gap-3">
          {l.status === "declined" ? (
            <li className="rounded-[22px] border border-line bg-white p-5">{body.declined}</li>
          ) : STEPS.map((s, k) => {
            const idx = STEP_ORDER.indexOf(s.at);
            const done = idx < at;
            const now = idx === at;
            return (
              <li key={s.at} className={`rounded-[22px] border p-4 sm:p-5 ${now ? "border-2 border-ink bg-white" : done ? "border-line bg-white" : "border-line-soft bg-transparent opacity-60"}`}>
                <div className="flex items-center gap-3">
                  <span className={`flex size-8 flex-none items-center justify-center rounded-full text-sm font-extrabold ${done ? "bg-green text-white" : now ? "bg-chilli text-white" : "bg-sand text-muted"}`}>{done ? "✓" : k + 1}</span>
                  <b className="flex-1">{s.title}</b>
                  {done && <span className="text-xs font-bold text-green-dark">Done</span>}
                </div>
                {now && <div className="mt-3 sm:pl-11">{body[l.status]}</div>}
              </li>
            );
          })}
          <li className="text-center text-sm text-muted">Problem with this order? <Link href="/help" className="font-bold text-chilli-dark underline">Get help</Link></li>
        </ol>
        <aside className="w-full min-w-0 flex-[1_1_380px]">
          <BriefView brief={o.brief} forHandle={l.handle} brandName={o.brandName} />
        </aside>
      </div>
    </main>
  );
}
