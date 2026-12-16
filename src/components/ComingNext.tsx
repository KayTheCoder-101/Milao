import Link from "next/link";
import { Logo } from "./Logo";

/** Temporary page for screens that exist in the design but aren't built yet. */
export function ComingNext({ title, note }: { title: string; note: string }) {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="mx-auto w-full max-w-[1200px] px-6 py-[18px]"><Logo /></header>
      <main className="flex flex-1 items-center justify-center px-6 pb-20">
        <div className="max-w-md text-center">
          <div className="text-[13px] font-extrabold tracking-[1.5px] text-chilli-dark">COMING NEXT</div>
          <h1 className="display mt-2 text-[44px] leading-none">{title}</h1>
          <p className="mt-3 text-muted">{note}</p>
          <Link href="/" className="mt-6 inline-block rounded-full bg-ink px-6 py-3.5 font-extrabold text-white">Back to home</Link>
        </div>
      </main>
    </div>
  );
}
