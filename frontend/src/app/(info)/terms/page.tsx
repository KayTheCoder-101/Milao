import type { Metadata } from "next";
import { FEES, RULES, SITE } from "@/lib/config";

export const metadata: Metadata = { title: "Terms & Policy" };

// DRAFT terms written in plain words. Have them checked before launch.
const SECTIONS: [string, string[]][] = [
  ["Who can use Milao", ["You must be 18 or older, or have a parent's permission.", "Your Instagram, TikTok and Facebook accounts must be your own. We verify ownership by Instagram DM.", "Fake followers, bought engagement or someone else's account means removal without refund."]],
  ["Fees", [`Creators pay a one-time listing fee of Rs ${FEES.creatorListing}. It isn't refundable once your profile is live.`, "Brands join free.", `On paid orders, brands pay a ${FEES.platformPercent}% Milao fee on top of the creators' prices. Creators always receive their full price.`, "Barter (product-only) orders have no fee."]],
  ["Payments & holding money", ["Brands pay the full order amount to Milao by JazzCash or Easypaisa before creators start.", "Milao holds the money and releases each creator's amount only after their reel is live and verified.", "Payouts go to the creator's own wallet, usually the same day the reel is verified."]],
  ["Refunds", ["If a creator declines an order, the brand gets that creator's amount back.", `If a creator doesn't post within ${RULES.postWithinDays} days of confirming the product arrived, the brand is refunded and the creator may be removed.`, "Refunds go back to the wallet the payment came from, usually within 3 working days.", "Products already sent to a creator are not returned unless both sides agree."]],
  ["Creators' promises", ["Post the content the brief asks for, with the tags and mentions it lists.", "Keep the reel up for at least 30 days.", "Clearly show it's a paid partnership or gifted product where the platform requires it."]],
  ["Brands' promises", ["Send the product within 5 days of the creator accepting, and add the tracking number.", "Only ask for content that is honest and legal. No misleading health claims.", "Use the creator's content only as the usage rights in the brief allow."]],
  ["Privacy", ["We share a creator's WhatsApp and address with a brand only after the creator accepts that brand's order.", "We never sell your data.", `Ask us to delete your account any time at ${SITE.email}.`]],
];

export default function TermsPage() {
  return (
    <main className="mx-auto max-w-[760px] px-5 pt-6 pb-20 sm:px-6">
      <div className="text-[13px] font-extrabold tracking-[1.5px] text-chilli-dark">TERMS & POLICY</div>
      <h1 className="display mt-1 text-[clamp(36px,5vw,56px)] leading-none">The rules, in plain words</h1>
      <p className="mt-3 text-muted">Draft version. Last updated December 2026.</p>
      <ol className="mt-8 flex flex-col gap-4">
        {SECTIONS.map(([title, points], k) => (
          <li key={title} className="rounded-[22px] border border-line bg-white p-5 sm:p-6">
            <h2 className="flex items-center gap-3 text-lg font-extrabold"><span className="flex size-8 items-center justify-center rounded-full bg-chilli-soft text-sm text-chilli-dark">{k + 1}</span>{title}</h2>
            <ul className="mt-3 flex list-disc flex-col gap-1.5 pl-5 leading-relaxed text-muted-2">{points.map((p) => <li key={p}>{p}</li>)}</ul>
          </li>
        ))}
      </ol>
    </main>
  );
}
