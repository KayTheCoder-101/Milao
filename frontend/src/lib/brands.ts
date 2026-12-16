// Brand data shapes for the creator side. SAMPLE DATA until the backend is connected.

export type Brand = {
  handle: string; // Instagram handle
  name: string;
  mono: string;
  color: string; // tailwind bg class
  category: string;
  city: string;
  rating: number;
  reviews: number;
  collabType: "barter" | "paid" | "both";
  gives: string; // what creators get
  about: string;
  lookingFor: string[];
  minFollowers: number;
  founding?: number;
  pastCollabs: number;
};

export const SAMPLE_BRANDS: Brand[] = [
  { handle: "noorthreads.pk", name: "Noor Threads", mono: "N", color: "bg-ink", category: "Clothing", city: "Lahore", rating: 4.9, reviews: 18, collabType: "both", gives: "Shawls & kurtas + Rs 2k–30k", about: "Handwoven shawls and everyday kurtas, made with artisans in Swat and Lahore.", lookingFor: ["Fashion", "Lifestyle", "Beauty"], minFollowers: 3000, founding: 7, pastCollabs: 24 },
  { handle: "saffronskin", name: "Saffron Skin", mono: "S", color: "bg-chilli", category: "Skincare & Beauty", city: "Karachi", rating: 4.8, reviews: 12, collabType: "barter", gives: "Free serums & sunblock", about: "Gentle skincare made for Pakistani weather. Vitamin C serums, sunblock and more.", lookingFor: ["Beauty", "Skincare", "Lifestyle"], minFollowers: 1000, founding: 3, pastCollabs: 31 },
  { handle: "oudhouse", name: "Oud House", mono: "O", color: "bg-purple", category: "Perfume", city: "Islamabad", rating: 4.7, reviews: 9, collabType: "paid", gives: "Rs 5k–15k per reel + perfume", about: "Long-lasting attars and perfumes inspired by old Lahore.", lookingFor: ["Lifestyle", "Fashion"], minFollowers: 10000, founding: 11, pastCollabs: 14 },
  { handle: "crunchbox.pk", name: "Crunch Box", mono: "C", color: "bg-[#B7791F]", category: "Food & Snacks", city: "Lahore", rating: 4.9, reviews: 21, collabType: "both", gives: "Snack boxes + Rs 1k–8k", about: "Monthly snack boxes full of local and imported treats.", lookingFor: ["Food", "Lifestyle", "Parenting"], minFollowers: 2000, founding: 2, pastCollabs: 40 },
  { handle: "gadgetgali", name: "Gadget Gali", mono: "G", color: "bg-green", category: "Gadgets & Tech", city: "Karachi", rating: 4.6, reviews: 7, collabType: "paid", gives: "Rs 3k–20k per reel", about: "Earbuds, chargers and smart gadgets under Rs 10k.", lookingFor: ["Tech", "Lifestyle"], minFollowers: 5000, founding: 44, pastCollabs: 9 },
  { handle: "chaicorner", name: "Chai Corner", mono: "C", color: "bg-[#7C2D12]", category: "Food & Snacks", city: "Rawalpindi", rating: 4.5, reviews: 5, collabType: "barter", gives: "Free chai & snacks for two", about: "Doodh patti, karak and kulhad chai with fresh paratha rolls.", lookingFor: ["Food", "Lifestyle", "Comedy"], minFollowers: 1000, pastCollabs: 6 },
  { handle: "lawnlane", name: "Lawn Lane", mono: "L", color: "bg-[#B8321C]", category: "Clothing", city: "Faisalabad", rating: 4.7, reviews: 11, collabType: "both", gives: "3-piece lawn suits + Rs 2k–10k", about: "Printed lawn and summer suits straight from Faisalabad mills.", lookingFor: ["Fashion", "Lifestyle"], minFollowers: 3000, pastCollabs: 17 },
  { handle: "kicks.pk", name: "Kicks.pk", mono: "K", color: "bg-slate-700", category: "Clothing", city: "Sialkot", rating: 4.4, reviews: 4, collabType: "barter", gives: "Free sneakers", about: "Locally made sneakers and slides, built to last.", lookingFor: ["Fashion", "Fitness", "Lifestyle"], minFollowers: 1500, pastCollabs: 5 },
];

export const collabLabel = { barter: "Free products", paid: "Paid", both: "Products or cash" } as const;
