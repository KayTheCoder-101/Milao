import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCreator, listCreators } from "@/lib/api";
import { creatorInitials, totalFollowers } from "@/lib/creators";
import { compact } from "@/lib/pricing";
import { PriceCard } from "@/components/shop/PriceCard";
import { InstagramIcon, PlayIcon, TikTokIcon } from "@/components/icons";

export async function generateStaticParams() {
  return (await listCreators()).map((c) => ({ handle: c.handle }));
}

export async function generateMetadata({ params }: PageProps<"/creators/[handle]">): Promise<Metadata> {
  const c = await getCreator((await params).handle);
  return { title: c ? `${c.name} (@${c.handle})` : "Creator not found" };
}

export default async function CreatorProfilePage({ params }: PageProps<"/creators/[handle]">) {
  const c = await getCreator((await params).handle);
  if (!c) notFound();

  const platforms = [
    { n: c.ig, label: "Instagram", href: `https://instagram.com/${c.handle}`, cls: "bg-insta", icon: <InstagramIcon className="size-6" /> },
    { n: c.tt, label: "TikTok", href: `https://tiktok.com/@${c.handle}`, cls: "bg-ink", icon: <TikTokIcon className="size-6" /> },
    { n: c.fb, label: "Facebook", href: `https://facebook.com/${c.handle}`, cls: "bg-fb", icon: <span className="text-sm font-extrabold">FB</span> },
  ].filter((p) => p.n > 0);
  const stats = [
    ["Total followers", compact(totalFollowers(c)), `across ${platforms.length} ${platforms.length === 1 ? "platform" : "platforms"}`],
    ["Monthly reach", compact(c.reach), "people / month"],
    ["Engagement", `${c.engagement.toFixed(1)}%`, c.engagement >= 5 ? "above average" : "average"],
    ["Collabs done", String(c.collabsDone), "on Milao"],
  ];

  return (
    <main className="mx-auto max-w-[1240px] px-5 pt-5 pb-28 sm:px-6 lg:pb-20">
      <nav className="mb-4 text-sm text-muted" aria-label="Breadcrumb">
        <Link href="/creators" className="font-semibold text-ink hover:text-chilli-dark">Creators</Link> / {c.name}
      </nav>

      {/* HERO */}
      <header className={`relative overflow-hidden rounded-[30px] ${c.color} p-6 text-white sm:p-9`}>
        <span className="absolute -top-16 -right-16 size-[260px] rounded-full border-[40px] border-white/12" />
        <span className="absolute -bottom-20 left-1/3 size-[200px] rounded-full bg-white/8" />
        <div className="relative flex flex-wrap items-end gap-5">
          <span className="display flex size-24 flex-none items-center justify-center rounded-[26px] border-4 border-white/30 bg-white/15 text-5xl sm:size-28">{creatorInitials(c.name)}</span>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap gap-1.5 text-xs font-extrabold">
              <span className="rounded-full bg-green px-2.5 py-1">✓ Verified</span>
              {c.founding && <span className="rounded-full bg-gold px-2.5 py-1 text-ink">Founding Creator #{c.founding}</span>}
              {c.premium && <span className="rounded-full bg-purple px-2.5 py-1">PREMIUM</span>}
              <span className="rounded-full bg-ink/40 px-2.5 py-1">★ {c.rating.toFixed(1)} · {c.reviewsCount} brand reviews</span>
            </div>
            <h1 className="display mt-2 text-[clamp(36px,5vw,60px)] leading-none">{c.name}</h1>
            <p className="mt-1.5 text-[15px] opacity-90">@{c.handle} · {c.city} · {c.languages.join(", ")} · {c.niche}</p>
          </div>
        </div>
        <div className="relative mt-6 flex flex-wrap gap-2">
          {platforms.map((p) => (
            <a key={p.label} href={p.href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 rounded-2xl bg-white py-2 pr-4 pl-2 text-ink">
              <span className={`flex size-10 items-center justify-center rounded-xl text-white ${p.cls}`}>{p.icon}</span>
              <span><span className="block text-lg leading-tight font-extrabold">{compact(p.n)}</span><span className="block text-xs text-muted">{p.label} ↗</span></span>
            </a>
          ))}
        </div>
      </header>

      <div className="mt-6 flex flex-wrap items-start gap-6">
        <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-5">
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {stats.map(([label, value, sub]) => (
              <div key={label} className="rounded-[20px] border border-line bg-white p-4">
                <div className="text-xs font-bold text-muted">{label}</div>
                <div className="display mt-1 text-[30px]">{value}</div>
                <div className="text-xs text-green-dark">{sub}</div>
              </div>
            ))}
          </div>

          <Section title="About"><p className="text-[16px] leading-relaxed text-muted-2">{c.about}</p></Section>

          <Section title="Audience" note="From Instagram insights · checked by Milao">
            <div className="mb-1.5 flex justify-between text-sm font-bold"><span>Women {c.audience.women}%</span><span>Men {100 - c.audience.women}%</span></div>
            <div className="flex h-3 overflow-hidden rounded-full bg-[#2563EB]" aria-hidden="true">
              <span className="bg-chilli" style={{ width: `${c.audience.women}%` }} />
            </div>
            <div className="mt-5 grid gap-6 sm:grid-cols-2">
              <Bars label="TOP CITIES" rows={c.audience.cities} />
              <Bars label="AGE" rows={c.audience.ages} />
            </div>
          </Section>

          <Section title="Best reels">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {c.reels.map((r) => (
                <a key={r.title} href={`https://instagram.com/${c.handle}`} target="_blank" rel="noopener noreferrer"
                  className={`relative flex aspect-[9/14] flex-col justify-between overflow-hidden rounded-2xl p-3 text-white ${r.color}`}>
                  <span className="flex size-8 items-center justify-center rounded-full bg-white/25"><PlayIcon /></span>
                  <span><span className="block text-sm leading-tight font-extrabold">{r.title}</span><span className="block text-xs opacity-85">{compact(r.views)} views</span></span>
                </a>
              ))}
            </div>
          </Section>

          <Section title="What brands say">
            <div className="flex flex-col gap-3">
              {c.reviews.map((r) => (
                <figure key={r.brand} className="flex gap-3 rounded-2xl bg-cream p-4">
                  <span className={`flex size-11 flex-none items-center justify-center rounded-xl font-extrabold text-white ${r.color}`}>{r.mono}</span>
                  <div>
                    <div className="text-sm tracking-[2px] text-[#B45309]" aria-label="5 stars">★★★★★</div>
                    <blockquote className="mt-1 leading-normal">{r.text}</blockquote>
                    <figcaption className="mt-1 text-[13px] font-bold text-muted">{r.brand} · {r.kind}</figcaption>
                  </div>
                </figure>
              ))}
            </div>
          </Section>
        </div>

        <aside className="w-full min-w-0 flex-[1_1_320px] lg:sticky lg:top-24">
          <PriceCard c={c} />
        </aside>
      </div>
    </main>
  );
}

function Section({ title, note, children }: { title: string; note?: string; children: React.ReactNode }) {
  return (
    <section className="rounded-[24px] border border-line bg-white p-5 sm:p-6">
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-xl font-extrabold">{title}</h2>
        {note && <span className="text-xs text-muted">{note}</span>}
      </div>
      {children}
    </section>
  );
}

function Bars({ label, rows }: { label: string; rows: [string, number][] }) {
  return (
    <div>
      <div className="mb-2 text-xs font-extrabold tracking-[1px] text-muted">{label}</div>
      <div className="flex flex-col gap-2">
        {rows.map(([name, pct]) => (
          <div key={name} className="flex items-center gap-3 text-sm">
            <span className="w-20 flex-none">{name}</span>
            <span className="h-2 flex-1 overflow-hidden rounded-full bg-sand"><span className="block h-full rounded-full bg-ink" style={{ width: `${pct}%` }} /></span>
            <b className="w-10 text-right">{pct}%</b>
          </div>
        ))}
      </div>
    </div>
  );
}
