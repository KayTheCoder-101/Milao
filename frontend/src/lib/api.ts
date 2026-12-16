// Every call the frontend makes to the backend lives here.
// Right now each one is a fake that waits a moment and returns sample data,
// so the screens work end to end. Backend: swap each body for a Supabase call
// (or a /api route) and keep the same input and output shapes.

import { SAMPLE_CREATORS, type Creator } from "./creators";
import { SAMPLE_BRANDS, type Brand } from "./brands";

const wait = (ms = 500) => new Promise((r) => setTimeout(r, ms));

export type Role = "creator" | "brand";

export type InstagramStats = {
  handle: string;
  followers: number;
  posts: number;
  engagement: number; // percent
};

export type CreatorSignup = {
  name: string;
  instagram: string;
  tiktok?: string;
  facebook?: string;
  niches: string[];
  followers: number;
  price: number; // Rs per reel, 0 = barter only
  storyAddon: boolean;
  bundle: boolean;
  barter: boolean;
  verifyCode: string;
  whatsapp: string;
  email: string;
  paidVia: string;
  tid: string;
  screenshot?: File | null;
};

export type BrandSignup = {
  contactName: string;
  whatsapp: string;
  brandName: string;
  instagram: string;
  category: string;
  collabType: "barter" | "paid" | "both";
  verifyCode: string;
};

/** Login step 1: send a 6-digit code to WhatsApp. TODO: WhatsApp OTP provider. */
export async function sendLoginCode(_role: Role, _phone: string) {
  await wait();
  return { ok: true as const };
}

/** Login step 2: check the code. TODO: verify with the OTP provider, then create a session. */
export async function verifyLoginCode(_role: Role, _phone: string, code: string) {
  await wait();
  return { ok: /^\d{6}$/.test(code) };
}

/** Read public numbers for an Instagram account. TODO: real lookup on the server. */
export async function lookupInstagram(handle: string): Promise<InstagramStats> {
  await wait(700);
  // Sample numbers so the flow can be tried. Same handle always gives the same numbers.
  const seed = [...handle].reduce((a, c) => a + c.charCodeAt(0), 0);
  return { handle, followers: 3000 + ((seed * 977) % 60000), posts: 80 + (seed % 400), engagement: 3 + (seed % 60) / 10 };
}

/** Code shown in the Instagram DM so the team can match it to the signup. */
export function makeVerifyCode(prefix: "ML" | "MLB") {
  return `${prefix}-${Math.floor(1000 + Math.random() * 9000)}`;
}

/** Save a new creator. TODO: insert into Supabase and upload the screenshot to storage. */
export async function submitCreatorSignup(data: CreatorSignup) {
  await wait(800);
  return { ok: true as const, id: `creator_${data.instagram}` };
}

/** Save a new brand. TODO: insert into Supabase. */
export async function submitBrandSignup(data: BrandSignup) {
  await wait(800);
  return { ok: true as const, id: `brand_${data.instagram}`, foundingNumber: 7 };
}

// ───────────── Creators store ─────────────


/** All live creators a brand can shop. TODO: select from Supabase where status = 'live'. */
export async function listCreators(): Promise<Creator[]> {
  return SAMPLE_CREATORS;
}

/** One creator by Instagram handle, or null. TODO: select from Supabase. */
export async function getCreator(handle: string): Promise<Creator | null> {
  return SAMPLE_CREATORS.find((c) => c.handle === handle.toLowerCase()) ?? null;
}

// ───────────── Brands (creator side) ─────────────


/** Verified brands creators can browse. TODO: select from Supabase where status = 'live'. */
export async function listBrands(): Promise<Brand[]> {
  return SAMPLE_BRANDS;
}

/** One brand by Instagram handle. TODO: select from Supabase. */
export async function getBrand(handle: string): Promise<Brand | null> {
  return SAMPLE_BRANDS.find((b) => b.handle === decodeURIComponent(handle).toLowerCase()) ?? null;
}
