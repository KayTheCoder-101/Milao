import type { Brief } from "@/lib/orders";
import { rs } from "@/lib/pricing";

/** Read-only brief, shown to the creator (and the brand on its order page). */
export function BriefView({ brief, forHandle, brandName }: { brief: Brief; forHandle?: string; brandName: string }) {
  const facts = [
    brief.type, brief.length, brief.languages.join(", "),
    brief.face === "yes" ? "Face on camera" : brief.face === "no" ? "Hands / voice only" : "Face optional",
  ];
  const rows: [string, string][] = [
    ["Instagram Collab post", brief.collabPost ? "Yes" : "No"],
    ["Draft approval", brief.draftApproval ? "Yes · on WhatsApp first" : "No"],
    ["Usage rights", brief.usageRights ? "Brand can repost & run ads" : "Brand can share to stories only"],
  ];
  if (brief.from && brief.to) rows.unshift(["Posting window", `${brief.from} → ${brief.to}`]);
  const note = forHandle ? brief.notes[forHandle] : undefined;

  return (
    <section className="flex flex-col gap-4 rounded-[24px] border border-line bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-xl font-extrabold">The brief</h2>
        <span className="text-sm text-muted">from {brandName}</span>
      </div>
      <div className="flex flex-wrap gap-1.5">{facts.map((f) => <span key={f} className="rounded-full bg-sand px-3 py-1.5 text-[13px] font-bold">{f}</span>)}</div>

      {note && <div className="rounded-2xl bg-[#FEF3C7] px-4 py-3 text-sm"><b>Note for you:</b> {note}</div>}

      <div>
        <div className="text-xs font-extrabold tracking-[1px] text-muted">KEY MESSAGE</div>
        <p className="mt-1 text-[16px] leading-relaxed">{brief.keyMessage}</p>
      </div>

      {brief.mustSay.length > 0 && (
        <div>
          <div className="text-xs font-extrabold tracking-[1px] text-muted">MUST SAY</div>
          <ul className="mt-1.5 flex flex-col gap-1.5">{brief.mustSay.map((m) => <li key={m} className="rounded-xl bg-chilli-soft px-3 py-2 text-sm font-semibold text-chilli-dark">“{m}”</li>)}</ul>
        </div>
      )}

      {(brief.dos.length > 0 || brief.donts.length > 0) && (
        <div className="grid gap-3 sm:grid-cols-2">
          <ul className="flex flex-col gap-1.5 rounded-2xl bg-green-soft p-3.5 text-sm"><li className="font-extrabold text-green-dark">✓ Do</li>{brief.dos.map((d) => <li key={d}>{d}</li>)}</ul>
          <ul className="flex flex-col gap-1.5 rounded-2xl bg-sand p-3.5 text-sm"><li className="font-extrabold">× Don&apos;t</li>{brief.donts.map((d) => <li key={d}>{d}</li>)}</ul>
        </div>
      )}

      {brief.tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5">{brief.tags.map((t) => <span key={t} className="rounded-lg bg-insta-soft px-2.5 py-1 text-sm font-bold text-[#A61E4D]">{t}</span>)}</div>
      )}

      <dl className="divide-y divide-line-soft rounded-2xl border border-line-soft text-sm">
        <div className="flex justify-between gap-3 px-4 py-2.5"><dt className="text-muted">Product</dt><dd className="text-right font-bold">{brief.product}{brief.productValue ? ` · ${rs(brief.productValue)}` : ""}</dd></div>
        {forHandle && brief.sizes[forHandle] && <div className="flex justify-between gap-3 px-4 py-2.5"><dt className="text-muted">Size / colour</dt><dd className="text-right font-bold">{brief.sizes[forHandle]}</dd></div>}
        {rows.map(([k, v]) => <div key={k} className="flex justify-between gap-3 px-4 py-2.5"><dt className="text-muted">{k}</dt><dd className="text-right font-bold">{v}</dd></div>)}
      </dl>

      {brief.refs.length > 0 && (
        <div>
          <div className="text-xs font-extrabold tracking-[1px] text-muted">REFERENCE REELS</div>
          <ul className="mt-1.5 flex flex-col gap-1">{brief.refs.map((r) => <li key={r}><a href={r} target="_blank" rel="noopener noreferrer" className="break-all text-sm font-bold text-chilli-dark underline">{r}</a></li>)}</ul>
        </div>
      )}
    </section>
  );
}
