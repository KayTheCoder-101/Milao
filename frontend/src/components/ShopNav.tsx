"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "./Logo";
import { CartIcon } from "./icons";
import { useCart } from "@/lib/cart";
import { AccountMenu } from "./AccountMenu";

const links = [
  ["Creators", "/creators"],
  ["My orders", "/dashboard"],
] as const;

/** Top bar for the brand side: shop links and the cart button with a live count. */
export function ShopNav() {
  const path = usePathname();
  const { items, ready } = useCart();
  return (
    <nav className="sticky top-0 z-30 border-b border-line bg-cream/90 backdrop-blur" aria-label="Brand">
      <div className="mx-auto flex max-w-[1320px] items-center gap-3 px-4 py-3.5 sm:gap-6 sm:px-6">
        <Logo compact />
        <div className="flex flex-1 gap-1 text-[14px] font-semibold sm:gap-5 sm:text-[15px]">
          {links.map(([label, href]) => (
            <Link key={href} href={href} aria-current={path === href ? "page" : undefined}
              className={`flex h-10 items-center rounded-full px-2.5 whitespace-nowrap sm:px-0 ${path === href || (href !== "/creators" && path.startsWith(href)) ? "text-chilli-dark" : "hover:text-chilli-dark"}`}>{label}</Link>
          ))}
        </div>
        <Link href="/cart" className="flex h-11 flex-none items-center gap-2 rounded-full bg-ink pr-2 pl-3.5 text-[15px] font-bold text-white sm:pl-4">
          <CartIcon className="size-[18px]" /> <span className="hidden sm:inline">Cart</span>
          <span className="flex h-7 min-w-7 items-center justify-center rounded-full bg-chilli px-2 text-[13px]" aria-label={`${items.length} in cart`}>
            {ready ? items.length : 0}
          </span>
        </Link>
        <AccountMenu role="brand" links={[["Dashboard", "/dashboard"], ["Shop creators", "/creators"], ["Help", "/help"]]} />
      </div>
    </nav>
  );
}
