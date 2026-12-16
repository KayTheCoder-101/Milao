import type { Metadata } from "next";
import { Suspense } from "react";
import { OrderPlaced } from "@/components/shop/OrderPlaced";

export const metadata: Metadata = { title: "Order placed" };

export default function OrderPlacedPage({ params }: PageProps<"/checkout/done/[code]">) {
  return (
    <Suspense fallback={<div className="min-h-[60vh]" />}>
      <OrderPlaced code={params.then((p) => p.code)} />
    </Suspense>
  );
}
