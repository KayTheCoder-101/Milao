import type { Metadata } from "next";
import { ComingNext } from "@/components/ComingNext";

export const metadata: Metadata = { title: "Brand dashboard" };

export default function Page() {
  return <ComingNext title="Brand dashboard" note="Brands will see their orders, spend and creators here." />;
}
