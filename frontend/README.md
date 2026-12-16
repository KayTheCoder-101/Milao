# Milao — website

Pakistan's creator marketplace. Brands shop verified creators like a store; Milao holds the payment until the reel is verified.

Built with **Next.js 16 (App Router) + TypeScript + Tailwind CSS 4**. Ready to deploy on Vercel.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (run before pushing)
npm run lint
```

## What's built

Everything below works end to end in the browser. Data is saved in the browser (localStorage) until the backend is connected, so both sides can be tested on one computer: place an order as a brand, sign out, sign in as a creator, and it's there.

**Public:** home (`/`), sign in (`/login`, `/login?as=creator`, `/login?as=brand`), help (`/help`), terms (`/terms`).
Testing mode: any 6-digit code signs you in. Unknown numbers get the demo account (creator: Zara Glows, brand: Noor Threads).

**Creator signup:** `/join/creator` → `/verify` → `/pay` → `/done` (signs you in).
**Brand signup:** `/join/brand` → `/verify` (signs you in).

**Brand side:** shop creators (`/creators`), creator profile (`/creators/[handle]`), cart (`/cart`), brief (`/brief`), checkout (`/checkout`), order placed (`/checkout/done/[code]`), dashboard (`/dashboard`), order tracker (`/dashboard/orders/[code]`: add tracking, see each creator's progress, rate).

**Creator side:** brands (`/brands`, pitch up to 5 a day), brand page (`/brands/[handle]`), my orders (`/orders`: accept/decline), order (`/orders/[code]`: received, 7-day countdown, submit reel link, payout), edit profile (`/profile`), notifications (`/notifications`).

Buttons marked **"Demo: …"** stand in for the Milao admin team (confirm payment, verify reel) until the admin panel is built.

## Where things live

```
src/
  app/                 pages (one folder per route)
    join/creator/      creator signup steps + draft.tsx (shared form state)
    join/brand/        brand signup steps + draft.tsx
  components/          Logo, icons, buttons/fields (ui.tsx), StepHeader, footer
    home/              home page pieces (nav, carousel, slider, FAQ...)
  lib/
    config.ts          fees, rules, Instagram handle, wallet numbers  ← business rules
    pricing.ts         follower tiers and price options
    api.ts             backend calls for signup, creators, brands     ← backend starts here
    orders.ts          orders, briefs, requests (saved in browser)    ← and here
    session.ts         who is signed in (saved in browser)            ← and here
    demo-data.ts       sample creators/brands/reviews for the home page
```

Brand colours and fonts are Tailwind tokens in `src/app/globals.css` (`bg-chilli`, `text-ink`, `bg-cream`, `display` for the headline font).

## Backend to-do (lib/api.ts)

Each function in `src/lib/api.ts` returns fake data after a short wait. Replace the body, keep the inputs and outputs the same, and the pages keep working.

1. `sendLoginCode` / `verifyLoginCode`: WhatsApp OTP provider, then a session (Supabase Auth with phone works).
2. `lookupInstagram`: read follower count, posts and engagement. Must run on the server (route handler), never in the browser.
3. `submitCreatorSignup`: save the creator in Supabase and upload the payment screenshot to Supabase Storage. Status starts as "pending".
4. `submitBrandSignup`: save the brand and return its founding number.
5. Admin side: match the Instagram DM code (`ML-1234` creators, `MLB-1234` brands) and the TID, then mark the account live.

## Before launch

- [ ] Real JazzCash / Easypaisa numbers in `lib/config.ts` (the current ones are placeholders).
- [ ] Remove or replace everything in `lib/demo-data.ts`. The home page counters, live feed, top creators and reviews are samples, and must not go live as if they were real.
- [ ] Grab the @milao Instagram account (or change `SITE.instagram`).
- [ ] Decide the creator fee: Rs 50 for everyone, or free for the first 50 creators (`FEES` in `lib/config.ts`).
- [ ] Write the real Terms page.
