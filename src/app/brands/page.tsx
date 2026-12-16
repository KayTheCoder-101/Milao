import type { Metadata } from "next";
import { ComingNext } from "@/components/ComingNext";

export const metadata: Metadata = { title: "Browse brands" };

export default function Page() {
  return <ComingNext title="Browse brands" note="The list of brands creators can send requests to is coming soon." />;
}
