import { Eyebrow } from "../ui";

/** Bento grid: the big reasons, for both sides. */
export function WhyMilao() {
  return (
    <section className="mx-auto max-w-[1280px] px-4 pt-16 pb-2.5 sm:px-6">
      <div className="mb-6 text-center">
        <Eyebrow>WHY MILAO</Eyebrow>
        <h2 className="display mt-1.5 text-[clamp(32px,4vw,52px)] leading-none">Built for how Pakistan collabs</h2>
      </div>
      <div className="grid auto-rows-[minmax(190px,auto)] gap-3 md:grid-cols-6">
        <div className="relative flex flex-col justify-end overflow-hidden rounded-[28px] bg-chilli p-7 text-white md:col-span-4 md:row-span-2">
          <span className="absolute -top-20 -right-20 size-[340px] rounded-full border-[50px] border-white/12" />
          <span className="display relative text-[clamp(64px,10vw,140px)] leading-[.8]">0%</span>
          <b className="relative mt-3 block text-2xl">commission taken from creators</b>
          <p className="relative mt-2 max-w-md text-white/90">Creators get their full price. The brand pays a small fee on top, and only on paid orders.</p>
        </div>
        <div className="flex flex-col justify-between rounded-[28px] bg-ink p-6 text-white md:col-span-2">
          <span className="display text-5xl">DM</span>
          <span><b className="block text-lg">Verified in one message</b><span className="text-sm text-stone">No fake pages. Every account proves it&apos;s real.</span></span>
        </div>
        <div className="flex flex-col justify-between rounded-[28px] bg-purple p-6 text-white md:col-span-2">
          <span className="display text-5xl">7</span>
          <span><b className="block text-lg">days to post</b><span className="text-sm text-white/80">Or the brand gets its money back.</span></span>
        </div>
        <div className="flex flex-col justify-between rounded-[28px] border border-line bg-white p-6 md:col-span-3">
          <span className="flex gap-2"><span className="rounded-xl bg-jazzcash px-3 py-2 text-sm font-extrabold text-white">JazzCash</span><span className="rounded-xl bg-easypaisa px-3 py-2 text-sm font-extrabold text-white">Easypaisa</span></span>
          <span><b className="block text-lg">Pay and get paid locally</b><span className="text-sm text-muted">No cards, no bank forms. The wallets you already use.</span></span>
        </div>
        <div className="flex flex-col justify-between rounded-[28px] bg-gold p-6 md:col-span-3">
          <span className="display text-5xl">Rs 500</span>
          <span><b className="block text-lg">Small creators welcome</b><span className="text-sm text-ink/75">Under 5k followers? Start with barter or small paid reels and grow.</span></span>
        </div>
      </div>
    </section>
  );
}
