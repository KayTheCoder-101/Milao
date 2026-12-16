"use client";
import Link from "next/link";
import { useState } from "react";
import { FEES, RULES, SITE } from "@/lib/config";

const FAQS = [
  ["How much does it cost?", `Creators pay Rs ${FEES.creatorListing} once to list their profile. Brands join free and pay a ${FEES.platformPercent}% fee only on paid orders.`],
  ["How do you know an account is real?", `Every creator and brand sends one Instagram DM to @${SITE.instagram} from their own account. Only the real owner can do that.`],
  ["When does the creator get paid?", "The brand pays Milao in full first. As soon as the reel is live and verified by our team, we release the money to the creator’s JazzCash or Easypaisa."],
  ["I have under 5,000 followers. Can I join?", "Yes. You start with barter (free products) or small paid reels from Rs 500. As you grow, your price grows."],
  ["What if a creator never posts?", `Creators get ${RULES.postWithinDays} days after the product arrives. If they don’t post, the brand gets its money back and the creator is removed.`],
];

export function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="mx-auto max-w-[860px] scroll-mt-6 px-6 pt-[60px] pb-2.5">
      <h2 className="display mb-[18px] text-center text-[clamp(32px,4vw,46px)]">Questions</h2>
      {FAQS.map(([q, a], k) => (
        <div key={q} className="border-b border-line">
          <button
            onClick={() => setOpen(open === k ? -1 : k)}
            aria-expanded={open === k}
            className="flex w-full justify-between gap-3 py-5 text-left text-lg font-bold"
          >
            <span>{q}</span><span className="text-2xl leading-none text-chilli">{open === k ? "−" : "+"}</span>
          </button>
          {open === k && <p className="mb-5 text-base leading-relaxed text-muted-2">{a}</p>}
        </div>
      ))}
      <div className="mt-[18px] text-center">
        <Link href="/help" className="font-extrabold text-chilli-dark">More questions in Help →</Link>
      </div>
    </section>
  );
}
