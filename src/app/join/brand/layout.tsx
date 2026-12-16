import type { Metadata } from "next";
import { BrandDraftProvider } from "./draft";

export const metadata: Metadata = { title: "Join as a brand" };

export default function BrandJoinLayout({ children }: { children: React.ReactNode }) {
  return <BrandDraftProvider>{children}</BrandDraftProvider>;
}
