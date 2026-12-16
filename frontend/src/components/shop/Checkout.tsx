"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { type Creator, creatorInitials, packagesFor } from "@/lib/creators";
import { useCart } from "@/lib/cart";
import { briefDraftStore, EMPTY_BRIEF, feeOn, placeOrder, type OrderLine } from "@/lib/orders";
import { FEES, PAYMENT_ACCOUNTS } from "@/lib/config";
import { useSession } from "@/lib/session";
import { useHydrated } from "@/lib/local-store";
import { rs } from "@/lib/pricing";
import { ImageIcon, ShieldIcon } from "../icons";
import { Label, OrderSteps, TextInput } from "../form";

export function Checkout({ creators }: { creators: Creator[] }) {
  const router = useRouter();
  const hydrated = useHydrated();
  const cart = useCart();
  const session = useSession();
  const brief = briefDraftStore.use();
  const [method, setMethod] = useState<string>(PAYMENT_ACCOUNTS[0].id);
  const [file, setFile] = useState<File | null>(null);
  const [tid, setTid] = useState("");
  const [agree, setAgree] = useState(false);
  const [copied, setCopied] = useState("");
  const [placing, setPlacing] = useState(false);

  if (!hydrated) return <main className="min-h-[60vh]" />;

  const rows = cart.items.flatMap((i) => {
    const c = creators.find((x) => x.handle === i.handle);
    return c ? [{ c, pkg: packagesFor(c).find((p) => p.id === i.pkg) ?? packagesFor(c)[0] }] : [];
  });
  if (rows.length === 0) {
    return (
      <main className="mx-auto flex max-w-md flex-col items-center px-6 py-20 text-center">
        <h1 className="display text-4xl">Your cart is empty</h1>
        <Link href="/creators" className="mt-6 rounded-full bg-chilli px-6 py-3.5 font-extrabold text-white">Shop creators</Link>
      </main>
    );
  }
  if (!brief.product || !brief.keyMessage) {
    return (
      <main className="mx-auto flex max-w-md flex-col items-center px-6 py-20 text-center">
        <h1 className="display text-4xl">Write the brief first</h1>
        <p className="mt-2 text-muted">Creators need to know what to make before you pay.</p>
        <Link href="/brief" className="mt-6 rounded-full bg-chilli px-6 py-3.5 font-extrabold text-white">Write the brief →</Link>
      </main>
    );
  }

  const subtotal = rows.reduce((s, r) => s + r.pkg.price, 0);
  const fee = feeOn(subtotal);
  const total = subtotal + fee;
  const barterOnly = total === 0;
  const acc = PAYMENT_ACCOUNTS.find((a) => a.id === method)!;
  const isBrand = session?.role === "brand";

  const wait = !isBrand ? "Sign in as a brand to place the order"
    : barterOnly ? null
    : !file ? "Upload your payment screenshot"
    : tid.trim().length < 6 ? "Add the transaction ID (TID)"
    : !agree ? "Tick the box to confirm" : null;

  const copy = async (what: string, text: string) => { try { await navigator.clipboard.writeText(text); } catch {} setCopied(what); };

  const place = () => {
    if (wait || !session) return;
    setPlacing(true);
    // TODO (backend): insert order + items, upload screenshot to storage.
    const lines: OrderLine[] = rows.map(({ c, pkg }) => ({ handle: c.handle, name: c.name, color: c.color, pkg: pkg.id, pkgLabel: pkg.label, price: pkg.price, status: "requested" }));
    const order = placeOrder({
      brandHandle: session.handle, brandName: session.name, brandMono: session.name[0]?.toUpperCase() ?? "B", brandColor: "bg-ink",
      brief, lines, subtotal, fee, total,
      payment: barterOnly ? null : { method: acc.name, tid: tid.trim(), screenshot: file?.name ?? "" },
      paymentStatus: barterOnly ? "not_needed" : "checking",
    });
    cart.clear();
    briefDraftStore.set(EMPTY_BRIEF);
    router.push(`/checkout/done/${order.code}`);
  };

  return (
    <main className="mx-auto max-w-[1240px] px-5 pt-6 pb-24 sm:px-6">
      <OrderSteps current={2} />
      <div className="mb-5">
        <h1 className="display text-[clamp(34px,4.4vw,50px)] leading-none">{barterOnly ? "Place your order" : "Secure checkout"}</h1>
        <p className="mt-1.5 text-muted">{barterOnly ? "Everyone in this order works for a free product." : "Pay Milao once. We hold it safely until each reel is verified."}</p>
      </div>

      <div className="flex flex-wrap items-start gap-6">
        <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-4">
          {!isBrand && (
            <div className="flex flex-wrap items-center gap-3 rounded-[24px] bg-ink p-5 text-white">
              <div className="min-w-0 flex-1"><b className="block text-lg">Sign in as a brand to place this order</b><span className="text-sm text-stone">Your cart and brief are saved. Brands join free.</span></div>
              <Link href="/join/brand" className="flex h-11 items-center rounded-xl bg-chilli px-4 text-sm font-extrabold">Join free</Link>
              <Link href="/login?as=brand&next=/checkout" className="flex h-11 items-center rounded-xl border border-white/40 px-4 text-sm font-extrabold">Sign in</Link>
            </div>
          )}

          {barterOnly ? (
            <section className="rounded-[26px] border border-line bg-white p-6">
              <h2 className="text-xl font-extrabold">No payment needed</h2>
              <p className="mt-2 leading-relaxed text-muted-2">Every creator in this order works for a free product, so there&apos;s no Milao fee. Place the order, wait for them to accept, then ship the products.</p>
            </section>
          ) : (
            <>
              <section className="flex flex-col gap-4 rounded-[26px] border border-line bg-white p-5 sm:p-7">
                <h2 className="text-xl font-extrabold">1. Choose how to pay</h2>
                <div className="grid gap-2 sm:grid-cols-2" role="radiogroup" aria-label="Pay with">
                  {PAYMENT_ACCOUNTS.map((a) => (
                    <button key={a.id} role="radio" aria-checked={method === a.id} onClick={() => setMethod(a.id)}
                      className={`flex items-center gap-3 rounded-2xl p-3.5 text-left ${method === a.id ? "border-2 border-chilli bg-[#FFFBFA]" : "border border-line"}`}>
                      <span className={`size-5 flex-none rounded-full ${method === a.id ? "border-[6px] border-chilli" : "border-2 border-[#C9C1B6]"}`} />
                      <span className={`rounded-lg px-3 py-1.5 text-sm font-extrabold text-white ${a.color}`}>{a.name}</span>
                      <span className="text-sm text-muted">Mobile wallet</span>
                    </button>
                  ))}
                </div>
                <div className="grid gap-2 sm:grid-cols-2">
                  <CopyBox label={`${acc.name} NUMBER`} value={acc.number} sub="Account title: Milao" done={copied === "num"} onCopy={() => copy("num", acc.number.replace(/\s/g, ""))} />
                  <CopyBox label="AMOUNT TO SEND (EXACT)" value={rs(total)} sub={`Includes ${FEES.platformPercent}% Milao fee`} done={copied === "amt"} onCopy={() => copy("amt", String(total))} />
                </div>
                <ol className="flex flex-col gap-1.5 rounded-2xl bg-cream p-4 text-sm text-muted-2">
                  <li>1. Open your {acc.name} app → Send money → Mobile account.</li>
                  <li>2. Paste the number above and send exactly {rs(total)}.</li>
                  <li>3. Take a screenshot of the success screen.</li>
                </ol>
              </section>

              <section className="flex flex-col gap-4 rounded-[26px] border border-line bg-white p-5 sm:p-7">
                <h2 className="text-xl font-extrabold">2. Confirm your payment</h2>
                <label className={`flex cursor-pointer flex-col items-center gap-1.5 rounded-[18px] border-2 p-6 text-center ${file ? "border-green bg-green-soft text-green-dark" : "border-dashed border-[#B9AFA3] bg-cream"}`}>
                  <ImageIcon />
                  <span className="font-bold">{file ? `${file.name} ✓` : "Tap to upload payment screenshot"}</span>
                  <span className="text-[13px]">{file ? "Tap again to change" : "JPG or PNG"}</span>
                  <input type="file" accept="image/png,image/jpeg,image/webp" className="sr-only" onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
                </label>
                <label className="flex flex-col gap-1.5"><Label>TRANSACTION ID (TID)</Label>
                  <TextInput value={tid} onChange={(e) => setTid(e.target.value.replace(/\s/g, ""))} placeholder="e.g. 43918276541" inputMode="numeric" /></label>
                <label className="flex cursor-pointer gap-3 text-sm leading-normal text-muted-2">
                  <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="mt-0.5 size-5 flex-none accent-chilli" />
                  <span>I sent exactly {rs(total)}. If a creator declines or doesn&apos;t post, I get that creator&apos;s amount back. <Link href="/terms" className="font-bold text-chilli-dark underline">Refund policy</Link></span>
                </label>
              </section>
            </>
          )}
        </div>

        <aside className="flex w-full min-w-0 flex-[1_1_320px] flex-col gap-3 lg:sticky lg:top-24">
          <div className="flex flex-col gap-3 rounded-[26px] border border-line bg-white p-5">
            <div className="flex items-center justify-between"><h2 className="text-lg font-extrabold">Order summary</h2><Link href="/cart" className="text-sm font-bold text-chilli-dark">Edit</Link></div>
            <ul className="flex flex-col gap-2.5">
              {rows.map(({ c, pkg }) => (
                <li key={c.handle} className="flex items-center gap-2.5 text-sm">
                  <span className={`flex size-9 flex-none items-center justify-center rounded-lg text-xs font-extrabold text-white ${c.color}`}>{creatorInitials(c.name)}</span>
                  <span className="min-w-0 flex-1"><b className="block truncate">{c.name}</b><span className="text-xs text-muted">{pkg.label}</span></span>
                  <b>{pkg.price ? rs(pkg.price) : "Free"}</b>
                </li>
              ))}
            </ul>
            <div className="flex flex-col gap-1.5 border-t border-line-soft pt-3 text-sm">
              <div className="flex justify-between"><span className="text-muted">Reels subtotal</span><b>{subtotal ? rs(subtotal) : "Rs 0"}</b></div>
              <div className="flex justify-between"><span className="text-muted">Milao fee · {FEES.platformPercent}%</span><b>{fee ? rs(fee) : "Rs 0"}</b></div>
            </div>
            <div className="flex items-baseline justify-between border-t border-line-soft pt-3">
              <span className="font-bold">You pay</span><span className="display text-[32px]">{total ? rs(total) : "Rs 0"}</span>
            </div>
            <div className="rounded-xl bg-cream px-3 py-2 text-xs text-muted">Brief: {brief.type} · {brief.length} · {brief.product}</div>
            {wait ? <div className="flex min-h-[54px] items-center justify-center rounded-2xl bg-sand-2 px-3 text-center text-sm font-bold text-faint" role="status">{wait}</div>
              : <button onClick={place} disabled={placing} className="h-[54px] rounded-2xl bg-chilli text-base font-extrabold text-white">{placing ? "Placing…" : "Place order →"}</button>}
          </div>
          <div className="flex gap-3 rounded-2xl bg-ink px-4 py-3.5 text-sm leading-normal text-white">
            <ShieldIcon className="size-[22px] flex-none" />
            <span><b>Your money is held safely.</b> Creators are paid only after their reel is live and verified. Declined or missed reels are refunded.</span>
          </div>
        </aside>
      </div>
    </main>
  );
}

function CopyBox({ label, value, sub, done, onCopy }: { label: string; value: string; sub: string; done: boolean; onCopy: () => void }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-line p-3.5">
      <div className="min-w-0 flex-1"><Label>{label}</Label><div className="mt-0.5 text-xl font-extrabold tracking-[.3px]">{value}</div><div className="text-xs text-muted">{sub}</div></div>
      <button onClick={onCopy} className={`h-11 rounded-xl px-3.5 text-sm font-bold ${done ? "bg-green-soft text-green-dark" : "border border-ink"}`}>{done ? "Copied ✓" : "Copy"}</button>
    </div>
  );
}
