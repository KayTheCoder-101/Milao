import type { Metadata } from "next";
import { CartView } from "@/components/shop/CartView";
import { listCreators } from "@/lib/api";

export const metadata: Metadata = { title: "Your cart" };

export default async function CartPage() {
  const creators = await listCreators();
  return <CartView creators={creators} />;
}
