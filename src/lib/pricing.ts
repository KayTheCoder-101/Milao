// Price tiers by follower count. Shared by the home page slider and creator signup.

export type Tier = {
  below: number; // tier applies when followers < below
  label: string;
  range: string;
  options: number[]; // suggested reel prices in Rs, 0 = barter
  story: number; // story add-on in Rs
  note: string;
};

export const TIERS: Tier[] = [
  { below: 5_000, label: "Under 5k followers", range: "Barter or Rs 500 – 1,000", options: [0, 500, 1000], story: 500, note: "Start with free products or a small paid reel. Your price grows as you grow." },
  { below: 10_000, label: "5k – 10k followers", range: "Rs 1,000 – 4,000", options: [1000, 2000, 3000, 4000], story: 500, note: "Most creators here pick Rs 2,000." },
  { below: 25_000, label: "10k – 25k followers", range: "Rs 3,000 – 6,000", options: [3000, 4500, 6000], story: 800, note: "10k–25k followers." },
  { below: 50_000, label: "25k – 50k followers", range: "Rs 5,000 – 10,000", options: [5000, 7500, 10000], story: 1000, note: "25k–50k followers." },
  { below: 100_000, label: "50k – 100k followers", range: "Rs 10,000 – 20,000", options: [10000, 15000, 20000], story: 1500, note: "50k–100k followers." },
  { below: 250_000, label: "100k – 250k followers", range: "Rs 20,000 – 40,000", options: [20000, 30000, 40000], story: 2000, note: "100k–250k followers." },
  { below: Infinity, label: "250k+ followers", range: "From Rs 40,000", options: [40000, 60000, 80000], story: 2000, note: "250k+ followers. Set a custom price." },
];

export const tierFor = (followers: number): Tier =>
  TIERS.find((t) => followers < t.below) ?? TIERS[TIERS.length - 1];

export const rs = (n: number) => (n === 0 ? "Barter" : `Rs ${n.toLocaleString("en-US")}`);

export const compact = (n: number) =>
  n >= 1_000_000 ? `${(n / 1_000_000).toFixed(1)}M` : n >= 1000 ? `${Math.round(n / 100) / 10}k` : String(n);
