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

| Page | Route | Status |
|---|---|---|
| Home | `/` | Done |
| Sign in (WhatsApp code) | `/login` | Done, fake code check |
| Creator signup 1 · Profile | `/join/creator` | Done |
| Creator signup 2 · Numbers, price, Instagram DM | `/join/creator/verify` | Done, sample follower numbers |
| Creator signup 3 · Contact & Rs 50 fee | `/join/creator/pay` | Done, upload not saved yet |
| Creator signup 4 · Done | `/join/creator/done` | Done |
| Brand signup 1 · Details | `/join/brand` | Done |
| Brand signup 2 · Verify | `/join/brand/verify` | Done |
| Creators store, brands list, orders, dashboard, help, terms | `/creators` etc. | "Coming next" placeholders |

Signup answers are kept while moving between steps (and survive a refresh) in `sessionStorage`.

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
    api.ts             EVERY backend call (all fake right now)        ← backend starts here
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
