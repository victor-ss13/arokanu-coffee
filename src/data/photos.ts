import type { Photo } from "@/lib/images";
import type { Lot } from "@/data/lots";

// Photos in use on the site. Alt texts are in the dictionary, authors in photoCredits.ts
export const heroPhoto: Photo = {
  file: "coffee-hillside",
  widths: [480, 828, 1200, 1600, 2048],
  width: 2048,
  height: 1229,
  portrait: { file: "coffee-hillside-portrait", width: 1100 },
};

export const beansPhoto: Photo = {
  file: "green-beans",
  widths: [480, 828, 1200, 1600, 2048],
  width: 2048,
  height: 1722,
};

export const branchPhoto: Photo = {
  file: "coffee-branch",
  widths: [480, 828, 1200, 1600, 2048],
  width: 2048,
  height: 1365,
};

// The sheet of a lot shows the drying of its own process
export const dryingPhotos: Record<Lot["process"], Photo> = {
  natural: {
    file: "drying-natural",
    widths: [480, 828, 1200, 1600, 2048],
    width: 2048,
    height: 1535,
  },
  washed: {
    file: "drying-washed",
    widths: [480, 828, 1200, 1600, 2048],
    width: 2048,
    height: 2554,
  },
};

export const sacksPhoto: Photo = {
  file: "coffee-sacks",
  widths: [480, 828, 1200, 1600, 2048],
  width: 2048,
  height: 3180,
};
