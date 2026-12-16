import Link from "next/link";
import { HomeNav } from "@/components/home/HomeNav";
import { ChooseSide } from "@/components/home/ChooseSide";
import { TrustStrip } from "@/components/home/TrustStrip";
import { HowItWorks } from "@/components/home/HowItWorks";
import { WhyMilao } from "@/components/home/WhyMilao";
import { Reveal } from "@/components/home/Reveal";
import { LiveTicker } from "@/components/home/LiveTicker";
import { TopCreators } from "@/components/home/TopCreators";
import { PriceSlider } from "@/components/home/PriceSlider";
import { Faq } from "@/components/home/Faq";
import { SiteFooter } from "@/components/SiteFooter";
import { Eyebrow } from "@/components/ui";
import { FEES } from "@/lib/config";
import { MARQUEE_BRANDS, QUOTES } from "@/lib/demo-data";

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

      <ChooseSide />
      <TrustStrip />

      <Reveal><LiveTicker /></Reveal>
      <Reveal><TopCreators /></Reveal>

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

      <Reveal><HowItWorks /></Reveal>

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

      <Reveal><WhyMilao /></Reveal>
      <Reveal><PriceSlider /></Reveal>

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

      <Reveal><Faq /></Reveal>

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
