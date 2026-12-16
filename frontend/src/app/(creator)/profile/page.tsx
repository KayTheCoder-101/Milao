import type { Metadata } from "next";
import { ProfileEditor } from "@/components/creator/ProfileEditor";
import { listCreators } from "@/lib/api";

export const metadata: Metadata = { title: "Edit profile" };

export default async function ProfilePage() {
  return <ProfileEditor creators={await listCreators()} />;
}
