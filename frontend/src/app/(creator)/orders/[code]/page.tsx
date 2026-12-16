import type { Metadata } from "next";
import { Suspense } from "react";
import { CreatorOrderView } from "@/components/creator/CreatorOrderView";

export const metadata: Metadata = { title: "Order" };

export default function CreatorOrderPage({ params }: PageProps<"/orders/[code]">) {
  return (
    <Suspense fallback={<div className="min-h-[60vh]" />}>
      <CreatorOrderView code={params.then((p) => p.code)} />
    </Suspense>
  );
}
