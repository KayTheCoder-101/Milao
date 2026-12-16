"use client";
import Link from "next/link";
import { StepHeader } from "@/components/StepHeader";
import { BigButton } from "@/components/ui";
import { CheckIcon } from "@/components/icons";
import { FEES, SITE } from "@/lib/config";
import { compact, rs } from "@/lib/pricing";
import { CREATOR_STEPS, initials, useCreatorDraft } from "../draft";
import { useEffect } from "react";
import { registerAndSignIn } from "@/lib/session";

export default function CreatorDoneStep() {
  const { draft } = useCreatorDraft();
  const first = draft.name.trim().split(/\s+/)[0] || "there";

  // Signing up signs you in. TODO (backend): the session comes from Supabase Auth.
  useEffect(() => {
    if (draft.instagram) registerAndSignIn({ role: "creator", name: draft.name.trim() || draft.instagram, handle: draft.instagram, phone: draft.whatsapp });
  }, [draft.instagram, draft.name, draft.whatsapp]);
  const checks = [
    { done: true, title: "Profile created", sub: "Name, Instagram, categories", status: "Done" },
    { done: true, title: "Instagram message sent", sub: `From @${draft.instagram || "you"} to @${SITE.instagram}`, status: "Sent" },
    { done: false, title: "Payment check", sub: `Matching your Rs ${FEES.creatorListing} screenshot and TID`, status: "Checking" },
    { done: false, title: "Profile goes live", sub: "Brands can find and order you", status: "Soon" },
  ];

  return (
    <div className="min-h-screen">
      <StepHeader steps={CREATOR_STEPS} current={3} />
      <main className="mx-auto flex max-w-[1180px] flex-wrap items-start gap-7 px-6 pt-2.5 pb-[60px]">
        <div className="flex min-w-0 flex-[999_1_520px] flex-col gap-6 rounded-[28px] border border-line bg-white p-6 sm:p-8">
          <div className="flex size-20 items-center justify-center rounded-full bg-green text-white"><CheckIcon /></div>
          <div>
            <h1 className="display text-[40px] tracking-[-1px]">You&apos;re in, {first}!</h1>
            <p className="mt-1.5 text-[17px] text-muted">Your account is created. We&apos;re doing a quick check, then brands can find you.</p>
          </div>
          <ul className="flex flex-col gap-2">
            {checks.map((c) => (
              <li key={c.title} className="flex items-center gap-3 rounded-2xl border border-line px-4 py-3">
                <span className={`flex size-9 flex-none items-center justify-center rounded-full font-extrabold ${c.done ? "bg-green-soft text-green-dark" : "bg-[#FEF3C7] text-[#92400E]"}`}>{c.done ? "✓" : "•"}</span>
                <span className="min-w-0 flex-1"><span className="block font-bold">{c.title}</span><span className="block text-[13px] text-muted">{c.sub}</span></span>
                <span className={`rounded-full px-3 py-1 text-xs font-bold ${c.done ? "bg-green-soft text-green-dark" : "bg-[#FEF3C7] text-[#92400E]"}`}>{c.status}</span>
              </li>
            ))}
          </ul>
          <div className="rounded-2xl bg-cream px-4 py-3 text-sm text-muted-2">Usually done within a few hours. We&apos;ll message you on WhatsApp when you&apos;re live.</div>
          <div className="flex flex-wrap gap-3">
            <BigButton href="/orders" className="flex-[1_1_220px]">Go to my dashboard →</BigButton>
            <Link href="/brands" className="flex h-[58px] flex-[1_1_160px] items-center justify-center rounded-2xl border border-ink font-extrabold">Browse brands</Link>
          </div>
        </div>

        <aside className="flex min-w-0 flex-[1_1_320px] flex-col gap-3.5">
          <div className="text-[13px] font-bold tracking-[1.2px] text-muted">YOUR CARD IN THE STORE</div>
          <div className="overflow-hidden rounded-[22px] border border-line bg-white shadow-[0_18px_40px_rgb(18_18_18/0.08)]">
            <div className="relative flex aspect-[4/3] items-center justify-center bg-purple">
              <span className="display text-7xl text-white">{initials(draft.name)}</span>
              <span className="absolute top-3 left-3 rounded-full bg-[#FEF3C7] px-2.5 py-[5px] text-xs font-bold text-[#92400E]">Verifying…</span>
            </div>
            <div className="flex flex-col gap-3 p-[18px]">
              <div><div className="text-lg font-extrabold">{draft.name || "Your name"}</div><div className="text-sm text-muted">@{draft.instagram}</div></div>
              <div className="grid grid-cols-3 gap-2 text-center">
                {[[draft.followers === null ? "–" : compact(draft.followers), "Followers"], [draft.engagement === null ? "–" : `${draft.engagement.toFixed(1)}%`, "Engagement"], [draft.posts ?? "–", "Posts"]].map(([v, l]) => (
                  <div key={l} className="rounded-xl bg-cream py-2"><div className="font-extrabold">{v}</div><div className="text-[11px] text-muted">{l}</div></div>
                ))}
              </div>
              <div className="text-xl font-extrabold text-chilli-dark">{rs(draft.price ?? 0)} <span className="text-sm font-semibold text-muted">/ reel{draft.barter ? " · Barter ✓" : ""}</span></div>
            </div>
          </div>
        </aside>
      </main>
    </div>
  );
}
