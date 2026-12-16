"use client";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { Logo } from "@/components/Logo";
import { BagIcon, UserIcon } from "@/components/icons";
import { sendLoginCode, verifyLoginCode, type Role } from "@/lib/api";
import { accountFor, signIn } from "@/lib/session";

export function LoginForm() {
  const router = useRouter();
  // /login?as=creator or /login?as=brand skips the "who are you?" step.
  const params = useSearchParams();
  const as = params.get("as");
  const nextUrl = params.get("next");
  const [role, setRole] = useState<Role | null>(as === "creator" || as === "brand" ? as : null);
  const [phone, setPhone] = useState("");
  const [sent, setSent] = useState(false);
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const phoneOk = /^3\d{9}$/.test(phone.replace(/\D/g, ""));
  const reset = () => { router.replace("/login"); setRole(null); setSent(false); setCode(""); setError(""); };

  const send = async () => {
    setBusy(true); setError("");
    await sendLoginCode(role!, phone);
    setSent(true); setBusy(false);
  };
  const verify = async () => {
    setBusy(true); setError("");
    const { ok } = await verifyLoginCode(role!, phone, code);
    setBusy(false);
    if (!ok) return setError("That code didn't work. Check WhatsApp and try again.");
    signIn(accountFor(role!, phone));
    const safeNext = nextUrl && nextUrl.startsWith("/") && !nextUrl.startsWith("//") ? nextUrl : null;
    router.push(safeNext ?? (role === "brand" ? "/dashboard" : "/orders"));
  };

  return (
    <div className="flex min-h-screen flex-col">
      <header className="mx-auto flex w-full max-w-[1200px] items-center justify-between gap-3 px-6 py-[18px]">
        <Logo />
        <Link href="/" className="text-[15px] font-semibold">New here? <span className="text-chilli-dark">Join free</span></Link>
      </header>

      <main className="flex flex-1 items-center justify-center px-5 pt-5 pb-[60px]">
        {!role ? (
          <div className="w-full max-w-[760px] text-center">
            <h1 className="display mb-2 text-[clamp(34px,5vw,52px)] tracking-[-1.5px]">Sign in</h1>
            <p className="mb-[30px] text-[17px] text-muted">Who are you?</p>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-4">
              <RoleButton onClick={() => setRole("creator")} cls="bg-chilli" iconBg="bg-white/20" icon={<UserIcon className="size-[26px]" />} title="Creator" sub="See brands and offers →" />
              <RoleButton onClick={() => setRole("brand")} cls="bg-ink" iconBg="bg-white/14" icon={<BagIcon className="size-[26px]" />} title="Brand" sub="See creators and your cart →" />
            </div>
          </div>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); if (!sent) send(); else verify(); }}
            className="flex w-full max-w-[420px] flex-col gap-4 rounded-3xl border border-line bg-white p-[30px]">
            <button type="button" onClick={reset} className={`self-start rounded-full px-3 py-[7px] text-[13px] font-bold text-white ${role === "brand" ? "bg-ink" : "bg-chilli"}`}>
              {role === "brand" ? "Brand" : "Creator"} · change
            </button>
            <div>
              <h1 className="display text-[30px]">Sign in with WhatsApp</h1>
              <p className="mt-1.5 text-muted">No password. We send you a 6-digit code.</p>
            </div>
            <label className="flex flex-col gap-1.5 text-sm font-semibold">WhatsApp number
              <span className="flex gap-2">
                <span className="flex h-[52px] items-center rounded-xl border border-line bg-cream px-3.5 font-semibold">+92</span>
                <input value={phone} onChange={(e) => setPhone(e.target.value.replace(/[^\d ]/g, "").slice(0, 12))} disabled={sent}
                  placeholder="300 1234567" inputMode="tel" autoComplete="tel-national"
                  className="h-[52px] min-w-0 flex-1 rounded-xl border border-line bg-white px-3.5 text-base outline-chilli disabled:bg-cream" />
              </span>
            </label>

            {!sent ? (
              <button disabled={!phoneOk || busy} className="h-[52px] rounded-xl bg-whatsapp text-base font-bold text-white disabled:bg-sand-2 disabled:text-faint">
                {busy ? "Sending…" : phoneOk ? "Send code" : "Enter your number"}
              </button>
            ) : (
              <div className="flex flex-col gap-3">
                <input aria-label="6-digit code" value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
                  inputMode="numeric" autoComplete="one-time-code" maxLength={6} placeholder="• • • • • •" autoFocus
                  className="h-[52px] rounded-xl border border-line text-center text-[26px] font-bold tracking-[14px] outline-chilli" />
                {error && <div className="text-center text-sm font-semibold text-chilli-dark" role="alert">{error}</div>}
                <div className="rounded-xl bg-[#FEF3C7] px-3 py-2 text-center text-xs text-[#92400E]">Testing mode: any 6 digits work until WhatsApp codes are connected.</div>
                <button disabled={code.length !== 6 || busy} className="h-[52px] rounded-xl bg-chilli text-base font-bold text-white disabled:bg-sand-2 disabled:text-faint">
                  {busy ? "Checking…" : code.length === 6 ? "Sign in →" : "Enter the 6-digit code"}
                </button>
                <button type="button" onClick={() => { setSent(false); setCode(""); }} className="text-[13px] text-muted">Wrong number? Change it</button>
                <Link href="/help" className="text-center text-[13px] font-bold text-chilli-dark">Lost access to this number?</Link>
              </div>
            )}
          </form>
        )}
      </main>
    </div>
  );
}

function RoleButton({ onClick, cls, iconBg, icon, title, sub }: { onClick: () => void; cls: string; iconBg: string; icon: React.ReactNode; title: string; sub: string }) {
  return (
    <button onClick={onClick} className={`lift flex min-h-[210px] flex-col justify-between rounded-[26px] p-7 text-left text-white ${cls}`}>
      <span className={`flex size-[52px] items-center justify-center rounded-2xl ${iconBg}`}>{icon}</span>
      <span><span className="display block text-[32px]">{title}</span><span className="mt-1 block text-[15px] opacity-90">{sub}</span></span>
    </button>
  );
}
