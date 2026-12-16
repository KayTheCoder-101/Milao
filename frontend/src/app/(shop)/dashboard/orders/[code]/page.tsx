import type { Metadata } from "next";
import { Suspense } from "react";
import { BrandOrderView } from "@/components/shop/BrandOrderView";

export const metadata: Metadata = { title: "Order" };

export default function BrandOrderPage({ params }: PageProps<"/dashboard/orders/[code]">) {
  return (
    <Suspense fallback={<div className="min-h-[60vh]" />}>
      <BrandOrderView code={params.then((p) => p.code)} />
    </Suspense>
  );
}
