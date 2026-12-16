// Business rules in one place. Change a number here and every page updates.

export const SITE = {
  name: "Milao",
  instagram: "milao", // the account creators and brands DM to verify
  email: "hello@milao.pk",
  city: "Lahore",
};

export const FEES = {
  creatorListing: 50, // Rs, one time
  brandSignup: 0, // brands always join free
  platformPercent: 4, // paid by the brand on paid orders
};

export const RULES = {
  creatorRequestsPerDay: 5,
  postWithinDays: 7,
  barterOnlyBelowFollowers: 5000,
  foundingBrandSpots: 50,
};

// TODO: replace with the real Milao wallet numbers before launch.
export const PAYMENT_ACCOUNTS = [
  { id: "jazzcash", name: "JazzCash", color: "bg-jazzcash", number: "0300 1234567" },
  { id: "easypaisa", name: "Easypaisa", color: "bg-easypaisa", number: "0345 1234567" },
] as const;

export const instagramDmLink = (account = SITE.instagram) => `https://ig.me/m/${account}`;
