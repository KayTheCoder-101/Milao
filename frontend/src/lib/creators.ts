// Creator data shapes used by the store, profile and cart.
// The list at the bottom is SAMPLE DATA until the backend is connected
// (see listCreators / getCreator in lib/api.ts).

import { tierFor, rs } from "./pricing";

export type Creator = {
  handle: string;
  name: string;
  city: string;
  niche: string;
  color: string; // tailwind bg class for the avatar block
  ig: number; // followers per platform, 0 = not on that platform
  tt: number;
  fb: number;
  reach: number; // monthly reach
  engagement: number; // percent
  price: number; // Rs per reel, 0 = barter only
  barter: boolean;
  rating: number;
  reviewsCount: number;
  collabsDone: number;
  founding?: number; // founding creator number
  premium?: boolean;
  languages: string[];
  about: string;
  audience: { women: number; cities: [string, number][]; ages: [string, number][] };
  reels: { title: string; views: number; color: string }[];
  reviews: { brand: string; mono: string; color: string; text: string; kind: string }[];
};

export type PackageId = "reel" | "combo" | "story" | "barter";
export type Package = { id: PackageId; label: string; sub: string; price: number };

/** What a brand can buy from a creator, priced from their reel price and tier. */
export function packagesFor(c: Creator): Package[] {
  const story = tierFor(Math.max(c.ig, c.tt, c.fb)).story;
  const list: Package[] = [];
  if (c.price > 0) {
    list.push({ id: "reel", label: "1 Reel", sub: "Most popular", price: c.price });
    list.push({ id: "combo", label: "1 Reel + 2 Stories", sub: "Best value", price: c.price + story * 2 });
    list.push({ id: "story", label: "2 Stories", sub: "24-hour reach", price: story * 2 });
  }
  if (c.barter) list.push({ id: "barter", label: "Barter", sub: "Product only, no cash", price: 0 });
  return list;
}

export const topFollowers = (c: Creator) => Math.max(c.ig, c.tt, c.fb);
export const totalFollowers = (c: Creator) => c.ig + c.tt + c.fb;
export const creatorInitials = (name: string) =>
  name.replace(/[^\p{L}\s]/gu, "").split(/\s+/).filter(Boolean).map((w) => w[0]).join("").slice(0, 2).toUpperCase();
export const priceLabel = (c: Creator) => (c.price ? rs(c.price) : "Barter");

// ───────────── SAMPLE DATA (replace with the database) ─────────────

const genericAudience = (women: number, city: string): Creator["audience"] => ({
  women,
  cities: [[city, 38], [city === "Lahore" ? "Karachi" : "Lahore", 21], [city === "Islamabad" ? "Rawalpindi" : "Islamabad", 13], ["Other", 28]],
  ages: [["18–24", 41], ["25–34", 42], ["35+", 17]],
});

const genericReviews = (name: string): Creator["reviews"] => [
  { brand: "Crunch Box", mono: "C", color: "bg-[#B7791F]", kind: "paid collab", text: `Posted on time and followed the brief exactly. ${name.split(" ")[0]} was easy to work with.` },
  { brand: "Saffron Skin", mono: "S", color: "bg-chilli", kind: "barter collab", text: "Very professional, tagged us properly and the reel did well." },
];

export const SAMPLE_CREATORS: Creator[] = [
  {
    handle: "ayeshacooks", name: "Ayesha Cooks", city: "Lahore", niche: "Food", color: "bg-chilli",
    ig: 48200, tt: 21000, fb: 8400, reach: 1_100_000, engagement: 5.1, price: 7500, barter: true,
    rating: 4.9, reviewsCount: 12, collabsDone: 9, founding: 7, languages: ["Urdu", "Punjabi"],
    about: "Desi recipes in 60 seconds. I make quick, honest food reels that families actually cook from, and I love testing new snacks, kitchen products and home brands.",
    audience: { women: 68, cities: [["Lahore", 41], ["Karachi", 22], ["Islamabad", 14], ["Other", 23]], ages: [["18–24", 38], ["25–34", 44], ["35+", 18]] },
    reels: [
      { title: "3-ingredient halwa", views: 42000, color: "bg-[#B8321C]" }, { title: "Lahori chana", views: 31000, color: "bg-ink" },
      { title: "Snack box test", views: 19000, color: "bg-[#B7791F]" }, { title: "Eid dawat prep", views: 55000, color: "bg-green" },
    ],
    reviews: [
      { brand: "Crunch Box", mono: "C", color: "bg-[#B7791F]", kind: "paid collab", text: "Posted two days early and the reel brought us real orders. Will book again." },
      { brand: "Saffron Skin", mono: "S", color: "bg-chilli", kind: "barter collab", text: "Very professional, followed the brief and tagged us properly." },
    ],
  },
  {
    handle: "hamzatechpk", name: "Hamza Tech PK", city: "Karachi", niche: "Tech", color: "bg-ink",
    ig: 15400, tt: 62000, fb: 0, reach: 2_400_000, engagement: 5.4, price: 15000, barter: false,
    rating: 4.7, reviewsCount: 8, collabsDone: 14, founding: 3, languages: ["Urdu", "English"],
    about: "Honest gadget reviews in Urdu. Phones, earbuds, smartwatches and anything under Rs 10k that's actually worth it.",
    audience: { women: 24, cities: [["Karachi", 36], ["Lahore", 27], ["Islamabad", 12], ["Other", 25]], ages: [["18–24", 52], ["25–34", 36], ["35+", 12]] },
    reels: [
      { title: "Best earbuds under 5k", views: 210000, color: "bg-ink" }, { title: "Fake vs real charger", views: 380000, color: "bg-slate-700" },
      { title: "Unboxing smartwatch", views: 96000, color: "bg-purple" }, { title: "Phone camera test", views: 140000, color: "bg-green" },
    ],
    reviews: genericReviews("Hamza Tech PK"),
  },
  {
    handle: "zaraglowss", name: "Zara Glows", city: "Islamabad", niche: "Beauty", color: "bg-purple",
    ig: 9200, tt: 0, fb: 0, reach: 210_000, engagement: 7.1, price: 2000, barter: true,
    rating: 4.8, reviewsCount: 5, collabsDone: 6, founding: 12, languages: ["Urdu", "English"],
    about: "Skincare for real Pakistani skin and weather. Simple routines, honest reviews, no filters.",
    audience: genericAudience(88, "Islamabad"),
    reels: [
      { title: "Summer skincare routine", views: 18000, color: "bg-purple" }, { title: "Serum honest review", views: 12000, color: "bg-chilli" },
      { title: "Get ready with me", views: 9400, color: "bg-[#9D174D]" }, { title: "Sunblock test", views: 21000, color: "bg-[#B7791F]" },
    ],
    reviews: genericReviews("Zara Glows"),
  },
  {
    handle: "bilalfitlife", name: "Bilal Fit Life", city: "Rawalpindi", niche: "Fitness", color: "bg-[#2563EB]",
    ig: 3400, tt: 2100, fb: 0, reach: 95_000, engagement: 10.3, price: 0, barter: true,
    rating: 4.6, reviewsCount: 2, collabsDone: 3, founding: 21, languages: ["Urdu"],
    about: "Home workouts and desi diet tips for people who don't have time for the gym.",
    audience: genericAudience(35, "Rawalpindi"),
    reels: [
      { title: "10-min home workout", views: 8100, color: "bg-[#2563EB]" }, { title: "Desi protein breakfast", views: 6200, color: "bg-green" },
      { title: "Shoe test run", views: 4400, color: "bg-ink" }, { title: "Ramzan fitness plan", views: 11000, color: "bg-[#B7791F]" },
    ],
    reviews: genericReviews("Bilal Fit Life"),
  },
  {
    handle: "mahnoorstyles", name: "Mahnoor Styles", city: "Karachi", niche: "Fashion", color: "bg-[#B8321C]",
    ig: 125000, tt: 40000, fb: 12000, reach: 3_400_000, engagement: 5.3, price: 30000, barter: true,
    rating: 5.0, reviewsCount: 21, collabsDone: 32, founding: 2, premium: true, languages: ["Urdu", "English"],
    about: "Everyday Pakistani fashion: lawn, kurtas, wedding looks and how to style them on a budget.",
    audience: genericAudience(81, "Karachi"),
    reels: [
      { title: "Lawn styling 5 ways", views: 410000, color: "bg-[#B8321C]" }, { title: "Mehndi look", views: 520000, color: "bg-gold" },
      { title: "Haul under Rs 10k", views: 290000, color: "bg-purple" }, { title: "Office kurta week", views: 180000, color: "bg-ink" },
    ],
    reviews: genericReviews("Mahnoor Styles"),
  },
  {
    handle: "sufiyantravels", name: "Sufiyan Travels", city: "Peshawar", niche: "Lifestyle", color: "bg-green",
    ig: 27000, tt: 0, fb: 15000, reach: 640_000, engagement: 7.5, price: 5000, barter: true,
    rating: 5.0, reviewsCount: 6, collabsDone: 8, languages: ["Pashto", "Urdu"],
    about: "Travel and food across KPK and the north. Hidden spots, local food and the people behind them.",
    audience: genericAudience(30, "Peshawar"),
    reels: [
      { title: "Swat in 60 seconds", views: 88000, color: "bg-green" }, { title: "Namak mandi tikka", views: 120000, color: "bg-[#7C2D12]" },
      { title: "Packing for Naran", views: 41000, color: "bg-[#2563EB]" }, { title: "Chapli kabab tour", views: 97000, color: "bg-[#B7791F]" },
    ],
    reviews: genericReviews("Sufiyan Travels"),
  },
  {
    handle: "hinahomedecor", name: "Hina Home Decor", city: "Faisalabad", niche: "Home", color: "bg-[#B7791F]",
    ig: 4600, tt: 0, fb: 0, reach: 88_000, engagement: 6.6, price: 0, barter: true,
    rating: 4.5, reviewsCount: 3, collabsDone: 4, founding: 15, languages: ["Urdu", "Punjabi"],
    about: "Small-budget home makeovers, decor finds and organising tips for Pakistani homes.",
    audience: genericAudience(84, "Faisalabad"),
    reels: [
      { title: "Room makeover Rs 5k", views: 9200, color: "bg-[#B7791F]" }, { title: "Kitchen organising", views: 7100, color: "bg-green" },
      { title: "Cushion covers haul", views: 4800, color: "bg-chilli" }, { title: "Eid decor ideas", views: 12000, color: "bg-purple" },
    ],
    reviews: genericReviews("Hina Home Decor"),
  },
  {
    handle: "usmancomedy", name: "Usman Comedy", city: "Multan", niche: "Comedy", color: "bg-[#7C2D12]",
    ig: 210000, tt: 350000, fb: 90000, reach: 9_800_000, engagement: 4.5, price: 60000, barter: false,
    rating: 4.8, reviewsCount: 17, collabsDone: 40, premium: true, languages: ["Urdu", "Saraiki"],
    about: "Desi family comedy sketches. Brands get worked naturally into the story, not stuck on at the end.",
    audience: genericAudience(46, "Multan"),
    reels: [
      { title: "Ammi vs online shopping", views: 1_900_000, color: "bg-[#7C2D12]" }, { title: "Wedding guest types", views: 2_400_000, color: "bg-gold" },
      { title: "Load shedding sketch", views: 1_200_000, color: "bg-ink" }, { title: "Abbu & the new phone", views: 870000, color: "bg-[#2563EB]" },
    ],
    reviews: genericReviews("Usman Comedy"),
  },
  {
    handle: "sanastudies", name: "Sana Studies", city: "Lahore", niche: "Education", color: "bg-[#0F766E]",
    ig: 11000, tt: 9000, fb: 0, reach: 260_000, engagement: 8.1, price: 3000, barter: true,
    rating: 4.7, reviewsCount: 4, collabsDone: 5, languages: ["Urdu", "English"],
    about: "Study tips, exam prep and student life for matric, FSc and university students.",
    audience: genericAudience(62, "Lahore"),
    reels: [
      { title: "How I study 6 hrs", views: 34000, color: "bg-[#0F766E]" }, { title: "Stationery haul", views: 21000, color: "bg-chilli" },
      { title: "MDCAT tips", views: 48000, color: "bg-purple" }, { title: "Desk setup", views: 15000, color: "bg-ink" },
    ],
    reviews: genericReviews("Sana Studies"),
  },
  {
    handle: "raheelbikes", name: "Raheel Bikes", city: "Sialkot", niche: "Bikes", color: "bg-slate-700",
    ig: 33000, tt: 18000, fb: 0, reach: 820_000, engagement: 6.9, price: 5000, barter: true,
    rating: 4.4, reviewsCount: 5, collabsDone: 7, languages: ["Urdu", "Punjabi"],
    about: "Bike reviews, mods and rides across Punjab. From 70cc to heavy bikes.",
    audience: genericAudience(9, "Sialkot"),
    reels: [
      { title: "Helmet test", views: 64000, color: "bg-slate-700" }, { title: "70cc mileage hack", views: 150000, color: "bg-green" },
      { title: "Night ride Sialkot", views: 52000, color: "bg-ink" }, { title: "Bike cover review", views: 23000, color: "bg-[#B7791F]" },
    ],
    reviews: genericReviews("Raheel Bikes"),
  },
  {
    handle: "alikicks", name: "Ali Kicks", city: "Islamabad", niche: "Fashion", color: "bg-[#9D174D]",
    ig: 2800, tt: 4100, fb: 0, reach: 120_000, engagement: 6.8, price: 0, barter: true,
    rating: 4.2, reviewsCount: 1, collabsDone: 2, languages: ["Urdu", "English"],
    about: "Sneakers and streetwear on a student budget. Local brands first.",
    audience: genericAudience(22, "Islamabad"),
    reels: [
      { title: "Local vs imported sneakers", views: 9800, color: "bg-[#9D174D]" }, { title: "Fit check", views: 5100, color: "bg-ink" },
      { title: "Cleaning white shoes", views: 14000, color: "bg-[#2563EB]" }, { title: "Thrift haul", views: 6600, color: "bg-green" },
    ],
    reviews: genericReviews("Ali Kicks"),
  },
  {
    handle: "noorkids", name: "Noor's Mama Diaries", city: "Lahore", niche: "Parenting", color: "bg-[#A16207]",
    ig: 7800, tt: 0, fb: 5000, reach: 150_000, engagement: 6.5, price: 1000, barter: true,
    rating: 4.9, reviewsCount: 4, collabsDone: 6, founding: 9, languages: ["Urdu"],
    about: "Mom life with two kids: lunchbox ideas, baby products and honest reviews.",
    audience: genericAudience(91, "Lahore"),
    reels: [
      { title: "School lunchbox week", views: 13000, color: "bg-[#A16207]" }, { title: "Baby lotion review", views: 8200, color: "bg-chilli" },
      { title: "Toy organiser", views: 5400, color: "bg-green" }, { title: "Kids Eid outfits", views: 17000, color: "bg-purple" },
    ],
    reviews: genericReviews("Noor's Mama Diaries"),
  },
];
