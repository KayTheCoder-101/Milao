"use client";
import { useEffect, useState } from "react";
import { LIVE_FEED } from "@/lib/demo-data";

export function LiveTicker() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % LIVE_FEED.length), 2600);
    return () => clearInterval(t);
  }, []);
  const item = LIVE_FEED[i];
  return (
    <section className="mx-auto max-w-[1280px] px-6 pt-[26px]">
      <div className="flex flex-wrap items-center gap-[18px] rounded-3xl border border-line bg-white px-[22px] py-[18px]">
        <div className="flex flex-none items-center gap-2.5">
          <span className="size-2.5 rounded-full bg-chilli shadow-[0_0_0_6px_var(--color-chilli-soft)]" />
          <span className="text-[13px] font-extrabold tracking-[1px]">LIVE ON MILAO</span>
        </div>
        <div className="flex min-w-0 flex-[1_1_420px] items-center gap-3.5">
          <span className={`flex size-11 flex-none items-center justify-center rounded-xl font-extrabold text-white ${item.color}`}>{item.ini}</span>
          <span className="text-base leading-snug"><b>{item.who}</b> {item.what} <span className="text-muted">· {item.when}</span></span>
        </div>
        <div className="flex gap-1.5" aria-hidden="true">
          {LIVE_FEED.map((_, k) => <span key={k} className={`size-2 rounded-full ${k === i ? "bg-chilli" : "bg-line"}`} />)}
        </div>
      </div>
    </section>
  );
}
