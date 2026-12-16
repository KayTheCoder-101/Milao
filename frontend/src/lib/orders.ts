"use client";
// Orders, briefs and creator requests. Both the brand side and the creator side
// read the same store, so an order a brand places shows up for the creator.
// TODO (backend): orders, order_items and creator_requests tables in Supabase.

import { createLocalStore } from "./local-store";
import { FEES, RULES } from "./config";
import type { PackageId } from "./creators";

export type LineStatus =
  | "requested" // brand placed the order, waiting for the creator
  | "accepted" // creator said yes, brand ships the product
  | "declined" // creator said no, brand is refunded for this line
  | "shipped" // brand sent the product
  | "received" // creator got it, 7 days to post
  | "submitted" // creator sent the reel link
  | "verified" // Milao checked the reel
  | "paid"; // money released to the creator (or barter done)

export type Brief = {
  type: string;
  length: string;
  keyMessage: string;
  mustSay: string[];
  dos: string[];
  donts: string[];
  tags: string[];
  languages: string[];
  face: "yes" | "no" | "either";
  product: string;
  productValue: number;
  sizes: Record<string, string>;
  notes: Record<string, string>;
  from: string;
  to: string;
  draftApproval: boolean;
  usageRights: boolean;
  collabPost: boolean;
  refs: string[];
};

export type OrderLine = {
  handle: string;
  name: string;
  color: string;
  pkg: PackageId;
  pkgLabel: string;
  price: number;
  status: LineStatus;
  courier?: string;
  tracking?: string;
  receivedAt?: string;
  reelUrl?: string;
  paidAt?: string;
  rating?: number;
};

export type Order = {
  code: string;
  brandHandle: string;
  brandName: string;
  brandMono: string;
  brandColor: string;
  createdAt: string;
  brief: Brief;
  lines: OrderLine[];
  subtotal: number;
  fee: number;
  total: number;
  payment: { method: string; tid: string; screenshot: string } | null;
  paymentStatus: "not_needed" | "checking" | "confirmed";
};

export type CreatorRequest = { id: string; creatorHandle: string; brandHandle: string; message: string; createdAt: string };

export const STEP_ORDER: LineStatus[] = ["requested", "accepted", "shipped", "received", "submitted", "verified", "paid"];
export const STATUS_LABEL: Record<LineStatus, string> = {
  requested: "Waiting for creator",
  accepted: "Accepted · ship product",
  declined: "Declined · refunded",
  shipped: "Product on the way",
  received: "Creator got it · posting",
  submitted: "Reel submitted",
  verified: "Reel verified",
  paid: "Done · paid",
};
export const STATUS_TONE: Record<LineStatus, string> = {
  requested: "bg-[#FEF3C7] text-[#92400E]",
  accepted: "bg-[#DBEAFE] text-[#1E40AF]",
  declined: "bg-sand text-muted",
  shipped: "bg-[#EDE9FE] text-[#5B21B6]",
  received: "bg-[#FCE7F3] text-[#9D174D]",
  submitted: "bg-chilli-soft text-chilli-dark",
  verified: "bg-green-soft text-green-dark",
  paid: "bg-green text-white",
};

export const EMPTY_BRIEF: Brief = {
  type: "Unboxing", length: "30s", keyMessage: "", mustSay: [], dos: [], donts: [], tags: [],
  languages: ["Roman Urdu mix"], face: "yes", product: "", productValue: 0, sizes: {}, notes: {},
  from: "", to: "", draftApproval: true, usageRights: false, collabPost: true, refs: [],
};

const day = 86_400_000;
const ago = (d: number) => new Date(Date.now() - d * day).toISOString();

/** Example orders so both dashboards have something to show on first visit. */
function seedOrders(): Order[] {
  const noor = { brandHandle: "noorthreads.pk", brandName: "Noor Threads", brandMono: "N", brandColor: "bg-ink" };
  const shawlBrief: Brief = {
    ...EMPTY_BRIEF, type: "Unboxing", keyMessage: "Handwoven Swat shawls: warm, light and made by local artisans. Free delivery all over Pakistan this week.",
    mustSay: ["Use code NOOR10 for 10% off", "Order from the link in their bio"], dos: ["Show the shawl in daylight", "Say it's handwoven in Swat"],
    donts: ["Other clothing brands in frame", "Call it cheap"], tags: ["@noorthreads.pk", "#NoorThreads", "#WinterShawls"],
    product: "Swat handwoven shawl", productValue: 4500, sizes: { zaraglowss: "Beige · free size", ayeshacooks: "Maroon · free size", mahnoorstyles: "Black · free size", hinahomedecor: "Cushion set · grey" },
  };
  return [
    {
      ...noor, code: "ML-1042", createdAt: ago(5), brief: shawlBrief,
      lines: [
        { handle: "ayeshacooks", name: "Ayesha Cooks", color: "bg-chilli", pkg: "reel", pkgLabel: "1 Reel", price: 7500, status: "submitted", courier: "TCS", tracking: "7712 4409 18", receivedAt: ago(3), reelUrl: "https://instagram.com/reel/demo1" },
        { handle: "zaraglowss", name: "Zara Glows", color: "bg-purple", pkg: "reel", pkgLabel: "1 Reel", price: 2000, status: "received", courier: "TCS", tracking: "7712 4409 21", receivedAt: ago(1) },
        { handle: "hinahomedecor", name: "Hina Home Decor", color: "bg-[#B7791F]", pkg: "barter", pkgLabel: "Barter", price: 0, status: "shipped", courier: "Leopards", tracking: "LE 88213 04" },
        { handle: "mahnoorstyles", name: "Mahnoor Styles", color: "bg-[#B8321C]", pkg: "reel", pkgLabel: "1 Reel", price: 30000, status: "accepted" },
      ],
      subtotal: 39500, fee: 1580, total: 41080, payment: { method: "JazzCash", tid: "43918276541", screenshot: "jazzcash.png" }, paymentStatus: "confirmed",
    },
    {
      ...noor, code: "ML-1031", createdAt: ago(21), brief: { ...shawlBrief, product: "Winter kurta", productValue: 3500 },
      lines: [{ handle: "sanastudies", name: "Sana Studies", color: "bg-[#0F766E]", pkg: "reel", pkgLabel: "1 Reel", price: 3000, status: "paid", receivedAt: ago(17), reelUrl: "https://instagram.com/reel/demo2", paidAt: ago(14), rating: 5 }],
      subtotal: 3000, fee: 120, total: 3120, payment: { method: "Easypaisa", tid: "88120934", screenshot: "ep.png" }, paymentStatus: "confirmed",
    },
    {
      brandHandle: "saffronskin", brandName: "Saffron Skin", brandMono: "S", brandColor: "bg-chilli", code: "ML-1047", createdAt: ago(0.2),
      brief: { ...EMPTY_BRIEF, type: "Review", length: "30s", keyMessage: "Vitamin C serum that suits oily skin and our heat.", mustSay: ["Dermatologist tested"], dos: ["Show before and after in daylight"], donts: ["Mention other brands"], tags: ["@saffronskin", "#GlowWithSaffron"], product: "Vitamin C serum 30ml", productValue: 2200 },
      lines: [{ handle: "zaraglowss", name: "Zara Glows", color: "bg-purple", pkg: "barter", pkgLabel: "Barter", price: 0, status: "requested" }],
      subtotal: 0, fee: 0, total: 0, payment: null, paymentStatus: "not_needed",
    },
    {
      brandHandle: "crunchbox.pk", brandName: "Crunch Box", brandMono: "C", brandColor: "bg-[#B7791F]", code: "ML-1019", createdAt: ago(34),
      brief: { ...EMPTY_BRIEF, type: "Unboxing", keyMessage: "A month of snacks delivered to your door.", product: "Snack box", productValue: 2500 },
      lines: [{ handle: "zaraglowss", name: "Zara Glows", color: "bg-purple", pkg: "reel", pkgLabel: "1 Reel", price: 2000, status: "paid", receivedAt: ago(30), reelUrl: "https://instagram.com/reel/demo3", paidAt: ago(27), rating: 5 }],
      subtotal: 2000, fee: 80, total: 2080, payment: { method: "JazzCash", tid: "55102938", screenshot: "jc.png" }, paymentStatus: "confirmed",
    },
  ];
}

export const ordersStore = createLocalStore<Order[]>("milao-orders", [], seedOrders);
export const requestsStore = createLocalStore<CreatorRequest[]>("milao-requests", []);
export const briefDraftStore = createLocalStore<Brief>("milao-brief-draft", EMPTY_BRIEF);

export const useOrders = ordersStore.use;
export const useRequests = requestsStore.use;

export const feeOn = (subtotal: number) => Math.round((subtotal * FEES.platformPercent) / 100);

export function nextOrderCode() {
  const max = ordersStore.get().reduce((m, o) => Math.max(m, Number(o.code.split("-")[1]) || 0), 1000);
  return `ML-${max + 1}`;
}

export function placeOrder(o: Omit<Order, "code" | "createdAt">): Order {
  const order: Order = { ...o, code: nextOrderCode(), createdAt: new Date().toISOString() };
  ordersStore.set((xs) => [order, ...xs]);
  return order;
}

/** Change one creator's line on an order. */
export function updateLine(code: string, handle: string, patch: Partial<OrderLine>) {
  ordersStore.set((xs) => xs.map((o) => (o.code !== code ? o : { ...o, lines: o.lines.map((l) => (l.handle === handle ? { ...l, ...patch } : l)) })));
}

export function dueDate(line: OrderLine) {
  if (!line.receivedAt) return null;
  return new Date(new Date(line.receivedAt).getTime() + RULES.postWithinDays * day);
}

export function daysLeft(line: OrderLine) {
  const due = dueDate(line);
  return due ? Math.max(0, Math.ceil((due.getTime() - Date.now()) / day)) : null;
}

/** Creator → brand pitches. Max RULES.creatorRequestsPerDay per 24 hours. */
export function requestsLeftToday(all: CreatorRequest[], creatorHandle: string) {
  const since = Date.now() - day;
  const used = all.filter((r) => r.creatorHandle === creatorHandle && new Date(r.createdAt).getTime() > since).length;
  return Math.max(0, RULES.creatorRequestsPerDay - used);
}

export function sendRequest(creatorHandle: string, brandHandle: string, message: string) {
  requestsStore.set((xs) => [...xs, { id: crypto.randomUUID(), creatorHandle, brandHandle, message, createdAt: new Date().toISOString() }]);
}

export const shortDate = (iso: string | Date) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short" });

export const timeAgo = (iso: string) => {
  const m = Math.round((Date.now() - new Date(iso).getTime()) / 60000);
  if (m < 1) return "just now";
  if (m < 60) return `${m} min ago`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h} hr${h > 1 ? "s" : ""} ago`;
  const d = Math.round(h / 24);
  return `${d} day${d > 1 ? "s" : ""} ago`;
};
