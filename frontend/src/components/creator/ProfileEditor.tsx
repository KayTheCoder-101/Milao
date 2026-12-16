"use client";
import Link from "next/link";
import { useState } from "react";
import { type Creator } from "@/lib/creators";
import { createLocalStore, useHydrated } from "@/lib/local-store";
import { signIn, useSession } from "@/lib/session";
import { NICHES } from "@/app/join/creator/draft";
import { PAYMENT_ACCOUNTS } from "@/lib/config";
import { rs, tierFor } from "@/lib/pricing";
import { FormCard, Label, Pills, TextArea, TextInput, YesNoRow } from "../form";
import { NeedsAccount } from "../NeedsAccount";

type Profile = {
  name: string; about: string; city: string; niches: string[]; followers: number;
  price: number; storyAddon: boolean; barter: boolean; paused: boolean;
  whatsapp: string; wallet: string; walletNumber: string; walletName: string;
};

/** Saved profile edits, per creator handle. TODO (backend): update the creators table. */
const profiles = createLocalStore<Record<string, Profile>>("milao-profiles", {});
const CITIES = ["Lahore", "Karachi", "Islamabad", "Rawalpindi", "Faisalabad", "Multan", "Peshawar", "Sialkot", "Quetta", "Hyderabad", "Other"];

export function ProfileEditor({ creators }: { creators: Creator[] }) {
  const hydrated = useHydrated();
  const session = useSession();
  const saved = profiles.use();
  const [draft, setDraft] = useState<Profile | null>(null);
  const [savedAt, setSavedAt] = useState(0);
  if (!hydrated) return <main className="min-h-[60vh]" />;
  if (session?.role !== "creator") return <NeedsAccount role="creator" />;

  const c = creators.find((x) => x.handle === session.handle);
  const base: Profile = saved[session.handle] ?? {
    name: session.name, about: c?.about ?? "", city: c?.city ?? "Lahore", niches: c ? [c.niche] : [],
    followers: c ? Math.max(c.ig, c.tt, c.fb) : 3000, price: c?.price ?? 0, storyAddon: true, barter: c?.barter ?? true, paused: false,
    whatsapp: session.phone ?? "", wallet: "jazzcash", walletNumber: "", walletName: session.name,
  };
  const p = draft ?? base;
  const set = (patch: Partial<Profile>) => { setDraft({ ...p, ...patch }); setSavedAt(0); };
  const tier = tierFor(p.followers);
  const full = p.niches.length >= 3;

  const save = () => {
    profiles.set((all) => ({ ...all, [session.handle]: p }));
    if (p.name.trim() && p.name !== session.name) signIn({ ...session, name: p.name.trim() });
    setDraft(null);
    setSavedAt(Date.now());
  };

  return (
    <main className="mx-auto max-w-[860px] px-5 pt-7 pb-28 sm:px-6">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="text-[13px] font-extrabold tracking-[1.5px] text-chilli-dark">MY PROFILE</div>
          <h1 className="display mt-1 text-[clamp(32px,4.4vw,50px)] leading-none">Edit profile</h1>
        </div>
        {c && <Link href={`/creators/${c.handle}`} className="text-sm font-bold text-chilli-dark">See how brands see me →</Link>}
      </div>

      <div className="flex flex-col gap-4">
        <FormCard title="About you">
          <label className="flex flex-col gap-1.5"><Label>NAME</Label><TextInput value={p.name} onChange={(e) => set({ name: e.target.value })} /></label>
          <label className="flex flex-col gap-1.5"><Label>BIO · WHAT BRANDS SEE FIRST</Label>
            <TextArea value={p.about} onChange={(e) => set({ about: e.target.value })} maxLength={240} placeholder="e.g. Skincare for real Pakistani skin and weather. Simple routines, honest reviews." /></label>
          <label className="flex flex-col gap-1.5"><Label>CITY</Label>
            <select value={p.city} onChange={(e) => set({ city: e.target.value })} className="h-12 rounded-xl border border-line bg-white px-3 font-semibold">{CITIES.map((x) => <option key={x}>{x}</option>)}</select></label>
          <div className="flex items-baseline justify-between"><Label>CATEGORIES · UP TO 3</Label><span className="text-xs text-muted">{p.niches.length} of 3</span></div>
          <div className="flex flex-wrap gap-2">
            {NICHES.map((n) => {
              const on = p.niches.includes(n);
              return <button key={n} type="button" aria-pressed={on} disabled={full && !on} onClick={() => set({ niches: on ? p.niches.filter((x) => x !== n) : [...p.niches, n] })}
                className={`h-10 rounded-full border px-4 text-sm font-semibold ${on ? "border-ink bg-ink text-white" : "border-line bg-white disabled:text-[#B9B2AA]"}`}>{on && "✓ "}{n}</button>;
            })}
          </div>
        </FormCard>

        <FormCard title="Prices" hint={`${tier.label}: ${tier.range}. You can change this anytime.`}>
          <Label>PRICE PER REEL</Label>
          <Pills label="Price per reel" options={tier.options.map((v) => ({ id: String(v), label: rs(v) }))} value={String(p.price)} onChange={(v) => set({ price: Number(v) })} />
          <YesNoRow title="Story add-on" hint={`+${rs(tier.story)} per story`} value={p.storyAddon} onChange={(v) => set({ storyAddon: v })} />
          <YesNoRow title="Barter accepted" hint="Free product, no cash" value={p.barter} onChange={(v) => set({ barter: v })} />
        </FormCard>

        <FormCard title="Where we send your money" hint="Payouts go here as soon as a reel is verified.">
          <Pills label="Wallet" options={PAYMENT_ACCOUNTS.map((a) => ({ id: a.id, label: a.name }))} value={p.wallet} onChange={(v) => set({ wallet: v as string })} />
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="flex flex-col gap-1.5"><Label>WALLET NUMBER</Label><TextInput value={p.walletNumber} onChange={(e) => set({ walletNumber: e.target.value.replace(/[^\d ]/g, "").slice(0, 12) })} placeholder="0300 1234567" inputMode="tel" /></label>
            <label className="flex flex-col gap-1.5"><Label>ACCOUNT NAME</Label><TextInput value={p.walletName} onChange={(e) => set({ walletName: e.target.value })} /></label>
          </div>
          <label className="flex flex-col gap-1.5"><Label>WHATSAPP · BRANDS SEE IT ONLY AFTER YOU ACCEPT</Label><TextInput value={p.whatsapp} onChange={(e) => set({ whatsapp: e.target.value.replace(/[^\d ]/g, "").slice(0, 12) })} placeholder="300 1234567" inputMode="tel" /></label>
        </FormCard>

        <FormCard title="Availability">
          <YesNoRow title="Pause my profile" hint="Hide me from the store while I'm busy or travelling" value={p.paused} onChange={(v) => set({ paused: v })} />
        </FormCard>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-[860px] items-center gap-3 px-5 py-3 sm:px-6">
          <span className="flex-1 text-sm text-muted">{draft ? "You have unsaved changes" : savedAt ? "Saved ✓" : "All changes saved"}</span>
          {draft && <button onClick={() => setDraft(null)} className="h-12 rounded-xl border border-line px-4 font-bold">Undo</button>}
          <button onClick={save} disabled={!draft} className="h-12 rounded-xl bg-chilli px-6 font-extrabold text-white disabled:bg-sand-2 disabled:text-faint">Save changes</button>
        </div>
      </div>
    </main>
  );
}
