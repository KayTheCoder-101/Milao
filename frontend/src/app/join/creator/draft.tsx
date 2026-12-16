"use client";
import { createDraft } from "@/lib/use-draft";

export type CreatorDraft = {
  name: string;
  instagram: string;
  tiktok: string;
  facebook: string;
  niches: string[];
  followers: number | null;
  posts: number | null;
  engagement: number | null;
  price: number | null;
  storyAddon: boolean;
  bundle: boolean;
  barter: boolean;
  verifyCode: string;
  dmSent: boolean;
  whatsapp: string;
  email: string;
  paidVia: string;
  tid: string;
  screenshotName: string;
  agreed: boolean;
};

export const NICHES = ["Fashion", "Beauty", "Skincare", "Food", "Tech", "Fitness", "Travel", "Comedy", "Lifestyle", "Education", "Parenting", "Cars & Bikes"];

export const CREATOR_STEPS = ["Profile", "Verify", "Contact & pay", "Done"];

export const { Provider: CreatorDraftProvider, useDraft: useCreatorDraft } = createDraft<CreatorDraft>("milao-creator-signup", {
  name: "", instagram: "", tiktok: "", facebook: "", niches: [],
  followers: null, posts: null, engagement: null, price: null,
  storyAddon: true, bundle: false, barter: true,
  verifyCode: "", dmSent: false,
  whatsapp: "", email: "", paidVia: "jazzcash", tid: "", screenshotName: "", agreed: false,
});

export const initials = (name: string) =>
  name.trim().split(/\s+/).filter(Boolean).map((w) => w[0]).join("").slice(0, 2).toUpperCase() || "?";
