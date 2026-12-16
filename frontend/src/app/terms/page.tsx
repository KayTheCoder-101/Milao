import type { Metadata } from "next";
import { ComingNext } from "@/components/ComingNext";

export const metadata: Metadata = { title: "Terms & Policy" };

export default function Page() {
  return <ComingNext title="Terms & Policy" note="The full terms will be published here before launch." />;
}
