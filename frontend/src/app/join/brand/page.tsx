"use client";
import { StepHeader } from "@/components/StepHeader";
import { BigButton, Chip, Field } from "@/components/ui";
import { BagIcon, InstagramIcon, UserIcon, WhatsAppIcon } from "@/components/icons";
import { RULES } from "@/lib/config";
import { BRAND_CATEGORIES, BRAND_STEPS, COLLAB_TYPES, useBrandDraft } from "./draft";

const cleanHandle = (v: string) => v.replace(/^@/, "").replace(/.*instagram\.com\//i, "").replace(/[/?].*$/, "").trim();

export default function BrandDetailsStep() {
  const { draft, update } = useBrandDraft();
  const name = draft.brandName.trim() || "Your brand";
  const type = COLLAB_TYPES.find((t) => t.id === draft.collabType)!;

  const missing = !draft.contactName.trim() ? "Add a contact name"
    : !/^3\d{9}$/.test(draft.whatsapp.replace(/\D/g, "")) ? "Add a WhatsApp number (3XX XXXXXXX)"
    : !draft.brandName.trim() ? "Add your brand name"
    : !draft.instagram ? "Add your brand's Instagram"
    : !draft.category ? "Pick a category" : null;

  return (
    <div className="min-h-screen">
      <StepHeader steps={BRAND_STEPS} current={0} right={{ href: "/login", label: <>Have an account? <span className="text-chilli-dark">Sign in</span></> }} />
      <main className="mx-auto flex max-w-[1180px] flex-wrap items-start gap-7 px-6 pt-2.5 pb-[60px]">
        <form onSubmit={(e) => e.preventDefault()} className="flex min-w-0 flex-[999_1_520px] flex-col gap-[18px] rounded-[28px] border border-line bg-white p-6 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="text-[13px] font-bold tracking-[1.2px] text-chilli-dark">STEP 1 OF 2</div>
              <h1 className="display mt-1.5 text-4xl tracking-[-1px]">Add your brand</h1>
            </div>
            <span className="rounded-full bg-green-soft px-3 py-1.5 text-[13px] font-extrabold text-green-dark">FREE for brands</span>
          </div>

          <div className="flex flex-col gap-3.5 rounded-[20px] bg-cream p-[18px]">
            <div className="text-sm font-bold">Contact person</div>
            <Field label="Name" icon={<UserIcon />} value={draft.contactName} onChange={(e) => update({ contactName: e.target.value })} placeholder="Who should creators talk to?" autoComplete="name" />
            <Field label="WhatsApp number" icon={<WhatsAppIcon className="size-[22px]" />} iconClass="bg-whatsapp text-white" prefix="+92"
              value={draft.whatsapp} onChange={(e) => update({ whatsapp: e.target.value.replace(/[^\d ]/g, "").slice(0, 12) })} placeholder="321 2000000" inputMode="tel" autoComplete="tel-national" />
          </div>

          <div className="flex flex-col gap-3.5 rounded-[20px] bg-cream p-[18px]">
            <div className="text-sm font-bold">Your brand</div>
            <Field label="Brand name" icon={<BagIcon />} value={draft.brandName} onChange={(e) => update({ brandName: e.target.value })} placeholder="Noor Threads" />
            <Field label="Brand Instagram username" icon={<InstagramIcon className="size-[22px]" />} iconClass="bg-insta text-white" prefix="@"
              value={draft.instagram} onChange={(e) => update({ instagram: cleanHandle(e.target.value) })} placeholder="yourbrand" autoCapitalize="none" autoCorrect="off" spellCheck={false} />
            <div className="text-[13px] text-muted">Creators tap the Instagram icon on your brand page to open your profile.</div>
          </div>

          <fieldset>
            <legend className="mb-2.5 text-sm font-bold">Category</legend>
            <div className="flex flex-wrap gap-2">
              {BRAND_CATEGORIES.map((c) => <Chip key={c} on={draft.category === c} onClick={() => update({ category: c })}>{c}</Chip>)}
            </div>
          </fieldset>

          <fieldset>
            <legend className="mb-2.5 text-sm font-bold">How do you want to collab?</legend>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-2" role="radiogroup">
              {COLLAB_TYPES.map((t) => (
                <button key={t.id} type="button" role="radio" aria-checked={draft.collabType === t.id} onClick={() => update({ collabType: t.id })}
                  className={`flex flex-col gap-1 rounded-2xl p-4 text-left ${draft.collabType === t.id ? "border-2 border-chilli bg-[#FFFBFA]" : "border border-line bg-white"}`}>
                  <span className="font-extrabold">{t.label}</span><span className="text-[13px] text-muted">{t.sub}</span>
                </button>
              ))}
            </div>
          </fieldset>

          {missing ? <BigButton disabled>{missing}</BigButton> : <BigButton href="/join/brand/verify">Next: verify brand →</BigButton>}
        </form>

        <aside className="flex min-w-0 flex-[1_1_320px] flex-col gap-3.5">
          <div className="text-[13px] font-bold tracking-[1.2px] text-muted">LIVE PREVIEW · HOW CREATORS SEE YOU</div>
          <div className="overflow-hidden rounded-[22px] border border-line bg-white shadow-[0_18px_40px_rgb(18_18_18/0.08)]">
            <div className="h-28 bg-ink" />
            <div className="-mt-10 flex flex-col items-start gap-1.5 px-5 pb-5">
              <span className="display flex size-20 items-center justify-center rounded-[22px] border-4 border-white bg-chilli text-4xl text-white">{name[0].toUpperCase()}</span>
              <div className="mt-1 text-xl font-extrabold">{name}</div>
              <div className="text-sm text-muted">{draft.category || "Category"} · {type.label}</div>
              <span className="mt-1 flex items-center gap-1.5 rounded-full bg-insta-soft py-1 pr-3 pl-1 text-[13px] font-bold text-[#A61E4D]">
                <span className="flex size-6 items-center justify-center rounded-full bg-insta text-white"><InstagramIcon className="size-[15px]" /></span>@{draft.instagram || "yourbrand"} ↗
              </span>
            </div>
          </div>
          <div className="rounded-[18px] bg-ink px-[18px] py-4 text-sm leading-normal text-white">
            First {RULES.foundingBrandSpots} brands get a Founding badge and a featured spot for 6 months.
          </div>
        </aside>
      </main>
    </div>
  );
}
