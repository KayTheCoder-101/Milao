"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import { TOP_CREATORS } from "@/lib/demo-data";
import { InstagramIcon, TikTokIcon } from "../icons";
import { Eyebrow } from "../ui";

const CATS = ["All", "Fashion", "Food", "Beauty", "Tech"];

export function TopCreators() {
  const [cat, setCat] = useState("All");
  const rail = useRef<HTMLDivElement>(null);
  const list = TOP_CREATORS.filter((c) => cat === "All" || c.niche === cat);
  const scroll = (dir: number) => rail.current?.scrollBy({ left: dir * 308, behavior: "smooth" });

  return (
    <section id="top-creators" className="mx-auto max-w-[1280px] scroll-mt-6 px-6 pt-16 pb-2.5">
      <div className="mb-[18px] flex flex-wrap items-end justify-between gap-4">
        <div>
          <Eyebrow>TOP CREATORS THIS WEEK</Eyebrow>
          <h2 className="display mt-1.5 text-[clamp(32px,4vw,50px)]">Real people. Real reach.</h2>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {CATS.map((c) => (
            <button
              key={c}
              onClick={() => { setCat(c); rail.current?.scrollTo({ left: 0 }); }}
              aria-pressed={cat === c}
              className={`h-11 rounded-full border px-4 text-sm font-bold ${cat === c ? "border-ink bg-ink text-white" : "border-line bg-white"}`}
            >
              {c}
            </button>
          ))}
          <button onClick={() => scroll(-1)} aria-label="Previous creators" className="size-11 rounded-full border border-line bg-white text-lg font-extrabold">←</button>
          <button onClick={() => scroll(1)} aria-label="Next creators" className="size-11 rounded-full bg-ink text-lg font-extrabold text-white">→</button>
        </div>
      </div>

      <div ref={rail} className="-mx-6 flex snap-x snap-mandatory gap-[18px] overflow-x-auto scroll-px-6 px-6 pt-1.5 pb-[18px] [scrollbar-width:none]">
        {list.map((t) => (
          <Link key={t.handle} href={`/creators/${t.handle}`} className="lift flex w-[290px] flex-none snap-start flex-col overflow-hidden rounded-[26px] border border-line bg-white">
            <div className={`relative flex h-[250px] items-center justify-center overflow-hidden ${t.color}`}>
              <span className="absolute -right-10 -bottom-12 size-[190px] rounded-full border-[28px] border-white/15" />
              <span className="display text-[84px] text-white">{t.ini}</span>
              <span className="absolute top-3 left-3 flex gap-1.5">
                {t.premium && <span className="rounded-full bg-purple px-2.5 py-[5px] text-[11px] font-extrabold text-white">PREMIUM</span>}
                {t.founding && <span className="rounded-full bg-gold px-2.5 py-[5px] text-[11px] font-extrabold text-ink">FOUNDING</span>}
              </span>
              <span className="absolute top-3 right-3 flex size-7 items-center justify-center rounded-full bg-green text-sm font-extrabold text-white" aria-label="Verified">✓</span>
              <span className="absolute bottom-3 left-3 rounded-[10px] bg-ink/80 px-2.5 py-1.5 text-xs font-bold text-white">★ {t.rating} · {t.city}</span>
            </div>
            <div className="flex flex-col gap-2.5 px-[18px] pt-4 pb-[18px]">
              <div>
                <div className="text-lg font-extrabold">{t.name}</div>
                <div className="text-[13px] text-muted">@{t.handle} · {t.niche}</div>
              </div>
              <div className="flex flex-wrap gap-1.5 text-xs font-extrabold">
                <Stat bg="bg-insta-soft text-[#A61E4D]" icon={<span className="flex size-[22px] items-center justify-center rounded-[7px] bg-insta text-white"><InstagramIcon className="size-[13px]" /></span>}>{t.ig}</Stat>
                {t.tt && <Stat bg="bg-[#EDEDED]" icon={<span className="flex size-[22px] items-center justify-center rounded-[7px] bg-ink text-white"><TikTokIcon className="size-[13px]" /></span>}>{t.tt}</Stat>}
                {t.fb && <Stat bg="bg-[#E7F0FE] text-[#0B4FB3]" icon={<span className="flex size-[22px] items-center justify-center rounded-[7px] bg-fb text-[9px] text-white">FB</span>}>{t.fb}</Stat>}
              </div>
              <div className="flex items-baseline justify-between border-t border-line-soft pt-2.5">
                <span className="text-[13px] text-muted">{t.reach} reach / month</span>
                <span className="text-lg font-extrabold text-chilli-dark">{t.price}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

function Stat({ bg, icon, children }: { bg: string; icon: React.ReactNode; children: React.ReactNode }) {
  return <span className={`flex h-[30px] items-center gap-[5px] rounded-[9px] pr-2.5 pl-1 ${bg}`}>{icon}{children}</span>;
}
