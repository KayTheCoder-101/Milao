"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { StepHeader } from "@/components/StepHeader";
import { BigButton } from "@/components/ui";
import { CheckIcon, InstagramIcon, LogoMark } from "@/components/icons";
import { instagramDmLink, SITE } from "@/lib/config";
import { makeVerifyCode, submitBrandSignup } from "@/lib/api";
import { BRAND_STEPS, useBrandDraft } from "../draft";
import { registerAndSignIn } from "@/lib/session";

export default function BrandVerifyStep() {
  const { draft, update } = useBrandDraft();
  const [opened, setOpened] = useState(false);
  const [copied, setCopied] = useState(false);
  const [saving, setSaving] = useState(false);
  const [founding, setFounding] = useState<number | null>(null);

  useEffect(() => {
    if (!draft.verifyCode) update({ verifyCode: makeVerifyCode("MLB") });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!draft.brandName || !draft.instagram) {
    return (
      <div className="min-h-screen">
        <StepHeader steps={BRAND_STEPS} current={1} />
        <main className="mx-auto max-w-md px-6 py-16 text-center">
          <h1 className="display text-3xl">Add your brand first</h1>
          <Link href="/join/brand" className="mt-6 inline-block rounded-full bg-chilli px-6 py-3.5 font-extrabold text-white">Go to step 1 →</Link>
        </main>
      </div>
    );
  }

  const message = `Verify brand — ${draft.brandName} — ${draft.verifyCode}`;
  const copy = async () => { try { await navigator.clipboard.writeText(message); setCopied(true); } catch {} };
  const finish = async () => {
    setSaving(true);
    const res = await submitBrandSignup({ ...draft });
    registerAndSignIn({ role: "brand", name: draft.brandName.trim(), handle: draft.instagram, phone: draft.whatsapp });
    setFounding(res.foundingNumber);
    setSaving(false);
  };

  return (
    <div className="min-h-screen">
      <StepHeader steps={BRAND_STEPS} current={founding ? 2 : 1} right={founding ? undefined : { href: "/join/brand", label: "← Back" }} />
      <main className="mx-auto max-w-[560px] px-6 pt-2.5 pb-[60px]">
        {founding ? (
          <div className="flex flex-col items-center gap-5 rounded-[28px] border border-line bg-white p-8 text-center">
            <div className="flex size-20 items-center justify-center rounded-full bg-green text-white"><CheckIcon /></div>
            <h1 className="display text-[40px] leading-none tracking-[-1px]">Welcome, {draft.brandName}!</h1>
            <p className="text-[17px] text-muted">We&apos;ll check your DM from @{draft.instagram} shortly. You&apos;re <b className="text-ink">Founding Brand #{founding}</b>. Start shopping creators right now.</p>
            <div className="flex flex-wrap justify-center gap-2 text-[13px] font-bold">
              <span className="rounded-full bg-green-soft px-3 py-1.5 text-green-dark">✓ Brand added</span>
              <span className="rounded-full bg-green-soft px-3 py-1.5 text-green-dark">✓ DM sent</span>
              <span className="rounded-full bg-gold px-3 py-1.5 text-ink">Founding Brand</span>
            </div>
            <BigButton href="/creators">Shop creators →</BigButton>
            <Link href="/dashboard" className="text-sm font-bold text-muted">Go to my dashboard</Link>
          </div>
        ) : (
          <div className="flex flex-col gap-5 rounded-[28px] bg-ink p-6 text-white sm:p-8">
            <span className="flex size-[72px] items-center justify-center rounded-[22px] bg-insta"><InstagramIcon className="size-11" /></span>
            <div>
              <div className="text-[13px] font-bold tracking-[1.2px] text-peach">STEP 2 OF 2</div>
              <h1 className="display mt-1.5 text-4xl tracking-[-1px]">Verify your brand</h1>
              <p className="mt-2 text-base leading-normal text-stone">Send one message to <b className="text-white">@{SITE.instagram}</b> from <b className="text-white">@{draft.instagram}</b>. It shows creators your brand is real.</p>
            </div>
            <div className="flex flex-col gap-3 rounded-[22px] bg-white p-[18px] text-ink">
              <div className="flex items-center gap-2.5 border-b border-line-soft pb-3">
                <span className="flex size-9 items-center justify-center rounded-full bg-ink"><LogoMark className="size-5" ring="#fff" /></span><b>{SITE.instagram}</b>
              </div>
              <div className="self-end rounded-[18px_18px_4px_18px] bg-purple px-3.5 py-2.5 text-[15px] font-semibold text-white">{message}</div>
              <button onClick={copy} className="self-end rounded-full border border-ink px-3.5 py-2 text-[13px] font-bold">{copied ? "Copied ✓" : "Copy message"}</button>
            </div>
            <a href={instagramDmLink()} target="_blank" rel="noopener noreferrer" onClick={() => { copy(); setOpened(true); }}
              className="flex h-16 animate-pulse-ring items-center justify-center gap-2.5 rounded-[18px] bg-chilli text-lg font-extrabold">
              <InstagramIcon className="size-[22px]" /> Copy &amp; open Instagram
            </a>
            <div className="text-[13px] text-[#B9B2AA]">Make sure you&apos;re logged into the brand&apos;s Instagram account first. Paste the message and press Send.</div>
            {opened ? (
              <BigButton tone="white" onClick={finish} disabled={saving}>{saving ? "Saving…" : "I've sent it, finish →"}</BigButton>
            ) : (
              <div className="flex h-[58px] items-center justify-center rounded-2xl border border-[#3A3632] font-bold text-faint">Send the message to continue</div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
