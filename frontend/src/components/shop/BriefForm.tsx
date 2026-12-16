"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { type Creator, creatorInitials, packagesFor } from "@/lib/creators";
import { useCart } from "@/lib/cart";
import { briefDraftStore, type Brief } from "@/lib/orders";
import { RULES } from "@/lib/config";
import { useHydrated } from "@/lib/local-store";
import { ChipList, FormCard, Label, OrderSteps, Pills, TextArea, TextInput, YesNoRow } from "../form";

const TYPES = [
  { id: "Unboxing", label: "Unboxing", hint: "Open it on camera" },
  { id: "Review", label: "Honest review", hint: "Use it, then talk" },
  { id: "Tutorial", label: "How-to", hint: "Show how it works" },
  { id: "Try-on", label: "Try-on / styling", hint: "Wear it, style it" },
  { id: "Day in my life", label: "Day in my life", hint: "Natural, in routine" },
  { id: "Skit", label: "Comedy skit", hint: "Product in a story" },
] as const;
const LENGTHS = [{ id: "15s", label: "15 sec" }, { id: "30s", label: "30 sec", hint: "Popular" }, { id: "60s", label: "60 sec" }] as const;
const LANGS = ["Urdu", "Roman Urdu mix", "English", "Punjabi", "Pashto", "Sindhi"] as const;
const FACE = [{ id: "yes", label: "Face on camera" }, { id: "no", label: "Hands / voice only" }, { id: "either", label: "Creator decides" }] as const;

export function BriefForm({ creators }: { creators: Creator[] }) {
  const router = useRouter();
  const hydrated = useHydrated();
  const cart = useCart();
  const saved = briefDraftStore.use();
  const [b, setB] = useState<Brief | null>(null);
  const brief = b ?? saved;
  const set = (p: Partial<Brief>) => setB({ ...brief, ...p });
  const [tried, setTried] = useState(false);

  if (!hydrated) return <main className="min-h-[60vh]" />;

  const rows = cart.items.flatMap((i) => {
    const c = creators.find((x) => x.handle === i.handle);
    return c ? [{ c, pkg: packagesFor(c).find((p) => p.id === i.pkg) ?? packagesFor(c)[0] }] : [];
  });

  if (rows.length === 0) {
    return (
      <main className="mx-auto flex max-w-md flex-col items-center px-6 py-20 text-center">
        <h1 className="display text-4xl">Add creators first</h1>
        <p className="mt-2 text-muted">Your brief goes to the creators in your cart.</p>
        <Link href="/creators" className="mt-6 rounded-full bg-chilli px-6 py-3.5 font-extrabold text-white">Shop creators</Link>
      </main>
    );
  }

  const today = new Date().toISOString().slice(0, 10);
  const problems = [
    !brief.product.trim() && "Add the product name",
    !brief.keyMessage.trim() && "Write the key message",
    brief.languages.length === 0 && "Pick at least one language",
    (!brief.from || !brief.to) && "Pick the posting window",
    brief.from && brief.to && brief.to < brief.from && "Posting window ends before it starts",
  ].filter(Boolean) as string[];

  const next = () => {
    setTried(true);
    if (problems.length) return window.scrollTo({ top: 0, behavior: "smooth" });
    briefDraftStore.set(brief);
    router.push("/checkout");
  };

  return (
    <main className="mx-auto max-w-[1240px] px-5 pt-6 pb-28 sm:px-6">
      <OrderSteps current={1} />
      <div className="mb-5">
        <h1 className="display text-[clamp(34px,4.4vw,50px)] leading-none">Campaign brief</h1>
        <p className="mt-1.5 text-muted">Tell your {rows.length === 1 ? "creator" : `${rows.length} creators`} exactly what you want. Takes about 3 minutes.</p>
      </div>

      {tried && problems.length > 0 && (
        <div className="mb-5 rounded-2xl border border-chilli bg-chilli-soft px-4 py-3 text-sm text-chilli-dark" role="alert">
          <b>Almost there.</b> {problems.join(" · ")}
        </div>
      )}

      <div className="flex flex-wrap items-start gap-6">
        <div className="flex min-w-0 flex-[999_1_600px] flex-col gap-4">
          <FormCard n={1} title="Product to send" hint="What each creator will receive.">
            <div className="grid gap-3 sm:grid-cols-[1fr_160px]">
              <label className="flex flex-col gap-1.5"><Label>PRODUCT NAME</Label>
                <TextInput value={brief.product} onChange={(e) => set({ product: e.target.value })} placeholder="e.g. Swat handwoven shawl" /></label>
              <label className="flex flex-col gap-1.5"><Label>VALUE (RS)</Label>
                <TextInput value={brief.productValue || ""} onChange={(e) => set({ productValue: Number(e.target.value.replace(/\D/g, "")) || 0 })} placeholder="4500" inputMode="numeric" /></label>
            </div>
            <Label>SIZE / COLOUR FOR EACH CREATOR</Label>
            <div className="flex flex-col gap-2">
              {rows.map(({ c }) => (
                <div key={c.handle} className="flex items-center gap-3">
                  <span className={`flex size-10 flex-none items-center justify-center rounded-xl text-sm font-extrabold text-white ${c.color}`}>{creatorInitials(c.name)}</span>
                  <span className="w-32 flex-none truncate text-sm font-bold">{c.name}</span>
                  <TextInput value={brief.sizes[c.handle] ?? ""} onChange={(e) => set({ sizes: { ...brief.sizes, [c.handle]: e.target.value } })} placeholder="e.g. Beige · medium" aria-label={`Size and colour for ${c.name}`} />
                </div>
              ))}
            </div>
          </FormCard>

          <FormCard n={2} title="Reel type">
            <Pills label="Reel type" options={TYPES} value={brief.type} onChange={(v) => set({ type: v as string })} />
            <Label>LENGTH</Label>
            <Pills label="Reel length" options={LENGTHS} value={brief.length} onChange={(v) => set({ length: v as string })} />
          </FormCard>

          <FormCard n={3} title="Key message" hint="The one thing viewers must remember.">
            <TextArea value={brief.keyMessage} onChange={(e) => set({ keyMessage: e.target.value })} maxLength={240}
              placeholder="e.g. Handwoven Swat shawls: warm, light and made by local artisans. Free delivery all over Pakistan this week." />
            <Label>MUST-SAY LINES</Label>
            <ChipList label="Add a must-say line" items={brief.mustSay} onChange={(v) => set({ mustSay: v })} placeholder="e.g. Use code NOOR10 for 10% off" tone="bg-chilli-soft text-chilli-dark" max={5} />
          </FormCard>

          <FormCard n={4} title="Do's and don'ts">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-2"><Label>✓ DO</Label>
                <ChipList label="Add a do" items={brief.dos} onChange={(v) => set({ dos: v })} placeholder="Show it in daylight" tone="bg-green-soft text-green-dark" /></div>
              <div className="flex flex-col gap-2"><Label>× DON&apos;T</Label>
                <ChipList label="Add a don't" items={brief.donts} onChange={(v) => set({ donts: v })} placeholder="Other brands in frame" tone="bg-sand" /></div>
            </div>
          </FormCard>

          <FormCard n={5} title="Tags, mentions & hashtags">
            <ChipList label="Add a tag" items={brief.tags} onChange={(v) => set({ tags: v })} placeholder="Type @account or #hashtag" tone="bg-insta-soft text-[#A61E4D]" />
            <YesNoRow title="Instagram Collab post" hint="Reel shows on your page too" value={brief.collabPost} onChange={(v) => set({ collabPost: v })} />
          </FormCard>

          <FormCard n={6} title="Language & style">
            <Label>LANGUAGE · PICK ANY</Label>
            <Pills label="Language" multi options={LANGS} value={brief.languages} onChange={(v) => set({ languages: v as string[] })} />
            <Label>FACE ON CAMERA</Label>
            <Pills label="Face on camera" options={FACE} value={brief.face} onChange={(v) => set({ face: v as Brief["face"] })} />
          </FormCard>

          <FormCard n={7} title="Posting window" hint={`Creators post within ${RULES.postWithinDays} days of getting the product. Pick your preferred dates.`}>
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="flex flex-col gap-1.5"><Label>FROM</Label><TextInput type="date" min={today} value={brief.from} onChange={(e) => set({ from: e.target.value })} /></label>
              <label className="flex flex-col gap-1.5"><Label>TO</Label><TextInput type="date" min={brief.from || today} value={brief.to} onChange={(e) => set({ to: e.target.value })} /></label>
            </div>
          </FormCard>

          <FormCard n={8} title="Approval & rights">
            <YesNoRow title="Approve the draft first" hint="Creator sends you the reel on WhatsApp before posting" value={brief.draftApproval} onChange={(v) => set({ draftApproval: v })} />
            <YesNoRow title="Usage rights" hint="You can repost the reel on your own page and ads" value={brief.usageRights} onChange={(v) => set({ usageRights: v })} />
          </FormCard>

          <FormCard n={9} title="Reference reels" hint="Optional · paste up to 3 reels you like. Creators use them for the vibe, not to copy.">
            <ChipList label="Reel link" items={brief.refs} onChange={(v) => set({ refs: v })} placeholder="https://instagram.com/reel/…" max={3} />
          </FormCard>

          <FormCard n={10} title="Note for each creator" hint="Optional · something personal for each one.">
            {rows.map(({ c }) => (
              <label key={c.handle} className="flex flex-col gap-1.5"><Label>{c.name.toUpperCase()}</Label>
                <TextInput value={brief.notes[c.handle] ?? ""} onChange={(e) => set({ notes: { ...brief.notes, [c.handle]: e.target.value } })} placeholder="e.g. Show it with a winter outfit, you do this so well" /></label>
            ))}
          </FormCard>
        </div>

        <aside className="w-full min-w-0 flex-[1_1_300px] lg:sticky lg:top-24">
          <div className="flex flex-col gap-3 rounded-[26px] border border-line bg-white p-5">
            <h2 className="text-lg font-extrabold">Going to</h2>
            <ul className="flex flex-col gap-2">
              {rows.map(({ c, pkg }) => (
                <li key={c.handle} className="flex items-center gap-2.5 text-sm">
                  <span className={`flex size-9 items-center justify-center rounded-lg text-xs font-extrabold text-white ${c.color}`}>{creatorInitials(c.name)}</span>
                  <span className="min-w-0 flex-1 truncate"><b>{c.name}</b><span className="block text-xs text-muted">{pkg.label}</span></span>
                </li>
              ))}
            </ul>
            <button onClick={next} className="mt-1 h-[54px] rounded-2xl bg-chilli text-base font-extrabold text-white">Next: payment →</button>
            <Link href="/cart" className="text-center text-sm font-bold text-muted">← Back to cart</Link>
          </div>
        </aside>
      </div>
    </main>
  );
}
