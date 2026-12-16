"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "../Logo";
import { AccountMenu } from "../AccountMenu";
import { useOrders } from "@/lib/orders";
import { useSession } from "@/lib/session";
import { useHydrated } from "@/lib/local-store";

/** Top bar for the creator side, with a count of new order requests. */
export function CreatorNav() {
  const path = usePathname();
  const hydrated = useHydrated();
  const session = useSession();
  const orders = useOrders();
  const fresh = hydrated && session?.role === "creator"
    ? orders.flatMap((o) => o.lines).filter((l) => l.handle === session.handle && (l.status === "requested" || l.status === "shipped")).length
    : 0;
  const links: [string, string, number][] = [["Brands", "/brands", 0], ["My orders", "/orders", fresh]];

  return (
    <nav className="sticky top-0 z-30 border-b border-line bg-cream/90 backdrop-blur" aria-label="Creator">
      <div className="mx-auto flex max-w-[1240px] items-center gap-2.5 px-4 py-3.5 sm:gap-6 sm:px-6">
        <Logo compact />
        <div className="flex flex-1 gap-1 text-[14px] font-semibold sm:gap-2 sm:text-[15px]">
          {links.map(([label, href, n]) => {
            const on = path === href || path.startsWith(href + "/");
            return (
              <Link key={href} href={href} aria-current={on ? "page" : undefined}
                className={`flex h-10 items-center gap-1.5 rounded-full px-3 whitespace-nowrap ${on ? "bg-ink text-white" : "hover:bg-sand"}`}>
                {label}
                {n > 0 && <span className="flex size-5 items-center justify-center rounded-full bg-chilli text-[11px] font-extrabold text-white">{n}</span>}
              </Link>
            );
          })}
        </div>
        <Link href="/notifications" aria-label="Notifications" className={`flex size-11 items-center justify-center rounded-full ${path === "/notifications" ? "bg-ink text-white" : "border border-line bg-white"}`}>
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8" /><path d="M10 20a2 2 0 0 0 4 0" /></svg>
        </Link>
        <AccountMenu role="creator" links={[["Edit my profile", "/profile"], ["My orders", "/orders"], ["Help", "/help"]]} />
      </div>
    </nav>
  );
}
