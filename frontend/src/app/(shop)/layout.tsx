import { Suspense } from "react";
import { ShopNav } from "@/components/ShopNav";

/** Brand-side pages (store, profiles, cart) share the shop top bar. */
export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {/* Nav reads the URL, so it streams in after the page shell. */}
      <Suspense fallback={<div className="h-[73px] border-b border-line" />}>
        <ShopNav />
      </Suspense>
      <div className="flex-1">{children}</div>
    </>
  );
}
