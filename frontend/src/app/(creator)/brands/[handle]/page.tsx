import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getBrand, listBrands } from "@/lib/api";
import { collabLabel } from "@/lib/brands";
import { compact } from "@/lib/pricing";
import { BrandPitch } from "@/components/creator/BrandPitch";
import { InstagramIcon } from "@/components/icons";

export async function generateStaticParams() {
  return (await listBrands()).map((b) => ({ handle: b.handle }));
}

export async function generateMetadata({ params }: PageProps<"/brands/[handle]">): Promise<Metadata> {
  const b = await getBrand((await params).handle);
  return { title: b ? b.name : "Brand not found" };
}

export default async function BrandPage({ params }: PageProps<"/brands/[handle]">) {
  const b = await getBrand((await params).handle);
  if (!b) notFound();
  const facts = [
    ["Collab type", collabLabel[b.collabType]],
    ["You get", b.gives],
    ["Min. followers", compact(b.minFollowers)],
    ["Collabs on Milao", String(b.pastCollabs)],
  ];
  return (
    <main className="mx-auto max-w-[1180px] px-5 pt-5 pb-20 sm:px-6">
      <nav className="mb-4 text-sm text-muted" aria-label="Breadcrumb"><Link href="/brands" className="font-semibold text-ink">Brands</Link> / {b.name}</nav>
      <header className={`relative overflow-hidden rounded-[30px] ${b.color} p-6 text-white sm:p-9`}>
        <span className="absolute -top-16 -right-16 size-[240px] rounded-full border-[36px] border-white/12" />
        <div className="relative flex flex-wrap items-end gap-5">
          <span className="display flex size-24 flex-none items-center justify-center rounded-[26px] border-4 border-white/30 bg-white/15 text-5xl">{b.mono}</span>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap gap-1.5 text-xs font-extrabold">
              <span className="rounded-full bg-green px-2.5 py-1">✓ Verified brand</span>
              {b.founding && <span className="rounded-full bg-gold px-2.5 py-1 text-ink">Founding Brand #{b.founding}</span>}
              <span className="rounded-full bg-ink/40 px-2.5 py-1">★ {b.rating.toFixed(1)} · {b.reviews} creator reviews</span>
            </div>
            <h1 className="display mt-2 text-[clamp(36px,5vw,60px)] leading-none">{b.name}</h1>
            <p className="mt-1.5 opacity-90">{b.category} · {b.city}</p>
          </div>
          <a href={`https://instagram.com/${b.handle}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-2xl bg-white py-2 pr-4 pl-2 font-bold text-ink">
            <span className="flex size-9 items-center justify-center rounded-xl bg-insta text-white"><InstagramIcon className="size-5" /></span>@{b.handle} ↗
          </a>
        </div>
      </header>
      <div className="mt-6 flex flex-wrap items-start gap-6">
        <div className="flex min-w-0 flex-[999_1_520px] flex-col gap-4">
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {facts.map(([l, v]) => <div key={l} className="rounded-[20px] border border-line bg-white p-4"><div className="text-xs font-bold text-muted">{l}</div><div className="mt-1 font-extrabold">{v}</div></div>)}
          </div>
          <section className="rounded-[24px] border border-line bg-white p-5 sm:p-6">
            <h2 className="mb-2 text-xl font-extrabold">About</h2>
            <p className="leading-relaxed text-muted-2">{b.about}</p>
            <h3 className="mt-4 mb-2 text-xs font-extrabold tracking-[1px] text-muted">LOOKING FOR</h3>
            <div className="flex flex-wrap gap-1.5">{b.lookingFor.map((x) => <span key={x} className="rounded-full bg-sand px-3 py-1.5 text-sm font-bold">{x}</span>)}</div>
          </section>
          <section className="rounded-[24px] bg-ink p-5 text-white sm:p-6">
            <h2 className="text-lg font-extrabold">How it works with {b.name}</h2>
            <ol className="mt-3 grid gap-2 text-sm text-stone sm:grid-cols-3">
              <li className="rounded-2xl bg-ink-2 p-3.5"><b className="block text-white">1. Pitch or get picked</b>Send a request, or they order you from the store.</li>
              <li className="rounded-2xl bg-ink-2 p-3.5"><b className="block text-white">2. Get the product</b>They pay Milao first and ship to you.</li>
              <li className="rounded-2xl bg-ink-2 p-3.5"><b className="block text-white">3. Post & get paid</b>Post within 7 days. Money comes once it&apos;s verified.</li>
            </ol>
          </section>
        </div>
        <aside className="w-full min-w-0 flex-[1_1_320px] lg:sticky lg:top-24"><BrandPitch brand={b} /></aside>
      </div>
    </main>
  );
}
