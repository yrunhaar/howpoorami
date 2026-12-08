/** One [above, below] pair of witty lines per reference, in TIME_IDS order. */
export type TimeTexts = readonly (readonly [string, string])[];

/** Reference ids in the order every locale file lists them. Mirrors TIME_REFERENCES. */
export const TIME_IDS = [
  "working-career", "human-lifetime", "grandparents-born", "dog-lifetime", "generations", "retirement-savings",
  "great-pyramid", "us-independence", "industrial-revolution", "roman-empire", "viking-age", "renaissance",
  "genghis-khan", "magna-carta", "cleopatra", "democracy-invented", "great-wall", "stonehenge", "recorded-history",
  "troy-fell", "ottoman-empire", "black-death", "muhammad", "jesus", "buddha", "torah-written", "hinduism-origins",
  "agriculture-invented", "wheel-invented", "last-ice-age", "first-humans", "first-fire", "dinosaurs-died",
  "first-mammals", "first-life", "age-of-earth", "age-of-universe", "lotr-extended", "moon-landing",
  "internet-invented", "iphone-release", "titanic-sank", "phd-duration", "netflix-everything", "world-cup-cycle",
  "olympics-cycle", "blockbuster-closed", "count-to-billion", "walk-around-earth", "mars-mission",
] as const;
