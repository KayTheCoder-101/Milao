"use client";
import Link from "next/link";
import { useState } from "react";
import type { Brand } from "@/lib/brands";
import { requestsLeftToday, sendRequest, timeAgo, useRequests } from "@/lib/orders";
import { useSession } from "@/lib/session";
import { useHydrated } from "@/lib/local-store";
import { RULES } from "@/lib/config";

/** Creator writes a short pitch to a brand. Max 5 a day. */
export function BrandPitch({ brand }: { brand: Brand }) {
  const hydrated = useHydrated();
  const session = useSession();
  const requests = useRequests();
  const [msg, setMsg] = useState("");

  if (!hydrated) return <div className="h-64 rounded-[26px] bg-white" />;
  if (session?.role !== "creator") {
    return (
      <div className="flex flex-col gap-3 rounded-[26px] bg-ink p-5 text-white">
        <b className="text-lg">Want to work with {brand.name}?</b>
        <p className="text-sm text-stone">Sign in as a creator to send a request.</p>
        <Link href="/login?as=creator" className="flex h-12 items-center justify-center rounded-2xl bg-chilli font-extrabold">Sign in</Link>
        <Link href="/join/creator" className="text-center text-sm font-bold text-peach">New here? Join as creator →</Link>
      </div>
    );
  }

  const mine = requests.find((r) => r.creatorHandle === session.handle && r.brandHandle === brand.handle);
  const left = requestsLeftToday(requests, session.handle);

  if (mine) {
    return (
      <div className="flex flex-col gap-2 rounded-[26px] bg-green-soft p-5 text-green-dark">
        <b className="text-lg">Request sent ✓</b>
        <p className="text-sm">{timeAgo(mine.createdAt)}. {brand.name} sees your profile and message. If they like it, the order shows up in My orders.</p>
        <p className="rounded-xl bg-white/70 p-3 text-sm text-ink">“{mine.message}”</p>
        <Link href="/brands" className="text-sm font-extrabold underline">Pitch another brand</Link>
      </div>
    );
  }

  return (
    <form onSubmit={(e) => { e.preventDefault(); if (msg.trim().length >= 20 && left > 0) { sendRequest(session.handle, brand.handle, msg.trim()); setMsg(""); } }}
      className="flex flex-col gap-3 rounded-[26px] border border-line bg-white p-5">
      <b className="text-lg">Pitch yourself to {brand.name}</b>
      <p className="text-sm text-muted">Say why you&apos;re a good fit. They&apos;ll see your profile, followers and prices.</p>
      <textarea value={msg} onChange={(e) => setMsg(e.target.value)} maxLength={300} aria-label="Your message"
        placeholder={`e.g. My audience is 80% women in Lahore and Islamabad who love ${brand.category.toLowerCase()}. I'd make an honest ${brand.collabType === "paid" ? "review" : "unboxing"} reel.`}
        className="min-h-[120px] rounded-2xl border border-line p-3.5 text-[15px] outline-chilli" />
      <div className="flex justify-between text-xs text-muted"><span>{msg.trim().length < 20 ? `${20 - msg.trim().length} more characters` : "Looks good"}</span><span>{msg.length}/300</span></div>
      <button disabled={msg.trim().length < 20 || left === 0} className="h-[52px] rounded-2xl bg-chilli font-extrabold text-white disabled:bg-sand-2 disabled:text-faint">
        {left === 0 ? "No requests left today" : "Send request"}
      </button>
      <span className="text-center text-xs text-muted">{left} of {RULES.creatorRequestsPerDay} requests left today</span>
    </form>
  );
}
