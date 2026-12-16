"use client";
import { createLocalStore } from "./local-store";

/**
 * Who is signed in. Saved in the browser for now.
 * TODO (backend): replace with Supabase Auth (phone OTP over WhatsApp).
 */
export type Session = {
  role: "creator" | "brand";
  name: string; // creator name or brand name
  handle: string; // Instagram handle without @
  phone?: string;
};

export const sessionStore = createLocalStore<Session | null>("milao-session", null);

export const useSession = sessionStore.use;
export const signIn = (s: Session) => sessionStore.set(s);
export const signOut = () => sessionStore.set(null);

/** Demo accounts used when someone signs in with a number we don't know yet. */
export const DEMO_ACCOUNTS: Record<Session["role"], Session> = {
  creator: { role: "creator", name: "Zara Glows", handle: "zaraglowss" },
  brand: { role: "brand", name: "Noor Threads", handle: "noorthreads.pk" },
};

/** Accounts created through signup, looked up by WhatsApp number at sign-in. */
export const accountsStore = createLocalStore<Record<string, Session>>("milao-accounts", {});
export const phoneKey = (phone: string) => phone.replace(/\D/g, "").replace(/^0/, "").slice(-10);

/** Remember a new account and sign it in. */
export function registerAndSignIn(s: Session) {
  if (s.phone) accountsStore.set((all) => ({ ...all, [`${s.role}:${phoneKey(s.phone!)}`]: s }));
  signIn(s);
}

/** Find the account for this number, or fall back to the demo account for that side. */
export function accountFor(role: Session["role"], phone: string): Session {
  return accountsStore.get()[`${role}:${phoneKey(phone)}`] ?? { ...DEMO_ACCOUNTS[role], phone };
}
