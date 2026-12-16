"use client";
import Link from "next/link";
import { useState } from "react";
import { FEES, RULES, SITE } from "@/lib/config";
import { Eyebrow } from "../ui";

const FLOWS = {
  creator: {
    cta: ["Join as Creator →", "/join/creator"],
    steps: [
      ["Make your profile", "Name, Instagram, what you post about. Your price is suggested from your followers."],
      ["Verify with one DM", `Send one message to @${SITE.instagram}. Pay the Rs ${FEES.creatorListing} listing fee once.`],
      ["Get orders, or pitch brands", `Brands order you from the store. You can pitch up to ${RULES.creatorRequestsPerDay} brands a day too.`],
      ["Post & get paid", `Post within ${RULES.postWithinDays} days of getting the product. Money lands in your wallet once verified.`],
    ],
  },
  brand: {
    cta: ["Join as Brand →", "/join/brand"],
    steps: [
      ["Add your brand", "Free. Name, Instagram and what you sell. Verify with one DM."],
      ["Shop creators", "Filter by city, category, followers and price. Add the ones you like to your cart."],
      ["One brief, one payment", `Write what you want once. Pay by JazzCash or Easypaisa with a ${FEES.platformPercent}% fee.`],
      ["Track every reel", "Ship the product, watch each creator move from accepted to live. Refund if anyone misses."],
    ],
  },
} as const;

export function HowItWorks() {
  const [side, setSide] = useState<keyof typeof FLOWS>("creator");
  const flow = FLOWS[side];
  const brand = side === "brand";
  return (
    <section id="how" className="mx-auto max-w-[1280px] scroll-mt-6 px-4 pt-16 pb-2.5 sm:px-6">
      <div className="mb-6 flex flex-col items-center gap-4 text-center">
        <Eyebrow>HOW IT WORKS</Eyebrow>
        <h2 className="display text-[clamp(32px,4vw,52px)] leading-none">Four steps. That&apos;s it.</h2>
        <div className="flex rounded-full bg-sand p-1" role="tablist" aria-label="Show steps for">
          {(["creator", "brand"] as const).map((s) => (
            <button key={s} role="tab" aria-selected={side === s} onClick={() => setSide(s)}
              className={`h-11 rounded-full px-6 text-sm font-extrabold transition ${side === s ? (s === "brand" ? "bg-ink text-white" : "bg-chilli text-white") : "text-muted"}`}>
              I&apos;m a {s === "brand" ? "Brand" : "Creator"}
            </button>
          ))}
        </div>
      </div>
      <ol key={side} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {flow.steps.map(([t, d], k) => (
          <li key={t} className={`lift relative flex min-h-[220px] flex-col gap-3 overflow-hidden rounded-[26px] p-6 ${k === 3 ? (brand ? "bg-chilli text-white" : "bg-ink text-white") : "border border-line bg-white"}`}
            style={{ animation: `fadeUp .5s ${k * 80}ms both` }}>
            <span className={`display text-6xl leading-none ${k === 3 ? "text-white/90" : brand ? "text-ink" : "text-chilli"}`}>0{k + 1}</span>
            <span className="text-xl font-extrabold">{t}</span>
            <span className={`text-[15px] leading-normal ${k === 3 ? "opacity-90" : "text-muted-2"}`}>{d}</span>
          </li>
        ))}
      </ol>
      <div className="mt-6 text-center">
        <Link href={flow.cta[1]} className={`inline-flex h-14 items-center rounded-full px-8 font-extrabold text-white ${brand ? "bg-ink" : "bg-chilli"}`}>{flow.cta[0]}</Link>
      </div>
    </section>
  );
}
