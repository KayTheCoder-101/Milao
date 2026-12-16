// SAMPLE CONTENT for the home page while there are no real users yet.
// Before launch: replace with real data from the database, or hide these
// sections. Don't go live with made-up numbers, reviews or creators.

export const HERO_STATS = "1,240 verified creators · 86 brands · 312 collabs done";

export const HERO_WORDS = ["creators.", "food bloggers.", "stylists.", "tech reviewers.", "moms who post."];

export const LIVE_FEED = [
  { ini: "AC", color: "bg-chilli", who: "Ayesha Cooks", what: "got paid Rs 7,500 by Noor Threads", when: "2 min ago" },
  { ini: "O", color: "bg-purple", who: "Oud House", what: "placed an order with 4 creators", when: "6 min ago" },
  { ini: "ZG", color: "bg-green", who: "Zara Glows", what: "received a free serum from Saffron Skin", when: "11 min ago" },
  { ini: "G", color: "bg-ink", who: "Gadget Gali", what: "joined as Founding Brand #44", when: "18 min ago" },
  { ini: "RB", color: "bg-slate-700", who: "Raheel Bikes", what: "posted a reel for Kicks.pk", when: "25 min ago" },
];

export type DemoCreator = {
  name: string; handle: string; ini: string; color: string; niche: string; city: string;
  ig: string; tt?: string; fb?: string; reach: string; price: string; rating: string;
  founding?: boolean; premium?: boolean;
};

export const TOP_CREATORS: DemoCreator[] = [
  { name: "Ayesha Cooks", handle: "ayeshacooks", ini: "AC", color: "bg-chilli", niche: "Food", city: "Lahore", ig: "48.2k", tt: "21k", fb: "8.4k", reach: "1.1M", price: "Rs 7,500", rating: "4.9", founding: true },
  { name: "Mahnoor Styles", handle: "mahnoorstyles", ini: "MS", color: "bg-[#B8321C]", niche: "Fashion", city: "Karachi", ig: "125k", tt: "40k", fb: "12k", reach: "3.4M", price: "Rs 30,000", rating: "5.0", founding: true, premium: true },
  { name: "Zara Glows", handle: "zaraglowss", ini: "ZG", color: "bg-purple", niche: "Beauty", city: "Islamabad", ig: "9.2k", reach: "210k", price: "Rs 2,000", rating: "4.8", founding: true },
  { name: "Hamza Tech PK", handle: "hamzatechpk", ini: "HT", color: "bg-ink", niche: "Tech", city: "Karachi", ig: "15.4k", tt: "62k", reach: "2.4M", price: "Rs 15,000", rating: "4.7", founding: true },
  { name: "Sufiyan Travels", handle: "sufiyantravels", ini: "ST", color: "bg-green", niche: "Lifestyle", city: "Peshawar", ig: "27k", fb: "15k", reach: "640k", price: "Rs 5,000", rating: "5.0" },
  { name: "Usman Comedy", handle: "usmancomedy", ini: "UC", color: "bg-[#7C2D12]", niche: "Comedy", city: "Multan", ig: "210k", tt: "350k", fb: "90k", reach: "9.8M", price: "Rs 60,000", rating: "4.8", premium: true },
  { name: "Noor's Mama Diaries", handle: "noorkids", ini: "NM", color: "bg-[#A16207]", niche: "Lifestyle", city: "Lahore", ig: "7.8k", fb: "5k", reach: "150k", price: "Rs 1,000", rating: "4.9", founding: true },
  { name: "Sana Studies", handle: "sanastudies", ini: "SS", color: "bg-[#0F766E]", niche: "Lifestyle", city: "Lahore", ig: "11k", tt: "9k", reach: "260k", price: "Rs 3,000", rating: "4.7" },
];

export const MARQUEE_BRANDS = [
  ["Noor Threads", "N", "bg-ink"], ["Saffron Skin", "S", "bg-chilli"], ["Oud House", "O", "bg-purple"],
  ["Crunch Box", "C", "bg-[#B7791F]"], ["Gadget Gali", "G", "bg-green"], ["Chai Corner", "C", "bg-[#7C2D12]"],
  ["Lawn Lane", "L", "bg-[#B8321C]"], ["Kicks.pk", "K", "bg-slate-700"],
] as const;

export const QUOTES = [
  { text: "I got my first paid order in 3 days. The money was already there before I even made the reel.", who: "Ayesha Cooks", role: "Food creator · 48k followers", ini: "AC", dark: false },
  { text: "We used to DM creators for weeks. Now we pick 10 in an evening and the reels go live the same week.", who: "Noor Threads", role: "Clothing brand · Lahore", ini: "N", dark: true },
];
