import type { Metadata } from "next";
import { Checkout } from "@/components/shop/Checkout";
import { listCreators } from "@/lib/api";

export const metadata: Metadata = { title: "Checkout" };

export default async function CheckoutPage() {
  return <Checkout creators={await listCreators()} />;
}
