"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { StepHeader } from "@/components/StepHeader";
import { BigButton, Field } from "@/components/ui";
import { ImageIcon, LockIcon, MailIcon, WhatsAppIcon } from "@/components/icons";
import { FEES, PAYMENT_ACCOUNTS } from "@/lib/config";
import { submitCreatorSignup } from "@/lib/api";
import { CREATOR_STEPS, useCreatorDraft } from "../draft";

const validPhone = (v: string) => /^3\d{9}$/.test(v.replace(/\D/g, ""));
const validEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

export default function CreatorPayStep() {
  const { draft, update } = useCreatorDraft();
  const router = useRouter();
  const [file, setFile] = useState<File | null>(null);
  const [copied, setCopied] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  if (!draft.dmSent) {
    return (
      <div className="min-h-screen">
        <StepHeader steps={CREATOR_STEPS} current={2} />
        <main className="mx-auto max-w-md px-6 py-16 text-center">
          <h1 className="display text-3xl">Verify first</h1>
          <p className="mt-2 text-muted">Finish the Instagram step before paying.</p>
          <Link href={draft.instagram ? "/join/creator/verify" : "/join/creator"} className="mt-6 inline-block rounded-full bg-chilli px-6 py-3.5 font-extrabold text-white">Go back →</Link>
        </main>
      </div>
    );
  }

  const waitFor = !validPhone(draft.whatsapp) ? "Add your WhatsApp number (3XX XXXXXXX)"
    : !validEmail(draft.email) ? "Add a valid email address"
    : !file ? "Upload your payment screenshot to finish"
    : draft.tid.trim().length < 6 ? "Add the transaction ID (TID)"
    : !draft.agreed ? "Tick the Terms & Policy box to finish" : null;

  const submit = async () => {
    setSaving(true); setError("");
    try {
      await submitCreatorSignup({
        name: draft.name, instagram: draft.instagram, tiktok: draft.tiktok, facebook: draft.facebook,
        niches: draft.niches, followers: draft.followers ?? 0, price: draft.price ?? 0,
        storyAddon: draft.storyAddon, bundle: draft.bundle, barter: draft.barter, verifyCode: draft.verifyCode,
        whatsapp: draft.whatsapp, email: draft.email, paidVia: draft.paidVia, tid: draft.tid, screenshot: file,
      });
      router.push("/join/creator/done");
    } catch {
      setError("Something went wrong. Please try again.");
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen">
      <StepHeader steps={CREATOR_STEPS} current={2} right={{ href: "/join/creator/verify", label: "← Back" }} />
      <main className="mx-auto flex max-w-[760px] flex-col gap-5 px-6 pt-2.5 pb-[60px]">
        <div>
          <div className="text-[13px] font-bold tracking-[1.2px] text-chilli-dark">STEP 3 OF 4 · LAST STEP</div>
          <h1 className="display mt-1.5 text-4xl tracking-[-1px]">Contact &amp; listing fee</h1>
        </div>

        <section className="flex flex-col gap-4 rounded-[28px] border border-line bg-white p-6 sm:p-7">
          <div className="text-lg font-extrabold">How brands reach you</div>
          <Field label="WhatsApp number" icon={<WhatsAppIcon className="size-[22px]" />} iconClass="bg-whatsapp text-white" prefix="+92"
            value={draft.whatsapp} onChange={(e) => update({ whatsapp: e.target.value.replace(/[^\d ]/g, "").slice(0, 12) })}
            placeholder="300 1234567" inputMode="tel" autoComplete="tel-national" />
          <Field label="Email address" icon={<MailIcon />} value={draft.email} onChange={(e) => update({ email: e.target.value.trim() })}
            placeholder="you@gmail.com" type="email" autoComplete="email" />
          <div className="flex items-center gap-2 text-[13px] text-muted"><LockIcon /> Private. A brand only sees your WhatsApp after you accept their order.</div>
        </section>

        <section className="flex flex-col gap-4 rounded-[28px] border border-line bg-white p-6 sm:p-7">
          <div className="flex items-center justify-between gap-3">
            <div><div className="text-lg font-extrabold">One-time listing fee</div><div className="text-sm text-muted">No monthly charges, ever.</div></div>
            <div className="display text-4xl text-chilli">Rs {FEES.creatorListing}</div>
          </div>

          <div className="text-sm font-bold">1. Send Rs {FEES.creatorListing} to one of these</div>
          <div className="flex flex-col gap-2" role="radiogroup" aria-label="Pay with">
            {PAYMENT_ACCOUNTS.map((a) => {
              const on = draft.paidVia === a.id;
              return (
                <div key={a.id} className={`flex items-center gap-3 rounded-2xl p-3 ${on ? "border-2 border-chilli bg-[#FFFBFA]" : "border border-line bg-white"}`}>
                  <button role="radio" aria-checked={on} aria-label={`Pay with ${a.name}`} onClick={() => update({ paidVia: a.id })}
                    className={`size-[22px] flex-none rounded-full ${on ? "border-[7px] border-chilli" : "border-2 border-[#C9C1B6]"}`} />
                  <span className={`rounded-[10px] px-3 py-[7px] text-[13px] font-extrabold text-white ${a.color}`}>{a.name}</span>
                  <span className="min-w-0 flex-1"><span className="block text-[17px] font-extrabold tracking-[.5px]">{a.number}</span><span className="block text-xs text-muted">Account title: Milao</span></span>
                  <button onClick={async () => { try { await navigator.clipboard.writeText(a.number.replace(/\s/g, "")); } catch {} setCopied(a.id); update({ paidVia: a.id }); }}
                    className={`h-11 rounded-xl px-3.5 text-sm font-bold ${copied === a.id ? "bg-green-soft text-green-dark" : "border border-ink"}`}>
                    {copied === a.id ? "Copied ✓" : "Copy"}
                  </button>
                </div>
              );
            })}
          </div>

          <div className="text-sm font-bold">2. Upload the payment screenshot</div>
          <label className={`flex cursor-pointer flex-col items-center gap-1.5 rounded-[18px] border-2 p-6 text-center ${file ? "border-green bg-green-soft text-green-dark" : "border-dashed border-[#B9AFA3] bg-cream text-[#3D3935]"}`}>
            <ImageIcon />
            <span className="font-bold">{file ? `${file.name} ✓` : "Tap to upload screenshot"}</span>
            <span className="text-[13px]">{file ? "Tap again to change" : "JPG or PNG from your JazzCash / Easypaisa app"}</span>
            <input type="file" accept="image/png,image/jpeg,image/webp" className="sr-only"
              onChange={(e) => { const f = e.target.files?.[0] ?? null; setFile(f); update({ screenshotName: f?.name ?? "" }); }} />
          </label>

          <Field label="Transaction ID (TID)" value={draft.tid} onChange={(e) => update({ tid: e.target.value.replace(/\s/g, "") })} placeholder="e.g. 029384756" inputMode="numeric" />

          <div className="text-sm font-bold">3. Agree &amp; finish</div>
          <label className="flex cursor-pointer gap-3 text-sm leading-normal text-[#3D3935]">
            <input type="checkbox" checked={draft.agreed} onChange={(e) => update({ agreed: e.target.checked })} className="mt-0.5 size-5 flex-none accent-chilli" />
            <span>I agree to Milao&apos;s <Link href="/terms" className="font-bold text-chilli-dark underline">Terms &amp; Policy</Link>. My account and numbers are real, I&apos;ll post within 7 days of receiving a product, and fake accounts are removed without refund.</span>
          </label>

          {error && <div className="rounded-xl bg-chilli-soft px-4 py-3 text-sm font-semibold text-chilli-dark" role="alert">{error}</div>}
          {waitFor ? <BigButton disabled>{waitFor}</BigButton>
            : <BigButton onClick={submit} disabled={saving}>{saving ? "Creating your account…" : "Create my account →"}</BigButton>}
        </section>
      </main>
    </div>
  );
}
