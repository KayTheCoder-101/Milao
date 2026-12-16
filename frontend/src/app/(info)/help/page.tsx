import type { Metadata } from "next";
import Link from "next/link";
import { FEES, RULES, SITE, instagramDmLink } from "@/lib/config";

export const metadata: Metadata = { title: "Help & FAQ" };

const GROUPS: { title: string; qs: [string, string][] }[] = [
  {
    title: "Getting started",
    qs: [
      ["What is Milao?", "A marketplace where Pakistani brands order Instagram, TikTok and Facebook content from verified creators, like shopping in a store. Milao holds the payment until the reel is live."],
      ["How much does it cost?", `Creators pay Rs ${FEES.creatorListing} once to list their profile, with no monthly fee. Brands join free and pay a ${FEES.platformPercent}% fee on paid orders only. Barter orders have no fee.`],
      ["How do you verify accounts?", `Everyone sends one Instagram DM to @${SITE.instagram} from their own account with a code we give them. Only the real owner can do that. We also check the listing-fee payment by its TID.`],
    ],
  },
  {
    title: "For creators",
    qs: [
      ["Can I join with under 5,000 followers?", "Yes. You start with barter (free products) or small paid reels from Rs 500. Your price range grows as you grow."],
      ["How many brands can I pitch?", `Up to ${RULES.creatorRequestsPerDay} requests a day. Brands can also order you directly from the store.`],
      ["When do I get paid?", "The brand pays Milao before you even get the product. As soon as your reel is live and our team verifies it, the full price goes to your JazzCash or Easypaisa."],
      ["How long do I have to post?", `${RULES.postWithinDays} days from the day you confirm the product arrived. If you can't make it, message us before the deadline.`],
      ["Can I say no to an order?", "Yes. Declining doesn't affect your profile, and the brand gets their money back."],
    ],
  },
  {
    title: "For brands",
    qs: [
      ["How do I order?", "Add creators to your cart, pick a package for each, write one brief, then pay once by JazzCash or Easypaisa. Each creator accepts on their side."],
      ["What if a creator declines or never posts?", `You get that creator's amount back. If a creator doesn't post within ${RULES.postWithinDays} days of getting the product, you're refunded and they're removed.`],
      ["Who sends the product?", "You do. The creator's address is shared after they accept. Add the courier and tracking number on your dashboard so they know it's coming."],
      ["Can I approve the reel before it goes live?", "Yes. Turn on “Approve the draft first” in the brief and the creator sends you the draft on WhatsApp before posting."],
    ],
  },
];

export default function HelpPage() {
  return (
    <main className="mx-auto max-w-[860px] px-5 pt-6 pb-20 sm:px-6">
      <div className="text-[13px] font-extrabold tracking-[1.5px] text-chilli-dark">HELP</div>
      <h1 className="display mt-1 text-[clamp(36px,5vw,56px)] leading-none">How can we help?</h1>
      {GROUPS.map((g) => (
        <section key={g.title} className="mt-8">
          <h2 className="mb-2 text-xl font-extrabold">{g.title}</h2>
          <div className="overflow-hidden rounded-[22px] border border-line bg-white">
            {g.qs.map(([q, a]) => (
              <details key={q} className="group border-b border-line-soft last:border-0">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-5 py-4 font-bold">
                  {q}<span className="text-xl text-chilli transition group-open:rotate-45">+</span>
                </summary>
                <p className="px-5 pb-5 leading-relaxed text-muted-2">{a}</p>
              </details>
            ))}
          </div>
        </section>
      ))}
      <section className="mt-10 flex flex-wrap items-center gap-4 rounded-[26px] bg-ink p-6 text-white">
        <div className="min-w-0 flex-1"><b className="block text-lg">Still stuck?</b><span className="text-sm text-stone">Message us on Instagram. We usually reply within a few hours.</span></div>
        <a href={instagramDmLink()} target="_blank" rel="noopener noreferrer" className="rounded-full bg-chilli px-5 py-3 font-extrabold">DM @{SITE.instagram}</a>
        <Link href={`mailto:${SITE.email}`} className="rounded-full border border-white/40 px-5 py-3 font-extrabold">{SITE.email}</Link>
      </section>
    </main>
  );
}
