"use client";
import { StepHeader } from "@/components/StepHeader";
import { BigButton, Chip, Field } from "@/components/ui";
import { FbBadge, InstagramIcon, LinkIcon, TikTokIcon, UserIcon } from "@/components/icons";
import { CREATOR_STEPS, NICHES, initials, useCreatorDraft } from "./draft";

const cleanHandle = (v: string) => v.replace(/^@/, "").replace(/.*instagram\.com\//i, "").replace(/[/?].*$/, "").trim();

export default function CreatorProfileStep() {
  const { draft, update } = useCreatorDraft();
  const full = draft.niches.length >= 3;
  const toggle = (n: string) =>
    update({ niches: draft.niches.includes(n) ? draft.niches.filter((x) => x !== n) : full ? draft.niches : [...draft.niches, n] });

  const missing = !draft.name.trim() ? "Add your name to continue" : !draft.instagram ? "Add your Instagram username" : draft.niches.length === 0 ? "Pick at least 1 category to continue" : null;

  return (
    <div className="min-h-screen">
      <StepHeader steps={CREATOR_STEPS} current={0} right={{ href: "/login", label: <>Have an account? <span className="text-chilli-dark">Sign in</span></> }} />
      <main className="mx-auto flex max-w-[1180px] flex-wrap items-start gap-7 px-6 pt-2.5 pb-[60px]">
        <form onSubmit={(e) => e.preventDefault()} className="flex min-w-0 flex-[999_1_520px] flex-col gap-[18px] rounded-[28px] border border-line bg-white p-6 sm:p-8">
          <div>
            <div className="text-[13px] font-bold tracking-[1.2px] text-chilli-dark">STEP 1 OF 4</div>
            <h1 className="display mt-1.5 text-4xl tracking-[-1px]">Create your creator profile</h1>
            <p className="mt-1.5 text-base text-muted">This is what brands will see. Takes about a minute.</p>
          </div>

          <Field label="Your name" icon={<UserIcon />} value={draft.name} onChange={(e) => update({ name: e.target.value })} placeholder="Zara Khan" autoComplete="name" />

          <div className="flex flex-col gap-3.5 rounded-[20px] bg-cream p-[18px]">
            <div className="text-sm font-bold">Your social accounts</div>
            <Field
              label="Instagram username" icon={<InstagramIcon className="size-[22px]" />} iconClass="bg-insta text-white" prefix="@"
              value={draft.instagram} onChange={(e) => update({ instagram: cleanHandle(e.target.value), followers: null, dmSent: false })}
              placeholder="yourname" autoCapitalize="none" autoCorrect="off" spellCheck={false}
            />
            <Field label="Instagram profile link" icon={<LinkIcon />} iconClass="bg-insta-soft text-insta" value={draft.instagram ? `https://instagram.com/${draft.instagram}` : ""} readOnly placeholder="Fills in from your username" />
            <Field label="TikTok link" hint="optional" icon={<TikTokIcon className="size-[21px]" />} iconClass="bg-ink text-white" value={draft.tiktok} onChange={(e) => update({ tiktok: e.target.value })} placeholder="tiktok.com/@yourname" inputMode="url" />
            <Field label="Facebook link" hint="optional" icon={<FbBadge />} iconClass="bg-fb text-white" value={draft.facebook} onChange={(e) => update({ facebook: e.target.value })} placeholder="facebook.com/yourpage" inputMode="url" />
          </div>

          <fieldset>
            <legend className="flex w-full items-baseline justify-between">
              <span className="text-sm font-bold">What do you post about?</span>
              <span className={`text-[13px] font-semibold ${draft.niches.length === 3 ? "text-green-dark" : "text-muted"}`}>{draft.niches.length} of 3 picked</span>
            </legend>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {NICHES.map((n) => {
                const on = draft.niches.includes(n);
                return <Chip key={n} on={on} dim={full && !on} onClick={() => toggle(n)}>{n}</Chip>;
              })}
            </div>
          </fieldset>

          {missing ? <BigButton disabled>{missing}</BigButton> : <BigButton href="/join/creator/verify">Next: verify Instagram →</BigButton>}
        </form>

        <aside className="flex min-w-0 flex-[1_1_320px] flex-col gap-3.5">
          <div className="text-[13px] font-bold tracking-[1.2px] text-muted">LIVE PREVIEW · HOW BRANDS SEE YOU</div>
          <div className="overflow-hidden rounded-[22px] border border-line bg-white shadow-[0_18px_40px_rgb(18_18_18/0.08)]">
            <div className="relative flex aspect-[4/3.4] items-center justify-center bg-purple">
              <span className="display text-7xl text-white">{initials(draft.name)}</span>
              <span className="absolute top-3 left-3 rounded-full bg-white px-2.5 py-[5px] text-xs font-bold">New</span>
            </div>
            <div className="flex flex-col gap-2 px-[18px] pt-4 pb-[18px]">
              <div className="text-lg font-extrabold">{draft.name.trim() || "Your name"}</div>
              <div className="text-sm text-muted">@{draft.instagram || "username"}</div>
              <div className="flex gap-1.5">
                <span className="flex size-[30px] items-center justify-center rounded-[9px] bg-insta text-white"><InstagramIcon className="size-4" /></span>
                {draft.tiktok && <span className="flex size-[30px] items-center justify-center rounded-[9px] bg-ink text-white"><TikTokIcon className="size-4" /></span>}
                {draft.facebook && <span className="flex size-[30px] items-center justify-center rounded-[9px] bg-fb text-white"><FbBadge /></span>}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {draft.niches.map((n) => <span key={n} className="rounded-full bg-sand px-2.5 py-[5px] text-xs font-semibold">{n}</span>)}
              </div>
            </div>
          </div>
          <div className="rounded-[18px] bg-ink px-[18px] py-4 text-sm leading-normal text-white">
            Next we&apos;ll read your follower count from Instagram and you&apos;ll verify with one tap.
          </div>
        </aside>
      </main>
    </div>
  );
}
