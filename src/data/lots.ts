export type Lot = {
  slug: string; // the id of the lot in URLs, never translated
  name: string;
  altitude: number; // meters
  grade: "AX" | "A";
  process: "natural" | "washed"; // the names on screen are in the dictionary
  pricePerLb: number; // US dollars
};

// Example data: the lots and the prices are invented
export const lots: Lot[] = [
  {
    slug: "highland-natural",
    name: "Highland Natural",
    altitude: 1750,
    grade: "AX",
    process: "natural",
    pricePerLb: 5.6,
  },
  {
    slug: "ridge-select",
    name: "Ridge Select",
    altitude: 1600,
    grade: "A",
    process: "washed",
    pricePerLb: 4.45,
  },
  {
    slug: "valley-blend",
    name: "Valley Blend",
    altitude: 1400,
    grade: "AX",
    process: "washed",
    pricePerLb: 4.25,
  },
];

// The two ends of the altitude mark, in meters. A lot outside them changes the scale for all.
export const altitudeScale = { min: 1300, max: 1850 };
