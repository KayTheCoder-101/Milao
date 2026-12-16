"use client";
import { createDraft } from "@/lib/use-draft";

export type BrandDraft = {
  contactName: string;
  whatsapp: string;
  brandName: string;
  instagram: string;
  category: string;
  collabType: "barter" | "paid" | "both";
  verifyCode: string;
};

export const BRAND_CATEGORIES = ["Clothing", "Skincare & Beauty", "Perfume", "Jewellery", "Food & Snacks", "Gadgets & Tech", "Home & Decor", "Other"];

export const COLLAB_TYPES = [
  { id: "barter", label: "Free products", sub: "Send products, get content" },
  { id: "paid", label: "Paid", sub: "Pay creators per reel" },
  { id: "both", label: "Both", sub: "Products or cash, case by case" },
] as const;

export const BRAND_STEPS = ["Brand details", "Verify & done"];

export const { Provider: BrandDraftProvider, useDraft: useBrandDraft } = createDraft<BrandDraft>("milao-brand-signup", {
  contactName: "", whatsapp: "", brandName: "", instagram: "", category: "", collabType: "both", verifyCode: "",
});
