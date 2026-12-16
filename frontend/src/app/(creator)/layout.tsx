import { Suspense } from "react";
import { CreatorNav } from "@/components/creator/CreatorNav";

/** Creator-side pages share the creator top bar. */
export default function CreatorLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {/* Nav reads the URL, so it streams in after the page shell. */}
      <Suspense fallback={<div className="h-[73px] border-b border-line" />}>
        <CreatorNav />
      </Suspense>
      <div className="flex-1">{children}</div>
    </>
  );
}
