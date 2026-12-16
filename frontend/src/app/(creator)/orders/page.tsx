import type { Metadata } from "next";
import { CreatorOrders } from "@/components/creator/CreatorOrders";

export const metadata: Metadata = { title: "My orders" };

export default function OrdersPage() {
  return <CreatorOrders />;
}
