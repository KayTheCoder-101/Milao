"use client";
import { useState } from "react";
import { compact, rs, tierFor } from "@/lib/pricing";
import { Eyebrow } from "../ui";

// Slider position 0..100 maps to 1k..~316k followers on a log scale.
const toFollowers = (v: number) => Math.round(1000 * Math.pow(10, v / 40));

export function PriceSlider() {
  const [v, setV] = useState(45);
  const f = toFollowers(v);
  const tier = tierFor(f);
  const opts = tier.below === Infinity ? ["Custom"] : tier.options.map(rs);

  return (
    <section id="prices" className="mx-auto flex max-w-[1280px] scroll-mt-6 flex-wrap items-center gap-6 px-6 pt-[60px] pb-2.5">
      <div className="min-w-0 flex-[1_1_380px]">
        <Eyebrow>FAIR PRICES</Eyebrow>
        <h2 className="display mt-1.5 mb-3 text-[clamp(32px,4vw,50px)]">What does a reel cost?</h2>
        <p className="text-[17px] leading-relaxed text-muted-2">Prices follow followers, so small brands can afford real creators. Drag the slider to see the range.</p>
      </div>
      <div className="flex min-w-0 flex-[1.2_1_460px] flex-col gap-[18px] rounded-3xl border border-line bg-white p-7">
        <div className="flex items-baseline justify-between gap-2.5">
          <span className="font-bold text-muted">Creator has</span>
          <span className="display text-[40px]">
            {compact(f)} <span className="font-sans text-lg font-semibold tracking-normal text-muted">followers</span>
          </span>
        </div>
        <input type="range" min={0} max={100} value={v} onChange={(e) => setV(Number(e.target.value))} aria-label="Followers" className="h-7 w-full" />
        <div className="flex flex-col gap-3 rounded-[18px] bg-cream p-[18px]">
          <div className="flex flex-wrap justify-between gap-2.5 font-extrabold">
            <span>{tier.label}</span><span className="text-chilli-dark">{tier.range}</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {opts.map((o) => <span key={o} className="rounded-xl border border-line bg-white px-3.5 py-2.5 font-extrabold">{o}</span>)}
          </div>
          <span className="text-[13px] text-muted">Add a story from {rs(tier.story)} · Barter (free product) always possible</span>
        </div>
      </div>
    </section>
  );
}
