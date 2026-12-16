import Link from "next/link";

/** Shown when a page needs someone signed in on a particular side. */
export function NeedsAccount({ role }: { role: "creator" | "brand" }) {
  const brand = role === "brand";
  return (
    <main className="mx-auto flex max-w-md flex-col items-center px-6 py-20 text-center">
      <div className="text-[13px] font-extrabold tracking-[1.5px] text-chilli-dark">{brand ? "FOR BRANDS" : "FOR CREATORS"}</div>
      <h1 className="display mt-2 text-[40px] leading-none">Sign in to continue</h1>
      <p className="mt-3 text-muted">This page is for {brand ? "brands" : "creators"}. Sign in with WhatsApp, or join in two minutes.</p>
      <div className="mt-6 flex flex-wrap justify-center gap-2.5">
        <Link href={`/login?as=${role}`} className="rounded-full bg-ink px-6 py-3.5 font-extrabold text-white">Sign in</Link>
        <Link href={brand ? "/join/brand" : "/join/creator"} className="rounded-full bg-chilli px-6 py-3.5 font-extrabold text-white">Join as {brand ? "Brand" : "Creator"}</Link>
      </div>
    </main>
  );
}
