"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { StepHeader } from "@/components/StepHeader";
import { BigButton } from "@/components/ui";
import { InstagramIcon, LogoMark, RefreshIcon } from "@/components/icons";
import { instagramDmLink, SITE } from "@/lib/config";
import { compact, rs, tierFor } from "@/lib/pricing";
import { lookupInstagram, makeVerifyCode, type InstagramStats } from "@/lib/api";
import { CREATOR_STEPS, useCreatorDraft } from "../draft";

export default function CreatorVerifyStep() {
  const { draft, update } = useCreatorDraft();
  const [refreshing, setRefreshing] = useState(false);
  const [opened, setOpened] = useState(false);
  const [copied, setCopied] = useState(false);

  // Save the numbers and pick a sensible default price for that tier.
  const apply = (s: InstagramStats) => {
    const tier = tierFor(s.followers);
    update({
      followers: s.followers, posts: s.posts, engagement: s.engagement,
      price: draft.price !== null && tier.options.includes(draft.price) ? draft.price : tier.options[Math.min(1, tier.options.length - 1)],
    });
  };
  const refresh = async () => {
    setRefreshing(true);
    apply(await lookupInstagram(draft.instagram));
    setRefreshing(false);
  };

  useEffect(() => {
    if (draft.instagram && draft.followers === null) lookupInstagram(draft.instagram).then(apply);
    if (!draft.verifyCode) update({ verifyCode: makeVerifyCode("ML") });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [draft.instagram]);
  const loading = refreshing || draft.followers === null;

  if (!draft.instagram) {
    return (
      <div className="min-h-screen">
        <StepHeader steps={CREATOR_STEPS} current={1} />
        <main className="mx-auto max-w-md px-6 py-16 text-center">
          <h1 className="display text-3xl">Start with your profile</h1>
          <p className="mt-2 text-muted">We need your Instagram username first.</p>
          <Link href="/join/creator" className="mt-6 inline-block rounded-full bg-chilli px-6 py-3.5 font-extrabold text-white">Go to step 1 →</Link>
        </main>
      </div>
    );
  }

  const f = draft.followers ?? 0;
  const tier = tierFor(f);
  const barterOnly = f < 5000;
  const message = `Verify me — ${draft.instagram} — ${draft.verifyCode}`;
  const copy = async () => {
    try { await navigator.clipboard.writeText(message); setCopied(true); } catch {}
  };

  return (
    <div className="min-h-screen">
      <StepHeader steps={CREATOR_STEPS} current={1} right={{ href: "/join/creator", label: "← Back" }} />
      <main className="mx-auto flex max-w-[1180px] flex-wrap items-start gap-6 px-6 pt-2.5 pb-[60px]">
        {/* NUMBERS + PRICE */}
        <section className="flex min-w-0 flex-[1_1_420px] flex-col gap-[18px] rounded-[28px] border border-line bg-white p-6 sm:p-[30px]">
          <div>
            <div className="text-[13px] font-bold tracking-[1.2px] text-chilli-dark">STEP 2 OF 4</div>
            <h1 className="display mt-1.5 text-[32px] tracking-[-1px]">Your Instagram numbers</h1>
            <p className="mt-1.5 text-muted">We read these from your public profile.</p>
          </div>

          <div className="flex flex-col gap-3.5 rounded-[20px] border-2 border-ink p-[18px]">
            <div className="flex items-center gap-3">
              <span className="flex size-12 items-center justify-center rounded-[14px] bg-insta text-white"><InstagramIcon className="size-6" /></span>
              <div className="flex-1">
                <div className="font-extrabold">@{draft.instagram}</div>
                <div className={`text-[13px] font-semibold ${loading ? "text-muted" : "text-green-dark"}`}>{loading ? "Reading your profile…" : "✓ Found on Instagram"}</div>
              </div>
              <button onClick={refresh} disabled={loading} aria-label="Read numbers again" className="flex h-11 w-10 items-center justify-center rounded-[10px] border border-line bg-white disabled:opacity-50">
                <RefreshIcon className={`size-[18px] ${loading ? "animate-spin" : ""}`} />
              </button>
            </div>
            <div className="grid grid-cols-3 gap-2 text-center">
              {[
                [draft.followers === null ? "–" : compact(draft.followers), "Followers"],
                [draft.posts ?? "–", "Posts"],
                [draft.engagement === null ? "–" : `${draft.engagement.toFixed(1)}%`, "Engagement"],
              ].map(([v, l]) => (
                <div key={l} className="rounded-[14px] bg-cream px-1.5 py-3.5">
                  <div className="display text-[26px]">{v}</div>
                  <div className="text-xs font-semibold text-muted">{l}</div>
                </div>
              ))}
            </div>
          </div>

          {draft.followers !== null && (
            <>
              <div className={`rounded-[18px] p-[18px] ${barterOnly ? "bg-chilli-soft" : "bg-green-soft"}`}>
                <div className="text-xs font-bold tracking-[1px] text-muted">YOUR PRICE RANGE</div>
                <div className="display mt-1 text-2xl">{tier.range}{barterOnly ? "" : " per reel"}</div>
                <div className="mt-1 text-sm leading-normal text-[#3D3935]">{tier.note}</div>
              </div>

              <div className="flex flex-col gap-2">
                <div className="text-sm font-bold">Your price per reel <span className="font-medium text-muted">· you can change it later</span></div>
                <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Price per reel">
                  {tier.options.map((v) => (
                    <button
                      key={v} role="radio" aria-checked={draft.price === v} onClick={() => update({ price: v })}
                      className={`h-[50px] flex-[1_1_90px] rounded-xl border text-[15px] font-bold ${draft.price === v ? "border-ink bg-ink text-white" : "border-line bg-white"}`}
                    >
                      {rs(v)}
                    </button>
                  ))}
                </div>
                <div className="mt-1.5 text-sm font-bold">Add-ons</div>
                <YesNo label="Story add-on" hint={`+${rs(tier.story)} per story`} value={draft.storyAddon} onChange={(v) => update({ storyAddon: v })} />
                <YesNo label="Reel + 2 Stories bundle" hint={draft.price ? `${rs(draft.price + tier.story * 2)} total` : "Barter + 2 stories"} value={draft.bundle} onChange={(v) => update({ bundle: v })} />
                <YesNo label="Barter accepted" hint="Free product, no cash" value={draft.barter} onChange={(v) => update({ barter: v })} />
              </div>
            </>
          )}
        </section>

        {/* VERIFY BY DM */}
        <section className="flex min-w-0 flex-[1_1_420px] flex-col gap-5 rounded-[28px] bg-ink p-6 text-white sm:p-[30px]">
          <div>
            <div className="text-[13px] font-bold tracking-[1.2px] text-peach">PROVE IT&apos;S YOU</div>
            <h2 className="display mt-1.5 text-[32px] tracking-[-1px]">Verify on Instagram</h2>
            <p className="mt-2 text-base leading-normal text-stone">
              Send this message to <b className="text-white">@{SITE.instagram}</b> from <b className="text-white">@{draft.instagram}</b>. Only the real owner can do that.
            </p>
          </div>

          <div className="flex flex-col gap-3 rounded-[22px] bg-white p-[18px] text-ink">
            <div className="flex items-center gap-3 border-b border-line-soft pb-3">
              <span className="flex size-[42px] items-center justify-center rounded-full bg-ink"><LogoMark className="size-6" ring="#fff" /></span>
              <span><span className="block font-bold">{SITE.instagram}</span><span className="block text-xs text-muted">Official · Instagram</span></span>
            </div>
            <div className="self-end rounded-[18px_18px_4px_18px] bg-purple px-3.5 py-2.5 text-[15px] font-semibold text-white">{message}</div>
            <button onClick={copy} className="self-end rounded-full border border-ink px-3.5 py-2 text-[13px] font-bold">{copied ? "Copied ✓" : "Copy message"}</button>
          </div>

          {draft.dmSent ? (
            <div className="flex h-16 items-center justify-center rounded-[18px] bg-green text-[17px] font-extrabold">✓ Message sent from @{draft.instagram}</div>
          ) : (
            <a
              href={instagramDmLink()} target="_blank" rel="noopener noreferrer"
              onClick={() => { copy(); setOpened(true); }}
              className="flex h-16 animate-pulse-ring items-center justify-center gap-2.5 rounded-[18px] bg-chilli text-lg font-extrabold"
            >
              <InstagramIcon className="size-[22px]" /> Copy &amp; open Instagram
            </a>
          )}
          {opened && !draft.dmSent && (
            <button onClick={() => update({ dmSent: true })} className="h-[52px] rounded-2xl border border-white/40 font-bold">I&apos;ve sent the message</button>
          )}
          <div className="text-[13px] leading-normal text-[#B9B2AA]">Make sure you&apos;re logged into @{draft.instagram} in the Instagram app first. Paste the message and press Send.</div>

          {draft.dmSent && draft.followers !== null ? (
            <BigButton href="/join/creator/pay" tone="white">Next: contact &amp; payment →</BigButton>
          ) : (
            <div className="flex h-[58px] items-center justify-center rounded-2xl border border-[#3A3632] font-bold text-faint">Send the message to continue</div>
          )}
        </section>
      </main>
    </div>
  );
}

function YesNo({ label, hint, value, onChange }: { label: string; hint: string; value: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className="flex items-center gap-3 rounded-[14px] border border-line bg-white py-2 pr-2 pl-3.5">
      <span className="flex-1"><span className="block text-sm font-bold">{label}</span><span className="block text-xs text-muted">{hint}</span></span>
      <span className="flex rounded-[11px] bg-sand p-[3px]" role="radiogroup" aria-label={label}>
        {[true, false].map((v) => (
          <button key={String(v)} role="radio" aria-checked={value === v} onClick={() => onChange(v)}
            className={`h-11 min-w-[50px] rounded-[9px] font-extrabold ${value === v ? "bg-ink text-white" : "text-muted"}`}>
            {v ? "Yes" : "No"}
          </button>
        ))}
      </span>
    </div>
  );
}
