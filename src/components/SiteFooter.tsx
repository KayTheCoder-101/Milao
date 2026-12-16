import Link from "next/link";
import { Wordmark } from "./Logo";

const cols = [
  { title: "Creators", links: [["Join as creator", "/join/creator"], ["Browse brands", "/brands"], ["My orders", "/orders"]] },
  { title: "Brands", links: [["Join free", "/join/brand"], ["Shop creators", "/creators"], ["Dashboard", "/dashboard"]] },
  { title: "Milao", links: [["Help & FAQ", "/help"], ["Terms & Policy", "/terms"], ["Sign in", "/login"]] },
];

export function SiteFooter() {
  return (
    <footer className="bg-ink text-stone">
      <div className="mx-auto flex max-w-[1280px] flex-wrap justify-between gap-8 px-6 py-10">
        <div className="flex max-w-[320px] flex-col gap-2.5">
          <Wordmark light className="text-2xl" />
          <span className="text-sm leading-relaxed">Pakistan&apos;s creator marketplace. Made in Lahore.</span>
        </div>
        <div className="flex flex-wrap gap-12 text-sm">
          {cols.map((c) => (
            <nav key={c.title} className="flex flex-col gap-2.5" aria-label={c.title}>
              <b className="text-white">{c.title}</b>
              {c.links.map(([label, href]) => (
                <Link key={href} href={href} className="hover:text-white">{label}</Link>
              ))}
            </nav>
          ))}
        </div>
      </div>
    </footer>
  );
}
