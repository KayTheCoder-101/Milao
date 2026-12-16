import type { Metadata } from "next";
import { ComingNext } from "@/components/ComingNext";

export const metadata: Metadata = { title: "My orders" };

export default function Page() {
  return <ComingNext title="My orders" note="Creators will track every order here, from request to payout." />;
}
