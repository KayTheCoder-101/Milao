import { ShieldIcon, InstagramIcon, LockIcon } from "../icons";

const ITEMS = [
  { icon: <InstagramIcon className="size-5" />, bg: "bg-insta", t: "Every account verified", d: "One Instagram DM proves it's really theirs" },
  { icon: <ShieldIcon className="size-5" />, bg: "bg-green", t: "Money held safely", d: "Released only when the reel is live" },
  { icon: <span className="text-[11px] font-extrabold">Rs</span>, bg: "bg-chilli", t: "JazzCash & Easypaisa", d: "Pay and get paid the Pakistani way" },
  { icon: <LockIcon className="size-5" />, bg: "bg-ink", t: "Your number stays private", d: "Shared only after you accept an order" },
];

/** Four reasons to trust Milao, right under the first screen. */
export function TrustStrip() {
  return (
    <section className="mx-auto max-w-[1280px] px-4 sm:px-6" aria-label="Why it's safe">
      <ul className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
        {ITEMS.map((it) => (
          <li key={it.t} className="flex items-start gap-3 rounded-[20px] border border-line bg-white p-3.5 sm:p-4">
            <span className={`flex size-10 flex-none items-center justify-center rounded-xl text-white ${it.bg}`}>{it.icon}</span>
            <span className="min-w-0"><b className="block text-[14px] leading-tight sm:text-[15px]">{it.t}</b><span className="mt-0.5 hidden text-[13px] leading-snug text-muted sm:block">{it.d}</span></span>
          </li>
        ))}
      </ul>
    </section>
  );
}
