import Link from "next/link";
import { FEES } from "@/lib/config";
import { HERO_WORDS } from "@/lib/demo-data";
import { RotatingWord } from "./RotatingWord";

const brandChips = [
  { name: "Noor Threads", mono: "N", color: "bg-ink", deal: "Paid Rs 7,500 + shawl", cls: "mr-10" },
  { name: "Oud House", mono: "O", color: "bg-purple", deal: "Paid Rs 5,000 reel", cls: "[animation-delay:-1.6s]" },
  { name: "Saffron Skin", mono: "S", color: "bg-chilli", deal: "Free serum · 2 spots", cls: "mr-[70px] [animation-delay:-3.2s]" },
];
const creatorChips = [
  { ini: "AC", name: "Ayesha Cooks", stat: "48.2k · 1.1M reach", price: "Rs 7,500", color: "bg-chilli", cls: "mt-[30px]" },
  { ini: "MS", name: "Mahnoor S.", stat: "125k · 3.4M reach", price: "Rs 30,000", color: "bg-purple", cls: "[animation-delay:-1.6s]" },
  { ini: "ZG", name: "Zara Glows", stat: "9.2k · 210k reach", price: "Rs 2,000", color: "bg-green", cls: "mt-11 [animation-delay:-3.2s]" },
];

/**
 * The first screen: two halves, Creator and Brand, each with Join and Sign in.
 * Fills the window so visitors see both choices straight away.
 */
export function ChooseSide() {
  return (
    <section id="join" aria-labelledby="choose-title" className="relative isolate mx-auto flex max-w-[1280px] flex-col px-4 pt-1 pb-4 sm:px-6 sm:pt-3 lg:min-h-[calc(100svh-112px)]">
      {/* soft moving colour behind the panels */}
      <div className="absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <span className="orb top-[8%] left-[2%] size-[340px] bg-chilli" />
        <span className="orb top-[30%] right-[0%] size-[380px] bg-purple [animation-delay:-6s]" />
        <span className="orb bottom-[0%] left-[35%] size-[300px] bg-gold [animation-delay:-11s]" />
      </div>
      <h1 id="choose-title" className="display px-1 pb-3 text-center text-[clamp(24px,3.6vw,46px)] leading-[1.05] sm:pb-4">
        Where Pakistani brands meet <RotatingWord words={HERO_WORDS} />
      </h1>

      <div className="flex flex-1 flex-col gap-3 md:flex-row md:gap-4">
        {/* CREATOR HALF */}
        <div className="shine group relative flex flex-1 flex-col justify-between overflow-hidden rounded-[26px] bg-chilli shadow-[0_24px_60px_-20px_rgb(232_70_43/0.55)] p-5 text-white md:rounded-[30px] md:min-h-[360px] transition-[flex-grow] duration-500 md:p-9 md:hover:grow-[1.25]">
          <div className="absolute -top-[70px] -right-[70px] size-[300px] rounded-full border-[40px] border-white/12" />
          <div className="relative">
            <div className="text-[13px] font-extrabold tracking-[1.5px] opacity-90">FOR CREATORS</div>
            <h2 className="display mt-1.5 text-[clamp(34px,5vw,72px)] leading-[.92]">I&apos;m a<br />Creator</h2>
            <p className="mt-2 max-w-[380px] text-[15px] leading-snug md:mt-3 md:leading-normal max-md:[@media(max-height:700px)]:hidden opacity-95 md:text-[17px]">
              Get orders from brands, free products and cash. Brands pay before you post.
            </p>
          </div>

          <div className="relative my-4 hidden flex-col items-end gap-2.5 lg:flex">
            {brandChips.map((b) => (
              <div key={b.name} className={`flex animate-bob items-center gap-2.5 rounded-2xl bg-white py-2.5 pr-3.5 pl-2.5 text-ink shadow-[0_14px_30px_rgb(0_0_0/0.18)] ${b.cls}`}>
                <span className={`flex size-[38px] items-center justify-center rounded-[11px] font-extrabold text-white ${b.color}`}>{b.mono}</span>
                <span><span className="block text-sm font-extrabold">{b.name}</span><span className="block text-xs text-muted">{b.deal}</span></span>
              </div>
            ))}
          </div>

          <div className="relative mt-4 flex flex-col gap-2.5 md:mt-5 md:gap-3">
            <div className="flex gap-2 sm:gap-2.5">
              <Link href="/join/creator" className="flex h-[52px] flex-[1.4] items-center justify-center rounded-2xl text-[15px] sm:h-14 sm:text-base bg-ink px-3 font-extrabold transition hover:-translate-y-0.5">
                Join as Creator →
              </Link>
              <Link href="/login?as=creator" className="flex h-[52px] flex-1 items-center justify-center rounded-2xl text-[15px] sm:h-14 sm:text-base border-2 border-white/70 px-3 font-extrabold transition hover:bg-white hover:text-chilli-dark">
                Sign in
              </Link>
            </div>
            <span className="text-[13px] font-semibold opacity-90 sm:text-sm">Rs {FEES.creatorListing} one time · no monthly fee</span>
          </div>
        </div>

        {/* BRAND HALF */}
        <div className="shine group relative flex flex-1 flex-col justify-between overflow-hidden rounded-[26px] bg-ink shadow-[0_24px_60px_-20px_rgb(18_18_18/0.6)] p-5 text-white md:rounded-[30px] md:min-h-[360px] transition-[flex-grow] duration-500 md:p-9 md:hover:grow-[1.25]">
          <div className="absolute -bottom-[90px] -left-[90px] size-[320px] rounded-full bg-chilli/22" />
          <div className="relative">
            <div className="text-[13px] font-extrabold tracking-[1.5px] text-peach">FOR BRANDS</div>
            <h2 className="display mt-1.5 text-[clamp(34px,5vw,72px)] leading-[.92]">I&apos;m a<br />Brand</h2>
            <p className="mt-2 max-w-[380px] text-[15px] leading-snug md:mt-3 md:leading-normal max-md:[@media(max-height:700px)]:hidden text-stone md:text-[17px]">
              Shop verified creators like a store. See followers, reach and price, then order in one go.
            </p>
          </div>

          <div className="relative my-4 hidden justify-end gap-3 lg:flex">
            {creatorChips.map((c) => (
              <div key={c.ini} className={`w-[124px] animate-bob overflow-hidden rounded-[18px] bg-white text-ink shadow-[0_14px_30px_rgb(0_0_0/0.3)] ${c.cls}`}>
                <div className={`relative flex h-[84px] items-center justify-center text-white ${c.color}`}>
                  <span className="display text-[30px]">{c.ini}</span>
                  <span className="absolute top-1.5 right-1.5 flex size-5 items-center justify-center rounded-full bg-green text-[11px] font-extrabold">✓</span>
                </div>
                <div className="px-2.5 py-2"><div className="text-[13px] font-extrabold">{c.name}</div><div className="text-[11px] text-muted">{c.stat}</div><div className="mt-0.5 text-[13px] font-extrabold text-chilli-dark">{c.price}</div></div>
              </div>
            ))}
          </div>

          <div className="relative mt-4 flex flex-col gap-2.5 md:mt-5 md:gap-3">
            <div className="flex gap-2 sm:gap-2.5">
              <Link href="/join/brand" className="flex h-[52px] flex-[1.4] items-center justify-center rounded-2xl text-[15px] sm:h-14 sm:text-base bg-chilli px-3 font-extrabold transition hover:-translate-y-0.5">
                Join as Brand →
              </Link>
              <Link href="/login?as=brand" className="flex h-[52px] flex-1 items-center justify-center rounded-2xl text-[15px] sm:h-14 sm:text-base border-2 border-white/40 px-3 font-extrabold transition hover:bg-white hover:text-ink">
                Sign in
              </Link>
            </div>
            <span className="text-[13px] font-semibold text-stone sm:text-sm">Always free for brands</span>
          </div>
        </div>
      </div>
    </section>
  );
}
