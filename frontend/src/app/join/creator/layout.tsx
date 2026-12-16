import type { Metadata } from "next";
import { CreatorDraftProvider } from "./draft";

export const metadata: Metadata = { title: "Join as a creator" };

export default function CreatorJoinLayout({ children }: { children: React.ReactNode }) {
  return <CreatorDraftProvider>{children}</CreatorDraftProvider>;
}
