import type { Metadata } from "next";
import { ComingNext } from "@/components/ComingNext";

export const metadata: Metadata = { title: "Shop creators" };

export default function Page() {
  return <ComingNext title="Shop creators" note="The creator store with filters, profiles and the cart is the next part being built." />;
}
