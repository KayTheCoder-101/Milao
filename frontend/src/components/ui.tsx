import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

/** Big full-width action. Renders a Link when href is given, otherwise a button. */
export function BigButton({
  href, children, tone = "chilli", disabled, className = "", ...rest
}: { href?: string; tone?: "chilli" | "ink" | "white" | "whatsapp"; disabled?: boolean; className?: string; children: ReactNode } & Omit<ComponentProps<"button">, "className">) {
  const tones = {
    chilli: "bg-chilli text-white hover:shadow-[0_12px_28px_rgb(232_70_43/0.28)]",
    ink: "bg-ink text-white hover:shadow-[0_12px_28px_rgb(18_18_18/0.22)]",
    white: "bg-white text-ink hover:shadow-[0_12px_28px_rgb(0_0_0/0.25)]",
    whatsapp: "bg-whatsapp text-white",
  };
  const cls = `flex h-[58px] w-full items-center justify-center gap-2 rounded-2xl text-[17px] font-extrabold transition hover:-translate-y-0.5 ${tones[tone]} ${className}`;
  if (disabled) {
    return <div className="flex h-[58px] w-full items-center justify-center rounded-2xl bg-sand-2 px-4 text-center font-bold text-faint" role="status">{children}</div>;
  }
  if (href) return <Link href={href} className={cls}>{children}</Link>;
  return <button className={cls} {...rest}>{children}</button>;
}

/** Text input with an icon block on the left, like the prototype fields. */
export function Field({
  label, hint, icon, iconClass = "text-muted border-r border-line-soft", prefix, className = "", ...input
}: { label: ReactNode; hint?: ReactNode; icon?: ReactNode; iconClass?: string; prefix?: string } & ComponentProps<"input">) {
  return (
    <label className={`flex flex-col gap-2 text-sm font-semibold ${className}`}>
      <span>{label}{hint && <span className="font-medium text-muted"> · {hint}</span>}</span>
      <span className="flex h-[54px] items-center overflow-hidden rounded-[14px] border border-line bg-white focus-within:outline-2 focus-within:outline-offset-1 focus-within:outline-chilli">
        {icon && <span className={`flex h-full w-[52px] shrink-0 items-center justify-center ${iconClass}`}>{icon}</span>}
        {prefix && <span className="pl-3.5 font-bold text-muted">{prefix}</span>}
        <input className={`h-full min-w-0 flex-1 bg-transparent text-base text-ink outline-none ${prefix ? "pl-1" : "pl-3.5"} pr-3.5`} {...input} />
      </span>
    </label>
  );
}

/** Pill that toggles on/off (categories, filters). */
export function Chip({ on, dim, children, ...rest }: { on: boolean; dim?: boolean; children: ReactNode } & ComponentProps<"button">) {
  return (
    <button
      type="button"
      aria-pressed={on}
      className={`flex h-11 items-center gap-1.5 rounded-full border px-4 text-sm font-semibold transition ${
        on ? "border-ink bg-ink text-white" : dim ? "border-line-soft bg-white text-[#B9B2AA]" : "border-line bg-white text-ink hover:border-ink"
      }`}
      {...rest}
    >
      {on && "✓ "}{children}
    </button>
  );
}

export function Eyebrow({ children, className = "text-chilli-dark" }: { children: ReactNode; className?: string }) {
  return <div className={`text-[13px] font-extrabold tracking-[1.5px] ${className}`}>{children}</div>;
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-[28px] border border-line bg-white ${className}`}>{children}</div>;
}
