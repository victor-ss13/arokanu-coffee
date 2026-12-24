export type Lot = {
  slug: string; // the id of the lot in URLs, never translated
  name: string;
  altitude: number; // meters
  grade: "A" | "A-17"; // the number is the screen size; without it, mixed sizes
  process: "natural" | "washed"; // the names on screen are in the dictionary
  pricePerLb: number; // US dollars
};

// Example data: the lots and the prices are invented
export const lots: Lot[] = [
  {
    slug: "highland-natural",
    name: "Highland Natural",
    altitude: 1750,
    grade: "A",
    process: "natural",
    pricePerLb: 5.6,
  },
  {
    slug: "ridge-select",
    name: "Ridge Select",
    altitude: 1600,
    grade: "A-17",
    process: "washed",
    pricePerLb: 4.45,
  },
  {
    slug: "valley-blend",
    name: "Valley Blend",
    altitude: 1400,
    grade: "A",
    process: "washed",
    pricePerLb: 4.25,
  },
];

export const bagKilos = 60; // the usual export bag

// Example data too. A larger order takes a few cents off each pound
export type OrderSize = {
  from: number; // bags
  to?: number; // the last size has no end
  discountPerLb: number; // US dollars
};

export const orderSizes: OrderSize[] = [
  { from: 1, to: 9, discountPerLb: 0 }, // the price shown on the home page
  { from: 10, to: 49, discountPerLb: 0.15 },
  { from: 50, discountPerLb: 0.3 },
];

// The last size that starts at this number of bags or below it
export const sizeIndexFor = (bags: number) => orderSizes.findLastIndex(({ from }) => bags >= from);

export const priceFor = (lot: Lot, size: OrderSize) => lot.pricePerLb - size.discountPerLb;

// Stops the build when a page asks for a lot that is not in the list
export function findLot(slug: string) {
  const lot = lots.find((item) => item.slug === slug);
  if (!lot) throw new Error(`There is no lot "${slug}" in data/lots.ts`);
  return lot;
}

// The two ends of the altitude mark, in meters. A lot outside them changes the scale for all.
export const altitudeScale = { min: 1300, max: 1850 };
