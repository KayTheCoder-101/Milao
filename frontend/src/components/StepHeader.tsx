import Link from "next/link";
import { Logo } from "./Logo";

/** Top bar for signup flows: logo, step pills, and a right-hand link. */
export function StepHeader({
  steps, current, right,
}: { steps: string[]; current: number; right?: { href: string; label: React.ReactNode } }) {
  return (
    <header className="mx-auto flex w-full max-w-[1180px] flex-wrap items-center justify-between gap-3 px-6 py-[18px]">
      <Logo />
      <ol className="flex flex-wrap items-center gap-1.5 text-[13px] font-semibold" aria-label="Signup steps">
        {steps.map((s, i) => (
          <li
            key={s}
            aria-current={i === current ? "step" : undefined}
            className={
              i < current ? "px-2 py-[7px] text-green-dark" : i === current ? "rounded-full bg-chilli px-3 py-[7px] text-white" : "px-2 py-[7px] text-faint"
            }
          >
            {i < current ? `✓ ${s}` : `${i + 1} ${s}`}
          </li>
        ))}
      </ol>
      {right ? (
        <Link href={right.href} className="text-[15px] font-semibold">{right.label}</Link>
      ) : (
        <span />
      )}
    </header>
  );
}
