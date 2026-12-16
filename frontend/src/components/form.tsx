"use client";
import { useState, type ReactNode } from "react";

/** List of short text chips with an input to add more (must-say lines, tags, do's...). */
export function ChipList({
  items, onChange, placeholder, label, tone = "bg-sand", max = 10, prefix,
}: { items: string[]; onChange: (v: string[]) => void; placeholder: string; label: string; tone?: string; max?: number; prefix?: string }) {
  const [v, setV] = useState("");
  const add = () => {
    const t = v.trim();
    if (!t || items.includes(t) || items.length >= max) return;
    onChange([...items, t]);
    setV("");
  };
  return (
    <div className="flex flex-col gap-2">
      {items.length > 0 && (
        <ul className="flex flex-wrap gap-1.5">
          {items.map((it) => (
            <li key={it} className={`flex items-center gap-1 rounded-xl py-1.5 pr-1 pl-3 text-sm font-semibold ${tone}`}>
              {prefix}{it}
              <button type="button" onClick={() => onChange(items.filter((x) => x !== it))} aria-label={`Remove ${it}`} className="flex size-7 items-center justify-center rounded-lg text-muted hover:bg-white/70">×</button>
            </li>
          ))}
        </ul>
      )}
      <div className="flex gap-2">
        <input value={v} onChange={(e) => setV(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); add(); } }}
          placeholder={placeholder} aria-label={label}
          className="h-11 min-w-0 flex-1 rounded-xl border border-line bg-white px-3.5 text-[15px] outline-chilli" />
        <button type="button" onClick={add} disabled={!v.trim()} className="h-11 rounded-xl bg-ink px-4 text-sm font-bold text-white disabled:bg-sand-2 disabled:text-faint">Add</button>
      </div>
    </div>
  );
}

/** Row of pill options where one (or several) can be picked. */
export function Pills<T extends string>({
  options, value, onChange, label, multi = false,
}: { options: readonly (T | { id: T; label: string; hint?: string })[]; value: T | T[]; onChange: (v: T | T[]) => void; label: string; multi?: boolean }) {
  const list = options.map((o) => (typeof o === "string" ? { id: o, label: o as string, hint: undefined } : o));
  const isOn = (id: T) => (Array.isArray(value) ? value.includes(id) : value === id);
  const pick = (id: T) => {
    if (!multi) return onChange(id);
    const arr = value as T[];
    onChange(arr.includes(id) ? arr.filter((x) => x !== id) : [...arr, id]);
  };
  return (
    <div className="flex flex-wrap gap-2" role={multi ? "group" : "radiogroup"} aria-label={label}>
      {list.map((o) => (
        <button key={o.id} type="button" role={multi ? undefined : "radio"} aria-checked={multi ? undefined : isOn(o.id)} aria-pressed={multi ? isOn(o.id) : undefined}
          onClick={() => pick(o.id)}
          className={`flex min-h-11 flex-col items-start justify-center rounded-xl px-3.5 py-1.5 text-left ${isOn(o.id) ? "border-2 border-ink bg-ink text-white" : "border border-line bg-white hover:border-ink"}`}>
          <span className="text-sm font-bold">{o.label}</span>
          {o.hint && <span className={`text-xs ${isOn(o.id) ? "text-stone" : "text-muted"}`}>{o.hint}</span>}
        </button>
      ))}
    </div>
  );
}

/** Yes / No switch row with a title and hint. */
export function YesNoRow({ title, hint, value, onChange }: { title: string; hint: string; value: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-line bg-white py-2 pr-2 pl-4">
      <span className="min-w-0 flex-1"><span className="block text-[15px] font-bold">{title}</span><span className="block text-[13px] text-muted">{hint}</span></span>
      <span className="flex flex-none rounded-xl bg-sand p-[3px]" role="radiogroup" aria-label={title}>
        {[true, false].map((v) => (
          <button key={String(v)} type="button" role="radio" aria-checked={value === v} onClick={() => onChange(v)}
            className={`h-10 min-w-[52px] rounded-[10px] text-sm font-extrabold ${value === v ? "bg-ink text-white" : "text-muted"}`}>{v ? "Yes" : "No"}</button>
        ))}
      </span>
    </div>
  );
}

/** White card section with a numbered title. */
export function FormCard({ n, title, hint, children }: { n?: number; title: string; hint?: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-4 rounded-[26px] border border-line bg-white p-5 sm:p-7">
      <div className="flex items-start gap-3">
        {n !== undefined && <span className="flex size-8 flex-none items-center justify-center rounded-full bg-chilli-soft text-sm font-extrabold text-chilli-dark">{n}</span>}
        <div><h2 className="text-xl font-extrabold">{title}</h2>{hint && <p className="mt-0.5 text-sm text-muted">{hint}</p>}</div>
      </div>
      {children}
    </section>
  );
}

export function Label({ children }: { children: ReactNode }) {
  return <div className="text-xs font-extrabold tracking-[1px] text-muted">{children}</div>;
}

export function TextArea(props: React.ComponentProps<"textarea">) {
  return <textarea {...props} className={`min-h-[96px] w-full rounded-2xl border border-line bg-white p-3.5 text-[15px] leading-normal outline-chilli ${props.className ?? ""}`} />;
}

export function TextInput(props: React.ComponentProps<"input">) {
  return <input {...props} className={`h-12 w-full rounded-xl border border-line bg-white px-3.5 text-[15px] outline-chilli ${props.className ?? ""}`} />;
}

/** Steps strip for the order flow: Cart → Brief → Payment → Done. */
export function OrderSteps({ current }: { current: number }) {
  const steps = ["Cart", "Brief", "Payment", "Done"];
  return (
    <ol className="mb-6 flex flex-wrap items-center gap-2 text-sm font-bold" aria-label="Order steps">
      {steps.map((s, k) => (
        <li key={s} className="flex items-center gap-2" aria-current={k === current ? "step" : undefined}>
          <span className={`flex h-9 items-center gap-2 rounded-full px-3.5 ${k === current ? "bg-ink text-white" : k < current ? "bg-green-soft text-green-dark" : "border border-line bg-white text-muted"}`}>
            <span className={`flex size-5 items-center justify-center rounded-full text-[11px] ${k === current ? "bg-chilli" : k < current ? "bg-white" : "bg-sand"}`}>{k < current ? "✓" : k + 1}</span>{s}
          </span>
          {k < steps.length - 1 && <span className="h-px w-5 bg-stone" aria-hidden="true" />}
        </li>
      ))}
    </ol>
  );
}
