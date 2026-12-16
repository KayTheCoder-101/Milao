import type { Metadata } from "next";
import { BriefForm } from "@/components/shop/BriefForm";
import { listCreators } from "@/lib/api";

export const metadata: Metadata = { title: "Campaign brief" };

export default async function BriefPage() {
  return <BriefForm creators={await listCreators()} />;
}
