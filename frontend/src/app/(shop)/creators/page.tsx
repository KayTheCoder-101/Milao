import type { Metadata } from "next";
import { CreatorStore } from "@/components/shop/CreatorStore";
import { listCreators } from "@/lib/api";

export const metadata: Metadata = { title: "Shop creators" };

export default async function CreatorsPage() {
  const creators = await listCreators();
  return <CreatorStore creators={creators} />;
}
