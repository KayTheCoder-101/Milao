import Link from "next/link";
import { Logo } from "../Logo";
import { UserIcon } from "../icons";
import { FEES } from "@/lib/config";

const links = [
  ["Creators", "#top-creators"], ["How it works", "#how"], ["Safe payments", "#safe"], ["Prices", "#prices"], ["FAQ", "#faq"],
];

export function HomeNav() {
  return (
    <>
      <div className="hidden bg-ink px-4 py-[9px] text-center text-[13px] font-semibold text-cream sm:block">
        Creators: Rs {FEES.creatorListing} one-time · Brands: free · Every payment held safely by Milao until the reel is verified
      </div>
      <nav className="mx-auto flex max-w-[1280px] flex-wrap items-center gap-[22px] px-4 py-3.5 sm:px-6 sm:py-[18px]" aria-label="Main">
        <Logo size="lg" />
        <div className="hidden flex-1 flex-wrap gap-[22px] text-[15px] font-semibold md:flex">
          {links.map(([l, h]) => <a key={h} href={h} className="hover:text-chilli-dark">{l}</a>)}
        </div>
        <Link href="/login" className="ml-auto flex items-center gap-2 rounded-full bg-ink px-[22px] py-3 text-[15px] font-bold text-white md:ml-0">
          <UserIcon className="size-4" /> Sign in
        </Link>
      </nav>
    </>
  );
}
