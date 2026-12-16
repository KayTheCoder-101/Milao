import Link from "next/link";
import { HomeNav } from "@/components/home/HomeNav";
import { RotatingWord } from "@/components/home/RotatingWord";
import { LiveTicker } from "@/components/home/LiveTicker";
import { TopCreators } from "@/components/home/TopCreators";
import { PriceSlider } from "@/components/home/PriceSlider";
import { Faq } from "@/components/home/Faq";
import { SiteFooter } from "@/components/SiteFooter";
import { Eyebrow } from "@/components/ui";
import { FEES, SITE } from "@/lib/config";
import { HERO_STATS, HERO_WORDS, MARQUEE_BRANDS, QUOTES } from "@/lib/demo-data";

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
const steps = [
  { n: "01", t: "Pick your side", d: "Tap I’m a Creator or I’m a Brand. Signing up takes two minutes.", cls: "bg-white" },
  { n: "02", t: "Verify with one DM", d: `One Instagram message to @${SITE.instagram} proves the account is really yours.`, cls: "bg-white" },
  { n: "03", t: "Order like a shop", d: "Brands add creators to a cart, write a brief and pay. Creators accept.", cls: "bg-chilli-soft" },
  { n: "04", t: "Reel live, money out", d: "The creator posts, we verify, and the payment is released the same day.", cls: "bg-ink text-white" },
];
const safe = [
  { n: 1, icon: "Rs", bg: "bg-chilli", t: "Brand pays in full", d: "JazzCash or Easypaisa, straight to Milao.", pay: true },
  { n: 2, icon: "M", bg: "bg-purple", t: "Milao holds it", d: "The money waits safely while the creator works." },
  { n: 3, icon: "✓", bg: "bg-green", t: "Reel verified", d: "Our team checks the reel, tag and brief." },
  { n: 4, icon: "→", bg: "bg-gold", t: "Creator gets paid", d: "Full price sent to the creator’s wallet." },
];

export default function Home() {
  return (
    <div className="overflow-x-hidden">
      <HomeNav />

      {/* HERO */}
      <header className="mx-auto max-w-[1280px] px-6 pt-[22px] pb-[26px] text-center">
        <div className="inline-flex items-center gap-2.5 rounded-full border border-line bg-white py-1.5 pr-3.5 pl-1.5 text-sm font-semibold">
          <span className="flex">
            {[["AC", "bg-chilli"], ["ZG", "bg-purple"], ["ST", "bg-green"]].map(([i, c], k) => (
              <span key={i} className={`flex size-[26px] items-center justify-center rounded-full border-2 border-white text-[10px] font-extrabold text-white ${c} ${k ? "-ml-2" : ""}`}>{i}</span>
            ))}
          </span>
          {HERO_STATS}
        </div>
        <h1 className="display mt-6 mb-[18px] text-[clamp(44px,7.4vw,98px)] leading-[.94]">
          Where Pakistani brands<br />meet <RotatingWord words={HERO_WORDS} />
        </h1>
        <p className="mx-auto max-w-[640px] text-[clamp(16px,1.6vw,20px)] leading-normal text-muted-2">
          Creators get free products and paid deals. Brands get real reels from real people. Pick your side, it takes two minutes.
        </p>
      </header>

      {/* ROLE PANELS */}
      <section id="join" className="mx-auto flex max-w-[1280px] flex-wrap gap-[18px] px-6">
        <Link href="/join/creator" className="group relative flex min-h-[500px] min-w-0 flex-[1_1_400px] flex-col justify-between overflow-hidden rounded-[34px] bg-chilli p-7 text-white transition-[flex-grow] duration-500 hover:grow-[1.28] sm:p-9">
          <div className="absolute -top-[70px] -right-[70px] size-[300px] rounded-full border-[40px] border-white/12" />
          <div className="relative">
            <div className="text-sm font-extrabold tracking-[1.5px] opacity-90">FOR CREATORS</div>
            <div className="display mt-3 text-[clamp(42px,4.8vw,68px)] leading-[.92]">I&apos;m a<br />Creator</div>
            <div className="mt-3.5 max-w-[360px] text-[17px] leading-normal opacity-95">Get orders from brands, free products and cash. Money is guaranteed: brands pay before you post.</div>
          </div>
          <div className="relative my-4 flex flex-col items-end gap-2.5">
            {brandChips.map((b) => (
              <div key={b.name} className={`flex animate-bob items-center gap-2.5 rounded-2xl bg-white py-2.5 pr-3.5 pl-2.5 text-ink shadow-[0_14px_30px_rgb(0_0_0/0.18)] ${b.cls}`}>
                <span className={`flex size-[38px] items-center justify-center rounded-[11px] font-extrabold text-white ${b.color}`}>{b.mono}</span>
                <span><span className="block text-sm font-extrabold">{b.name}</span><span className="block text-xs text-muted">{b.deal}</span></span>
              </div>
            ))}
          </div>
          <div className="relative mb-3.5 flex flex-wrap gap-2">
            {["1 · Make profile", "2 · Verify by DM", "3 · Get orders"].map((s) => <span key={s} className="rounded-full bg-white/18 px-3.5 py-2 text-sm font-semibold">{s}</span>)}
          </div>
          <div className="relative flex flex-wrap items-center justify-between gap-3">
            <span className="text-[15px] font-bold">Rs {FEES.creatorListing} one time · no monthly fee</span>
            <span className="rounded-full bg-ink px-6 py-4 font-extrabold transition group-hover:translate-x-1.5">Join as Creator →</span>
          </div>
        </Link>

        <Link href="/join/brand" className="group relative flex min-h-[500px] min-w-0 flex-[1_1_400px] flex-col justify-between overflow-hidden rounded-[34px] bg-ink p-7 text-white transition-[flex-grow] duration-500 hover:grow-[1.28] sm:p-9">
          <div className="absolute -bottom-[90px] -left-[90px] size-[320px] rounded-full bg-chilli/22" />
          <div className="relative">
            <div className="text-sm font-extrabold tracking-[1.5px] text-peach">FOR BRANDS</div>
            <div className="display mt-3 text-[clamp(42px,4.8vw,68px)] leading-[.92]">I&apos;m a<br />Brand</div>
            <div className="mt-3.5 max-w-[360px] text-[17px] leading-normal text-stone">Shop verified creators like a store. See followers, reach and price up front, then order in one go.</div>
          </div>
          <div className="relative my-4 flex justify-end gap-3">
            {creatorChips.map((c) => (
              <div key={c.ini} className={`w-[132px] animate-bob overflow-hidden rounded-[18px] bg-white text-ink shadow-[0_14px_30px_rgb(0_0_0/0.3)] max-sm:[&:nth-child(3)]:hidden ${c.cls}`}>
                <div className={`relative flex h-[92px] items-center justify-center text-white ${c.color}`}>
                  <span className="display text-[32px]">{c.ini}</span>
                  <span className="absolute top-1.5 right-1.5 flex size-5 items-center justify-center rounded-full bg-green text-[11px] font-extrabold">✓</span>
                </div>
                <div className="px-2.5 py-2"><div className="text-[13px] font-extrabold">{c.name}</div><div className="text-[11px] text-muted">{c.stat}</div><div className="mt-0.5 text-[13px] font-extrabold text-chilli-dark">{c.price}</div></div>
              </div>
            ))}
          </div>
          <div className="relative mb-3.5 flex flex-wrap gap-2">
            {["1 · Add brand", "2 · Pick creators", "3 · Place order"].map((s) => <span key={s} className="rounded-full bg-white/12 px-3.5 py-2 text-sm font-semibold">{s}</span>)}
          </div>
          <div className="relative flex flex-wrap items-center justify-between gap-3">
            <span className="text-[15px] font-bold text-stone">Always free for brands</span>
            <span className="rounded-full bg-chilli px-6 py-4 font-extrabold transition group-hover:translate-x-1.5">Join as Brand →</span>
          </div>
        </Link>
      </section>

      <LiveTicker />
      <TopCreators />

      {/* BRAND MARQUEE */}
      <section className="pt-[30px] pb-2.5">
        <div className="mb-4 text-center text-[13px] font-extrabold tracking-[1.5px] text-muted">BRANDS ALREADY COLLABING</div>
        <div className="overflow-hidden">
          <div className="flex w-max animate-marquee gap-3.5">
            {[...MARQUEE_BRANDS, ...MARQUEE_BRANDS].map(([name, mono, color], k) => (
              <span key={k} aria-hidden={k >= MARQUEE_BRANDS.length} className="flex items-center gap-2.5 rounded-full border border-line bg-white py-2 pr-[18px] pl-2 whitespace-nowrap">
                <span className={`flex size-8 items-center justify-center rounded-full text-[13px] font-extrabold text-white ${color}`}>{mono}</span>
                <span className="text-[15px] font-bold">{name}</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" className="mx-auto max-w-[1280px] scroll-mt-6 px-6 pt-[60px] pb-2.5">
        <div className="mb-[26px] text-center">
          <Eyebrow>HOW IT WORKS</Eyebrow>
          <h2 className="display mt-1.5 text-[clamp(32px,4vw,50px)]">Four steps. That&apos;s it.</h2>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-3.5">
          {steps.map((f) => (
            <div key={f.n} className={`lift flex min-h-[210px] flex-col gap-3 rounded-[26px] p-[26px] ${f.cls}`}>
              <span className="display text-5xl leading-none opacity-90">{f.n}</span>
              <span className="text-[19px] font-extrabold">{f.t}</span>
              <span className="text-[15px] leading-normal opacity-85">{f.d}</span>
            </div>
          ))}
        </div>
      </section>

      {/* SAFE PAYMENTS */}
      <section id="safe" className="mx-auto max-w-[1280px] scroll-mt-6 px-6 pt-[60px] pb-2.5">
        <div className="flex flex-col gap-7 rounded-[34px] bg-ink p-[clamp(28px,4vw,48px)] text-white">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <Eyebrow className="text-peach">SAFE PAYMENTS</Eyebrow>
              <h2 className="display mt-1.5 max-w-[620px] text-[clamp(30px,3.8vw,48px)]">Nobody gets cheated. Ever.</h2>
            </div>
            <p className="max-w-[420px] leading-relaxed text-stone">
              Brands pay Milao first. We hold the money and release it to the creator only after their reel is live and verified. {FEES.platformPercent}% fee is paid by the brand; creators get their full price.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            {safe.map((s) => (
              <div key={s.n} className="flex min-w-0 flex-[1_1_220px] flex-col gap-3 rounded-[22px] border border-[#2E2B28] bg-ink-2 p-[22px]">
                <span className={`flex size-[52px] items-center justify-center rounded-2xl text-lg font-extrabold ${s.bg}`}>{s.icon}</span>
                <span className="text-xs font-extrabold tracking-[1px] text-faint">STEP {s.n}</span>
                <span className="text-lg font-extrabold">{s.t}</span>
                <span className="text-sm leading-normal text-[#B9B2AA]">{s.d}</span>
                {s.pay && (
                  <span className="flex flex-wrap gap-2 text-[13px] font-extrabold">
                    <span className="rounded-[10px] bg-jazzcash px-3 py-[7px]">JazzCash</span>
                    <span className="rounded-[10px] bg-easypaisa px-3 py-[7px]">Easypaisa</span>
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <PriceSlider />

      {/* TESTIMONIALS */}
      <section className="mx-auto grid max-w-[1280px] grid-cols-[repeat(auto-fit,minmax(min(320px,100%),1fr))] gap-4 px-6 pt-[60px] pb-2.5">
        {QUOTES.map((q) => (
          <figure key={q.who} className={`flex flex-col gap-[18px] rounded-[30px] p-[30px] ${q.dark ? "bg-ink text-white" : "bg-white"}`}>
            <div className={`text-xl tracking-[3px] ${q.dark ? "text-[#F4C95D]" : "text-[#B45309]"}`} aria-label="5 stars">★★★★★</div>
            <blockquote className="display text-[26px] leading-tight font-bold tracking-[-.5px]">“{q.text}”</blockquote>
            <figcaption className="flex items-center gap-3">
              <span className="flex size-12 items-center justify-center rounded-[14px] bg-chilli font-extrabold text-white">{q.ini}</span>
              <span><b>{q.who}</b><br /><span className="text-sm opacity-75">{q.role}</span></span>
            </figcaption>
          </figure>
        ))}
      </section>

      <Faq />

      {/* CTA */}
      <section className="mx-auto max-w-[1280px] px-6 pt-[60px] pb-[70px]">
        <div className="relative flex flex-wrap items-center justify-between gap-6 overflow-hidden rounded-[34px] bg-chilli p-[clamp(32px,5vw,64px)] text-white">
          <div className="absolute -top-20 -right-20 size-[320px] rounded-full border-[48px] border-white/12" />
          <h2 className="display relative text-[clamp(34px,4.6vw,62px)] leading-none">Chalo,<br />milao.</h2>
          <div className="relative flex flex-wrap gap-3">
            <Link href="/join/creator" className="rounded-full bg-ink px-[26px] py-[18px] font-extrabold">I&apos;m a Creator →</Link>
            <Link href="/join/brand" className="rounded-full bg-white px-[26px] py-[18px] font-extrabold text-ink">I&apos;m a Brand →</Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
